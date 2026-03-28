"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sword,
  Lightbulb,
  Heart,
  Zap,
  Star,
  Lock,
  CheckCircle,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center bg-[#0F0F23] text-gray-400">
        에디터 로딩 중...
      </div>
    ),
  },
);

interface Stage {
  id: number;
  name: string;
  emoji: string;
  levelRange: string;
  description: string;
  monsterCount: number;
  completed: boolean;
  unlocked: boolean;
}

const STAGES: Stage[] = [
  {
    id: 0,
    name: "초원의 시작",
    emoji: "\🌿",
    levelRange: "Lv.1~10",
    description: "변수, 조건문, 반복문",
    monsterCount: 5,
    completed: false,
    unlocked: true,
  },
  {
    id: 1,
    name: "수정 동굴",
    emoji: "\🏔\uFE0F",
    levelRange: "Lv.11~25",
    description: "배열, 객체, 디버깅",
    monsterCount: 7,
    completed: false,
    unlocked: false,
  },
  {
    id: 2,
    name: "마법사의 성",
    emoji: "\🏰",
    levelRange: "Lv.26~45",
    description: "DOM, 이벤트, 비동기",
    monsterCount: 8,
    completed: false,
    unlocked: false,
  },
  {
    id: 3,
    name: "화산 지대",
    emoji: "\🌋",
    levelRange: "Lv.46~70",
    description: "자료구조, 알고리즘",
    monsterCount: 10,
    completed: false,
    unlocked: false,
  },
  {
    id: 4,
    name: "우주 공간",
    emoji: "\🌌",
    levelRange: "Lv.71~100",
    description: "풀스택, AI, 시스템설계",
    monsterCount: 12,
    completed: false,
    unlocked: false,
  },
];

