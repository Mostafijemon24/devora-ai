import type { MentorRequest, MentorResponse } from '@devora/shared';
import { describe, expect, it, vi } from 'vitest';
import type { AiProvider } from '../src/mentor/ai-provider';
import {
  AiBudgetExceededError,
  BudgetedAiProvider,
  type BudgetAlertInfo,
} from '../src/mentor/budgeted-ai-provider';

const reply: MentorResponse = { type: 'plain', language: 'bn', content: 'ok' };
const request = {
  message: 'hi',
  context: { language: 'bn', mode: 'teacher' },
} as unknown as MentorRequest;

function countingInner() {
  let calls = 0;
  const provider: AiProvider = {
    name: 'mock',
    async generate() {
      calls += 1;
      return reply;
    },
  };
  return { provider, calls: () => calls };
}

describe('BudgetedAiProvider', () => {
  it('delegates to the inner provider while under the ceiling', async () => {
    const inner = countingInner();
    const budgeted = new BudgetedAiProvider(inner.provider, {
      ceiling: 3,
      windowMs: 1000,
      alertRatio: 0.9,
      now: () => 0,
    });
    await budgeted.generate(request);
    await budgeted.generate(request);
    await budgeted.generate(request);
    expect(inner.calls()).toBe(3);
  });

  it('fails closed at the ceiling WITHOUT calling the paid provider', async () => {
    const inner = countingInner();
    const budgeted = new BudgetedAiProvider(inner.provider, {
      ceiling: 2,
      windowMs: 1000,
      alertRatio: 0.9,
      now: () => 0,
    });
    await budgeted.generate(request);
    await budgeted.generate(request);
    await expect(budgeted.generate(request)).rejects.toBeInstanceOf(AiBudgetExceededError);
    expect(inner.calls()).toBe(2); // the 3rd never reached the provider
  });

  it('rolls the window and allows calls again', async () => {
    const inner = countingInner();
    let clock = 0;
    const budgeted = new BudgetedAiProvider(inner.provider, {
      ceiling: 1,
      windowMs: 1000,
      alertRatio: 0.9,
      now: () => clock,
    });
    await budgeted.generate(request);
    await expect(budgeted.generate(request)).rejects.toBeInstanceOf(AiBudgetExceededError);
    clock = 1000; // next window
    await expect(budgeted.generate(request)).resolves.toEqual(reply);
    expect(inner.calls()).toBe(2);
  });

  it('fires the alert once when usage crosses the threshold', async () => {
    const inner = countingInner();
    const onAlert = vi.fn<(info: BudgetAlertInfo) => void>();
    const budgeted = new BudgetedAiProvider(inner.provider, {
      ceiling: 10,
      windowMs: 1000,
      alertRatio: 0.8,
      now: () => 0,
      onAlert,
    });
    for (let i = 0; i < 8; i += 1) await budgeted.generate(request); // reaches 80%
    await budgeted.generate(request); // 90% — should NOT fire again
    expect(onAlert).toHaveBeenCalledTimes(1);
    expect(onAlert.mock.calls[0]![0]).toMatchObject({ used: 8, ceiling: 10 });
  });
});
