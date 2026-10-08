import { z } from 'zod';
import { LanguageSchema } from './language';

export const UserRoleSchema = z.enum(['learner', 'admin']);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const SkillLevelSchema = z.enum(['none', 'beginner', 'intermediate', 'advanced']);
export type SkillLevel = z.infer<typeof SkillLevelSchema>;

export const LearningPaceSchema = z.enum(['relaxed', 'steady', 'intense']);
export type LearningPace = z.infer<typeof LearningPaceSchema>;

/** Minutes a learner commits per day (Section 12). */
export const DailyMinutesSchema = z.union([
  z.literal(30),
  z.literal(60),
  z.literal(120),
  z.literal(180),
]);
export type DailyMinutes = z.infer<typeof DailyMinutesSchema>;

export const LearningGoalSchema = z.enum([
  'first_job',
  'switch_to_fullstack',
  'learn_react',
  'interview_prep',
  'build_product',
  'hobby',
]);
export type LearningGoal = z.infer<typeof LearningGoalSchema>;

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: UserRoleSchema.default('learner'),
  createdAt: z.string().datetime(),
  verifiedAt: z.string().datetime().nullable(),
});
export type User = z.infer<typeof UserSchema>;

export const ProfileSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  name: z.string().min(1),
  avatarUrl: z.string().url().nullable(),
  preferredLanguage: LanguageSchema,
  pace: LearningPaceSchema,
  dailyMinutes: DailyMinutesSchema,
  goal: LearningGoalSchema,
});
export type Profile = z.infer<typeof ProfileSchema>;

/** The 12-question onboarding assessment (Section 3). */
export const SkillAssessmentSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  html: SkillLevelSchema,
  css: SkillLevelSchema,
  javascript: SkillLevelSchema,
  react: SkillLevelSchema,
  backend: SkillLevelSchema,
  database: SkillLevelSchema,
  git: SkillLevelSchema,
  overall: SkillLevelSchema,
  createdAt: z.string().datetime(),
});
export type SkillAssessment = z.infer<typeof SkillAssessmentSchema>;
