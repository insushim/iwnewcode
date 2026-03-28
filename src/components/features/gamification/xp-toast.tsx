"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Zap } from "lucide-react";

interface XpToastProps {
  xp: number;
  visible: boolean;
  onClose?: () => void;
  levelUp?: boolean;
  newLevel?: number;
}

export function XpToast({
  xp,
  visible,
  onClose,
  levelUp = false,
  newLevel = 5,
}: XpToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -60, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onAnimationComplete={(def) => {
            if (def === "exit") return;
            setTimeout(() => onClose?.(), 3000);
          }}
          className="fixed left-1/2 top-6 z-[60] flex -translate-x-1/2 flex-col items-center gap-1 rounded-xl border border-yellow-400/30 bg-[#0F0F23]/95 px-6 py-3 shadow-lg shadow-yellow-400/10 backdrop-blur-sm"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Zap className="h-5 w-5 text-yellow-400" />
            </motion.div>
            <span className="text-lg font-bold text-yellow-400">+{xp} XP!</span>
          </div>
          {levelUp && (
            <motion.p
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sm font-semibold text-[#06B6D4]"
            >
              레벨 업! Lv.{newLevel} 달성!
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
