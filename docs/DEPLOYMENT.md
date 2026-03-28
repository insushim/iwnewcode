# CodeVerse 배포 가이드

## 1. Supabase 설정

1. [supabase.com](https://supabase.com)에서 새 프로젝트 생성
2. Settings > API에서 URL, anon key, service role key 복사
3. SQL Editor에서 `supabase/migrations/001_initial_schema.sql` 실행
4. Authentication > Providers에서 Google, GitHub OAuth 설정

## 2. 환경변수 설정

`.env.example`을 `.env.local`로 복사하고 값 입력:

```bash
cp .env.example .env.local
```

필수 키:
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase 대시보드
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase Settings > API
- `ANTHROPIC_API_KEY` — [console.anthropic.com](https://console.anthropic.com)
- `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — [dashboard.stripe.com](https://dashboard.stripe.com)
- `STRIPE_WEBHOOK_SECRET` — Stripe Webhooks 설정 후 생성

## 3. Stripe 설정

1. Stripe 대시보드에서 Products 생성:
   - Pro: ₩9,900/월 (price ID를 환경변수에 입력)
   - Team: ₩29,900/월
2. Webhooks 엔드포인트 등록: `https://your-domain.com/api/webhooks/stripe`
3. 이벤트: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

## 4. 시드 데이터

```bash
npm install -D dotenv tsx
npx tsx scripts/seed.ts
```

## 5. 로컬 개발

```bash
npm install
npm run dev
```

http://localhost:3000 접속

## 6. Vercel 배포

1. GitHub에 push
2. [vercel.com](https://vercel.com)에서 Import
3. Environment Variables에 모든 키 입력
4. Deploy

## 7. 커스텀 도메인

Vercel 대시보드 > Settings > Domains에서 도메인 추가.
DNS에 CNAME 레코드 설정.
