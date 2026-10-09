import type { MentorRequest, MentorResponse } from '@devora/shared';
import type { AiProvider } from './ai-provider';

/** Thrown when the GLOBAL provider-call ceiling for the window is reached. */
export class AiBudgetExceededError extends Error {
  constructor() {
    super('ai_budget_exceeded');
    this.name = 'AiBudgetExceededError';
  }
}

export interface BudgetAlertInfo {
  used: number;
  ceiling: number;
  ratio: number;
}

export interface BudgetedAiProviderOptions {
  /** Max provider calls allowed per rolling window (GLOBAL across all users). */
  ceiling: number;
  /** Rolling window length in ms (e.g. 24h). */
  windowMs: number;
  /** Fire an alert once usage crosses this fraction of the ceiling (0..1). */
  alertRatio: number;
  /** Alert sink (log/webhook). Invoked at most once per window. */
  onAlert?: (info: BudgetAlertInfo) => void;
  /** Injectable clock for deterministic tests. */
  now?: () => number;
}

/**
 * Wraps a real AiProvider with a GLOBAL spending ceiling. This is distinct from
 * the per-user rate limiter: it caps TOTAL paid provider calls across all users
 * within a window so a spike (or abuse that slips the per-user limit) cannot run
 * up an unbounded bill. A call is reserved (counted) BEFORE delegating, so even
 * failed provider calls count against the budget (conservative for cost). When
 * the ceiling is hit, it fails closed — the inner provider is never called.
 *
 * NOTE: like the rate limiter, this counter is in-process (per instance). On a
 * multi-instance deployment the effective ceiling multiplies by instance count;
 * a shared store is required for a true global cap. It is a request-count proxy
 * for spend — token/cost accounting can layer on top later.
 */
export class BudgetedAiProvider implements AiProvider {
  readonly name: string;
  private used = 0;
  private windowStart: number;
  private alerted = false;

  constructor(
    private readonly inner: AiProvider,
    private readonly options: BudgetedAiProviderOptions,
  ) {
    this.name = `budgeted:${inner.name}`;
    this.windowStart = this.clock();
  }

  private clock(): number {
    return (this.options.now ?? Date.now)();
  }

  async generate(request: MentorRequest): Promise<MentorResponse> {
    const now = this.clock();
    if (now - this.windowStart >= this.options.windowMs) {
      // Roll the window.
      this.windowStart = now;
      this.used = 0;
      this.alerted = false;
    }

    if (this.used >= this.options.ceiling) {
      // Fail closed — do NOT call the paid provider.
      throw new AiBudgetExceededError();
    }

    // Reserve budget before the (billable) call.
    this.used += 1;

    const ratio = this.used / this.options.ceiling;
    if (!this.alerted && ratio >= this.options.alertRatio) {
      this.alerted = true;
      this.options.onAlert?.({ used: this.used, ceiling: this.options.ceiling, ratio });
    }

    return this.inner.generate(request);
  }
}
