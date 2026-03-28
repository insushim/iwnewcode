import { create } from "zustand";
import type { Badge } from "@/types";

const XP_PER_LEVEL = 500;

interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  recentBadge: Badge | null;
  showXpToast: boolean;
  xpGained: number;

  addXp: (amount: number) => void;
  checkLevelUp: () => boolean;
  dismissXpToast: () => void;
  setStreak: (streak: number) => void;
  setRecentBadge: (badge: Badge | null) => void;
  initialize: (xp: number, level: number, streak: number) => void;
}

export const useGamificationStore = create<GamificationState>((set, get) => ({
  xp: 0,
  level: 1,
  streak: 0,
  recentBadge: null,
  showXpToast: false,
  xpGained: 0,

  addXp: (amount) => {
    const { xp, level } = get();
    const newXp = xp + amount;
    const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
    set({
      xp: newXp,
      xpGained: amount,
      showXpToast: true,
      level: Math.max(level, newLevel),
    });
  },

  checkLevelUp: () => {
    const { xp, level } = get();
    const expectedLevel = Math.floor(xp / XP_PER_LEVEL) + 1;
    if (expectedLevel > level) {
      set({ level: expectedLevel });
      return true;
    }
    return false;
  },

  dismissXpToast: () => set({ showXpToast: false, xpGained: 0 }),

  setStreak: (streak) => set({ streak }),

  setRecentBadge: (badge) => set({ recentBadge: badge }),

  initialize: (xp, level, streak) => set({ xp, level, streak }),
}));