export default function RpgPage() {
  const [view, setView] = useState<"stages" | "battle">("stages");
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  // Player stats
  const [playerHp, setPlayerHp] = useState(100);
  const [playerMp, setPlayerMp] = useState(50);
  const [playerXp, setPlayerXp] = useState(0);
  const [playerLevel, setPlayerLevel] = useState(1);

  // Monster stats
  const [monsterHp, setMonsterHp] = useState(50);
  const monsterMaxHp = 50;

  // Battle state
  const [code, setCode] = useState("def add(a, b):\n    # 여기에 코드를 작성하세요\n    pass");
  const [showHint, setShowHint] = useState(false);
  const [battleMessage, setBattleMessage] = useState("");
  const [monsterShaking, setMonsterShaking] = useState(false);
  const [playerShaking, setPlayerShaking] = useState(false);
  const [battleWon, setBattleWon] = useState(false);

  const handleSelectStage = (stage: Stage) => {
    if (!stage.unlocked) return;
    setSelectedStage(stage.id);
    setView("battle");
    // Reset battle state
    setMonsterHp(50);
    setCode("def add(a, b):\n    # 여기에 코드를 작성하세요\n    pass");
    setShowHint(false);
    setBattleMessage("");
    setBattleWon(false);
  };

  const handleAttack = useCallback(() => {
    if (battleWon) return;

    // Simple check: does the code contain "return" and "a" and "b" and "+"
    const hasCorrectAnswer =
      code.includes("return") &&
      code.includes("a") &&
      code.includes("b") &&
      code.includes("+") &&
      code !== "def add(a, b):\n    # 여기에 코드를 작성하세요\n    pass";

    if (hasCorrectAnswer) {
      const damage = 25 + playerLevel * 5;
      const newHp = Math.max(0, monsterHp - damage);
      setMonsterHp(newHp);
      setMonsterShaking(true);
      setTimeout(() => setMonsterShaking(false), 500);
      setBattleMessage(`\u2705 정답! 슬라임에게 ${damage} 데미지!`);

      if (newHp <= 0) {
        setBattleWon(true);
        setPlayerXp((prev) => prev + 30);
        setBattleMessage("\🎉 승리! +30 XP 획득!");
      }
    } else {
      const damage = 15;
      setPlayerHp((prev) => Math.max(0, prev - damage));
      setPlayerShaking(true);
      setTimeout(() => setPlayerShaking(false), 500);
      setBattleMessage(`\u274C 오답! 슬라임의 반격! -${damage} HP`);
    }
  }, [code, monsterHp, playerLevel, battleWon]);

  const handleFlee = () => {
    setView("stages");
    setSelectedStage(null);
  };

  const handleUseHint = () => {
    if (playerMp >= 10) {
      setPlayerMp((prev) => prev - 10);
      setShowHint(true);
    }
  };

  if (view === "stages") {
    return (
      <div className="min-h-screen bg-[#0F0F23] px-4 py-8 text-white">
        <div className="mx-auto max-w-2xl">
          {/* Title */}
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold md:text-4xl">
              \u2694\uFE0F 코딩 RPG
            </h1>
            <p className="mt-2 text-lg text-cyan-400">
              코드로 세계를 구하라!
            </p>
          </div>

          {/* Stage Path */}
          <div className="relative flex flex-col items-center gap-2">
            {STAGES.map((stage, index) => (
              <div key={stage.id} className="flex w-full flex-col items-center">
                {/* Connector line */}
                {index > 0 && (
                  <div
                    className={`h-8 w-0.5 ${
                      stage.unlocked ? "bg-violet-500" : "bg-white/10"
                    }`}
                  />
                )}

                {/* Stage Card */}
                <motion.button
                  whileHover={stage.unlocked ? { scale: 1.02 } : {}}
                  whileTap={stage.unlocked ? { scale: 0.98 } : {}}
                  onClick={() => handleSelectStage(stage)}
                  disabled={!stage.unlocked}
                  className={`w-full max-w-md rounded-xl border p-5 text-left transition-all ${
                    stage.unlocked
                      ? "cursor-pointer border-violet-500/30 bg-gradient-to-r from-[#1a1a3e] to-[#0F0F23] hover:border-violet-500/60 hover:shadow-lg hover:shadow-violet-500/10"
                      : "cursor-not-allowed border-white/5 bg-white/[0.02] opacity-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl ${
                        stage.unlocked
                          ? "bg-violet-500/20"
                          : "bg-white/5"
                      }`}
                    >
                      {stage.unlocked ? stage.emoji : "\🔒"}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white">
                          {stage.emoji} {stage.name}
                        </h3>
                        <span className="text-xs text-gray-400">
                          {stage.levelRange}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-gray-400">
                        {stage.description}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 text-xs text-gray-500">
                        <span>\👾 몬스터 {stage.monsterCount}마리</span>
                        {stage.completed && (
                          <span className="flex items-center gap-1 text-green-400">
                            <CheckCircle className="h-3 w-3" /> 완료
                          </span>
                        )}
                        {!stage.unlocked && (
                          <span className="flex items-center gap-1 text-gray-500">
                            <Lock className="h-3 w-3" /> 잠김
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Battle Screen
  return (
    <div className="min-h-screen bg-[#0F0F23] text-white">
      <div className="mx-auto max-w-5xl p-4">
        {/* Back to stages */}
        <button
          onClick={() => setView("stages")}
          className="mb-4 text-sm text-gray-400 hover:text-white"
        >
          \u2190 스테이지 선택
        </button>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Left: Monster + Player */}
          <div className="space-y-4">
            {/* Monster Display */}
            <motion.div
              animate={monsterShaking ? { x: [-8, 8, -8, 8, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-white/10 bg-gradient-to-b from-[#1a1a3e] to-[#0F0F23] p-6 text-center"
            >
              <div className="mb-2 flex items-center justify-between text-sm text-gray-400">
                <span>슬라임</span>
                <span>Lv.3</span>
              </div>
              {/* HP Bar */}
              <div className="mb-4">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-red-400">HP</span>
                  <span>
                    {monsterHp}/{monsterMaxHp}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-400"
                    animate={{
                      width: `${(monsterHp / monsterMaxHp) * 100}%`,
                    }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
              {/* Monster emoji */}
              <motion.div
                animate={
                  battleWon
                    ? { opacity: 0, scale: 0, rotate: 180 }
                    : { y: [0, -8, 0] }
                }
                transition={
                  battleWon
                    ? { duration: 0.5 }
                    : { duration: 2, repeat: Infinity }
                }
                className="py-6 text-8xl"
              >
                \🐲
              </motion.div>
            </motion.div>

            {/* Player Stats */}
            <motion.div
              animate={playerShaking ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">\🧑\u200D\💻</span>
                  <div>
                    <p className="text-sm font-bold">플레이어</p>
                    <p className="text-xs text-gray-400">Lv.{playerLevel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Star className="h-3.5 w-3.5 text-yellow-400" />
                  <span>{playerXp} XP</span>
                </div>
              </div>

              {/* HP */}
              <div className="mb-2">
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3 text-red-400" /> HP
                  </span>
                  <span>
                    {playerHp}/100
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-red-500"
                    animate={{ width: `${playerHp}%` }}
                  />
                </div>
              </div>

              {/* MP */}
              <div className="mb-2">
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1">
                    <Zap className="h-3 w-3 text-blue-400" /> MP
                  </span>
                  <span>
                    {playerMp}/50
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-blue-500"
                    animate={{ width: `${(playerMp / 50) * 100}%` }}
                  />
                </div>
              </div>

              {/* XP */}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 text-yellow-400" /> XP
                  </span>
                  <span>
                    {playerXp}/100
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-yellow-500"
                    animate={{ width: `${playerXp}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Problem + Editor */}
          <div className="space-y-4">
            {/* Problem */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="mb-1 flex items-center gap-2">
                <Shield className="h-4 w-4 text-cyan-400" />
                <h3 className="font-bold text-cyan-400">문제</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-300">
                두 수를 더하는 함수를 작성하세요.
              </p>
              <p className="mt-2 text-xs text-gray-500">
                예: add(2, 3) → 5
              </p>

              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 rounded-lg bg-violet-500/15 p-3 text-xs text-violet-300"
                >
                  \💡 힌트: return 키워드와 + 연산자를 사용해보세요.
                </motion.div>
              )}
            </div>

            {/* Code Editor */}
            <div className="h-64 overflow-hidden rounded-xl border border-white/10">
              <MonacoEditor
                height="100%"
                language="python"
                theme="vs-dark"
                value={code}
                onChange={(v) => setCode(v || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                  padding: { top: 12 },
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              />
            </div>

            {/* Battle Message */}
            <AnimatePresence>
              {battleMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-lg p-3 text-sm font-medium ${
                    battleMessage.startsWith("\u2705") || battleMessage.startsWith("\🎉")
                      ? "bg-green-500/20 text-green-300"
                      : "bg-red-500/20 text-red-300"
                  }`}
                >
                  {battleMessage}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                onClick={handleUseHint}
                variant="outline"
                className="border-white/10 text-gray-300 hover:bg-white/10"
                disabled={playerMp < 10 || showHint}
              >
                <Lightbulb className="mr-1 h-4 w-4 text-yellow-400" />
                힌트 (MP: 10)
              </Button>
              <Button
                onClick={handleAttack}
                className="flex-1 bg-violet-600 hover:bg-violet-700"
                size="lg"
                disabled={battleWon}
              >
                <Sword className="mr-1 h-4 w-4" />
                공격!
              </Button>
              <Button
                onClick={handleFlee}
                variant="outline"
                className="border-white/10 text-gray-300 hover:bg-white/10"
              >
                \🏃 도망
              </Button>
            </div>

            {battleWon && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-center"
              >
                <p className="text-lg font-bold text-yellow-400">
                  \🏆 전투 승리!
                </p>
                <p className="text-sm text-gray-400">+30 XP 획득</p>
                <Button
                  onClick={() => setView("stages")}
                  className="mt-3 bg-violet-600 hover:bg-violet-700"
                >
                  스테이지로 돌아가기
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
