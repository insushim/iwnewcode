"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface TutorTriggerProps {
  onClick: () => void;
}

export function TutorTrigger({ onClick }: TutorTriggerProps) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#06B6D4] shadow-lg shadow-[#7C3AED]/30 transition-shadow hover:shadow-xl hover:shadow-[#7C3AED]/40"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          "0 0 0 0 rgba(124, 58, 237, 0.4)",
          "0 0 0 12px rgba(124, 58, 237, 0)",
        ],
      }}
      transition={{
        boxShadow: { duration: 2, repeat: Infinity },
      }}
    >
      <Sparkles className="size-6 text-white" />
    </motion.button>
  );
}
