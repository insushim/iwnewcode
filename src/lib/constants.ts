import { BadgeCategory, BadgeRarity, SubscriptionPlan } from "@/types";
import type { BadgeDefinition, PlanConfig, RPGStageConfig } from "@/types";

// ── App Basics ───────────────────────────────────────────────

export const APP_NAME = "CodeVerse";
export const APP_DESCRIPTION = "코딩 교육의 우주를 탐험하세요";
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// ── Theme Colors ─────────────────────────────────────────────

export const COLORS = {
  background: "#0F0F23",
  primary: "#7C3AED",
  secondary: "#06B6D4",
  accent: "#F59E0B",
  success: "#10B981",
} as const;

// ── XP & Level System ────────────────────────────────────────

/**
 * 레벨 계산 공식: level = floor(sqrt(totalXP / 100)) + 1
 */
export function calculateLevel(totalXp: number): number {
  return Math.floor(Math.sqrt(totalXp / 100)) + 1;
}

/**
 * 해당 레벨에 도달하기 위해 필요한 총 XP
 */
export function xpForLevel(level: number): number {
  return (level - 1) * (level - 1) * 100;
}

/**
 * 다음 레벨까지 필요한 XP
 */
export function xpForNextLevel(currentLevel: number): number {
  return currentLevel * currentLevel * 100;
}

/**
 * 현재 레벨 내 진행률 (0~1)
 */
