# CodeVerse 요구사항 문서

## 앱 정보
- **이름:** CodeVerse (코드버스)
- **슬로건:** "코드의 세계를 여행하다"
- **대상:** 코딩 완전 초보 ~ 고급 개발자 ~ 바이브 코더
- **언어:** 한국어 UI, 영어 코드

## 기술 스택
- Next.js 15 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui
- Supabase (PostgreSQL + Auth + Storage), Zustand, Recharts
- Monaco Editor, Sandpack, Claude API, Stripe, Resend
- Framer Motion, Lucide React, Pretendard + JetBrains Mono

## 핵심 기능 (P0)
1. 적응형 학습 시스템 (레벨 테스트 → AI 경로 추천)
2. 브라우저 내장 코드 에디터 (Monaco, Python/JS/HTML/CSS)
3. 6단계 학습 트랙 (씨앗→새싹→나무→산→정상→우주)
4. 인터랙티브 레슨 (개념, 코드따라하기, 빈칸, 자유코딩, 퀴즈, 프로젝트, RPG, 바이브챌린지)
5. 게이미피케이션 (XP, 레벨 1~100, 스트릭, 뱃지 50+, 리더보드, RPG)
6. AI 튜터 (Claude API — 설명, 힌트 3단계, 코드리뷰, 에러해설)

## 추가 기능 (P1)
7. 대시보드 (잔디 히트맵, 레이더 차트, 추천)
8. 프로젝트 갤러리 (공유, 좋아요, 포크)
9. 일일 코딩 챌린지 (Easy/Medium/Hard)
10. 인증서 (SVG, PDF, SNS 공유)

## 타겟 페르소나
- 민지 (16세, 고등학생) — Track 1~2
- 재현 (28세, 직장인 전직) — Track 2~4
- 수진 (35세, 기획자) — Track 1~3, 6
- 현우 (22세, CS 전공생) — Track 5
- 영미 (45세, 교사) — Track 6

## 요금제
- Free: ₩0 (Track 1 + 제한적 접근)
- Pro: ₩9,900/월 (전체 접근)
- Team: ₩29,900/월 (5인, 관리 기능)
