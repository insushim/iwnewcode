"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

interface SkillRadarProps {
  skills?: { subject: string; value: number }[];
}

const defaultSkills = [
  { subject: "HTML/CSS", value: 78 },
  { subject: "JavaScript", value: 65 },
  { subject: "Python", value: 42 },
  { subject: "알고리즘", value: 55 },
  { subject: "Vibe Coding", value: 30 },
];

export function SkillRadar({ skills = defaultSkills }: SkillRadarProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-4"
    >
      <h3 className="mb-2 text-sm font-semibold text-white">스킬 레이더</h3>
      <ResponsiveContainer width="100%" height={250}>
        <RadarChart data={skills} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="rgba(124,58,237,0.2)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#a1a1aa", fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            name="스킬"
            dataKey="value"
            stroke="#7C3AED"
            fill="#7C3AED"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
