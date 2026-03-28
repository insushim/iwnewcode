// ============================================================
// CodeVerse — TypeScript Type Definitions
// ============================================================

// ── Enums ────────────────────────────────────────────────────

export enum SkillLevel {
  Beginner = "beginner",
  Intermediate = "intermediate",
  Advanced = "advanced",
  Expert = "expert",
}

export enum LessonType {
  Text = "text",
  Video = "video",
  Interactive = "interactive",
  Quiz = "quiz",
  Challenge = "challenge",
  Project = "project",
}

export enum SubscriptionPlan {
  Free = "free",
  Pro = "pro",
  Team = "team",
}

export enum BadgeCategory {
  Learning = "learning",
  Streak = "streak",
  Social = "social",
  Challenge = "challenge",
  Mastery = "mastery",
  Special = "special",
}

export enum BadgeRarity {
  Common = "common",
  Uncommon = "uncommon",
  Rare = "rare",
  Epic = "epic",
  Legendary = "legendary",
}

export enum Difficulty {
  Easy = "easy",
  Medium = "medium",
  Hard = "hard",
  Expert = "expert",
}

export enum ActivityType {
  LessonComplete = "lesson_complete",
  QuizComplete = "quiz_complete",
  ChallengeComplete = "challenge_complete",
  ProjectSubmit = "project_submit",
  BadgeEarned = "badge_earned",
  StreakMaintained = "streak_maintained",
  LevelUp = "level_up",
  DailyChallengeComplete = "daily_challenge_complete",
  BattleWon = "battle_won",
  CertificateEarned = "certificate_earned",
  CommentPosted = "comment_posted",
  ProjectLiked = "project_liked",
}

// ── Lesson Content Types ─────────────────────────────────────

export interface TextSection {
  type: "text";
  id: string;
  title: string;
  content: string;
  language?: string;
}

export interface CodeExample {
  type: "code_example";
  id: string;
  title: string;
  code: string;
  language: string;
  explanation: string;
  runnable: boolean;
  expectedOutput?: string;
}

export interface Quiz {
  type: "quiz";
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
}

export interface Challenge {
  type: "challenge";
  id: string;
  title: string;
  description: string;
  starterCode: string;
  language: string;
  testCases: TestCase[];
  hints: string[];
  xpReward: number;
  difficulty: Difficulty;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface InteractiveSection {
  type: "interactive";
  id: string;
  title: string;
  instruction: string;
  initialCode: string;
  language: string;
  validationFn: string;
  successMessage: string;
  xpReward: number;
}

export type LessonContent =
  | TextSection
  | CodeExample
  | Quiz
  | Challenge
  | InteractiveSection;

// ── Core Models ──────────────────────────────────────────────

export interface Profile {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  level: number;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  plan: SubscriptionPlan;
  githubUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Track {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  difficulty: SkillLevel;
  estimatedHours: number;
  sortOrder: number;
  modules: Module[];
  isPublished: boolean;
  createdAt: string;
}

export interface Module {
  id: string;
  trackId: string;
  slug: string;
  title: string;
  description: string;
  sortOrder: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  slug: string;
  title: string;
  description: string;
  type: LessonType;
  content: LessonContent[];
  xpReward: number;
  estimatedMinutes: number;
  sortOrder: number;
  isPremium: boolean;
}

export interface UserProgress {
  id: string;
  userId: string;
  lessonId: string;
  trackId: string;
  moduleId: string;
  isCompleted: boolean;
  completedAt: string | null;
  xpEarned: number;
  quizScore: number | null;
  timeSpentSeconds: number;
  createdAt: string;
  updatedAt: string;
}

export interface Badge {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  condition: string;
  xpBonus: number;
  rarity: BadgeRarity;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  badge: Badge;
  earnedAt: string;
}

export interface DailyChallenge {
  id: string;
  date: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  language: string;
  starterCode: string;
  testCases: TestCase[];
  xpReward: number;
  hints: string[];
}

export interface ChallengeSubmission {
  id: string;
  userId: string;
  challengeId: string;
  code: string;
  language: string;
  isCorrect: boolean;
  executionTimeMs: number;
  submittedAt: string;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  thumbnailUrl: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  techStack: string[];
  likesCount: number;
  commentsCount: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectLike {
  id: string;
  userId: string;
  projectId: string;
  createdAt: string;
}

export interface AIConversation {
  id: string;
  userId: string;
  title: string;
  messages: AIMessage[];
  lessonId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AIMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Certificate {
  id: string;
  userId: string;
  trackId: string;
  trackTitle: string;
  userName: string;
  issueDate: string;
  certificateNumber: string;
  pdfUrl: string | null;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: "active" | "canceled" | "past_due" | "trialing";
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  type: ActivityType;
  description: string;
  xpEarned: number;
  metadata: Record<string, string | number | boolean>;
  createdAt: string;
}

// ── RPG / Gamification Types ─────────────────────────────────

export interface Monster {
  id: string;
  name: string;
  description: string;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  xpReward: number;
  icon: string;
  stage: number;
}

export interface BattleState {
  monsterId: string;
  monster: Monster;
  playerHp: number;
  playerMaxHp: number;
  monsterHp: number;
  currentQuestion: Quiz | null;
  questionsAnswered: number;
  correctAnswers: number;
  isActive: boolean;
  result: "win" | "lose" | null;
  xpEarned: number;
}

export interface GameState {
  currentStage: number;
  playerLevel: number;
  playerXp: number;
  playerHp: number;
  playerMaxHp: number;
  playerAttack: number;
  playerDefense: number;
  battlesWon: number;
  battlesLost: number;
  currentBattle: BattleState | null;
  unlockedStages: number[];
  defeatedMonsters: string[];
}

export interface Stage {
  id: string;
  trackId: string;
  name: string;
  description: string;
  backgroundUrl: string;
  orderIndex: number;
  monsters: Monster[];
  isBossStage: boolean;
}

export interface BattleLogEntry {
  actor: "player" | "monster";
  action: string;
  damage: number;
  timestamp: string;
}

export interface PlayerStats {
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  level: number;
  xp: number;
  skills: PlayerSkill[];
}

export interface PlayerSkill {
  id: string;
  name: string;
  description: string;
  damage: number;
  cooldown: number;
  language: string;
}

// ── Config Types ─────────────────────────────────────────────

export interface PlanConfig {
  id: SubscriptionPlan;
  name: string;
  price: number;
  priceLabel: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface RPGStageConfig {
  stage: number;
  name: string;
  color: string;
  levelRange: [number, number];
  description: string;
}

export interface TrackConfig {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  difficulty: SkillLevel;
  estimatedHours: number;
  sortOrder: number;
  modules: ModuleConfig[];
}

export interface ModuleConfig {
  slug: string;
  title: string;
  description: string;
  sortOrder: number;
  lessons: LessonConfig[];
}

export interface LessonConfig {
  slug: string;
  title: string;
  type: LessonType;
  estimatedMinutes: number;
  isPremium: boolean;
}

export interface BadgeDefinition {
  slug: string;
  title: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  condition: string;
  xpBonus: number;
  rarity: BadgeRarity;
}

export interface SiteConfig {
  name: string;
  description: string;
  slogan: string;
  url: string;
  ogImage: string;
  links: {
    github: string;
    discord: string;
  };
}
