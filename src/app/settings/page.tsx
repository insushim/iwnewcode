"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Code2,
  Bell,
  CreditCard,
  Shield,
  Save,
  Trash2,
  Crown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [displayName, setDisplayName] = useState("코드탐험가");
  const [bio, setBio] = useState("코딩으로 세상을 바꾸고 싶은 학습자입니다.");
  const [avatar, setAvatar] = useState("\u{1F9D1}\u200D\u{1F4BB}");

  const [editorFontSize, setEditorFontSize] = useState(14);
  const [editorTheme, setEditorTheme] = useState("dark");
  const [wordWrap, setWordWrap] = useState(true);

  const [emailNotif, setEmailNotif] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const avatars = [
    "\u{1F9D1}\u200D\u{1F4BB}",
    "\u{1F468}\u200D\u{1F4BB}",
    "\u{1F469}\u200D\u{1F4BB}",
    "\u{1F47E}",
    "\u{1F916}",
    "\u{1F680}",
    "\u{1F525}",
    "\u2B50",
  ];

  return (
    <div className="min-h-screen bg-[#0F0F23] px-4 py-8 text-white md:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-2xl font-bold">설정</h1>

        <div className="space-y-6">
          {/* 프로필 설정 */}
          <Section icon={User} title="프로필 설정">
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  아바타
                </label>
                <div className="flex gap-2">
                  {avatars.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAvatar(a)}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all ${
                        avatar === a
                          ? "bg-violet-500/20 ring-2 ring-violet-500"
                          : "bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-400">
                  표시 이름
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-400">
                  자기소개
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>
            </div>
          </Section>

          {/* 에디터 설정 */}
          <Section icon={Code2} title="에디터 설정">
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm text-gray-400">
                  글꼴 크기: {editorFontSize}px
                </label>
                <input
                  type="range"
                  min={10}
                  max={24}
                  value={editorFontSize}
                  onChange={(e) => setEditorFontSize(Number(e.target.value))}
                  className="w-full accent-violet-500"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>10px</span>
                  <span>24px</span>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm text-gray-400">테마</label>
                <select
                  value={editorTheme}
                  onChange={(e) => setEditorTheme(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-violet-500"
                >
                  <option value="dark" className="bg-[#0F0F23]">
                    다크
                  </option>
                  <option value="light" className="bg-[#0F0F23]">
                    라이트
                  </option>
                  <option value="high-contrast" className="bg-[#0F0F23]">
                    고대비
                  </option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-400">자동 줄 바꿈</label>
                <Toggle checked={wordWrap} onChange={setWordWrap} />
              </div>
            </div>
          </Section>

          {/* 알림 설정 */}
          <Section icon={Bell} title="알림 설정">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white">이메일 알림</p>
                  <p className="text-xs text-gray-500">
                    새로운 챌린지, 업데이트 소식 수신
                  </p>
                </div>
                <Toggle checked={emailNotif} onChange={setEmailNotif} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-white">일일 학습 리마인더</p>
                  <p className="text-xs text-gray-500">
                    매일 학습 시간을 알려드립니다
                  </p>
                </div>
                <Toggle checked={dailyReminder} onChange={setDailyReminder} />
              </div>
            </div>
          </Section>

          {/* 구독 관리 */}
          <Section icon={CreditCard} title="구독 관리">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">
                      무료 플랜
                    </span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-gray-400">
                      현재
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500">
                    기본 기능 이용 가능
                  </p>
                </div>
                <Button
                  size="sm"
                  className="gap-1 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700"
                >
                  <Crown className="h-3.5 w-3.5" /> 업그레이드
                </Button>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
              <div className="rounded-lg bg-white/[0.03] p-3">
                <p className="text-gray-500">일일 문제</p>
                <p className="text-white">3개 / 무제한</p>
              </div>
              <div className="rounded-lg bg-white/[0.03] p-3">
                <p className="text-gray-500">AI 힌트</p>
                <p className="text-white">5회 / 무제한</p>
              </div>
            </div>
          </Section>

          {/* 계정 */}
          <Section icon={Shield} title="계정">
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full border-white/10 text-gray-300 hover:bg-white/5"
              >
                비밀번호 변경
              </Button>

              {!showDeleteConfirm ? (
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="mr-2 h-4 w-4" /> 계정 삭제
                </Button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="rounded-lg border border-red-500/30 bg-red-500/10 p-4"
                >
                  <p className="mb-3 text-sm text-red-300">
                    정말 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowDeleteConfirm(false)}
                      className="border-white/10 text-gray-400"
                    >
                      취소
                    </Button>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700">
                      삭제 확인
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </Section>
        </div>

        {/* Save Button */}
        <div className="mt-8">
          <Button
            onClick={handleSave}
            className="w-full bg-violet-600 hover:bg-violet-700"
            size="lg"
          >
            <Save className="mr-2 h-4 w-4" />
            {saved ? "저장 완료!" : "변경사항 저장"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <Icon className="h-5 w-5 text-violet-400" />
        {title}
      </h2>
      {children}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        checked ? "bg-violet-600" : "bg-white/10"
      }`}
    >
      <motion.div
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
        animate={{ left: checked ? 22 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}