export function levelProgress(totalXp: number): number {
  const level = calculateLevel(totalXp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForNextLevel(level);
  return (totalXp - currentLevelXp) / (nextLevelXp - currentLevelXp);
}

export const MAX_LEVEL = 100;

// ── Free Tier Limits ─────────────────────────────────────────

export const MAX_FREE_AI_CHATS = 5;

// ── Plan Limits ──────────────────────────────────────────────

export const PLAN_LIMITS = {
  free: {
    aiCallsPerDay: 5,
    challengesPerDay: 1,
    maxProjects: 3,
    codeExecutionSeconds: 10,
    storageGB: 1,
  },
  pro: {
    aiCallsPerDay: Infinity,
    challengesPerDay: Infinity,
    maxProjects: Infinity,
    codeExecutionSeconds: 30,
    storageGB: 10,
  },
  team: {
    aiCallsPerDay: Infinity,
    challengesPerDay: Infinity,
    maxProjects: Infinity,
    codeExecutionSeconds: 60,
    storageGB: 50,
    teamMembers: 50,
    teamAnalytics: true,
  },
} as const;

export type PlanType = keyof typeof PLAN_LIMITS;

// ── Plans ────────────────────────────────────────────────────

export const PLANS: PlanConfig[] = [
  {
    id: SubscriptionPlan.Free,
    name: "Free",
    price: 0,
    priceLabel: "무료",
    description: "코딩의 첫걸음을 무료로 시작하세요.",
    features: [
      "기본 트랙 전체 수강",
      "일일 코딩 챌린지 참여",
      "AI 튜터 하루 5회 질문",
      "커뮤니티 프로젝트 열람",
      "기본 배지 수집",
      "학습 진도 추적",
    ],
    highlighted: false,
    cta: "무료로 시작하기",
  },
  {
    id: SubscriptionPlan.Pro,
    name: "Pro",
    price: 9900,
    priceLabel: "₩9,900/월",
    description: "프리미엄 콘텐츠와 무제한 AI 튜터로 빠르게 성장하세요.",
    features: [
      "모든 트랙 & 프리미엄 레슨 수강",
      "AI 튜터 무제한 질문",
      "RPG 배틀 모드 잠금 해제",
      "프로젝트 코드 리뷰 (월 5회)",
      "수료 인증서 발급",
      "전용 배지 & 칭호",
      "광고 없는 학습 환경",
      "우선 기술 지원",
    ],
    highlighted: true,
    cta: "Pro 시작하기",
  },
  {
    id: SubscriptionPlan.Team,
    name: "Team",
    price: 29900,
    priceLabel: "₩29,900/월",
    description: "팀 전체의 코딩 역량을 체계적으로 성장시키세요.",
    features: [
      "Pro 플랜의 모든 기능 포함",
      "팀 대시보드 & 관리자 패널",
      "팀원 학습 진도 분석 리포트",
      "팀 전용 학습 트랙 커스터마이징",
      "팀 코딩 챌린지 & 리더보드",
      "프로젝트 코드 리뷰 무제한",
      "전용 슬랙/디스코드 채널 지원",
      "기업 맞춤 인보이스 발행",
      "최대 50명 팀원 초대",
      "SSO(Single Sign-On) 지원",
    ],
    highlighted: false,
    cta: "팀 플랜 시작하기",
  },
];

// ── Track Colors & Icons ─────────────────────────────────────

export const TRACK_COLORS: Record<string, string> = {
  seed: "#22c55e",
  sprout: "#84cc16",
  tree: "#3b82f6",
  mountain: "#8b5cf6",
  summit: "#ef4444",
  space: "#f59e0b",
};

export const TRACK_ICONS: Record<string, string> = {
  seed: "🌱",
  sprout: "🌿",
  tree: "🌳",
  mountain: "⛰️",
  summit: "🏔️",
  space: "🚀",
};

// ── RPG Stage Config ─────────────────────────────────────────

export const RPG_STAGES: RPGStageConfig[] = [
  {
    stage: 1,
    name: "초원의 마을",
    color: "#22c55e",
    levelRange: [1, 5],
    description:
      "모험이 시작되는 평화로운 초원 마을입니다. 기초 문법 몬스터들이 돌아다닙니다.",
  },
  {
    stage: 2,
    name: "미스티 숲",
    color: "#3b82f6",
    levelRange: [6, 15],
    description: "안개 낀 숲속에서 조건문과 반복문 몬스터를 만나게 됩니다.",
  },
  {
    stage: 3,
    name: "화염의 동굴",
    color: "#ef4444",
    levelRange: [16, 30],
    description:
      "뜨거운 동굴 깊은 곳에서 함수와 객체지향 보스가 기다리고 있습니다.",
  },
  {
    stage: 4,
    name: "번개의 탑",
    color: "#8b5cf6",
    levelRange: [31, 50],
    description:
      "하늘 높이 솟은 탑에서 알고리즘과 자료구조의 시련이 펼쳐집니다.",
  },
  {
    stage: 5,
    name: "코드의 왕좌",
    color: "#f59e0b",
    levelRange: [51, 100],
    description: "최종 스테이지입니다. 풀스택 개발의 최강 보스를 물리치세요.",
  },
];

// ── Supported Languages ──────────────────────────────────────

export const LANGUAGES = [
  "javascript",
  "typescript",
  "python",
  "rust",
  "go",
  "java",
  "cpp",
  "html",
  "css",
  "sql",
] as const;

export type Language = (typeof LANGUAGES)[number];

// ── XP Rewards ───────────────────────────────────────────────

export const XP_REWARDS = {
  lessonComplete: 50,
  challengeComplete: 100,
  challengeFirstTry: 150,
  dailyLogin: 10,
  streakBonus: 5,
  projectPublish: 200,
  helpOther: 25,
  badgeEarned: 30,
} as const;

// ── Streak Milestones ────────────────────────────────────────

export const STREAK_MILESTONES = [3, 7, 14, 30, 60, 100, 365] as const;

// ── Badge Definitions (50 badges) ────────────────────────────

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  // ── Learning (10) ──
  {
    slug: "first-lesson",
    title: "첫 발자국",
    description: "첫 번째 레슨을 완료했습니다.",
    icon: "👣",
    category: BadgeCategory.Learning,
    condition: "complete_1_lesson",
    xpBonus: 50,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "ten-lessons",
    title: "열 걸음",
    description: "10개의 레슨을 완료했습니다.",
    icon: "🚶",
    category: BadgeCategory.Learning,
    condition: "complete_10_lessons",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "fifty-lessons",
    title: "반백의 학도",
    description: "50개의 레슨을 완료했습니다.",
    icon: "📖",
    category: BadgeCategory.Learning,
    condition: "complete_50_lessons",
    xpBonus: 300,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "hundred-lessons",
    title: "백전백승",
    description: "100개의 레슨을 완료했습니다.",
    icon: "🏅",
    category: BadgeCategory.Learning,
    condition: "complete_100_lessons",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "first-track",
    title: "트랙 마스터",
    description: "첫 번째 트랙을 완주했습니다.",
    icon: "🏁",
    category: BadgeCategory.Learning,
    condition: "complete_1_track",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "three-tracks",
    title: "멀티 러너",
    description: "3개의 트랙을 완주했습니다.",
    icon: "🎯",
    category: BadgeCategory.Learning,
    condition: "complete_3_tracks",
    xpBonus: 1000,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "all-tracks",
    title: "코드버스 정복자",
    description: "모든 트랙을 완주했습니다.",
    icon: "👑",
    category: BadgeCategory.Learning,
    condition: "complete_all_tracks",
    xpBonus: 3000,
    rarity: BadgeRarity.Legendary,
  },
  {
    slug: "first-module",
    title: "모듈 클리어",
    description: "첫 번째 모듈을 완료했습니다.",
    icon: "📦",
    category: BadgeCategory.Learning,
    condition: "complete_1_module",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "speed-learner",
    title: "스피드 러너",
    description: "하루에 10개 이상의 레슨을 완료했습니다.",
    icon: "⚡",
    category: BadgeCategory.Learning,
    condition: "complete_10_lessons_in_day",
    xpBonus: 200,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "night-owl",
    title: "야행성 코더",
    description: "자정 이후에 레슨을 완료했습니다.",
    icon: "🦉",
    category: BadgeCategory.Learning,
    condition: "complete_lesson_after_midnight",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },

  // ── Streak (8) ──
  {
    slug: "streak-3",
    title: "3일 연속",
    description: "3일 연속 학습했습니다.",
    icon: "🔥",
    category: BadgeCategory.Streak,
    condition: "streak_3",
    xpBonus: 50,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "streak-7",
    title: "일주일 불꽃",
    description: "7일 연속 학습했습니다.",
    icon: "🔥",
    category: BadgeCategory.Streak,
    condition: "streak_7",
    xpBonus: 150,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "streak-14",
    title: "2주 마라톤",
    description: "14일 연속 학습했습니다.",
    icon: "🏃",
    category: BadgeCategory.Streak,
    condition: "streak_14",
    xpBonus: 300,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "streak-30",
    title: "한 달의 열정",
    description: "30일 연속 학습했습니다.",
    icon: "💪",
    category: BadgeCategory.Streak,
    condition: "streak_30",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "streak-60",
    title: "60일 전사",
    description: "60일 연속 학습했습니다.",
    icon: "⚔️",
    category: BadgeCategory.Streak,
    condition: "streak_60",
    xpBonus: 1000,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "streak-100",
    title: "100일의 전설",
    description: "100일 연속 학습했습니다.",
    icon: "🌟",
    category: BadgeCategory.Streak,
    condition: "streak_100",
    xpBonus: 2000,
    rarity: BadgeRarity.Legendary,
  },
  {
    slug: "streak-365",
    title: "일 년의 기적",
    description: "365일 연속 학습했습니다. 당신은 진정한 코딩 전사입니다.",
    icon: "🏆",
    category: BadgeCategory.Streak,
    condition: "streak_365",
    xpBonus: 5000,
    rarity: BadgeRarity.Legendary,
  },
  {
    slug: "comeback",
    title: "컴백 히어로",
    description: "7일 이상 쉬었다가 다시 돌아왔습니다.",
    icon: "🦸",
    category: BadgeCategory.Streak,
    condition: "comeback_after_7_days",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },

  // ── Social (8) ──
  {
    slug: "first-project",
    title: "프로젝트 데뷔",
    description: "첫 번째 프로젝트를 공유했습니다.",
    icon: "🎬",
    category: BadgeCategory.Social,
    condition: "share_1_project",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "five-projects",
    title: "다작 개발자",
    description: "5개의 프로젝트를 공유했습니다.",
    icon: "🎨",
    category: BadgeCategory.Social,
    condition: "share_5_projects",
    xpBonus: 300,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "popular-project",
    title: "인기 프로젝트",
    description: "프로젝트가 좋아요 10개를 받았습니다.",
    icon: "❤️",
    category: BadgeCategory.Social,
    condition: "project_10_likes",
    xpBonus: 200,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "viral-project",
    title: "바이럴 프로젝트",
    description: "프로젝트가 좋아요 100개를 받았습니다.",
    icon: "💖",
    category: BadgeCategory.Social,
    condition: "project_100_likes",
    xpBonus: 1000,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "first-comment",
    title: "첫 응원",
    description: "다른 사람의 프로젝트에 첫 댓글을 남겼습니다.",
    icon: "💬",
    category: BadgeCategory.Social,
    condition: "post_1_comment",
    xpBonus: 50,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "helper",
    title: "도움의 손길",
    description: "다른 학습자에게 20개 이상의 댓글로 도움을 줬습니다.",
    icon: "🤝",
    category: BadgeCategory.Social,
    condition: "post_20_comments",
    xpBonus: 300,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "mentor",
    title: "멘토",
    description: "50개 이상의 도움 댓글을 남겼습니다.",
    icon: "🧙",
    category: BadgeCategory.Social,
    condition: "post_50_comments",
    xpBonus: 500,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "first-like",
    title: "첫 좋아요",
    description: "다른 프로젝트에 첫 좋아요를 눌렀습니다.",
    icon: "👍",
    category: BadgeCategory.Social,
    condition: "give_1_like",
    xpBonus: 30,
    rarity: BadgeRarity.Common,
  },

  // ── Challenge (10) ──
  {
    slug: "first-challenge",
    title: "도전자",
    description: "첫 번째 코딩 챌린지를 완료했습니다.",
    icon: "🎮",
    category: BadgeCategory.Challenge,
    condition: "complete_1_challenge",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "ten-challenges",
    title: "챌린지 헌터",
    description: "10개의 챌린지를 완료했습니다.",
    icon: "🎯",
    category: BadgeCategory.Challenge,
    condition: "complete_10_challenges",
    xpBonus: 300,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "fifty-challenges",
    title: "챌린지 마스터",
    description: "50개의 챌린지를 완료했습니다.",
    icon: "🏹",
    category: BadgeCategory.Challenge,
    condition: "complete_50_challenges",
    xpBonus: 800,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "daily-first",
    title: "오늘의 도전",
    description: "첫 번째 일일 챌린지를 완료했습니다.",
    icon: "📅",
    category: BadgeCategory.Challenge,
    condition: "complete_1_daily",
    xpBonus: 50,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "daily-week",
    title: "주간 챌린저",
    description: "일주일 동안 매일 일일 챌린지를 완료했습니다.",
    icon: "📆",
    category: BadgeCategory.Challenge,
    condition: "complete_7_daily_streak",
    xpBonus: 300,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "daily-month",
    title: "월간 챌린저",
    description: "한 달 동안 매일 일일 챌린지를 완료했습니다.",
    icon: "🗓️",
    category: BadgeCategory.Challenge,
    condition: "complete_30_daily_streak",
    xpBonus: 1000,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "perfect-quiz",
    title: "퍼펙트 퀴즈",
    description: "퀴즈에서 만점을 받았습니다.",
    icon: "💯",
    category: BadgeCategory.Challenge,
    condition: "quiz_perfect_score",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "ten-perfect-quizzes",
    title: "퀴즈 천재",
    description: "퀴즈에서 10번 만점을 받았습니다.",
    icon: "🧠",
    category: BadgeCategory.Challenge,
    condition: "quiz_10_perfect_scores",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "hard-challenge",
    title: "어려운 길 선택",
    description: "고급 난이도 챌린지를 완료했습니다.",
    icon: "💎",
    category: BadgeCategory.Challenge,
    condition: "complete_hard_challenge",
    xpBonus: 300,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "expert-challenge",
    title: "전문가의 길",
    description: "전문가 난이도 챌린지를 완료했습니다.",
    icon: "🔮",
    category: BadgeCategory.Challenge,
    condition: "complete_expert_challenge",
    xpBonus: 500,
    rarity: BadgeRarity.Epic,
  },

  // ── Mastery (8) ──
  {
    slug: "level-5",
    title: "견습생",
    description: "레벨 5에 도달했습니다.",
    icon: "⭐",
    category: BadgeCategory.Mastery,
    condition: "reach_level_5",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "level-10",
    title: "숙련자",
    description: "레벨 10에 도달했습니다.",
    icon: "⭐",
    category: BadgeCategory.Mastery,
    condition: "reach_level_10",
    xpBonus: 300,
    rarity: BadgeRarity.Uncommon,
  },
  {
    slug: "level-25",
    title: "장인",
    description: "레벨 25에 도달했습니다.",
    icon: "🌟",
    category: BadgeCategory.Mastery,
    condition: "reach_level_25",
    xpBonus: 800,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "level-50",
    title: "대가",
    description: "레벨 50에 도달했습니다.",
    icon: "✨",
    category: BadgeCategory.Mastery,
    condition: "reach_level_50",
    xpBonus: 2000,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "level-100",
    title: "전설",
    description: "레벨 100에 도달했습니다. 당신은 코드버스의 전설입니다.",
    icon: "🏆",
    category: BadgeCategory.Mastery,
    condition: "reach_level_100",
    xpBonus: 5000,
    rarity: BadgeRarity.Legendary,
  },
  {
    slug: "first-certificate",
    title: "인증 완료",
    description: "첫 번째 수료 인증서를 발급받았습니다.",
    icon: "📜",
    category: BadgeCategory.Mastery,
    condition: "earn_1_certificate",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "xp-1000",
    title: "천의 경험",
    description: "총 1,000 XP를 획득했습니다.",
    icon: "💫",
    category: BadgeCategory.Mastery,
    condition: "earn_1000_xp",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "xp-10000",
    title: "만의 경험",
    description: "총 10,000 XP를 획득했습니다.",
    icon: "🌠",
    category: BadgeCategory.Mastery,
    condition: "earn_10000_xp",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },

  // ── Special (6) ──
  {
    slug: "early-adopter",
    title: "얼리 어답터",
    description: "코드버스 출시 첫 달에 가입했습니다.",
    icon: "🌅",
    category: BadgeCategory.Special,
    condition: "join_first_month",
    xpBonus: 500,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "bug-hunter",
    title: "버그 헌터",
    description: "버그를 발견하고 신고해 주셨습니다.",
    icon: "🐛",
    category: BadgeCategory.Special,
    condition: "report_bug",
    xpBonus: 300,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "first-battle-win",
    title: "첫 승리",
    description: "RPG 배틀에서 처음으로 승리했습니다.",
    icon: "⚔️",
    category: BadgeCategory.Special,
    condition: "win_1_battle",
    xpBonus: 100,
    rarity: BadgeRarity.Common,
  },
  {
    slug: "ten-battles",
    title: "전투 베테랑",
    description: "RPG 배틀에서 10번 승리했습니다.",
    icon: "🛡️",
    category: BadgeCategory.Special,
    condition: "win_10_battles",
    xpBonus: 500,
    rarity: BadgeRarity.Rare,
  },
  {
    slug: "boss-slayer",
    title: "보스 슬레이어",
    description: "스테이지 보스를 처치했습니다.",
    icon: "🐉",
    category: BadgeCategory.Special,
    condition: "defeat_boss",
    xpBonus: 1000,
    rarity: BadgeRarity.Epic,
  },
  {
    slug: "final-boss",
    title: "코드의 왕",
    description: "최종 보스를 물리치고 코드버스를 정복했습니다.",
    icon: "👑",
    category: BadgeCategory.Special,
    condition: "defeat_final_boss",
    xpBonus: 5000,
    rarity: BadgeRarity.Legendary,
  },
];
