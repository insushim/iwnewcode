// =============================================================================
// CodeVerse Seed Data: Tracks 4-6
// 산 — 백엔드 & 풀스택 | 정상 — 알고리즘 & CS | 우주 — 바이브 코딩
// =============================================================================

export const tracks4to6 = [
  {
    id: "track-4",
    title: "산 — 백엔드 & 풀스택",
    slug: "mountain",
    description: "서버, 데이터베이스, 인증, 풀스택 개발의 세계로 올라가세요!",
    icon: "⛰️",
    color: "#F59E0B",
    difficulty: "advanced",
    order: 4,
    estimated_hours: 40,
    is_published: true,
  },
  {
    id: "track-5",
    title: "정상 — 알고리즘 & CS",
    slug: "summit",
    description: "자료구조와 알고리즘으로 코딩의 정상에 도달하세요!",
    icon: "🏔️",
    color: "#EF4444",
    difficulty: "expert",
    order: 5,
    estimated_hours: 50,
    is_published: true,
  },
  {
    id: "track-6",
    title: "우주 — 바이브 코딩",
    slug: "space",
    description: "AI와 함께 코딩하는 새로운 시대, 바이브 코딩의 우주로!",
    icon: "🚀",
    color: "#EC4899",
    difficulty: "vibe",
    order: 6,
    estimated_hours: 25,
    is_published: true,
  },
];

// =============================================================================
// MODULES
// =============================================================================

export const modules4to6 = [
  // ---- Track 4: 산 — 백엔드 & 풀스택 ----
  {
    id: "module-4-1",
    track_id: "track-4",
    title: "Node.js 기초",
    slug: "nodejs-basics",
    description: "서버 사이드 JavaScript의 기본을 배웁니다.",
    order: 1,
    estimated_minutes: 90,
  },
  {
    id: "module-4-2",
    track_id: "track-4",
    title: "데이터베이스",
    slug: "database",
    description: "SQL, 테이블 설계, Supabase, ORM을 배웁니다.",
    order: 2,
    estimated_minutes: 120,
  },
  {
    id: "module-4-3",
    track_id: "track-4",
    title: "인증과 보안",
    slug: "auth-security",
    description: "인증, 인가, 보안의 핵심을 배웁니다.",
    order: 3,
    estimated_minutes: 90,
  },
  {
    id: "module-4-4",
    track_id: "track-4",
    title: "풀스택 통합",
    slug: "fullstack",
    description: "Next.js로 프론트엔드와 백엔드를 통합합니다.",
    order: 4,
    estimated_minutes: 120,
  },
  // ---- Track 5: 정상 — 알고리즘 & CS ----
  {
    id: "module-5-1",
    track_id: "track-5",
    title: "자료구조",
    slug: "data-structures",
    description: "핵심 자료구조를 이해하고 구현합니다.",
    order: 1,
    estimated_minutes: 120,
  },
  {
    id: "module-5-2",
    track_id: "track-5",
    title: "알고리즘 기초",
    slug: "algo-basics",
    description: "Big O, 정렬, 탐색, 재귀를 배웁니다.",
    order: 2,
    estimated_minutes: 120,
  },
  {
    id: "module-5-3",
    track_id: "track-5",
    title: "알고리즘 심화",
    slug: "algo-advanced",
    description: "DP, 그래프 탐색, 고급 알고리즘을 배웁니다.",
    order: 3,
    estimated_minutes: 120,
  },
  {
    id: "module-5-4",
    track_id: "track-5",
    title: "코딩 테스트 실전",
    slug: "coding-test",
    description: "코딩 테스트를 준비하고 실전 연습합니다.",
    order: 4,
    estimated_minutes: 90,
  },
  // ---- Track 6: 우주 — 바이브 코딩 ----
  {
    id: "module-6-1",
    track_id: "track-6",
    title: "AI 시대의 코딩",
    slug: "ai-coding",
    description: "바이브 코딩과 AI 도구의 세계를 소개합니다.",
    order: 1,
    estimated_minutes: 60,
  },
  {
    id: "module-6-2",
    track_id: "track-6",
    title: "프롬프트 작성법",
    slug: "prompt-writing",
    description: "AI에게 효과적으로 요청하는 방법을 배웁니다.",
    order: 2,
    estimated_minutes: 90,
  },
  {
    id: "module-6-3",
    track_id: "track-6",
    title: "Claude Code 마스터",
    slug: "claude-code",
    description: "Claude Code를 활용한 개발 워크플로우를 마스터합니다.",
    order: 3,
    estimated_minutes: 90,
  },
  {
    id: "module-6-4",
    track_id: "track-6",
    title: "실전 바이브 코딩",
    slug: "vibe-practice",
    description: "AI와 함께 실제 프로젝트를 만듭니다.",
    order: 4,
    estimated_minutes: 120,
  },
];

// =============================================================================
// LESSONS
// =============================================================================

export const lessons4to6 = [
  // =========================================================================
  // TRACK 4, MODULE 4-1: Node.js 기초
  // =========================================================================
  {
    id: "lesson-4-1-1",
    module_id: "module-4-1",
    title: "서버란 무엇인가?",
    slug: "what-is-server",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 5,
    xp_reward: 15,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🖥️ 서버란 무엇인가?

여러분이 카페에서 커피를 주문한다고 상상해보세요. ☕

- **여러분** = 클라이언트 (요청하는 사람)
- **바리스타** = 서버 (요청을 처리하는 사람)
- **메뉴판** = API (소통하는 방법)

웹에서도 똑같습니다! 브라우저(클라이언트)가 서버에게 "이 페이지 보여줘!"라고 요청하면, 서버가 HTML/데이터를 돌려줍니다.`,
        },
        {
          type: "text",
          content: `## 🔄 클라이언트-서버 모델

\`\`\`
[브라우저] ---HTTP 요청---> [서버]
[브라우저] <--HTTP 응답---- [서버]
\`\`\`

**핵심 개념:**
- **HTTP**: 웹에서 소통하는 언어 (GET, POST, PUT, DELETE)
- **요청(Request)**: 클라이언트가 서버에 보내는 메시지
- **응답(Response)**: 서버가 클라이언트에 보내는 메시지
- **포트**: 서버의 문 번호 (예: 3000, 8080)

마치 아파트에서 각 호수(포트)마다 다른 서비스가 있는 것처럼요! 🏢`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Node.js로 간단한 서버 만들기",
          code: `const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('안녕하세요! 첫 번째 서버입니다! 🎉');
});

server.listen(3000, () => {
  console.log('서버가 http://localhost:3000 에서 실행 중!');
});`,
        },
        {
          type: "quiz",
          question:
            "HTTP 요청에서 데이터를 서버에 보낼 때 주로 사용하는 메서드는?",
          options: ["GET", "POST", "DELETE", "HEAD"],
          correct_index: 1,
          explanation:
            "POST 메서드는 서버에 데이터를 전송할 때 사용합니다. GET은 데이터를 가져올 때, DELETE는 삭제할 때 사용해요.",
        },
      ],
    },
  },
  {
    id: "lesson-4-1-2",
    module_id: "module-4-1",
    title: "Node.js와 npm",
    slug: "nodejs-and-npm",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 10,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📦 Node.js와 npm

**Node.js**는 브라우저 밖에서 JavaScript를 실행할 수 있게 해주는 런타임입니다.

마치 물고기(JavaScript)가 어항(브라우저)을 벗어나 바다(서버)에서도 살 수 있게 된 것! 🐟🌊

**npm**(Node Package Manager)은 레고 블록 가게 같아요:
- 다른 개발자들이 만든 코드 블록(패키지)을 가져다 쓸 수 있습니다
- \`package.json\`은 프로젝트의 설명서이자 재료 목록입니다`,
        },
        {
          type: "text",
          content: `## 🛠️ 핵심 npm 명령어

| 명령어 | 설명 | 비유 |
|--------|------|------|
| \`npm init\` | 프로젝트 시작 | 새 레시피북 만들기 📖 |
| \`npm install express\` | 패키지 설치 | 재료 사오기 🛒 |
| \`npm run dev\` | 스크립트 실행 | 요리 시작! 👨‍🍳 |
| \`npm uninstall\` | 패키지 제거 | 재료 반품 |

> 💡 **node_modules** 폴더는 설치한 패키지가 저장되는 곳입니다. Git에 올리지 마세요! (.gitignore에 추가)`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "package.json 예시와 첫 스크립트",
          code: `// package.json
{
  "name": "my-first-server",
  "version": "1.0.0",
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}

// 터미널에서:
// npm init -y          → package.json 생성
// npm install express  → Express 설치
// npm run dev          → 개발 서버 시작`,
        },
        {
          type: "quiz",
          question: "node_modules 폴더를 Git에 올리지 않는 이유는?",
          options: [
            "보안 때문에",
            "용량이 크고 package.json으로 재설치 가능해서",
            "Node.js가 금지해서",
            "npm이 자동으로 막아서",
          ],
          correct_index: 1,
          explanation:
            "node_modules는 매우 크지만, package.json만 있으면 npm install로 언제든 재설치할 수 있어요. 그래서 .gitignore에 추가합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-4-1-3",
    module_id: "module-4-1",
    title: "Express.js로 API 만들기",
    slug: "express-api",
    type: "code_along",
    language: "javascript",
    order: 3,
    estimated_minutes: 20,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🚂 Express.js로 API 만들기

Express.js는 Node.js의 **프레임워크**입니다. 순수 Node.js가 밀가루라면, Express는 케이크 믹스예요! 🎂

훨씬 쉽고 빠르게 서버를 만들 수 있습니다.

**API(Application Programming Interface)**란?
- 프로그램끼리 소통하는 창구
- 레스토랑의 웨이터처럼, 주방(서버)과 손님(클라이언트) 사이를 연결해줍니다 🍽️`,
        },
        {
          type: "text",
          content: `## 📋 Express의 핵심 개념

1. **라우팅**: URL과 HTTP 메서드에 따라 다른 처리
2. **미들웨어**: 요청과 응답 사이에서 작동하는 함수 (보안검색대 같은 것! 🛂)
3. **req/res**: 요청 객체와 응답 객체

\`\`\`
GET  /users     → 사용자 목록 조회
POST /users     → 새 사용자 생성
GET  /users/:id → 특정 사용자 조회
PUT  /users/:id → 사용자 정보 수정
DELETE /users/:id → 사용자 삭제
\`\`\``,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Express.js 기본 API 서버",
          code: `const express = require('express');
const app = express();

app.use(express.json()); // JSON 파싱 미들웨어

let todos = [
  { id: 1, text: '코딩 배우기', done: false },
  { id: 2, text: 'Express 마스터', done: false },
];

// GET: 모든 할 일 조회
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST: 새 할 일 추가
app.post('/api/todos', (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    text: req.body.text,
    done: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// DELETE: 할 일 삭제
app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.listen(3000, () => {
  console.log('Todo API 서버 실행 중: http://localhost:3000');
});`,
        },
        {
          type: "quiz",
          question: "Express에서 req.params.id는 어떤 라우트에서 사용될까요?",
          options: [
            "app.get('/api/todos', ...)",
            "app.get('/api/todos/:id', ...)",
            "app.post('/api/todos', ...)",
            "app.use(express.json())",
          ],
          correct_index: 1,
          explanation:
            "':id'처럼 콜론으로 시작하는 부분이 URL 파라미터이며, req.params.id로 접근합니다.",
        },
        {
          type: "challenge",
          title: "PUT 엔드포인트 추가하기",
          description:
            "할 일의 완료 상태를 토글하는 PUT 엔드포인트를 만드세요.",
          starter_code: `const express = require('express');
const app = express();
app.use(express.json());

let todos = [
  { id: 1, text: '코딩 배우기', done: false },
  { id: 2, text: 'Express 마스터', done: false },
];

// TODO: PUT /api/todos/:id 엔드포인트를 만드세요
// - req.params.id로 해당 할 일을 찾고
// - done 상태를 토글(true↔false)하고
// - 수정된 할 일을 JSON으로 응답하세요
// - 못 찾으면 404 응답

app.listen(3000);
module.exports = app;`,
          solution_code: `const express = require('express');
const app = express();
app.use(express.json());

let todos = [
  { id: 1, text: '코딩 배우기', done: false },
  { id: 2, text: 'Express 마스터', done: false },
];

app.put('/api/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: '할 일을 찾을 수 없습니다' });
  }
  todo.done = !todo.done;
  res.json(todo);
});

app.listen(3000);
module.exports = app;`,
          test_cases: [
            {
              input: "PUT /api/todos/1",
              expected_output:
                '{ "id": 1, "text": "코딩 배우기", "done": true }',
            },
            { input: "PUT /api/todos/999", expected_output: "404 status code" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-4-1-4",
    module_id: "module-4-1",
    title: "REST API 설계",
    slug: "rest-api-design",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 15,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🏗️ REST API 설계

REST(Representational State Transfer)는 API를 설계하는 **규칙**입니다.

마치 도로 교통법규처럼, 모든 개발자가 같은 규칙을 따르면 혼란이 줄어들어요! 🚦

**REST의 핵심 원칙:**
1. **자원(Resource) 중심**: URL은 명사로 (동사 ❌)
2. **HTTP 메서드로 행위 표현**: GET=조회, POST=생성, PUT=수정, DELETE=삭제
3. **상태 없음(Stateless)**: 각 요청은 독립적`,
        },
        {
          type: "text",
          content: `## ✅ 좋은 API vs ❌ 나쁜 API

| 좋은 예 ✅ | 나쁜 예 ❌ | 이유 |
|-----------|-----------|------|
| \`GET /users\` | \`GET /getUsers\` | URL에 동사 불필요 |
| \`POST /posts\` | \`GET /createPost\` | 메서드가 행위를 나타냄 |
| \`GET /users/1/posts\` | \`GET /getUserPosts?id=1\` | 관계를 URL로 표현 |
| \`DELETE /users/1\` | \`POST /deleteUser\` | DELETE 메서드 사용 |

**HTTP 상태 코드도 중요합니다:**
- 200: 성공 ✅
- 201: 생성 성공 🆕
- 400: 잘못된 요청 🚫
- 404: 찾을 수 없음 🔍
- 500: 서버 에러 💥`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "RESTful API 설계 예시 - 블로그",
          code: `const express = require('express');
const app = express();
app.use(express.json());

// RESTful 라우트 설계
// Resource: posts (게시글)

// GET    /api/posts          → 게시글 목록
// GET    /api/posts/:id      → 게시글 상세
// POST   /api/posts          → 게시글 작성
// PUT    /api/posts/:id      → 게시글 수정
// DELETE /api/posts/:id      → 게시글 삭제
// GET    /api/posts/:id/comments → 댓글 목록 (중첩 리소스)

app.get('/api/posts', (req, res) => {
  const { page = 1, limit = 10, sort = 'createdAt' } = req.query;
  // 페이지네이션과 정렬 적용
  res.json({
    data: [],
    meta: { page: Number(page), limit: Number(limit), total: 0 }
  });
});

app.post('/api/posts', (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: '제목과 본문은 필수입니다' });
  }
  const newPost = { id: Date.now(), title, body, createdAt: new Date() };
  res.status(201).json(newPost);
});`,
        },
        {
          type: "quiz",
          question:
            "RESTful API에서 사용자의 게시글 목록을 가져오는 올바른 URL은?",
          options: [
            "GET /getUserPosts/1",
            "POST /users/1/getPosts",
            "GET /users/1/posts",
            "GET /posts?action=getByUser&id=1",
          ],
          correct_index: 2,
          explanation:
            "REST에서는 리소스 간의 관계를 URL 경로로 표현합니다. /users/1/posts는 '사용자 1의 게시글'이라는 의미가 명확합니다.",
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 4, MODULE 4-2: 데이터베이스
  // =========================================================================
  {
    id: "lesson-4-2-1",
    module_id: "module-4-2",
    title: "SQL 기초",
    slug: "sql-basics",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🗃️ SQL 기초

**데이터베이스**는 데이터를 체계적으로 저장하는 곳입니다. 엑셀 스프레드시트의 프로 버전이라고 생각하세요! 📊

**SQL(Structured Query Language)**은 데이터베이스와 대화하는 언어입니다.

마치 도서관 사서에게 "프로그래밍 책 중에서 2024년 이후 출간된 것만 보여주세요"라고 말하는 것처럼요! 📚`,
        },
        {
          type: "text",
          content: `## 📝 SQL 핵심 명령어 (CRUD)

| 작업 | SQL 명령어 | 비유 |
|------|-----------|------|
| **C**reate | \`INSERT INTO\` | 새 책 등록 📖 |
| **R**ead | \`SELECT\` | 책 검색 🔍 |
| **U**pdate | \`UPDATE\` | 정보 수정 ✏️ |
| **D**elete | \`DELETE\` | 책 폐기 🗑️ |

> 💡 SQL은 대소문자 구분이 없지만, 관례적으로 키워드는 대문자로 씁니다.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "SQL CRUD 예시",
          code: `-- 테이블 생성
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  age INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- CREATE: 데이터 삽입
INSERT INTO users (name, email, age)
VALUES ('홍길동', 'hong@example.com', 25);

-- READ: 데이터 조회
SELECT * FROM users WHERE age >= 20;
SELECT name, email FROM users ORDER BY created_at DESC LIMIT 10;

-- UPDATE: 데이터 수정
UPDATE users SET age = 26 WHERE email = 'hong@example.com';

-- DELETE: 데이터 삭제
DELETE FROM users WHERE id = 1;

-- 조건 결합
SELECT * FROM users
WHERE age BETWEEN 20 AND 30
AND name LIKE '홍%'
ORDER BY name ASC;`,
        },
        {
          type: "quiz",
          question: "이름이 '김'으로 시작하는 사용자를 찾는 SQL은?",
          options: [
            "SELECT * FROM users WHERE name = '김%'",
            "SELECT * FROM users WHERE name LIKE '김%'",
            "SELECT * FROM users WHERE name STARTS '김'",
            "SELECT * FROM users WHERE name CONTAINS '김'",
          ],
          correct_index: 1,
          explanation:
            "LIKE 연산자와 '%' 와일드카드를 사용합니다. '김%'은 '김'으로 시작하는 모든 문자열을 의미합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-4-2-2",
    module_id: "module-4-2",
    title: "테이블 설계",
    slug: "table-design",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🏗️ 테이블 설계

좋은 데이터베이스 설계는 깔끔한 방 정리와 같습니다! 🧹

**잘못된 설계** = 모든 옷을 한 서랍에 (찾기 어렵고 엉망)
**좋은 설계** = 종류별 서랍 분리 (상의, 하의, 양말 각각)

**관계형 DB의 핵심:**
- **테이블** = 엑셀 시트 하나
- **컬럼** = 시트의 열 (이름, 나이, 이메일...)
- **로우** = 시트의 행 (실제 데이터 하나)
- **기본키(PK)** = 주민등록번호처럼 고유한 식별자`,
        },
        {
          type: "text",
          content: `## 🔗 테이블 관계

| 관계 | 예시 | 설명 |
|------|------|------|
| **1:1** | 사용자 ↔ 프로필 | 하나에 하나 |
| **1:N** | 작성자 ↔ 게시글 | 하나에 여러 개 |
| **N:M** | 학생 ↔ 수업 | 여러 개 대 여러 개 |

**외래키(FK)**: 다른 테이블의 PK를 참조하는 키. 테이블 사이의 다리 🌉

> 💡 **정규화**: 중복 데이터를 줄이기 위해 테이블을 나누는 과정. 하지만 너무 많이 나누면 JOIN이 복잡해져요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "블로그 DB 설계 예시",
          code: `-- 사용자 테이블
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 게시글 테이블 (1:N - 사용자 한 명이 여러 게시글)
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  body TEXT NOT NULL,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 태그 테이블
CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL
);

-- N:M 관계 → 중간 테이블 필요!
CREATE TABLE post_tags (
  post_id INT REFERENCES posts(id) ON DELETE CASCADE,
  tag_id INT REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- JOIN으로 관계 데이터 조회
SELECT p.title, u.username, t.name AS tag
FROM posts p
JOIN users u ON p.user_id = u.id
JOIN post_tags pt ON p.id = pt.post_id
JOIN tags t ON pt.tag_id = t.id
WHERE u.username = 'hong';`,
        },
        {
          type: "quiz",
          question: "학생과 수업의 관계(N:M)를 DB로 표현할 때 필요한 것은?",
          options: [
            "학생 테이블에 수업 컬럼 추가",
            "수업 테이블에 학생 컬럼 추가",
            "중간 테이블(student_courses) 생성",
            "하나의 테이블에 모두 저장",
          ],
          correct_index: 2,
          explanation:
            "N:M 관계는 중간 테이블을 만들어 양쪽의 외래키를 저장합니다. student_courses(student_id, course_id) 형태로요.",
        },
      ],
    },
  },
  {
    id: "lesson-4-2-3",
    module_id: "module-4-2",
    title: "Supabase 시작하기",
    slug: "supabase-intro",
    type: "code_along",
    language: "javascript",
    order: 3,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🟢 Supabase 시작하기

**Supabase**는 "오픈소스 Firebase"로, PostgreSQL 데이터베이스를 쉽게 사용할 수 있게 해줍니다.

마치 자동차를 직접 조립하는 대신, 완성된 자동차를 렌트하는 것! 🚗

**Supabase가 제공하는 것:**
- 🗃️ PostgreSQL 데이터베이스
- 🔐 인증 (Auth)
- 📁 파일 저장 (Storage)
- ⚡ 실시간 구독 (Realtime)
- 🌐 자동 REST API`,
        },
        {
          type: "text",
          content: `## 🚀 Supabase 설정 순서

1. [supabase.com](https://supabase.com)에서 프로젝트 생성
2. 프로젝트 URL과 anon key 복사
3. \`npm install @supabase/supabase-js\`
4. 클라이언트 초기화
5. CRUD 작업 시작!

> ⚠️ **중요**: anon key는 공개 가능하지만, service_role key는 절대 노출하면 안 됩니다! 서버에서만 사용하세요.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Supabase CRUD 작업",
          code: `import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://your-project.supabase.co',
  'your-anon-key'
);

// CREATE
const { data: newPost, error: createError } = await supabase
  .from('posts')
  .insert({ title: '첫 게시글', body: '안녕하세요!', user_id: 1 })
  .select()
  .single();

// READ (목록)
const { data: posts } = await supabase
  .from('posts')
  .select('*, users(username)')
  .order('created_at', { ascending: false })
  .limit(10);

// READ (단건)
const { data: post } = await supabase
  .from('posts')
  .select('*')
  .eq('id', 1)
  .single();

// UPDATE
const { data: updated } = await supabase
  .from('posts')
  .update({ title: '수정된 제목' })
  .eq('id', 1)
  .select()
  .single();

// DELETE
const { error: deleteError } = await supabase
  .from('posts')
  .delete()
  .eq('id', 1);`,
        },
        {
          type: "quiz",
          question:
            "Supabase에서 게시글을 최신순으로 10개 가져오는 코드로 올바른 것은?",
          options: [
            "supabase.from('posts').select('*').sort('date').take(10)",
            "supabase.from('posts').select('*').order('created_at', { ascending: false }).limit(10)",
            "supabase.query('SELECT * FROM posts LIMIT 10')",
            "supabase.get('posts', { limit: 10, sort: 'desc' })",
          ],
          correct_index: 1,
          explanation:
            "Supabase JS 클라이언트는 메서드 체이닝으로 쿼리를 구성합니다. order()로 정렬하고 limit()으로 개수를 제한합니다.",
        },
        {
          type: "challenge",
          title: "Supabase로 할 일 CRUD 만들기",
          description:
            "Supabase 클라이언트를 사용해서 할 일 목록의 CRUD 함수를 완성하세요.",
          starter_code: `import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// TODO: 할 일 목록 조회 (완료되지 않은 것만, 생성일 순)
async function getTodos() {
  // 여기에 코드를 작성하세요
}

// TODO: 새 할 일 추가
async function addTodo(text) {
  // 여기에 코드를 작성하세요
}

// TODO: 할 일 완료 처리
async function completeTodo(id) {
  // 여기에 코드를 작성하세요
}

module.exports = { getTodos, addTodo, completeTodo };`,
          solution_code: `import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function getTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .eq('done', false)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data;
}

async function addTodo(text) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ text, done: false })
    .select()
    .single();
  if (error) throw error;
  return data;
}

async function completeTodo(id) {
  const { data, error } = await supabase
    .from('todos')
    .update({ done: true })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

module.exports = { getTodos, addTodo, completeTodo };`,
          test_cases: [
            { input: "getTodos()", expected_output: "미완료 할 일 배열 반환" },
            {
              input: "addTodo('새 할 일')",
              expected_output: "{ text: '새 할 일', done: false }",
            },
            {
              input: "completeTodo(1)",
              expected_output: "{ id: 1, done: true }",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-4-2-4",
    module_id: "module-4-2",
    title: "ORM과 Prisma",
    slug: "orm-prisma",
    type: "code_along",
    language: "javascript",
    order: 4,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔮 ORM과 Prisma

**ORM(Object-Relational Mapping)**은 SQL 대신 JavaScript 코드로 DB를 다루는 도구입니다.

비유하면:
- **SQL** = 외국어로 직접 대화 🗣️
- **ORM** = 통역사를 통해 대화 🤝

**Prisma**는 TypeScript/JavaScript에서 가장 인기 있는 ORM입니다!
- 타입 안전성 (자동완성 지원!)
- 직관적인 스키마 정의
- 자동 마이그레이션`,
        },
        {
          type: "text",
          content: `## 📦 Prisma 워크플로우

1. \`npx prisma init\` → 설정 파일 생성
2. \`schema.prisma\`에서 모델 정의
3. \`npx prisma migrate dev\` → DB에 반영
4. \`npx prisma generate\` → 클라이언트 생성
5. 코드에서 사용!

> 💡 Prisma Studio(\`npx prisma studio\`)로 DB 데이터를 GUI로 볼 수 있어요! 마치 phpMyAdmin의 현대판 🖥️`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Prisma 스키마와 CRUD",
          code: `// prisma/schema.prisma
// datasource db {
//   provider = "postgresql"
//   url      = env("DATABASE_URL")
// }
//
// model User {
//   id    Int     @id @default(autoincrement())
//   email String  @unique
//   name  String?
//   posts Post[]
// }
//
// model Post {
//   id        Int      @id @default(autoincrement())
//   title     String
//   body      String
//   published Boolean  @default(false)
//   author    User     @relation(fields: [authorId], references: [id])
//   authorId  Int
//   createdAt DateTime @default(now())
// }

// app.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// CREATE
const user = await prisma.user.create({
  data: { email: 'hong@example.com', name: '홍길동' }
});

// READ with relation
const posts = await prisma.post.findMany({
  where: { published: true },
  include: { author: true },
  orderBy: { createdAt: 'desc' },
  take: 10,
});

// UPDATE
const updated = await prisma.post.update({
  where: { id: 1 },
  data: { published: true },
});

// DELETE
await prisma.post.delete({ where: { id: 1 } });`,
        },
        {
          type: "quiz",
          question: "Prisma에서 게시글과 작성자 정보를 함께 가져오려면?",
          options: [
            "prisma.post.findMany({ join: 'author' })",
            "prisma.post.findMany({ include: { author: true } })",
            "prisma.post.findMany({ with: ['author'] })",
            "prisma.post.findMany({ relations: { author: true } })",
          ],
          correct_index: 1,
          explanation:
            "Prisma에서 관계 데이터를 함께 가져오려면 include 옵션을 사용합니다.",
        },
        {
          type: "challenge",
          title: "Prisma CRUD 함수 만들기",
          description: "Prisma를 사용해서 게시글 CRUD 함수를 완성하세요.",
          starter_code: `const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// TODO: 게시글 목록 (작성자 포함, 발행된 것만, 최신순 10개)
async function getPublishedPosts() {
  // 여기에 코드를 작성하세요
}

// TODO: 게시글 작성
async function createPost(title, body, authorId) {
  // 여기에 코드를 작성하세요
}

module.exports = { getPublishedPosts, createPost };`,
          solution_code: `const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function getPublishedPosts() {
  return prisma.post.findMany({
    where: { published: true },
    include: { author: true },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });
}

async function createPost(title, body, authorId) {
  return prisma.post.create({
    data: { title, body, authorId },
  });
}

module.exports = { getPublishedPosts, createPost };`,
          test_cases: [
            {
              input: "getPublishedPosts()",
              expected_output: "발행된 게시글 배열 (작성자 포함)",
            },
            {
              input: "createPost('제목', '내용', 1)",
              expected_output: "새 게시글 객체",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-4-2-5",
    module_id: "module-4-2",
    title: "게시판 API 프로젝트",
    slug: "board-api-project",
    type: "project",
    language: "javascript",
    order: 5,
    estimated_minutes: 30,
    xp_reward: 50,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎯 게시판 API 프로젝트

지금까지 배운 것을 모아서 **게시판 REST API**를 만들어봅시다! 🏗️

**기능 요구사항:**
- 게시글 CRUD (생성, 조회, 수정, 삭제)
- 페이지네이션 지원
- 에러 핸들링

이건 실제 백엔드 개발자가 매일 하는 일이에요! 💪`,
        },
        {
          type: "text",
          content: `## 📋 API 스펙

| 엔드포인트 | 메서드 | 설명 |
|-----------|--------|------|
| \`/api/posts\` | GET | 게시글 목록 (page, limit 쿼리) |
| \`/api/posts/:id\` | GET | 게시글 상세 |
| \`/api/posts\` | POST | 게시글 작성 |
| \`/api/posts/:id\` | PUT | 게시글 수정 |
| \`/api/posts/:id\` | DELETE | 게시글 삭제 |

> 🎯 완성하면 Postman이나 Thunder Client로 테스트해보세요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "게시판 API 구조",
          code: `const express = require('express');
const app = express();
app.use(express.json());

let posts = [];
let nextId = 1;

// 게시글 목록 (페이지네이션)
app.get('/api/posts', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  const paginatedPosts = posts.slice(start, start + limit);

  res.json({
    data: paginatedPosts,
    meta: {
      page,
      limit,
      total: posts.length,
      totalPages: Math.ceil(posts.length / limit)
    }
  });
});

// 게시글 상세
app.get('/api/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: '게시글을 찾을 수 없습니다' });
  res.json(post);
});

app.listen(3000, () => console.log('게시판 API: http://localhost:3000'));`,
        },
        {
          type: "quiz",
          question:
            "페이지 2, 한 페이지에 10개씩 보여줄 때 배열의 시작 인덱스는?",
          options: ["0", "10", "20", "9"],
          correct_index: 1,
          explanation:
            "(page - 1) * limit = (2 - 1) * 10 = 10. 두 번째 페이지는 인덱스 10부터 시작합니다.",
        },
        {
          type: "challenge",
          title: "게시판 API 완성하기",
          description: "POST, PUT, DELETE 엔드포인트를 완성하세요.",
          starter_code: `const express = require('express');
const app = express();
app.use(express.json());

let posts = [];
let nextId = 1;

app.get('/api/posts', (req, res) => {
  res.json({ data: posts });
});

// TODO: POST /api/posts - 게시글 작성
// body에서 title, body, author를 받아서 새 게시글 생성
// title이 없으면 400 에러

// TODO: PUT /api/posts/:id - 게시글 수정
// 해당 id의 게시글을 찾아서 title, body 수정
// 못 찾으면 404

// TODO: DELETE /api/posts/:id - 게시글 삭제
// 해당 id의 게시글 삭제
// 못 찾으면 404

app.listen(3000);
module.exports = app;`,
          solution_code: `const express = require('express');
const app = express();
app.use(express.json());

let posts = [];
let nextId = 1;

app.get('/api/posts', (req, res) => {
  res.json({ data: posts });
});

app.post('/api/posts', (req, res) => {
  const { title, body, author } = req.body;
  if (!title) return res.status(400).json({ error: '제목은 필수입니다' });
  const post = { id: nextId++, title, body: body || '', author: author || '익명', createdAt: new Date() };
  posts.push(post);
  res.status(201).json(post);
});

app.put('/api/posts/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ error: '게시글을 찾을 수 없습니다' });
  if (req.body.title) post.title = req.body.title;
  if (req.body.body) post.body = req.body.body;
  res.json(post);
});

app.delete('/api/posts/:id', (req, res) => {
  const index = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: '게시글을 찾을 수 없습니다' });
  posts.splice(index, 1);
  res.status(204).send();
});

app.listen(3000);
module.exports = app;`,
          test_cases: [
            {
              input: "POST /api/posts {title:'테스트'}",
              expected_output: "201, 새 게시글 객체",
            },
            {
              input: "POST /api/posts {}",
              expected_output: "400, 에러 메시지",
            },
            {
              input: "PUT /api/posts/1 {title:'수정'}",
              expected_output: "수정된 게시글",
            },
            { input: "DELETE /api/posts/1", expected_output: "204 No Content" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 4, MODULE 4-3: 인증과 보안
  // =========================================================================
  {
    id: "lesson-4-3-1",
    module_id: "module-4-3",
    title: "인증 vs 인가",
    slug: "auth-vs-authz",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔐 인증(Authentication) vs 인가(Authorization)

이 두 가지는 자주 헷갈리지만, 완전히 다른 개념입니다!

**인증(Authentication)** = "너 누구야?" 🪪
- 클럽 입구에서 신분증 확인하는 것
- 로그인 과정이 바로 인증!

**인가(Authorization)** = "너 이거 할 수 있어?" 🚪
- VIP 구역에 들어갈 수 있는지 확인하는 것
- 관리자만 접근 가능한 페이지 등`,
        },
        {
          type: "text",
          content: `## 🔄 인증 → 인가 흐름

\`\`\`
1. 사용자가 로그인 (인증) ✅
2. 서버가 토큰/세션 발급 🎫
3. 사용자가 요청마다 토큰 제출 📤
4. 서버가 토큰 확인 (인증 재확인) ✅
5. 권한 확인 (인가) → 허용/거부 🚦
\`\`\`

| | 인증 (AuthN) | 인가 (AuthZ) |
|---|---|---|
| 질문 | 누구인가? | 뭘 할 수 있나? |
| 시점 | 먼저 | 나중에 |
| 예시 | 로그인 | 관리자 전용 |
| 실패 시 | 401 Unauthorized | 403 Forbidden |`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Express 미들웨어로 인증/인가 구현",
          code: `const express = require('express');
const app = express();

// 인증 미들웨어 - "너 누구야?"
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: '로그인이 필요합니다' });
  }
  try {
    const user = verifyToken(token); // JWT 검증
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: '유효하지 않은 토큰입니다' });
  }
}

// 인가 미들웨어 - "너 이거 할 수 있어?"
function authorize(roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: '권한이 없습니다' });
    }
    next();
  };
}

// 사용 예시
app.get('/api/profile', authenticate, (req, res) => {
  res.json(req.user); // 로그인한 사용자만
});

app.delete('/api/users/:id', authenticate, authorize(['admin']), (req, res) => {
  res.json({ message: '사용자 삭제됨' }); // 관리자만
});`,
        },
        {
          type: "quiz",
          question:
            "로그인한 일반 사용자가 관리자 전용 페이지에 접근하면 어떤 상태 코드가 반환되어야 할까요?",
          options: [
            "401 Unauthorized",
            "403 Forbidden",
            "404 Not Found",
            "400 Bad Request",
          ],
          correct_index: 1,
          explanation:
            "인증은 통과했지만(로그인 됨), 인가에 실패한 경우(관리자가 아님) 403 Forbidden을 반환합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-4-3-2",
    module_id: "module-4-3",
    title: "JWT와 세션",
    slug: "jwt-sessions",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎫 JWT와 세션

인증 상태를 유지하는 두 가지 방법을 비교해봅시다!

**세션(Session) 방식** = 놀이공원 도장 🎪
- 서버가 "이 사람 입장했음"을 기억 (서버에 저장)
- 쿠키에 세션 ID만 저장
- 서버 메모리/DB 필요

**JWT(JSON Web Token)** = 놀이공원 팔찌 🎟️
- 토큰 자체에 정보가 담겨있음 (클라이언트에 저장)
- 서버가 기억할 필요 없음 (서명만 검증)
- Stateless!`,
        },
        {
          type: "text",
          content: `## ⚖️ JWT vs 세션 비교

| | JWT | 세션 |
|---|---|---|
| 저장 위치 | 클라이언트 | 서버 |
| 확장성 | 높음 (서버 간 공유 쉬움) | 낮음 (세션 공유 필요) |
| 보안 | 탈취 시 만료까지 유효 | 서버에서 즉시 무효화 가능 |
| 크기 | 큼 (정보 포함) | 작음 (ID만) |
| 적합한 경우 | API, 모바일, MSA | 전통적 웹앱 |

> 💡 JWT는 **Header.Payload.Signature** 세 부분으로 구성됩니다. Base64로 인코딩되지만 암호화되지 않아요! 비밀번호를 넣지 마세요! ⚠️`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "JWT 인증 구현",
          code: `const jwt = require('jsonwebtoken');
const express = require('express');
const app = express();
app.use(express.json());

const SECRET = process.env.JWT_SECRET || 'super-secret-key';

// 로그인 → JWT 발급
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // DB에서 사용자 확인 (예시)
  const user = { id: 1, email, role: 'user' };

  // JWT 생성 (payload, secret, options)
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    SECRET,
    { expiresIn: '24h' }
  );

  res.json({ token, user: { id: user.id, email: user.email } });
});

// 보호된 라우트
app.get('/api/me', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: '토큰 없음' });

  try {
    const decoded = jwt.verify(token, SECRET);
    res.json({ userId: decoded.userId, role: decoded.role });
  } catch (err) {
    res.status(401).json({ error: '유효하지 않은 토큰' });
  }
});

app.listen(3000);`,
        },
        {
          type: "quiz",
          question: "JWT에 절대 포함하면 안 되는 것은?",
          options: ["사용자 ID", "사용자 역할(role)", "비밀번호", "만료 시간"],
          correct_index: 2,
          explanation:
            "JWT의 payload는 Base64로 인코딩될 뿐 암호화되지 않으므로 누구나 내용을 볼 수 있습니다. 비밀번호 같은 민감 정보는 절대 넣으면 안 됩니다!",
        },
      ],
    },
  },
  {
    id: "lesson-4-3-3",
    module_id: "module-4-3",
    title: "OAuth 소셜 로그인",
    slug: "oauth-social-login",
    type: "concept",
    language: "javascript",
    order: 3,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🌐 OAuth 소셜 로그인

"구글로 로그인", "카카오로 로그인" — 이게 바로 OAuth입니다!

**비유**: 호텔에 체크인할 때 여권을 보여주는 것 🛂
- 여러분(사용자)이 호텔(우리 앱)에 도착
- "여권(Google 계정) 보여주세요"
- Google이 "이 사람 맞아요" 확인
- 호텔이 룸키(토큰) 발급

**장점:**
- 비밀번호 관리 불필요 👍
- 사용자 편의성 높음
- 대형 서비스의 보안 활용`,
        },
        {
          type: "text",
          content: `## 🔄 OAuth 2.0 흐름

\`\`\`
1. 사용자 → "Google로 로그인" 클릭
2. 앱 → Google 인증 페이지로 리다이렉트
3. 사용자 → Google에서 "허용" 클릭
4. Google → 우리 앱으로 authorization code 전달
5. 앱(서버) → code를 Google에 보내서 access token 교환
6. 앱(서버) → access token으로 사용자 정보 요청
7. 앱 → 사용자 정보로 회원가입/로그인 처리
\`\`\`

> ⚠️ **access token**은 서버에서만 교환하세요! 클라이언트에서 하면 client_secret이 노출됩니다.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Supabase로 소셜 로그인 구현",
          code: `import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Google 로그인
async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: 'http://localhost:3000/auth/callback'
    }
  });
  // data.url로 리다이렉트
  return data;
}

// GitHub 로그인
async function signInWithGitHub() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
  });
  return data;
}

// 현재 사용자 확인
async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

// 로그아웃
async function signOut() {
  await supabase.auth.signOut();
}

// 인증 상태 변경 감지
supabase.auth.onAuthStateChange((event, session) => {
  console.log('Auth event:', event);
  console.log('Session:', session);
});`,
        },
        {
          type: "quiz",
          question:
            "OAuth에서 authorization code를 access token으로 교환하는 곳은?",
          options: [
            "브라우저(클라이언트)",
            "서버(백엔드)",
            "Google 서버",
            "아무 데서나",
          ],
          correct_index: 1,
          explanation:
            "code를 token으로 교환할 때 client_secret이 필요하므로 반드시 서버에서 처리해야 합니다. 클라이언트에서 하면 비밀키가 노출됩니다.",
        },
      ],
    },
  },
  {
    id: "lesson-4-3-4",
    module_id: "module-4-3",
    title: "보안 기초: XSS, CSRF, SQL Injection",
    slug: "security-basics",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🛡️ 웹 보안 기초

웹 개발자라면 반드시 알아야 하는 3대 보안 위협!

**1. XSS (Cross-Site Scripting)** 💉
- 악성 스크립트를 웹페이지에 삽입
- 비유: 게시판에 폭탄 편지를 넣어두는 것 💣
- 예: 댓글에 \`<script>alert('해킹!')</script>\` 삽입

**2. CSRF (Cross-Site Request Forgery)** 🎭
- 사용자가 모르게 요청을 보내게 만듦
- 비유: 다른 사람이 내 도장을 몰래 찍는 것
- 예: 이메일의 이미지가 사실 송금 요청

**3. SQL Injection** 💀
- SQL 쿼리를 조작해서 DB를 탈취
- 비유: 비밀번호 입력란에 마스터키를 넣는 것 🔑`,
        },
        {
          type: "text",
          content: `## 🔒 방어 방법

| 공격 | 방어법 |
|------|--------|
| XSS | 입력값 이스케이프, CSP 헤더, sanitize |
| CSRF | CSRF 토큰, SameSite 쿠키, Origin 확인 |
| SQL Injection | Prepared Statement, ORM 사용, 입력 검증 |

> 💡 **가장 중요한 원칙**: 사용자 입력을 절대 신뢰하지 마세요! (Never trust user input)

추가 보안 팁:
- 비밀번호는 반드시 **해시**(bcrypt)로 저장 🔐
- HTTPS 사용 필수 🌐
- 환경변수로 시크릿 관리 (.env) 📁`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "보안 취약점과 방어 코드",
          code: `// ❌ SQL Injection 취약 코드
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;
// 만약 email = "'; DROP TABLE users; --" 이면? 💀

// ✅ Prepared Statement (안전)
const { rows } = await pool.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
);

// ❌ XSS 취약 코드
element.innerHTML = userComment; // 사용자 입력 그대로!

// ✅ XSS 방어 (이스케이프)
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
element.textContent = userComment; // textContent는 안전!

// ✅ 비밀번호 해싱
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 12);
const isMatch = await bcrypt.compare(inputPassword, hashedPassword);

// ✅ helmet으로 보안 헤더 설정
const helmet = require('helmet');
app.use(helmet());`,
        },
        {
          type: "quiz",
          question: "SQL Injection을 방어하는 가장 효과적인 방법은?",
          options: [
            "사용자 입력에서 특수문자 제거",
            "Prepared Statement(매개변수화 쿼리) 사용",
            "SQL 쿼리를 암호화",
            "데이터베이스 비밀번호를 자주 변경",
          ],
          correct_index: 1,
          explanation:
            "Prepared Statement는 SQL 구조와 데이터를 분리하여 입력값이 쿼리의 일부로 해석되는 것을 원천 차단합니다.",
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 4, MODULE 4-4: 풀스택 통합
  // =========================================================================
  {
    id: "lesson-4-4-1",
    module_id: "module-4-4",
    title: "Next.js App Router",
    slug: "nextjs-app-router",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# ⚡ Next.js App Router

**Next.js**는 React의 풀스택 프레임워크입니다. React가 엔진이라면, Next.js는 완성된 자동차! 🏎️

**App Router**는 Next.js 13+의 새로운 라우팅 시스템입니다.

폴더 구조가 곧 URL 구조!
\`\`\`
app/
├── page.tsx          → /
├── about/
│   └── page.tsx      → /about
├── blog/
│   ├── page.tsx      → /blog
│   └── [slug]/
│       └── page.tsx  → /blog/hello-world
└── layout.tsx        → 전체 레이아웃
\`\`\``,
        },
        {
          type: "text",
          content: `## 🗂️ 특수 파일들

| 파일 | 역할 | 비유 |
|------|------|------|
| \`page.tsx\` | 해당 경로의 페이지 | 방의 가구 🛋️ |
| \`layout.tsx\` | 공유 레이아웃 | 건물의 벽과 천장 🏠 |
| \`loading.tsx\` | 로딩 UI | "잠시만요~" 표지판 ⏳ |
| \`error.tsx\` | 에러 UI | 비상구 🚪 |
| \`not-found.tsx\` | 404 페이지 | "여긴 없어요" 🤷 |

> 💡 App Router의 핵심: **서버 컴포넌트가 기본**입니다. 클라이언트 기능이 필요할 때만 'use client'를 씁니다.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Next.js App Router 기본 구조",
          code: `// app/layout.tsx - 루트 레이아웃
export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <nav>
          <a href="/">홈</a>
          <a href="/blog">블로그</a>
        </nav>
        <main>{children}</main>
        <footer>© 2024 My App</footer>
      </body>
    </html>
  );
}

// app/page.tsx - 홈페이지
export default function Home() {
  return <h1>환영합니다! 🎉</h1>;
}

// app/blog/page.tsx - 블로그 목록 (서버 컴포넌트)
async function getPosts() {
  const res = await fetch('https://api.example.com/posts', {
    cache: 'no-store' // 항상 최신 데이터
  });
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts(); // 서버에서 데이터 페칭!
  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>
          <a href={\`/blog/\${post.slug}\`}>{post.title}</a>
        </li>
      ))}
    </ul>
  );
}

// app/blog/[slug]/page.tsx - 동적 라우트
export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);
  return <article><h1>{post.title}</h1><p>{post.body}</p></article>;
}`,
        },
        {
          type: "quiz",
          question:
            "Next.js App Router에서 /products/123 경로를 처리하는 파일은?",
          options: [
            "app/products/123/page.tsx",
            "app/products/[id]/page.tsx",
            "app/products/page.tsx?id=123",
            "pages/products/[id].tsx",
          ],
          correct_index: 1,
          explanation:
            "대괄호 [id]는 동적 라우트 세그먼트입니다. URL의 123이 params.id로 전달됩니다.",
        },
      ],
    },
  },
  {
    id: "lesson-4-4-2",
    module_id: "module-4-4",
    title: "서버 vs 클라이언트 컴포넌트",
    slug: "server-vs-client",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🖥️ 서버 vs 클라이언트 컴포넌트

Next.js App Router에서 가장 중요한 개념!

**서버 컴포넌트** (기본값) 🏭
- 서버에서 렌더링되고 HTML만 클라이언트에 전송
- 비유: 레스토랑에서 요리해서 완성된 음식 배달 🍲
- DB 직접 접근 가능, 번들 크기 작음

**클라이언트 컴포넌트** ('use client') 🎮
- 브라우저에서 실행되는 인터랙티브 컴포넌트
- 비유: 밀키트 배달 — 집에서 직접 조리 🥘
- useState, useEffect, onClick 등 사용 가능`,
        },
        {
          type: "text",
          content: `## 📋 언제 뭘 쓸까?

| 필요한 기능 | 서버 | 클라이언트 |
|------------|------|-----------|
| DB/API에서 데이터 가져오기 | ✅ | ❌ (API 라우트 필요) |
| 서버 리소스 접근 | ✅ | ❌ |
| onClick, onChange | ❌ | ✅ |
| useState, useEffect | ❌ | ✅ |
| 브라우저 API (localStorage) | ❌ | ✅ |

> 🎯 **원칙**: 서버 컴포넌트를 기본으로, 인터랙션이 필요한 최소 단위만 클라이언트로!

\`\`\`
Page (서버) → Layout (서버) → Header (클라이언트: 메뉴 토글)
                              → Content (서버: DB 데이터)
                              → LikeButton (클라이언트: 클릭)
\`\`\``,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "서버/클라이언트 컴포넌트 조합",
          code: `// app/posts/page.tsx (서버 컴포넌트 - 기본!)
import { createClient } from '@/lib/supabase/server';
import LikeButton from './LikeButton';

export default async function PostsPage() {
  const supabase = createClient();
  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div>
      <h1>게시글 목록</h1>
      {posts?.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
          {/* 클라이언트 컴포넌트는 서버 컴포넌트 안에서 사용 가능 */}
          <LikeButton postId={post.id} initialLikes={post.likes} />
        </article>
      ))}
    </div>
  );
}

// app/posts/LikeButton.tsx (클라이언트 컴포넌트)
'use client';

import { useState } from 'react';

export default function LikeButton({ postId, initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);

  async function handleLike() {
    setLikes(prev => prev + 1);
    await fetch(\`/api/posts/\${postId}/like\`, { method: 'POST' });
  }

  return (
    <button onClick={handleLike}>
      ❤️ {likes}
    </button>
  );
}`,
        },
        {
          type: "quiz",
          question: "'use client' 지시어는 어디에 작성해야 하나요?",
          options: [
            "파일의 아무 곳에나",
            "컴포넌트 함수 안에",
            "파일의 최상단 (import 위)",
            "export 바로 위",
          ],
          correct_index: 2,
          explanation:
            "'use client'는 파일의 최상단에 작성해야 합니다. 이 파일과 이 파일이 import하는 모든 모듈이 클라이언트 번들에 포함됩니다.",
        },
      ],
    },
  },
  {
    id: "lesson-4-4-3",
    module_id: "module-4-4",
    title: "API Routes와 Server Actions",
    slug: "api-routes-server-actions",
    type: "code_along",
    language: "javascript",
    order: 3,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔌 API Routes와 Server Actions

Next.js에서 백엔드 API를 만드는 두 가지 방법!

**1. API Routes (Route Handlers)** 📡
- \`app/api/*/route.ts\` 파일로 REST API 생성
- 외부 서비스 연동, 웹훅 등에 적합
- Express의 라우트와 비슷

**2. Server Actions** ⚡
- 서버에서 실행되는 함수를 클라이언트에서 직접 호출
- form 처리, 데이터 변경에 적합
- 마치 서버 함수를 직접 부르는 마법! 🪄`,
        },
        {
          type: "text",
          content: `## 🤔 언제 뭘 쓸까?

| | API Routes | Server Actions |
|---|---|---|
| 외부 API 연동 | ✅ | ❌ |
| 웹훅 수신 | ✅ | ❌ |
| form 제출 | 가능 | ✅ 추천 |
| 데이터 변경(CRUD) | 가능 | ✅ 추천 |
| Progressive Enhancement | ❌ | ✅ (JS 없이도 동작) |

> 💡 Server Actions는 form의 action에 직접 연결할 수 있어서, JavaScript가 로드되기 전에도 form이 작동합니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "API Routes와 Server Actions 예시",
          code: `// ===== API Route =====
// app/api/posts/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request) {
  const supabase = createClient();
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');

  const { data: posts } = await supabase
    .from('posts')
    .select('*')
    .range((page - 1) * 10, page * 10 - 1);

  return NextResponse.json(posts);
}

export async function POST(request) {
  const body = await request.json();
  const supabase = createClient();

  const { data, error } = await supabase
    .from('posts')
    .insert(body)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json(data, { status: 201 });
}

// ===== Server Action =====
// app/posts/actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createPost(formData) {
  const supabase = createClient();
  const title = formData.get('title');
  const body = formData.get('body');

  await supabase.from('posts').insert({ title, body });
  revalidatePath('/posts'); // 캐시 갱신
}

// app/posts/NewPostForm.tsx
// 'use client' 없이도 사용 가능!
import { createPost } from './actions';

export default function NewPostForm() {
  return (
    <form action={createPost}>
      <input name="title" placeholder="제목" required />
      <textarea name="body" placeholder="내용" required />
      <button type="submit">게시글 작성</button>
    </form>
  );
}`,
        },
        {
          type: "quiz",
          question: "Server Actions의 장점이 아닌 것은?",
          options: [
            "JavaScript 없이도 form이 동작한다",
            "서버 함수를 직접 호출할 수 있다",
            "외부 웹훅을 수신할 수 있다",
            "자동으로 캐시를 갱신할 수 있다",
          ],
          correct_index: 2,
          explanation:
            "외부 웹훅 수신은 API Routes의 역할입니다. Server Actions는 사용자 인터랙션(form 제출 등)에 의해 트리거됩니다.",
        },
        {
          type: "challenge",
          title: "Server Action으로 할 일 추가",
          description:
            "Server Action을 사용해서 할 일을 추가하는 함수를 만드세요.",
          starter_code: `'use server';

import { revalidatePath } from 'next/cache';

// TODO: addTodo Server Action을 만드세요
// 1. formData에서 'text' 필드를 가져오기
// 2. text가 비어있으면 에러 반환
// 3. todos 테이블에 insert
// 4. '/todos' 경로 캐시 갱신
export async function addTodo(formData) {
  // 여기에 코드를 작성하세요
}`,
          solution_code: `'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function addTodo(formData) {
  const text = formData.get('text');
  if (!text || typeof text !== 'string' || text.trim() === '') {
    return { error: '할 일을 입력해주세요' };
  }

  const supabase = createClient();
  const { error } = await supabase
    .from('todos')
    .insert({ text: text.trim(), done: false });

  if (error) {
    return { error: '추가에 실패했습니다' };
  }

  revalidatePath('/todos');
  return { success: true };
}`,
          test_cases: [
            {
              input: "formData with text='공부하기'",
              expected_output: "{ success: true }",
            },
            {
              input: "formData with text=''",
              expected_output: "{ error: '할 일을 입력해주세요' }",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-4-4-4",
    module_id: "module-4-4",
    title: "배포하기 (Vercel)",
    slug: "deploy-vercel",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 15,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🚀 Vercel에 배포하기

**Vercel**은 Next.js를 만든 회사의 호스팅 플랫폼입니다. Next.js의 친정집! 🏠

**배포 과정 (3단계):**
1. GitHub에 코드 푸시 📤
2. Vercel에서 GitHub 연결 🔗
3. 자동 배포 완료! ✅

정말 이게 끝입니다. 마치 마법처럼요! ✨`,
        },
        {
          type: "text",
          content: `## ⚙️ 배포 전 체크리스트

| 항목 | 설명 |
|------|------|
| 환경변수 | Vercel 대시보드에서 설정 🔑 |
| 빌드 테스트 | \`npm run build\` 로컬에서 확인 |
| TypeScript 에러 | 빌드 시 체크됨 ⚠️ |
| 이미지 최적화 | next/image 사용 권장 📸 |
| 도메인 연결 | Vercel에서 커스텀 도메인 설정 🌐 |

> 💡 **Preview Deployment**: PR을 올리면 자동으로 미리보기 URL이 생깁니다! 팀원들이 리뷰하기 좋아요.

> ⚠️ **주의**: 환경변수(DB URL, API 키 등)는 반드시 Vercel 대시보드에서 설정하세요. 코드에 하드코딩 금지! 🚫`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "배포 설정과 환경변수",
          code: `// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
};

module.exports = nextConfig;

// .env.local (로컬 개발용 - Git에 올리지 않음!)
// NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
// NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
// SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

// 환경변수 사용
// NEXT_PUBLIC_ 접두사 = 클라이언트에서도 사용 가능
// 접두사 없음 = 서버에서만 사용 가능 (안전!)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // 서버 전용

// vercel.json (선택사항)
{
  "buildCommand": "npm run build",
  "framework": "nextjs",
  "regions": ["icn1"] // 서울 리전
}`,
        },
        {
          type: "quiz",
          question: "Next.js에서 NEXT_PUBLIC_ 접두사가 붙은 환경변수의 특징은?",
          options: [
            "서버에서만 접근 가능하다",
            "클라이언트(브라우저)에서도 접근 가능하다",
            "빌드 시에만 사용된다",
            "Vercel에서만 작동한다",
          ],
          correct_index: 1,
          explanation:
            "NEXT_PUBLIC_ 접두사가 붙은 환경변수는 클라이언트 번들에 포함되어 브라우저에서도 접근할 수 있습니다. 그래서 비밀키는 이 접두사를 쓰면 안 됩니다!",
        },
      ],
    },
  },
  {
    id: "lesson-4-4-5",
    module_id: "module-4-4",
    title: "풀스택 CRUD 앱 프로젝트",
    slug: "fullstack-crud-project",
    type: "project",
    language: "javascript",
    order: 5,
    estimated_minutes: 40,
    xp_reward: 60,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎯 풀스택 CRUD 앱 프로젝트

지금까지 배운 모든 것을 합쳐서 **풀스택 메모 앱**을 만듭니다! 📝

**기술 스택:**
- Frontend: Next.js App Router + React
- Backend: Server Actions + API Routes
- Database: Supabase (PostgreSQL)
- Deploy: Vercel

이것이 바로 현대 풀스택 개발의 표준 스택입니다! 💪`,
        },
        {
          type: "text",
          content: `## 📋 기능 요구사항

1. ✍️ 메모 작성 (Server Action + form)
2. 📖 메모 목록 (서버 컴포넌트에서 데이터 페칭)
3. ✏️ 메모 수정 (클라이언트 컴포넌트 + Server Action)
4. 🗑️ 메모 삭제 (Server Action)
5. 🔍 메모 검색 (URL 검색 파라미터)

> 🎯 핵심: 서버 컴포넌트와 클라이언트 컴포넌트의 적절한 분리!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "풀스택 메모 앱 핵심 코드",
          code: `// app/notes/actions.ts
'use server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createNote(formData) {
  const supabase = createClient();
  const title = formData.get('title');
  const content = formData.get('content');

  const { error } = await supabase.from('notes').insert({ title, content });
  if (error) return { error: error.message };
  revalidatePath('/notes');
}

export async function deleteNote(id) {
  const supabase = createClient();
  await supabase.from('notes').delete().eq('id', id);
  revalidatePath('/notes');
}

// app/notes/page.tsx (서버 컴포넌트)
import { createClient } from '@/lib/supabase/server';
import NoteForm from './NoteForm';
import NoteCard from './NoteCard';

export default async function NotesPage({ searchParams }) {
  const supabase = createClient();
  let query = supabase.from('notes').select('*').order('created_at', { ascending: false });

  if (searchParams.q) {
    query = query.ilike('title', \`%\${searchParams.q}%\`);
  }

  const { data: notes } = await query;

  return (
    <div>
      <h1>📝 내 메모</h1>
      <NoteForm />
      <div className="grid grid-cols-3 gap-4">
        {notes?.map(note => <NoteCard key={note.id} note={note} />)}
      </div>
    </div>
  );
}`,
        },
        {
          type: "quiz",
          question:
            "풀스택 앱에서 데이터 목록을 보여주는 컴포넌트는 어떤 컴포넌트로 만드는 것이 좋을까요?",
          options: [
            "클라이언트 컴포넌트 (useEffect로 fetch)",
            "서버 컴포넌트 (async/await로 직접 조회)",
            "둘 다 상관없다",
            "별도의 API 서버가 필요하다",
          ],
          correct_index: 1,
          explanation:
            "서버 컴포넌트에서 직접 DB를 조회하면 클라이언트에 JS를 보내지 않아도 되고, 워터폴 요청도 없어서 성능이 좋습니다.",
        },
        {
          type: "challenge",
          title: "메모 수정 Server Action",
          description: "메모를 수정하는 Server Action을 구현하세요.",
          starter_code: `'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

// TODO: updateNote Server Action
// 1. id, formData를 받아서 메모 수정
// 2. title, content를 업데이트
// 3. 에러 처리
// 4. '/notes' 캐시 갱신
export async function updateNote(id, formData) {
  // 여기에 코드를 작성하세요
}`,
          solution_code: `'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function updateNote(id, formData) {
  const supabase = createClient();
  const title = formData.get('title');
  const content = formData.get('content');

  if (!title) {
    return { error: '제목은 필수입니다' };
  }

  const { error } = await supabase
    .from('notes')
    .update({ title, content, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    return { error: '수정에 실패했습니다' };
  }

  revalidatePath('/notes');
  return { success: true };
}`,
          test_cases: [
            {
              input: "updateNote(1, formData{title:'수정', content:'내용'})",
              expected_output: "{ success: true }",
            },
            {
              input: "updateNote(1, formData{title:''})",
              expected_output: "{ error: '제목은 필수입니다' }",
            },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 5, MODULE 5-1: 자료구조
  // =========================================================================
  {
    id: "lesson-5-1-1",
    module_id: "module-5-1",
    title: "배열과 연결 리스트",
    slug: "arrays-linked-lists",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📦 배열과 연결 리스트

**배열(Array)** = 사물함 🗄️
- 번호가 매겨진 연속된 칸
- 인덱스로 바로 접근 (O(1))
- 중간 삽입/삭제가 느림 (O(n)) — 다른 칸을 밀어야 하니까!

**연결 리스트(Linked List)** = 보물찾기 📜
- 각 노드가 다음 노드의 위치를 알려줌
- 삽입/삭제가 빠름 (O(1)) — 화살표만 바꾸면 됨
- 특정 위치 접근이 느림 (O(n)) — 처음부터 따라가야 함`,
        },
        {
          type: "text",
          content: `## ⚖️ 시간 복잡도 비교

| 연산 | 배열 | 연결 리스트 |
|------|------|-----------|
| 인덱스 접근 | O(1) ⚡ | O(n) 🐌 |
| 맨 앞 삽입 | O(n) 🐌 | O(1) ⚡ |
| 맨 뒤 삽입 | O(1)* | O(n) / O(1)** |
| 중간 삽입 | O(n) | O(1)*** |
| 검색 | O(n) | O(n) |

*동적 배열 기준, **꼬리 포인터가 있을 때, ***위치를 이미 알 때

> 💡 실무에서는 거의 배열(Array)을 씁니다. 연결 리스트는 개념을 이해하는 것이 중요해요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "연결 리스트 직접 구현",
          code: `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  // 맨 앞에 추가 O(1)
  prepend(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    this.size++;
  }

  // 맨 뒤에 추가 O(n)
  append(value) {
    const node = new Node(value);
    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = node;
    }
    this.size++;
  }

  // 값으로 삭제 O(n)
  delete(value) {
    if (!this.head) return;
    if (this.head.value === value) {
      this.head = this.head.next;
      this.size--;
      return;
    }
    let current = this.head;
    while (current.next && current.next.value !== value) {
      current = current.next;
    }
    if (current.next) {
      current.next = current.next.next;
      this.size--;
    }
  }

  // 배열로 변환
  toArray() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}

const list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
console.log(list.toArray()); // [1, 2, 3]`,
        },
        {
          type: "quiz",
          question: "배열에서 중간 요소를 삭제하는 시간 복잡도는?",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          correct_index: 2,
          explanation:
            "중간 요소를 삭제하면 뒤의 모든 요소를 한 칸씩 앞으로 이동해야 하므로 O(n)입니다.",
        },
      ],
    },
  },
  {
    id: "lesson-5-1-2",
    module_id: "module-5-1",
    title: "스택과 큐",
    slug: "stacks-queues",
    type: "code_along",
    language: "javascript",
    order: 2,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📚 스택과 큐

**스택(Stack)** = 접시 쌓기 🍽️
- **LIFO** (Last In, First Out): 마지막에 넣은 것을 먼저 꺼냄
- push(넣기), pop(꺼내기), peek(맨 위 확인)
- 실제 사용: Ctrl+Z(실행취소), 브라우저 뒤로가기, 함수 호출 스택

**큐(Queue)** = 줄 서기 🧍‍♂️🧍‍♀️🧍
- **FIFO** (First In, First Out): 먼저 넣은 것을 먼저 꺼냄
- enqueue(넣기), dequeue(꺼내기), front(맨 앞 확인)
- 실제 사용: 프린터 대기열, 메시지 큐, BFS`,
        },
        {
          type: "text",
          content: `## 🎯 언제 쓸까?

| 자료구조 | 쓰는 상황 | 비유 |
|---------|---------|------|
| 스택 | 실행취소, 괄호 검증, DFS | 뒤로가기 버튼 ↩️ |
| 큐 | 작업 대기열, BFS, 버퍼 | 편의점 계산 줄 🏪 |

> 💡 JavaScript에서는 배열이 스택과 큐 역할을 모두 할 수 있어요!
> - 스택: push() / pop()
> - 큐: push() / shift() (단, shift()는 O(n)이라 대량 데이터에선 비효율적)`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "스택과 큐 구현",
          code: `// 스택 구현
class Stack {
  constructor() {
    this.items = [];
  }
  push(item) { this.items.push(item); }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
  get size() { return this.items.length; }
}

// 스택 활용: 괄호 검증
function isValidParentheses(str) {
  const stack = new Stack();
  const pairs = { ')': '(', ']': '[', '}': '{' };

  for (const char of str) {
    if ('([{'.includes(char)) {
      stack.push(char);
    } else if (')]}'.includes(char)) {
      if (stack.pop() !== pairs[char]) return false;
    }
  }
  return stack.isEmpty();
}

console.log(isValidParentheses('({[]})')); // true
console.log(isValidParentheses('({[}])')); // false

// 큐 구현
class Queue {
  constructor() {
    this.items = {};
    this.head = 0;
    this.tail = 0;
  }
  enqueue(item) { this.items[this.tail++] = item; }
  dequeue() {
    if (this.isEmpty()) return undefined;
    const item = this.items[this.head];
    delete this.items[this.head++];
    return item;
  }
  front() { return this.items[this.head]; }
  isEmpty() { return this.tail === this.head; }
  get size() { return this.tail - this.head; }
}

const q = new Queue();
q.enqueue('A');
q.enqueue('B');
q.enqueue('C');
console.log(q.dequeue()); // 'A'
console.log(q.front());   // 'B'`,
        },
        {
          type: "quiz",
          question:
            "스택에 1, 2, 3, 4를 순서대로 push하고 pop() 두 번 하면 남는 요소는?",
          options: ["[3, 4]", "[1, 2]", "[2, 3]", "[1, 4]"],
          correct_index: 1,
          explanation:
            "LIFO이므로 pop()은 4, 3을 순서대로 꺼냅니다. 남는 것은 [1, 2]입니다.",
        },
        {
          type: "challenge",
          title: "큐로 최근 요청 추적기 만들기",
          description:
            "최근 N초 내의 요청 수를 추적하는 클래스를 큐로 구현하세요.",
          starter_code: `class RecentCounter {
  constructor() {
    // TODO: 큐를 초기화하세요
  }

  // timestamp에 새 요청이 들어왔을 때
  // [timestamp - 3000, timestamp] 범위 내의 요청 수를 반환
  ping(timestamp) {
    // TODO: 구현하세요
  }
}

// 사용 예시:
// const counter = new RecentCounter();
// counter.ping(1);    → 1
// counter.ping(100);  → 2
// counter.ping(3001); → 3
// counter.ping(3002); → 3 (timestamp 1은 범위 밖)

module.exports = RecentCounter;`,
          solution_code: `class RecentCounter {
  constructor() {
    this.queue = [];
  }

  ping(timestamp) {
    this.queue.push(timestamp);
    while (this.queue[0] < timestamp - 3000) {
      this.queue.shift();
    }
    return this.queue.length;
  }
}

module.exports = RecentCounter;`,
          test_cases: [
            {
              input: "ping(1), ping(100), ping(3001), ping(3002)",
              expected_output: "1, 2, 3, 3",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-1-3",
    module_id: "module-5-1",
    title: "해시맵",
    slug: "hashmaps",
    type: "code_along",
    language: "javascript",
    order: 3,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🗺️ 해시맵 (Hash Map)

**해시맵**은 키-값 쌍을 저장하는 자료구조입니다. JavaScript의 Object와 Map이 바로 해시맵!

**비유: 사전(Dictionary)** 📖
- "apple"이라는 단어(키)로 바로 뜻(값)을 찾을 수 있음
- 처음부터 훑을 필요 없이 바로 접근! O(1)

**해시 함수**: 키를 배열의 인덱스로 변환하는 함수
\`\`\`
"apple" → hash("apple") → 7 → array[7]에 저장
\`\`\``,
        },
        {
          type: "text",
          content: `## ⚡ 해시맵 성능

| 연산 | 평균 | 최악 |
|------|------|------|
| 삽입 | O(1) | O(n) |
| 조회 | O(1) | O(n) |
| 삭제 | O(1) | O(n) |

최악의 경우는 **해시 충돌**(두 키가 같은 인덱스)이 많을 때!

> 💡 **코딩 테스트 팁**: "O(n) 시간에 풀어야 한다" = 해시맵을 써라! 라는 힌트인 경우가 많습니다.

**자주 쓰이는 패턴:**
- 빈도수 세기
- 중복 검사
- 두 수의 합 (Two Sum)
- 그룹핑`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "해시맵 활용 패턴",
          code: `// 1. 빈도수 세기
function charFrequency(str) {
  const freq = new Map();
  for (const char of str) {
    freq.set(char, (freq.get(char) || 0) + 1);
  }
  return freq;
}
console.log(charFrequency("hello")); // Map { h:1, e:1, l:2, o:1 }

// 2. Two Sum (배열에서 합이 target인 두 수의 인덱스)
function twoSum(nums, target) {
  const map = new Map(); // 값 → 인덱스
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]

// 3. 애너그램 그룹핑
function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}
console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));
// [["eat","tea","ate"], ["tan","nat"], ["bat"]]`,
        },
        {
          type: "quiz",
          question:
            "배열에서 중복 요소를 O(n)에 찾으려면 어떤 자료구조를 사용해야 할까요?",
          options: [
            "이중 for문",
            "정렬 후 비교",
            "해시맵(Map/Set)",
            "연결 리스트",
          ],
          correct_index: 2,
          explanation:
            "Set에 요소를 넣으면서 이미 존재하는지 확인하면 O(n)에 중복을 찾을 수 있습니다. 이중 for문은 O(n²)입니다.",
        },
        {
          type: "challenge",
          title: "가장 많이 등장한 요소 찾기",
          description: "배열에서 가장 많이 등장하는 요소를 찾으세요.",
          starter_code: `// 배열에서 가장 많이 등장하는 요소를 반환하세요
// 동일 빈도면 먼저 나온 것을 반환
function mostFrequent(arr) {
  // TODO: 해시맵을 사용해서 구현하세요
}

module.exports = mostFrequent;`,
          solution_code: `function mostFrequent(arr) {
  const freq = new Map();
  let maxCount = 0;
  let maxItem = arr[0];

  for (const item of arr) {
    const count = (freq.get(item) || 0) + 1;
    freq.set(item, count);
    if (count > maxCount) {
      maxCount = count;
      maxItem = item;
    }
  }

  return maxItem;
}

module.exports = mostFrequent;`,
          test_cases: [
            { input: "[1, 2, 3, 2, 2, 1]", expected_output: "2" },
            { input: "['a', 'b', 'a', 'c']", expected_output: "'a'" },
            { input: "[5]", expected_output: "5" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-1-4",
    module_id: "module-5-1",
    title: "트리와 그래프",
    slug: "trees-graphs",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🌳 트리와 그래프

**트리(Tree)** = 가계도 🌳
- 부모-자식 관계로 구성된 계층 구조
- 루트(root)에서 시작, 리프(leaf)에서 끝남
- 사이클 없음!
- 예: 파일 시스템, DOM, 조직도

**그래프(Graph)** = 지도/네트워크 🗺️
- 노드(정점)와 간선(엣지)로 구성
- 방향/무방향, 가중치/비가중치
- 사이클 가능!
- 예: 소셜 네트워크, 길찾기, 추천 시스템`,
        },
        {
          type: "text",
          content: `## 🔍 이진 트리 (Binary Tree)

각 노드가 최대 2개의 자식을 갖는 트리

**이진 탐색 트리(BST)**의 규칙:
- 왼쪽 자식 < 부모 < 오른쪽 자식

\`\`\`
        8
       / \\
      3   10
     / \\    \\
    1   6    14
       / \\  /
      4   7 13
\`\`\`

| 연산 | BST 평균 | BST 최악 |
|------|---------|---------|
| 검색 | O(log n) | O(n) |
| 삽입 | O(log n) | O(n) |
| 삭제 | O(log n) | O(n) |

> 💡 최악의 경우는 한쪽으로 치우친 트리 (사실상 연결 리스트)`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "이진 탐색 트리 구현",
          code: `class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = new TreeNode(value);
    if (!this.root) { this.root = node; return; }

    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) { current.left = node; return; }
        current = current.left;
      } else {
        if (!current.right) { current.right = node; return; }
        current = current.right;
      }
    }
  }

  search(value) {
    let current = this.root;
    while (current) {
      if (value === current.value) return true;
      current = value < current.value ? current.left : current.right;
    }
    return false;
  }

  // 중위 순회 (In-order): 오름차순 정렬!
  inorder(node = this.root, result = []) {
    if (node) {
      this.inorder(node.left, result);
      result.push(node.value);
      this.inorder(node.right, result);
    }
    return result;
  }
}

const tree = new BST();
[8, 3, 10, 1, 6, 14, 4, 7, 13].forEach(v => tree.insert(v));
console.log(tree.inorder()); // [1, 3, 4, 6, 7, 8, 10, 13, 14]
console.log(tree.search(7)); // true`,
        },
        {
          type: "quiz",
          question: "이진 탐색 트리에서 중위 순회(in-order)의 결과는?",
          options: [
            "트리의 레벨 순서",
            "오름차순으로 정렬된 배열",
            "삽입된 순서",
            "랜덤한 순서",
          ],
          correct_index: 1,
          explanation:
            "BST의 중위 순회(왼-루트-오)는 항상 오름차순으로 정렬된 결과를 줍니다. 왼쪽이 항상 작으니까요!",
        },
      ],
    },
  },
  {
    id: "lesson-5-1-5",
    module_id: "module-5-1",
    title: "힙 (우선순위 큐)",
    slug: "heaps",
    type: "code_along",
    language: "javascript",
    order: 5,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# ⛰️ 힙 (Heap)

**힙**은 "최솟값/최댓값을 빠르게 꺼낼 수 있는" 자료구조입니다.

**비유: 응급실** 🏥
- 먼저 온 사람이 아니라 **가장 급한 사람**이 먼저!
- 이것이 바로 우선순위 큐(Priority Queue)

**최소 힙(Min Heap)**: 부모 ≤ 자식 (루트가 최솟값)
**최대 힙(Max Heap)**: 부모 ≥ 자식 (루트가 최댓값)

| 연산 | 시간 복잡도 |
|------|-----------|
| 최소/최대 확인 | O(1) |
| 삽입 | O(log n) |
| 삭제(최소/최대) | O(log n) |`,
        },
        {
          type: "text",
          content: `## 🌳 힙의 구조

힙은 **완전 이진 트리**이며, 배열로 표현합니다!

\`\`\`
         1
        / \\
       3   5
      / \\
     7   9

배열: [1, 3, 5, 7, 9]
인덱스: 0  1  2  3  4
\`\`\`

**인덱스 관계** (0-based):
- 부모: \`Math.floor((i - 1) / 2)\`
- 왼쪽 자식: \`2 * i + 1\`
- 오른쪽 자식: \`2 * i + 2\`

> 💡 **활용**: Top K 문제, 중앙값 구하기, 다익스트라 알고리즘`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "최소 힙 구현",
          code: `class MinHeap {
  constructor() {
    this.heap = [];
  }

  insert(value) {
    this.heap.push(value);
    this._bubbleUp(this.heap.length - 1);
  }

  extractMin() {
    if (this.heap.length === 0) return null;
    const min = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._sinkDown(0);
    }
    return min;
  }

  peek() {
    return this.heap[0] ?? null;
  }

  _bubbleUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[parent] <= this.heap[i]) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  _sinkDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1, right = 2 * i + 2;
      if (left < n && this.heap[left] < this.heap[smallest]) smallest = left;
      if (right < n && this.heap[right] < this.heap[smallest]) smallest = right;
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }
}

const heap = new MinHeap();
[5, 3, 8, 1, 9, 2].forEach(v => heap.insert(v));
console.log(heap.extractMin()); // 1
console.log(heap.extractMin()); // 2
console.log(heap.extractMin()); // 3`,
        },
        {
          type: "quiz",
          question: "배열에서 K번째로 작은 요소를 효율적으로 찾으려면?",
          options: [
            "배열을 정렬 후 K번째 요소 반환",
            "최대 힙에 K개만 유지",
            "최소 힙에 전부 넣고 K번 extractMin",
            "2번과 3번 모두 가능",
          ],
          correct_index: 3,
          explanation:
            "최소 힙에 넣고 K번 추출하거나, 크기 K의 최대 힙을 유지하는 방법 모두 효율적입니다.",
        },
        {
          type: "challenge",
          title: "K번째로 큰 요소 찾기",
          description: "배열에서 K번째로 큰 요소를 찾으세요. (힙 사용)",
          starter_code: `// 배열에서 K번째로 큰 요소를 반환하세요
// 예: findKthLargest([3,2,1,5,6,4], 2) → 5
function findKthLargest(nums, k) {
  // TODO: 최소 힙을 사용해서 구현하세요
  // 힌트: 크기 k의 최소 힙을 유지하면 루트가 k번째로 큰 값!
}

module.exports = findKthLargest;`,
          solution_code: `function findKthLargest(nums, k) {
  const heap = [];

  function bubbleUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (heap[parent] <= heap[i]) break;
      [heap[parent], heap[i]] = [heap[i], heap[parent]];
      i = parent;
    }
  }

  function sinkDown(i) {
    while (true) {
      let smallest = i;
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
      if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
      if (smallest === i) break;
      [heap[smallest], heap[i]] = [heap[i], heap[smallest]];
      i = smallest;
    }
  }

  for (const num of nums) {
    heap.push(num);
    bubbleUp(heap.length - 1);
    if (heap.length > k) {
      heap[0] = heap.pop();
      sinkDown(0);
    }
  }

  return heap[0];
}

module.exports = findKthLargest;`,
          test_cases: [
            { input: "[3,2,1,5,6,4], 2", expected_output: "5" },
            { input: "[3,2,3,1,2,4,5,5,6], 4", expected_output: "4" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 5, MODULE 5-2: 알고리즘 기초
  // =========================================================================
  {
    id: "lesson-5-2-1",
    module_id: "module-5-2",
    title: "Big O 표기법",
    slug: "big-o",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# ⏱️ Big O 표기법

**Big O**는 알고리즘의 성능을 표현하는 방법입니다. "최악의 경우 얼마나 오래 걸릴까?"

**비유: 택배 배달 🚚**
- O(1): 드론 배달 — 거리 상관없이 일정 시간
- O(log n): 이진 탐색 — 반씩 줄어드는 느낌
- O(n): 집집마다 방문 — 집이 많으면 오래 걸림
- O(n²): 모든 집에서 모든 집으로 택배 — 폭발적 증가!`,
        },
        {
          type: "text",
          content: `## 📊 Big O 성장률 비교

n = 1,000일 때:
| Big O | 연산 횟수 | 비유 |
|-------|----------|------|
| O(1) | 1 | 순간이동 ⚡ |
| O(log n) | ~10 | 전화번호부 검색 📖 |
| O(n) | 1,000 | 한 줄 한 줄 읽기 📄 |
| O(n log n) | ~10,000 | 효율적 정렬 📊 |
| O(n²) | 1,000,000 | 모든 쌍 비교 💀 |
| O(2ⁿ) | 무한에 가까움 | 우주 소멸까지... 💥 |

> 🎯 **목표**: 최소한 O(n log n) 이하로 풀 수 있는 방법을 찾자!

**Big O 판별 팁:**
- for문 1개 = O(n)
- for문 중첩 2개 = O(n²)
- 반씩 줄어듦 = O(log n)
- 재귀에서 두 갈래 = O(2ⁿ)`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Big O 예시 코드",
          code: `// O(1) - 상수 시간
function getFirst(arr) {
  return arr[0]; // 배열 크기와 무관
}

// O(n) - 선형 시간
function sum(arr) {
  let total = 0;
  for (const num of arr) total += num; // n번 반복
  return total;
}

// O(n²) - 이차 시간
function hasDuplicate(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) { // 중첩 루프!
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}

// O(n) - 해시맵으로 개선!
function hasDuplicateFast(arr) {
  const seen = new Set();
  for (const num of arr) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
}

// O(log n) - 이진 탐색
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        },
        {
          type: "quiz",
          question:
            "다음 코드의 시간 복잡도는?\nfor (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    console.log(i, j);\n  }\n}",
          options: ["O(n)", "O(n log n)", "O(n²)", "O(2n)"],
          correct_index: 2,
          explanation:
            "중첩된 for문이 각각 n번 반복하므로 n × n = O(n²)입니다.",
        },
      ],
    },
  },
  {
    id: "lesson-5-2-2",
    module_id: "module-5-2",
    title: "정렬 알고리즘",
    slug: "sorting",
    type: "code_along",
    language: "javascript",
    order: 2,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔢 정렬 알고리즘

데이터를 순서대로 나열하는 것은 CS의 가장 기본!

**기본 정렬** (이해용, O(n²)):
- 버블 정렬: 옆과 비교하며 교환 🫧
- 선택 정렬: 최솟값을 찾아서 앞으로 ☝️
- 삽입 정렬: 카드를 제자리에 끼워넣기 🃏

**고급 정렬** (실전용, O(n log n)):
- 병합 정렬: 반으로 나누고 합치기 (분할 정복)
- 퀵 정렬: 피벗 기준으로 분류 ⚡`,
        },
        {
          type: "text",
          content: `## 📊 정렬 알고리즘 비교

| 알고리즘 | 평균 | 최악 | 안정성 | 공간 |
|---------|------|------|--------|------|
| 버블 | O(n²) | O(n²) | ✅ | O(1) |
| 선택 | O(n²) | O(n²) | ❌ | O(1) |
| 삽입 | O(n²) | O(n²) | ✅ | O(1) |
| 병합 | O(n log n) | O(n log n) | ✅ | O(n) |
| 퀵 | O(n log n) | O(n²) | ❌ | O(log n) |

> 💡 JavaScript의 \`Array.sort()\`는 내부적으로 Tim Sort(병합+삽입 하이브리드)를 사용합니다.

> 🎯 **코딩 테스트 팁**: 직접 구현보다 개념 이해가 중요! 실전에서는 내장 sort를 쓰세요.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "주요 정렬 알고리즘 구현",
          code: `// 버블 정렬 O(n²) - 이해하기 가장 쉬움
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// 병합 정렬 O(n log n) - 분할 정복!
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}

// 퀵 정렬 O(n log n) 평균 - 가장 빠름!
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = arr.filter((x, i) => x <= pivot && i < arr.length - 1);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}

console.log(mergeSort([5, 3, 8, 1, 9, 2])); // [1, 2, 3, 5, 8, 9]`,
        },
        {
          type: "quiz",
          question: "거의 정렬된 배열에서 가장 효율적인 정렬 알고리즘은?",
          options: ["퀵 정렬", "버블 정렬", "삽입 정렬", "선택 정렬"],
          correct_index: 2,
          explanation:
            "삽입 정렬은 거의 정렬된 배열에서 O(n)에 가까운 성능을 보입니다. 이미 제자리에 있으면 이동할 필요가 없으니까요!",
        },
        {
          type: "challenge",
          title: "커스텀 정렬",
          description:
            "객체 배열을 나이순으로 정렬하고, 나이가 같으면 이름 순으로 정렬하세요.",
          starter_code: `function sortPeople(people) {
  // people: [{ name: string, age: number }]
  // TODO: 나이 오름차순, 같으면 이름 오름차순
}

module.exports = sortPeople;`,
          solution_code: `function sortPeople(people) {
  return [...people].sort((a, b) => {
    if (a.age !== b.age) return a.age - b.age;
    return a.name.localeCompare(b.name);
  });
}

module.exports = sortPeople;`,
          test_cases: [
            {
              input: "[{name:'B',age:25},{name:'A',age:20},{name:'C',age:25}]",
              expected_output:
                "[{name:'A',age:20},{name:'B',age:25},{name:'C',age:25}]",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-2-3",
    module_id: "module-5-2",
    title: "탐색 알고리즘",
    slug: "searching",
    type: "code_along",
    language: "javascript",
    order: 3,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔍 탐색 알고리즘

**선형 탐색 (Linear Search)** O(n)
- 처음부터 끝까지 하나씩 확인
- 정렬 안 된 배열에서 사용
- 비유: 책장을 처음부터 훑기 📚

**이진 탐색 (Binary Search)** O(log n)
- **정렬된 배열**에서만 사용!
- 중간값과 비교해서 반씩 줄여감
- 비유: 사전에서 단어 찾기 — 펼쳐서 앞인지 뒤인지 판단 📖`,
        },
        {
          type: "text",
          content: `## 🎯 이진 탐색의 위력

n = 1,000,000일 때:
- 선형 탐색: 최대 **1,000,000**번 비교
- 이진 탐색: 최대 **20**번 비교! (log₂(1,000,000) ≈ 20)

> 💡 **이진 탐색 조건**: 배열이 정렬되어 있어야 함!

**이진 탐색 활용:**
- 정렬된 배열에서 값 찾기
- lower bound / upper bound
- "~를 만족하는 최솟값/최댓값" 문제 (매개변수 탐색)`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "이진 탐색 구현",
          code: `// 기본 이진 탐색
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1; // 못 찾음
}

// Lower Bound: target 이상인 첫 번째 인덱스
function lowerBound(arr, target) {
  let left = 0, right = arr.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] < target) left = mid + 1;
    else right = mid;
  }

  return left;
}

// 매개변수 탐색 예: 최소 시간으로 N개 만들기
function minTime(times, n) {
  let left = 1, right = Math.max(...times) * n;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    const count = times.reduce((sum, t) => sum + Math.floor(mid / t), 0);
    if (count >= n) right = mid;
    else left = mid + 1;
  }

  return left;
}

console.log(binarySearch([1, 3, 5, 7, 9], 7)); // 3
console.log(lowerBound([1, 3, 5, 5, 7, 9], 5)); // 2`,
        },
        {
          type: "quiz",
          question: "이진 탐색을 사용할 수 없는 경우는?",
          options: [
            "정렬된 배열에서 특정 값 찾기",
            "정렬되지 않은 배열에서 특정 값 찾기",
            "정렬된 배열에서 lower bound 찾기",
            "조건을 만족하는 최솟값 찾기",
          ],
          correct_index: 1,
          explanation:
            "이진 탐색은 정렬된 데이터에서만 사용할 수 있습니다. 정렬되지 않은 배열에서는 선형 탐색을 사용해야 합니다.",
        },
        {
          type: "challenge",
          title: "제곱근 구하기 (이진 탐색)",
          description:
            "정수 n의 제곱근을 이진 탐색으로 구하세요 (소수점 버림).",
          starter_code: `// Math.sqrt를 쓰지 않고 이진 탐색으로 제곱근 구하기
// mySqrt(8) → 2 (2.82...의 소수점 버림)
function mySqrt(n) {
  // TODO: 이진 탐색으로 구현하세요
}

module.exports = mySqrt;`,
          solution_code: `function mySqrt(n) {
  if (n < 2) return n;
  let left = 1, right = Math.floor(n / 2);

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (mid * mid === n) return mid;
    if (mid * mid < n) left = mid + 1;
    else right = mid - 1;
  }

  return right;
}

module.exports = mySqrt;`,
          test_cases: [
            { input: "4", expected_output: "2" },
            { input: "8", expected_output: "2" },
            { input: "16", expected_output: "4" },
            { input: "1", expected_output: "1" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-2-4",
    module_id: "module-5-2",
    title: "재귀",
    slug: "recursion",
    type: "code_along",
    language: "javascript",
    order: 4,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🪞 재귀 (Recursion)

**재귀**는 함수가 자기 자신을 호출하는 것입니다.

**비유: 러시아 인형(마트료시카)** 🪆
- 큰 인형을 열면 → 작은 인형이 있고
- 작은 인형을 열면 → 더 작은 인형이 있고
- 가장 작은 인형 → 끝! (base case)

**재귀의 두 가지 요소:**
1. **Base Case** (종료 조건): 더 이상 재귀하지 않는 조건
2. **Recursive Case**: 문제를 더 작게 만들어 자신을 호출`,
        },
        {
          type: "text",
          content: `## ⚠️ 재귀 주의사항

1. **Base Case를 반드시 정의!** → 없으면 무한 호출 → Stack Overflow 💥
2. **매 호출마다 문제가 작아져야 함** → 같은 크기면 무한
3. **콜 스택 한계** → 보통 10,000 ~ 100,000회 정도

> 💡 **꼬리 재귀(Tail Recursion)**: 마지막 동작이 재귀 호출이면 최적화 가능 (JS 엔진 대부분 미지원이지만 개념은 알아두세요)

**재귀 → 반복문 변환:**
모든 재귀는 스택 + 반복문으로 변환 가능! 하지만 재귀가 더 읽기 쉬운 경우가 많아요.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "재귀 예제들",
          code: `// 1. 팩토리얼
function factorial(n) {
  if (n <= 1) return 1;          // base case
  return n * factorial(n - 1);    // recursive case
}
// factorial(5) = 5 * 4 * 3 * 2 * 1 = 120

// 2. 피보나치 (비효율적 - O(2^n))
function fibSlow(n) {
  if (n <= 1) return n;
  return fibSlow(n - 1) + fibSlow(n - 2);
}

// 2-1. 피보나치 (메모이제이션 - O(n))
function fib(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n];
  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  return memo[n];
}

// 3. 배열 평탄화 (중첩 배열 펼치기)
function flatten(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}
console.log(flatten([1, [2, [3, [4]], 5]])); // [1, 2, 3, 4, 5]

// 4. 거듭제곱 (분할 정복) O(log n)
function power(base, exp) {
  if (exp === 0) return 1;
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;
  }
  return base * power(base, exp - 1);
}`,
        },
        {
          type: "quiz",
          question:
            "피보나치를 단순 재귀로 구현하면 시간 복잡도가 O(2^n)인 이유는?",
          options: [
            "for문이 2개라서",
            "같은 값을 중복으로 여러 번 계산해서",
            "배열이 2배씩 커져서",
            "스택이 2개라서",
          ],
          correct_index: 1,
          explanation:
            "fib(5)를 계산하려면 fib(3)이 2번, fib(2)가 3번 중복 계산됩니다. 메모이제이션으로 해결 가능!",
        },
        {
          type: "challenge",
          title: "재귀로 문자열 뒤집기",
          description: "재귀를 사용해서 문자열을 뒤집는 함수를 만드세요.",
          starter_code: `function reverseString(str) {
  // TODO: 재귀로 구현하세요 (반복문 사용 금지!)
  // 힌트: base case = 빈 문자열 또는 길이 1
}

module.exports = reverseString;`,
          solution_code: `function reverseString(str) {
  if (str.length <= 1) return str;
  return reverseString(str.slice(1)) + str[0];
}

module.exports = reverseString;`,
          test_cases: [
            { input: "'hello'", expected_output: "'olleh'" },
            { input: "'a'", expected_output: "'a'" },
            { input: "''", expected_output: "''" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-2-5",
    module_id: "module-5-2",
    title: "그리디 알고리즘",
    slug: "greedy",
    type: "code_along",
    language: "javascript",
    order: 5,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🤑 그리디 알고리즘

**그리디(Greedy)** = "매 순간 최선의 선택을 하자!"

**비유: 뷔페에서 접시 담기** 🍽️
- 매번 가장 맛있어 보이는 것을 담는다
- 전체 최적이 보장되진 않지만, 특정 문제에서는 최적!

**그리디가 통하는 조건:**
1. **탐욕적 선택 속성**: 현재 최선 = 전체 최선
2. **최적 부분 구조**: 부분 문제의 최적해 → 전체 최적해`,
        },
        {
          type: "text",
          content: `## 📋 대표적인 그리디 문제

| 문제 | 그리디 전략 |
|------|-----------|
| 거스름돈 | 큰 단위부터 사용 💰 |
| 활동 선택 | 끝나는 시간이 빠른 것부터 📅 |
| 배낭 (분할 가능) | 가치/무게 비율이 높은 것부터 🎒 |
| 최소 회의실 | 시작 시간 순 + 힙 🏢 |

> ⚠️ **주의**: 그리디가 항상 최적은 아닙니다!
> - 거스름돈: [1, 5, 10, 50, 100, 500]원에서는 최적
> - 하지만 [1, 7, 10]원으로 14원 → 그리디(10+1+1+1+1) vs 최적(7+7) ❌`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "그리디 알고리즘 예제",
          code: `// 1. 거스름돈 (동전 최소 개수)
function coinChange(amount, coins = [500, 100, 50, 10, 5, 1]) {
  let count = 0;
  for (const coin of coins) {
    count += Math.floor(amount / coin);
    amount %= coin;
  }
  return count;
}
console.log(coinChange(1260)); // 6 (500+500+100+100+50+10)

// 2. 활동 선택 (최대 활동 수)
function maxActivities(activities) {
  // 끝나는 시간 기준으로 정렬
  activities.sort((a, b) => a.end - b.end);

  const selected = [activities[0]];
  let lastEnd = activities[0].end;

  for (let i = 1; i < activities.length; i++) {
    if (activities[i].start >= lastEnd) {
      selected.push(activities[i]);
      lastEnd = activities[i].end;
    }
  }
  return selected;
}

const acts = [
  { start: 1, end: 4 },
  { start: 3, end: 5 },
  { start: 0, end: 6 },
  { start: 5, end: 7 },
  { start: 5, end: 9 },
  { start: 8, end: 9 },
];
console.log(maxActivities(acts));
// [{1,4}, {5,7}, {8,9}] → 3개!

// 3. 문자열 나누기 (같은 알파벳 = 같은 파티션)
function partitionLabels(s) {
  const last = {};
  for (let i = 0; i < s.length; i++) last[s[i]] = i;

  const result = [];
  let start = 0, end = 0;
  for (let i = 0; i < s.length; i++) {
    end = Math.max(end, last[s[i]]);
    if (i === end) {
      result.push(end - start + 1);
      start = end + 1;
    }
  }
  return result;
}`,
        },
        {
          type: "quiz",
          question:
            "[1, 7, 10]원 동전으로 14원을 거스를 때, 그리디의 결과와 최적 결과는?",
          options: [
            "그리디: 5개, 최적: 2개",
            "그리디: 2개, 최적: 2개",
            "그리디: 5개, 최적: 5개",
            "그리디: 14개, 최적: 2개",
          ],
          correct_index: 0,
          explanation:
            "그리디: 10+1+1+1+1 = 5개. 최적: 7+7 = 2개. 이처럼 그리디가 항상 최적은 아닙니다!",
        },
        {
          type: "challenge",
          title: "회의실 배정",
          description: "회의 시간이 겹치지 않게 최대한 많은 회의를 배정하세요.",
          starter_code: `// meetings: [[start, end], ...]
// 겹치지 않게 최대 회의 수를 반환
function maxMeetings(meetings) {
  // TODO: 그리디로 구현하세요
}

module.exports = maxMeetings;`,
          solution_code: `function maxMeetings(meetings) {
  meetings.sort((a, b) => a[1] - b[1]); // 끝나는 시간 기준 정렬

  let count = 0;
  let lastEnd = -1;

  for (const [start, end] of meetings) {
    if (start >= lastEnd) {
      count++;
      lastEnd = end;
    }
  }

  return count;
}

module.exports = maxMeetings;`,
          test_cases: [
            {
              input: "[[1,4],[3,5],[0,6],[5,7],[5,9],[8,9]]",
              expected_output: "3",
            },
            { input: "[[0,1],[1,2],[2,3]]", expected_output: "3" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 5, MODULE 5-3: 알고리즘 심화
  // =========================================================================
  {
    id: "lesson-5-3-1",
    module_id: "module-5-3",
    title: "동적 프로그래밍 (DP)",
    slug: "dynamic-programming",
    type: "code_along",
    language: "javascript",
    order: 1,
    estimated_minutes: 30,
    xp_reward: 35,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🧮 동적 프로그래밍 (DP)

**DP** = "한 번 푼 문제는 다시 풀지 않는다!"

**비유: 계단 오르기** 🪜
- 3층에 가려면 1층과 2층을 거쳐야 하잖아요?
- 1층까지의 방법 + 2층까지의 방법 = 3층까지의 방법!
- 이미 계산한 결과는 메모해두자 (메모이제이션)

**DP의 핵심 요소:**
1. **최적 부분 구조**: 큰 문제 = 작은 문제들의 조합
2. **중복 부분 문제**: 같은 작은 문제가 여러 번 등장
3. **점화식**: dp[n] = dp[n-1] + dp[n-2] 같은 관계식`,
        },
        {
          type: "text",
          content: `## 📐 DP 접근법

**Top-Down (하향식)**: 재귀 + 메모이제이션
- 큰 문제에서 시작 → 필요한 작은 문제 재귀적으로 풀기
- 직관적이지만 콜 스택 사용

**Bottom-Up (상향식)**: 반복문 + 테이블
- 작은 문제부터 시작 → 큰 문제까지 쌓아올리기
- 더 효율적 (콜 스택 없음)

> 💡 **DP 문제 풀이 순서:**
> 1. 상태 정의: dp[i]가 뭘 의미하는지
> 2. 점화식 찾기: dp[i] = ???
> 3. 초기값 설정: dp[0] = ?, dp[1] = ?
> 4. 답 찾기: dp[n]`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "DP 대표 문제들",
          code: `// 1. 계단 오르기 (1칸 또는 2칸)
function climbStairs(n) {
  if (n <= 2) return n;
  const dp = [0, 1, 2];
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}
console.log(climbStairs(5)); // 8가지

// 2. 최대 부분 배열 합 (Kadane's Algorithm)
function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6

// 3. 0/1 배낭 문제
function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () =>
    new Array(capacity + 1).fill(0)
  );

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          dp[i - 1][w - weights[i - 1]] + values[i - 1]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }
  return dp[n][capacity];
}
console.log(knapsack([2, 3, 4, 5], [3, 4, 5, 6], 8)); // 10`,
        },
        {
          type: "quiz",
          question: "DP에서 '점화식'이란?",
          options: [
            "알고리즘의 시간 복잡도를 나타내는 식",
            "현재 상태를 이전 상태로부터 구하는 관계식",
            "재귀의 종료 조건을 나타내는 식",
            "배열의 크기를 결정하는 식",
          ],
          correct_index: 1,
          explanation:
            "점화식은 dp[i]를 dp[i-1], dp[i-2] 등으로부터 구하는 관계식입니다. 예: dp[i] = dp[i-1] + dp[i-2]",
        },
        {
          type: "challenge",
          title: "동전 교환 (최소 동전 수)",
          description:
            "주어진 동전으로 금액을 만드는 최소 동전 수를 DP로 구하세요.",
          starter_code: `// coins: 동전 종류, amount: 목표 금액
// 만들 수 없으면 -1 반환
function coinChange(coins, amount) {
  // TODO: DP로 구현하세요
  // dp[i] = 금액 i를 만드는 최소 동전 수
}

module.exports = coinChange;`,
          solution_code: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}

module.exports = coinChange;`,
          test_cases: [
            { input: "[1, 5, 10], 12", expected_output: "3 (10+1+1)" },
            { input: "[2], 3", expected_output: "-1" },
            { input: "[1, 2, 5], 11", expected_output: "3 (5+5+1)" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-3-2",
    module_id: "module-5-3",
    title: "BFS와 DFS",
    slug: "bfs-dfs",
    type: "code_along",
    language: "javascript",
    order: 2,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🗺️ BFS와 DFS

그래프/트리를 탐색하는 두 가지 방법!

**BFS (너비 우선 탐색)** = 물결이 퍼져나가는 것 🌊
- 가까운 곳부터 탐색 (레벨 순서)
- **큐(Queue)** 사용
- 최단 경로 찾기에 적합!

**DFS (깊이 우선 탐색)** = 미로에서 벽을 따라가기 🏰
- 한 방향으로 끝까지 간 후 되돌아옴
- **스택(Stack) 또는 재귀** 사용
- 경로 탐색, 사이클 감지에 적합!`,
        },
        {
          type: "text",
          content: `## ⚖️ BFS vs DFS

| | BFS | DFS |
|---|---|---|
| 자료구조 | 큐 | 스택/재귀 |
| 탐색 순서 | 가까운 것부터 | 깊은 곳부터 |
| 최단 경로 | ✅ 보장 | ❌ 보장 안 됨 |
| 메모리 | O(너비) | O(깊이) |
| 적합한 문제 | 최단 거리, 레벨 탐색 | 경로 존재 여부, 순열/조합 |

> 💡 **2D 격자 문제**: BFS = 최단 거리, DFS = 영역 탐색(섬 개수 등)`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "BFS와 DFS 구현",
          code: `// 그래프 (인접 리스트)
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'F'],
  F: ['C', 'E'],
};

// BFS
function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const result = [];

  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return result;
}

// DFS (재귀)
function dfs(graph, node, visited = new Set()) {
  visited.add(node);
  const result = [node];

  for (const neighbor of graph[node]) {
    if (!visited.has(neighbor)) {
      result.push(...dfs(graph, neighbor, visited));
    }
  }
  return result;
}

console.log(bfs(graph, 'A')); // ['A', 'B', 'C', 'D', 'E', 'F']
console.log(dfs(graph, 'A')); // ['A', 'B', 'D', 'E', 'F', 'C']

// BFS로 최단 경로 찾기
function shortestPath(graph, start, end) {
  const queue = [[start, [start]]];
  const visited = new Set([start]);

  while (queue.length > 0) {
    const [node, path] = queue.shift();
    if (node === end) return path;

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([neighbor, [...path, neighbor]]);
      }
    }
  }
  return null;
}
console.log(shortestPath(graph, 'A', 'F')); // ['A', 'C', 'F']`,
        },
        {
          type: "quiz",
          question:
            "미로에서 출구까지의 최단 경로를 찾으려면 어떤 알고리즘을 사용해야 할까요?",
          options: ["DFS", "BFS", "그리디", "DP"],
          correct_index: 1,
          explanation:
            "BFS는 가까운 곳부터 탐색하므로 처음 도달한 경로가 최단 경로임을 보장합니다.",
        },
        {
          type: "challenge",
          title: "섬의 개수 (DFS)",
          description: "2D 격자에서 1로 연결된 영역(섬)의 개수를 구하세요.",
          starter_code: `// grid: 0(물)과 1(땅)로 이루어진 2D 배열
// 상하좌우로 연결된 1이 하나의 섬
function numIslands(grid) {
  // TODO: DFS로 구현하세요
}

module.exports = numIslands;`,
          solution_code: `function numIslands(grid) {
  if (!grid.length) return 0;
  const rows = grid.length, cols = grid[0].length;
  let count = 0;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === 0) return;
    grid[r][c] = 0; // 방문 표시
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        count++;
        dfs(r, c);
      }
    }
  }
  return count;
}

module.exports = numIslands;`,
          test_cases: [
            { input: "[[1,1,0,0],[1,0,0,1],[0,0,1,1]]", expected_output: "3" },
            { input: "[[1,1,1],[0,0,0],[1,1,1]]", expected_output: "2" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-3-3",
    module_id: "module-5-3",
    title: "다익스트라 알고리즘",
    slug: "dijkstra",
    type: "concept",
    language: "javascript",
    order: 3,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🛣️ 다익스트라 알고리즘

**다익스트라** = 가중치 그래프에서 최단 경로 찾기!

**비유: 내비게이션** 🗺️
- 각 도로에 거리(가중치)가 있음
- 현재 위치에서 가장 가까운 곳부터 확인
- 점점 멀리 퍼져나가며 최단 거리 확정

**핵심 아이디어:**
1. 시작점의 거리 = 0, 나머지 = ∞
2. 가장 가까운 미방문 노드 선택 (그리디!)
3. 그 노드를 통해 이웃 거리 갱신
4. 모든 노드를 방문할 때까지 반복`,
        },
        {
          type: "text",
          content: `## ⚡ 시간 복잡도

| 구현 방법 | 시간 복잡도 |
|---------|-----------|
| 배열 사용 | O(V²) |
| 우선순위 큐(힙) | O((V+E) log V) |

> ⚠️ **제한**: 음의 가중치가 있으면 사용 불가! (벨만-포드 사용)

**활용:**
- 네비게이션 (실제 지도 앱!)
- 네트워크 라우팅
- 게임에서 경로 탐색`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "다익스트라 알고리즘 구현",
          code: `function dijkstra(graph, start) {
  const dist = {};
  const prev = {};
  const visited = new Set();

  // 모든 노드 거리를 무한으로 초기화
  for (const node in graph) {
    dist[node] = Infinity;
    prev[node] = null;
  }
  dist[start] = 0;

  while (visited.size < Object.keys(graph).length) {
    // 미방문 노드 중 가장 가까운 노드 선택
    let minNode = null;
    for (const node in dist) {
      if (!visited.has(node) && (minNode === null || dist[node] < dist[minNode])) {
        minNode = node;
      }
    }

    if (dist[minNode] === Infinity) break;
    visited.add(minNode);

    // 이웃 노드 거리 갱신
    for (const [neighbor, weight] of graph[minNode]) {
      const newDist = dist[minNode] + weight;
      if (newDist < dist[neighbor]) {
        dist[neighbor] = newDist;
        prev[neighbor] = minNode;
      }
    }
  }

  return { dist, prev };
}

// 경로 복원
function getPath(prev, end) {
  const path = [];
  let node = end;
  while (node) {
    path.unshift(node);
    node = prev[node];
  }
  return path;
}

// 사용 예시
const graph = {
  A: [['B', 4], ['C', 2]],
  B: [['A', 4], ['D', 3], ['E', 1]],
  C: [['A', 2], ['D', 4], ['F', 5]],
  D: [['B', 3], ['C', 4], ['E', 2]],
  E: [['B', 1], ['D', 2], ['F', 3]],
  F: [['C', 5], ['E', 3]],
};

const { dist, prev } = dijkstra(graph, 'A');
console.log(dist); // { A: 0, B: 4, C: 2, D: 6, E: 5, F: 7 }
console.log(getPath(prev, 'F')); // ['A', 'C', 'F'] 또는 최단 경로`,
        },
        {
          type: "quiz",
          question: "다익스트라 알고리즘을 사용할 수 없는 경우는?",
          options: [
            "방향 그래프",
            "가중치가 다른 그래프",
            "음의 가중치가 있는 그래프",
            "사이클이 있는 그래프",
          ],
          correct_index: 2,
          explanation:
            "다익스트라는 '한 번 확정된 최단 거리는 변하지 않는다'는 가정에 기반합니다. 음의 가중치가 있으면 이 가정이 깨집니다.",
        },
      ],
    },
  },
  {
    id: "lesson-5-3-4",
    module_id: "module-5-3",
    title: "백트래킹",
    slug: "backtracking",
    type: "code_along",
    language: "javascript",
    order: 4,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔙 백트래킹 (Backtracking)

**백트래킹** = "안 되면 돌아가서 다른 길로!"

**비유: 미로 탈출** 🏰
- 갈림길에서 하나를 선택
- 막다른 길이면 → 되돌아가서 다른 길 선택
- 출구를 찾을 때까지 반복!

**DFS + 가지치기(pruning)**:
- 모든 경우를 탐색하되
- "이 길은 답이 아님"을 미리 판단하면 스킵!`,
        },
        {
          type: "text",
          content: `## 📋 백트래킹 대표 문제

| 문제 | 설명 |
|------|------|
| N-Queen | N×N 체스판에 N개의 퀸 배치 ♛ |
| 순열/조합 | 모든 순열, 조합 생성 |
| 스도쿠 | 9×9 퍼즐 풀기 |
| 부분집합 합 | 합이 target인 부분집합 찾기 |

> 💡 **백트래킹 템플릿:**
> 1. 선택 (choose)
> 2. 탐색 (explore) — 재귀 호출
> 3. 되돌리기 (unchoose) — 원래 상태로 복원`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "백트래킹 예제들",
          code: `// 1. 순열 생성
function permutations(nums) {
  const result = [];

  function backtrack(current, remaining) {
    if (remaining.length === 0) {
      result.push([...current]);
      return;
    }
    for (let i = 0; i < remaining.length; i++) {
      current.push(remaining[i]);
      backtrack(current, [...remaining.slice(0, i), ...remaining.slice(i + 1)]);
      current.pop(); // 되돌리기!
    }
  }

  backtrack([], nums);
  return result;
}
console.log(permutations([1, 2, 3]));
// [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// 2. 조합 생성 (n개 중 k개 선택)
function combinations(n, k) {
  const result = [];

  function backtrack(start, current) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }
    // 가지치기: 남은 수가 충분한지 확인
    for (let i = start; i <= n - (k - current.length) + 1; i++) {
      current.push(i);
      backtrack(i + 1, current);
      current.pop();
    }
  }

  backtrack(1, []);
  return result;
}
console.log(combinations(4, 2));
// [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]

// 3. 부분집합 합
function subsetSum(nums, target) {
  const result = [];

  function backtrack(start, current, sum) {
    if (sum === target) { result.push([...current]); return; }
    if (sum > target) return; // 가지치기!

    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]);
      backtrack(i + 1, current, sum + nums[i]);
      current.pop();
    }
  }

  backtrack(0, [], 0);
  return result;
}`,
        },
        {
          type: "quiz",
          question: "백트래킹에서 '가지치기(pruning)'의 역할은?",
          options: [
            "트리의 높이를 줄인다",
            "불필요한 탐색을 미리 중단해서 성능을 올린다",
            "재귀 호출을 반복문으로 바꾼다",
            "결과를 정렬한다",
          ],
          correct_index: 1,
          explanation:
            "가지치기는 '이 경로는 답이 될 수 없다'고 판단되면 더 탐색하지 않고 돌아갑니다. 이를 통해 탐색 공간을 줄여 성능을 높입니다.",
        },
        {
          type: "challenge",
          title: "전화번호 문자 조합",
          description:
            "전화번호 키패드의 숫자로 만들 수 있는 모든 문자 조합을 구하세요.",
          starter_code: `// 2='abc', 3='def', 4='ghi', 5='jkl'
// 6='mno', 7='pqrs', 8='tuv', 9='wxyz'
// letterCombinations('23') → ['ad','ae','af','bd','be','bf','cd','ce','cf']
function letterCombinations(digits) {
  // TODO: 백트래킹으로 구현하세요
}

module.exports = letterCombinations;`,
          solution_code: `function letterCombinations(digits) {
  if (!digits) return [];
  const map = { 2:'abc', 3:'def', 4:'ghi', 5:'jkl', 6:'mno', 7:'pqrs', 8:'tuv', 9:'wxyz' };
  const result = [];

  function backtrack(index, current) {
    if (index === digits.length) {
      result.push(current);
      return;
    }
    for (const char of map[digits[index]]) {
      backtrack(index + 1, current + char);
    }
  }

  backtrack(0, '');
  return result;
}

module.exports = letterCombinations;`,
          test_cases: [
            {
              input: "'23'",
              expected_output: "['ad','ae','af','bd','be','bf','cd','ce','cf']",
            },
            { input: "''", expected_output: "[]" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-5-3-5",
    module_id: "module-5-3",
    title: "투 포인터와 슬라이딩 윈도우",
    slug: "two-pointers-sliding-window",
    type: "code_along",
    language: "javascript",
    order: 5,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 👈👉 투 포인터 & 슬라이딩 윈도우

**투 포인터** = 두 개의 포인터를 사용해서 탐색 범위를 좁히는 기법

**비유: 책의 앞뒤에서 동시에 읽기** 📖
- 왼쪽 포인터 → 오른쪽으로 이동
- 오른쪽 포인터 → 왼쪽으로 이동
- 만날 때까지!

**슬라이딩 윈도우** = 고정/가변 크기의 윈도우를 밀어가며 탐색

**비유: 기차 창문으로 풍경 보기** 🚂
- 창문(윈도우) 크기는 고정
- 기차가 움직이면 새 풍경이 들어오고 옛 풍경이 나감`,
        },
        {
          type: "text",
          content: `## 🎯 언제 사용?

**투 포인터:**
- 정렬된 배열에서 두 수의 합
- 팰린드롬 확인
- 물 채우기 문제 (Container With Most Water)

**슬라이딩 윈도우:**
- 연속 부분 배열의 최대/최소
- 특정 조건을 만족하는 최소/최대 윈도우
- 문자열에서 패턴 찾기

> 💡 O(n²)를 O(n)으로 줄이는 마법 같은 기법! ✨`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "투 포인터 & 슬라이딩 윈도우",
          code: `// 1. 투 포인터: 정렬된 배열에서 합이 target인 쌍
function twoSumSorted(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}
console.log(twoSumSorted([1, 3, 5, 7, 9], 8)); // [0, 4] (1+7? no, 1+9=10) → [1, 3]

// 2. 투 포인터: 팰린드롬 확인
function isPalindrome(s) {
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}

// 3. 슬라이딩 윈도우: 크기 k인 부분 배열의 최대 합
function maxSumSubarray(arr, k) {
  let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
  let maxSum = windowSum;

  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k]; // 새 요소 추가, 오래된 요소 제거
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}
console.log(maxSumSubarray([2, 1, 5, 1, 3, 2], 3)); // 9 (5+1+3)

// 4. 슬라이딩 윈도우: 합이 target 이상인 최소 길이 부분배열
function minSubArrayLen(target, nums) {
  let left = 0, sum = 0, minLen = Infinity;

  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      minLen = Math.min(minLen, right - left + 1);
      sum -= nums[left++];
    }
  }

  return minLen === Infinity ? 0 : minLen;
}
console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])); // 2 (4+3)`,
        },
        {
          type: "quiz",
          question:
            "슬라이딩 윈도우에서 새 요소를 추가하고 오래된 요소를 제거하는 이유는?",
          options: [
            "메모리를 절약하기 위해",
            "매번 합을 처음부터 계산하지 않아 O(n)으로 풀 수 있어서",
            "배열을 정렬하기 위해",
            "포인터를 이동하기 위해",
          ],
          correct_index: 1,
          explanation:
            "윈도우를 한 칸 이동할 때 새로 들어오는 값을 더하고 나가는 값을 빼면, 매번 합을 O(k)로 계산하지 않아도 됩니다.",
        },
        {
          type: "challenge",
          title: "중복 없는 가장 긴 부분 문자열",
          description:
            "문자열에서 중복 문자가 없는 가장 긴 부분 문자열의 길이를 구하세요.",
          starter_code: `// "abcabcbb" → 3 ("abc")
// "bbbbb" → 1 ("b")
function lengthOfLongestSubstring(s) {
  // TODO: 슬라이딩 윈도우로 구현하세요
}

module.exports = lengthOfLongestSubstring;`,
          solution_code: `function lengthOfLongestSubstring(s) {
  const charIndex = new Map();
  let maxLen = 0, left = 0;

  for (let right = 0; right < s.length; right++) {
    if (charIndex.has(s[right]) && charIndex.get(s[right]) >= left) {
      left = charIndex.get(s[right]) + 1;
    }
    charIndex.set(s[right], right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}

module.exports = lengthOfLongestSubstring;`,
          test_cases: [
            { input: "'abcabcbb'", expected_output: "3" },
            { input: "'bbbbb'", expected_output: "1" },
            { input: "'pwwkew'", expected_output: "3" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 5, MODULE 5-4: 코딩 테스트 실전
  // =========================================================================
  {
    id: "lesson-5-4-1",
    module_id: "module-5-4",
    title: "코딩 테스트 문제 유형",
    slug: "problem-types",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📋 코딩 테스트 문제 유형

코딩 테스트에서 자주 출제되는 유형을 알면, 문제를 보자마자 "아, 이건 DP구나!" 판단할 수 있어요! 🎯

**주요 유형 분류:**

1. **구현/시뮬레이션** (30%) — 문제 그대로 코딩
2. **그래프/탐색** (25%) — BFS, DFS, 다익스트라
3. **DP** (20%) — 점화식 찾기
4. **그리디** (10%) — 최적 선택
5. **자료구조** (10%) — 스택, 큐, 힙, 해시맵
6. **이진 탐색** (5%) — 매개변수 탐색`,
        },
        {
          type: "text",
          content: `## 🔍 유형 판별 치트시트

| 키워드 | 유형 | 알고리즘 |
|--------|------|---------|
| "최단 거리" | 그래프 | BFS/다익스트라 |
| "최소 비용" | DP/그리디 | 점화식/정렬 |
| "모든 경우의 수" | 백트래킹 | 재귀+가지치기 |
| "연속 부분 배열" | 슬라이딩 윈도우 | 투 포인터 |
| "정렬된 + 찾기" | 이진 탐색 | lower bound |
| "순서대로 처리" | 스택/큐 | LIFO/FIFO |
| "우선순위" | 힙 | 우선순위 큐 |
| "~를 만족하는 최소/최대" | 이진 탐색 | 매개변수 탐색 |

> 💡 **팁**: 제한 조건을 먼저 보세요!
> - N ≤ 100: O(n³) 가능 → 브루트포스
> - N ≤ 10,000: O(n²) 가능 → DP, 이중 루프
> - N ≤ 1,000,000: O(n log n) 필요 → 정렬, 이진탐색
> - N ≤ 100,000,000: O(n) 또는 O(log n) 필요 → 수학, 이진탐색`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "유형별 접근 예시",
          code: `// 문제: "배열에서 합이 K인 연속 부분 배열의 개수"
// → 키워드: "연속 부분 배열" → 슬라이딩 윈도우 or 누적합

// 풀이: 누적합 + 해시맵 (O(n))
function subarraySum(nums, k) {
  const prefixCount = new Map([[0, 1]]);
  let sum = 0, count = 0;

  for (const num of nums) {
    sum += num;
    if (prefixCount.has(sum - k)) {
      count += prefixCount.get(sum - k);
    }
    prefixCount.set(sum, (prefixCount.get(sum) || 0) + 1);
  }
  return count;
}

// 문제: "N×N 격자에서 (0,0)에서 (N-1,N-1)까지 최단 거리"
// → 키워드: "최단 거리" + "격자" → BFS

// 문제: "동전으로 금액 만드는 최소 동전 수"
// → 키워드: "최소" + "방법 수" → DP

// 문제: "회의실 최대 배정"
// → 키워드: "최대" + "겹치지 않게" → 그리디 (끝나는 시간 정렬)

console.log(subarraySum([1, 1, 1], 2)); // 2
console.log(subarraySum([1, 2, 3], 3)); // 2 ([1,2] and [3])`,
        },
        {
          type: "quiz",
          question:
            "'정렬된 배열에서 합이 target인 두 수를 찾으시오' — 어떤 기법을 사용해야 할까요?",
          options: [
            "이중 for문 O(n²)",
            "투 포인터 O(n)",
            "DFS O(2^n)",
            "DP O(n·target)",
          ],
          correct_index: 1,
          explanation:
            "정렬된 배열 + 두 수의 합 = 투 포인터의 전형적인 문제! 양 끝에서 시작해서 합을 비교하며 좁혀갑니다.",
        },
      ],
    },
  },
  {
    id: "lesson-5-4-2",
    module_id: "module-5-4",
    title: "시간 관리 전략",
    slug: "time-strategy",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# ⏰ 코딩 테스트 시간 관리

실력만큼 중요한 것이 **시간 관리**입니다! 🎯

**일반적인 코딩 테스트 구성:**
- 3~5문제, 2~3시간
- 난이도: 쉬움 → 어려움

**시간 배분 전략 (3문제 2시간 기준):**
| 문제 | 시간 | 전략 |
|------|------|------|
| 1번 (쉬움) | 20분 | 빠르게 정확하게 |
| 2번 (보통) | 40분 | 핵심 로직에 집중 |
| 3번 (어려움) | 40분 | 부분 점수 노리기 |
| 검토 | 20분 | 엣지 케이스 확인 |`,
        },
        {
          type: "text",
          content: `## 💡 실전 팁

**풀이 전:**
1. 모든 문제를 먼저 읽기 (5분)
2. 쉬운 것부터 풀기
3. 제한 조건 확인 → 시간 복잡도 역산

**풀이 중:**
1. 예제부터 손으로 풀기 ✍️
2. 10분 안에 아이디어가 안 나오면 → 다음 문제로
3. 완벽한 풀이 < 동작하는 풀이

**풀이 후:**
1. 엣지 케이스 테스트 (빈 배열, 0, 음수, 최댓값)
2. 오프바이원(Off-by-one) 에러 확인
3. 시간/메모리 초과 가능성 검토

> 🎯 **가장 중요한 원칙**: 다 못 풀어도 괜찮다! 풀 수 있는 것을 확실하게 맞추자.`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "자주 틀리는 엣지 케이스",
          code: `// 1. 빈 배열 처리
function findMax(arr) {
  if (arr.length === 0) return -Infinity; // ← 빈 배열!
  return Math.max(...arr);
}

// 2. Off-by-one 에러
function range(n) {
  // ❌ for (let i = 0; i <= n; i++) → n+1개
  // ✅ for (let i = 0; i < n; i++) → n개
  const result = [];
  for (let i = 0; i < n; i++) result.push(i);
  return result;
}

// 3. 정수 오버플로우 (큰 수)
function factorial(n) {
  // n이 크면 Number 범위 초과!
  // BigInt 사용
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) {
    result *= i;
  }
  return result;
}

// 4. 문자열 비교 주의
console.log('10' > '9');   // false! (문자열 비교)
console.log(10 > 9);       // true (숫자 비교)

// 5. 부동소수점 비교
console.log(0.1 + 0.2 === 0.3); // false!
console.log(Math.abs(0.1 + 0.2 - 0.3) < 1e-10); // true ✅`,
        },
        {
          type: "quiz",
          question:
            "코딩 테스트에서 N ≤ 100,000일 때 사용 가능한 최대 시간 복잡도는?",
          options: ["O(n³)", "O(n²)", "O(n log n)", "O(n)만 가능"],
          correct_index: 2,
          explanation:
            "N=100,000일 때 O(n²)=10^10으로 시간 초과. O(n log n)≈1.7×10^6으로 충분합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-5-4-3",
    module_id: "module-5-4",
    title: "자주 나오는 20가지 패턴",
    slug: "top-20-patterns",
    type: "concept",
    language: "javascript",
    order: 3,
    estimated_minutes: 30,
    xp_reward: 35,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🏆 코딩 테스트 TOP 20 패턴

이 패턴들만 알면 대부분의 코딩 테스트를 풀 수 있습니다! 🎯

**기본 패턴 (1-10):**
1. 해시맵 빈도수 세기
2. 투 포인터
3. 슬라이딩 윈도우
4. 이진 탐색
5. BFS (최단 거리)
6. DFS (탐색/백트래킹)
7. 정렬 + 그리디
8. 스택 (괄호, 모노톤 스택)
9. DP (1차원)
10. DP (2차원)`,
        },
        {
          type: "text",
          content: `**심화 패턴 (11-20):**
11. 누적합 (Prefix Sum)
12. 유니온 파인드 (Union-Find)
13. 위상 정렬 (Topological Sort)
14. 트라이 (Trie)
15. 비트마스크
16. 매개변수 탐색
17. 최소 스패닝 트리
18. 세그먼트 트리
19. 분할 정복
20. 좌표 압축

> 💡 1-10번만 확실히 해도 코딩 테스트 합격률이 크게 올라갑니다!
> 11-20번은 상위 기업이나 대회를 준비할 때 공부하세요.

**학습 순서 추천:**
해시맵 → 투포인터 → BFS/DFS → DP → 이진탐색 → 그리디 → 스택 → 나머지`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "자주 쓰이는 패턴 코드 스니펫",
          code: `// 패턴 1: 해시맵 빈도수
const freq = {};
for (const item of arr) freq[item] = (freq[item] || 0) + 1;

// 패턴 2: 투 포인터 (정렬된 배열)
let left = 0, right = arr.length - 1;
while (left < right) {
  // 조건에 따라 left++ 또는 right--
}

// 패턴 3: 슬라이딩 윈도우
let windowStart = 0;
for (let windowEnd = 0; windowEnd < arr.length; windowEnd++) {
  // 윈도우에 추가
  while (/* 조건 초과 */) {
    // 윈도우에서 제거
    windowStart++;
  }
  // 결과 갱신
}

// 패턴 5: BFS 템플릿
function bfsTemplate(start) {
  const queue = [start];
  const visited = new Set([start]);
  let distance = 0;
  while (queue.length > 0) {
    const size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      // 처리
      for (const next of getNeighbors(node)) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    distance++;
  }
}

// 패턴 11: 누적합
const prefix = [0];
for (const num of arr) prefix.push(prefix.at(-1) + num);
// 구간 합: prefix[right+1] - prefix[left]`,
        },
        {
          type: "quiz",
          question:
            "문자열에서 특정 패턴의 아나그램 개수를 찾는 문제는 어떤 패턴 조합을 사용하나요?",
          options: [
            "DFS + DP",
            "슬라이딩 윈도우 + 해시맵",
            "이진 탐색 + 투 포인터",
            "BFS + 그리디",
          ],
          correct_index: 1,
          explanation:
            "고정 크기(패턴 길이)의 윈도우를 밀면서, 해시맵으로 각 문자의 빈도를 비교합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-5-4-4",
    module_id: "module-5-4",
    title: "모의 코딩 테스트",
    slug: "mock-test",
    type: "project",
    language: "javascript",
    order: 4,
    estimated_minutes: 30,
    xp_reward: 50,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎯 모의 코딩 테스트

실전처럼 시간을 재고 3문제를 풀어봅시다! ⏱️

**규칙:**
- 제한 시간: 90분
- 문제 3개 (쉬움/보통/어려움)
- 외부 검색 금지!
- 풀이 과정을 주석으로 기록

**준비되셨나요? Let's go! 💪**`,
        },
        {
          type: "text",
          content: `## 📋 문제 목록

**문제 1 (쉬움, 20분)**: 두 수의 합
- 배열에서 합이 target인 두 수의 인덱스를 반환

**문제 2 (보통, 35분)**: 가장 긴 증가 부분 수열 (LIS)
- 배열에서 가장 긴 증가하는 부분 수열의 길이

**문제 3 (어려움, 35분)**: 단어 변환
- begin에서 target으로 한 글자씩 바꿔가며 도달하는 최소 변환 횟수

> 🎯 다 못 풀어도 괜찮아요. 과정이 중요합니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "문제 1 참고: Two Sum",
          code: `// 문제: nums에서 두 수의 합이 target인 인덱스 쌍을 반환
// 예: twoSum([2, 7, 11, 15], 9) → [0, 1]

// 풀이 과정:
// 1. 브루트포스 O(n²) → 해시맵 O(n) 최적화
// 2. 각 숫자를 보면서 "나와 합이 target인 수가 이미 나왔나?" 확인

function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

// 이런 식으로 풀이 과정을 기록하면 면접에서도 좋은 인상을 줍니다!`,
        },
        {
          type: "quiz",
          question: "코딩 테스트에서 가장 먼저 해야 할 일은?",
          options: [
            "바로 코드를 작성한다",
            "문제를 읽고 예제를 손으로 풀어본다",
            "최적의 알고리즘을 고민한다",
            "엣지 케이스를 생각한다",
          ],
          correct_index: 1,
          explanation:
            "예제를 손으로 풀어보면 문제를 정확히 이해하고, 패턴을 파악하기 쉬워집니다. 코드는 그 다음!",
        },
        {
          type: "challenge",
          title: "모의 테스트: 가장 긴 증가 부분 수열 (LIS)",
          description:
            "배열에서 가장 긴 증가하는 부분 수열의 길이를 구하세요. (DP 사용)",
          starter_code: `// lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]) → 4
// 증가 부분 수열: [2, 3, 7, 101] 또는 [2, 5, 7, 101]
function lengthOfLIS(nums) {
  // TODO: DP로 구현하세요
  // dp[i] = nums[i]를 마지막으로 하는 LIS 길이
}

module.exports = lengthOfLIS;`,
          solution_code: `function lengthOfLIS(nums) {
  if (nums.length === 0) return 0;
  const dp = new Array(nums.length).fill(1);

  for (let i = 1; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }

  return Math.max(...dp);
}

module.exports = lengthOfLIS;`,
          test_cases: [
            { input: "[10, 9, 2, 5, 3, 7, 101, 18]", expected_output: "4" },
            { input: "[0, 1, 0, 3, 2, 3]", expected_output: "4" },
            { input: "[7, 7, 7, 7]", expected_output: "1" },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 6, MODULE 6-1: AI 시대의 코딩
  // =========================================================================
  {
    id: "lesson-6-1-1",
    module_id: "module-6-1",
    title: "바이브 코딩이란?",
    slug: "vibe-coding-definition",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 10,
    xp_reward: 15,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎵 바이브 코딩이란?

**바이브 코딩(Vibe Coding)** = AI와 함께 "느낌"으로 코딩하는 것!

> "코드를 한 줄 한 줄 쓰는 대신, AI에게 원하는 것을 설명하고 결과를 받아들이는 것" — Andrej Karpathy

**전통적 코딩** 🖥️
- 모든 코드를 직접 작성
- 문법, 패턴 암기 필요
- 시간이 오래 걸림

**바이브 코딩** 🎵
- AI에게 "이런 거 만들어줘" 요청
- AI가 코드를 생성
- 내가 검토하고 방향을 잡아줌`,
        },
        {
          type: "text",
          content: `## 🤔 바이브 코딩은 코딩을 대체하나?

**아닙니다!** 오히려 코딩 실력이 더 중요해집니다.

**비유: 자율주행과 운전면허** 🚗
- 자율주행이 있어도 운전을 알아야 비상 시 대처 가능
- AI 코딩이 있어도 코드를 이해해야 올바른 결과를 얻음

**바이브 코더에게 필요한 역량:**
1. 🎯 **명확한 요구사항 정의** — AI에게 뭘 원하는지 정확히 전달
2. 👀 **코드 리뷰 능력** — AI가 만든 코드가 올바른지 판단
3. 🏗️ **아키텍처 이해** — 전체 구조를 설계하는 능력
4. 🐛 **디버깅 스킬** — AI도 버그를 만든다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "바이브 코딩 워크플로우 예시",
          code: `// 1단계: AI에게 요청 (프롬프트)
// "사용자 목록을 보여주는 React 컴포넌트를 만들어줘.
//  검색 기능과 페이지네이션이 있어야 해."

// 2단계: AI가 생성한 코드 검토
import { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;

  useEffect(() => {
    fetch(\`/api/users?search=\${search}&page=\${page}&limit=\${perPage}\`)
      .then(res => res.json())
      .then(data => setUsers(data));
  }, [search, page]);

  return (
    <div>
      <input
        value={search}
        onChange={e => { setSearch(e.target.value); setPage(1); }}
        placeholder="사용자 검색..."
      />
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>
      <button onClick={() => setPage(p => Math.max(1, p - 1))}>이전</button>
      <span>페이지 {page}</span>
      <button onClick={() => setPage(p => p + 1)}>다음</button>
    </div>
  );
}

// 3단계: 내가 수정/개선
// - 에러 처리 추가, 로딩 상태, 디바운스 적용 등`,
        },
        {
          type: "quiz",
          question: "바이브 코딩에서 가장 중요한 역량은?",
          options: [
            "빠른 타이핑 속도",
            "모든 문법을 암기하는 것",
            "AI에게 명확히 요청하고 결과를 검증하는 능력",
            "가능한 많은 프레임워크를 아는 것",
          ],
          correct_index: 2,
          explanation:
            "바이브 코딩의 핵심은 AI에게 원하는 것을 명확히 전달하고, 결과물이 올바른지 판단할 수 있는 능력입니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-1-2",
    module_id: "module-6-1",
    title: "AI 코딩 도구 소개",
    slug: "ai-coding-tools",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🛠️ AI 코딩 도구 총정리

2025년 현재 가장 핵심적인 AI 코딩 도구들! 🚀

**1. Claude Code** (Anthropic) 🤖
- 터미널 기반의 AI 코딩 에이전트
- 파일 읽기/쓰기, 명령 실행 가능
- 전체 프로젝트 맥락 이해
- 가장 강력한 코드 생성/수정 능력

**2. Cursor** (커서) 🖱️
- VS Code 기반의 AI IDE
- Cmd+K로 인라인 코드 생성
- Composer로 멀티 파일 편집
- AI와 대화하며 코딩`,
        },
        {
          type: "text",
          content: `**3. GitHub Copilot** 🐙
- VS Code 확장, 자동 완성 중심
- 주석을 코드로 변환
- 가장 오래된 AI 코딩 도구

**4. 기타 도구들**
- **v0.dev**: UI 컴포넌트 생성
- **bolt.new**: 풀스택 앱 생성
- **Replit Agent**: 앱 자동 빌드

## ⚖️ 도구 비교

| 도구 | 강점 | 적합한 용도 |
|------|------|-----------|
| Claude Code | 프로젝트 전체 이해 | 대규모 프로젝트, 복잡한 작업 |
| Cursor | IDE 통합, 빠른 편집 | 일상 코딩, 인라인 수정 |
| Copilot | 자동 완성 | 코드 빠르게 작성 |
| v0/bolt | 프로토타이핑 | MVP 빠르게 만들기 |`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "각 도구의 사용 예시",
          code: `// === Claude Code ===
// 터미널에서:
// > "이 프로젝트에 다크 모드를 추가해줘.
//    Tailwind CSS를 사용하고 있고,
//    시스템 설정을 따르도록 해줘."
// → Claude Code가 관련 파일을 모두 찾아서 수정!

// === Cursor ===
// 에디터에서 Cmd+K:
// "이 함수를 TypeScript로 변환해줘"
function add(a, b) { return a + b; }
// → 결과:
// function add(a: number, b: number): number { return a + b; }

// === Copilot ===
// 주석을 쓰면 자동으로 코드 제안:
// 배열에서 중복을 제거하는 함수
function removeDuplicates(arr) {
  return [...new Set(arr)]; // ← Copilot이 자동 제안!
}

// === v0.dev ===
// "로그인 페이지를 만들어줘.
//  이메일/비밀번호 입력과 소셜 로그인 버튼이 있는
//  모던한 디자인으로."
// → 완성된 React 컴포넌트 + Tailwind CSS 코드 생성!`,
        },
        {
          type: "quiz",
          question:
            "프로젝트 전체를 이해하고 여러 파일을 동시에 수정하는 데 가장 적합한 도구는?",
          options: ["GitHub Copilot", "v0.dev", "Claude Code", "bolt.new"],
          correct_index: 2,
          explanation:
            "Claude Code는 전체 프로젝트 파일을 읽고, 여러 파일을 한 번에 수정할 수 있는 에이전트 기반 도구입니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-1-3",
    module_id: "module-6-1",
    title: "프롬프트 엔지니어링 기초",
    slug: "prompt-engineering-basics",
    type: "concept",
    language: "javascript",
    order: 3,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📝 프롬프트 엔지니어링 기초

**프롬프트** = AI에게 보내는 요청/명령

좋은 프롬프트 = 좋은 결과! 🎯

**비유: 레스토랑 주문** 🍽️
- ❌ "맛있는 거 주세요" → 뭘 줄지 모름
- ✅ "매운맛 레벨 2의 해물 파스타, 면은 알덴테로, 치즈 많이요" → 정확한 결과!

**좋은 프롬프트의 공식:**
> 역할 + 맥락 + 구체적 요청 + 제약 조건 + 출력 형식`,
        },
        {
          type: "text",
          content: `## 🎯 프롬프트 개선 비교

**❌ 나쁜 프롬프트:**
"로그인 만들어줘"

**✅ 좋은 프롬프트:**
"Next.js 14 App Router + Supabase Auth를 사용해서 로그인 페이지를 만들어줘.
- 이메일/비밀번호 로그인
- Google OAuth 소셜 로그인
- 에러 메시지 표시 (한국어)
- Tailwind CSS로 스타일링
- 모바일 반응형
- 로그인 성공 시 /dashboard로 리다이렉트"

> 💡 **핵심**: AI에게 컨텍스트를 많이 줄수록 결과가 좋아집니다!

**5가지 개선 전략:**
1. **구체적으로**: "버튼" → "파란색 라운드 버튼, 호버 시 진해짐"
2. **예시 제공**: "이런 형태로: { id: 1, name: '...' }"
3. **단계별로**: "먼저 ~하고, 그 다음 ~해줘"
4. **제약 조건**: "TypeScript 사용, console.log 금지"
5. **역할 부여**: "시니어 백엔드 개발자로서..."`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "프롬프트 엔지니어링 패턴",
          code: `// 패턴 1: 역할 + 맥락 + 요청
// "당신은 Next.js 전문 시니어 개발자입니다.
//  현재 프로젝트는 블로그 플랫폼이며 Supabase를 사용합니다.
//  게시글 검색 기능을 추가해주세요."

// 패턴 2: Few-shot (예시 제공)
// "다음 패턴으로 API 엔드포인트를 만들어줘:
//
//  기존 예시:
//  GET /api/users → 사용자 목록 조회
//  POST /api/users → 사용자 생성
//
//  만들어줘:
//  GET /api/posts → ?
//  POST /api/posts → ?"

// 패턴 3: 단계별 요청
// "1단계: posts 테이블의 Prisma 스키마 정의
//  2단계: CRUD API 라우트 생성
//  3단계: 프론트엔드 목록 페이지 구현
//  각 단계의 코드를 보여줘."

// 패턴 4: 제약 조건 명시
// "이 코드를 리팩토링해줘.
//  조건:
//  - TypeScript strict 모드
//  - any 타입 사용 금지
//  - 함수는 20줄 이하
//  - 에러 핸들링 필수"`,
        },
        {
          type: "quiz",
          question: "다음 중 가장 좋은 프롬프트는?",
          options: [
            "투두 앱 만들어줘",
            "React로 투두 앱 만들어줘",
            "React + TypeScript로 투두 앱을 만들어줘. 추가/삭제/완료 토글 기능, localStorage 저장, 필터링(전체/완료/미완료) 포함",
            "최고의 투두 앱을 만들어줘. 예쁘게.",
          ],
          correct_index: 2,
          explanation:
            "기술 스택, 기능 목록, 구체적인 요구사항이 포함된 프롬프트가 가장 좋은 결과를 만듭니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-1-4",
    module_id: "module-6-1",
    title: "AI 코드 이해하기",
    slug: "understanding-ai-code",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔍 AI 코드 이해하기

AI가 생성한 코드를 "맹목적으로 복사"하면 안 됩니다! 🚫

**AI 코드의 특징:**
- ✅ 빠르게 작동하는 코드 생성
- ✅ 일반적인 패턴과 모범 사례 적용
- ⚠️ 때때로 "그럴듯하지만 틀린" 코드
- ⚠️ 보안 취약점이 있을 수 있음
- ⚠️ 비효율적인 코드를 생성하기도 함

**비유: AI는 훌륭한 인턴** 👨‍💼
- 빠르게 초안을 만들어줌
- 하지만 시니어 개발자(당신!)의 검토가 필수!`,
        },
        {
          type: "text",
          content: `## ✅ AI 코드 검토 체크리스트

| 항목 | 확인 내용 |
|------|---------|
| 🐛 정확성 | 원래 요구사항을 충족하나? |
| 🔒 보안 | SQL Injection, XSS 취약점은 없나? |
| ⚡ 성능 | 불필요한 반복이나 메모리 낭비는 없나? |
| 📖 가독성 | 변수명, 함수명이 명확한가? |
| 🧪 엣지케이스 | 빈 값, null, 큰 입력도 처리되나? |
| 📦 의존성 | 불필요한 라이브러리를 추가하진 않았나? |

> 💡 **"이 코드가 왜 이렇게 작성되었는지" 설명할 수 없다면, 사용하지 마세요!**`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "AI 코드 검토 예시",
          code: `// AI가 생성한 코드 (문제가 있음!)
async function getUser(id) {
  const user = await db.query(\`SELECT * FROM users WHERE id = \${id}\`);
  return user;
}
// 🚨 문제 1: SQL Injection 취약! → 매개변수화 쿼리 필요
// 🚨 문제 2: 에러 처리 없음
// 🚨 문제 3: SELECT * 대신 필요한 컬럼만

// ✅ 수정된 코드
async function getUser(id) {
  try {
    const [user] = await db.query(
      'SELECT id, name, email FROM users WHERE id = $1',
      [id]
    );
    if (!user) throw new Error('사용자를 찾을 수 없습니다');
    return user;
  } catch (error) {
    console.error('사용자 조회 실패:', error.message);
    throw error;
  }
}

// AI에게 코드를 설명해달라고 요청하기
// "이 코드를 한 줄씩 설명해줘. 특히 보안 관련 부분을 중점적으로."
// "이 코드의 잠재적인 버그나 보안 취약점을 찾아줘."
// "이 코드를 프로덕션에서 사용해도 될까? 개선점을 알려줘."`,
        },
        {
          type: "quiz",
          question: "AI가 생성한 코드에서 가장 먼저 확인해야 할 것은?",
          options: [
            "코드가 예쁜지",
            "최신 문법을 사용하는지",
            "요구사항을 정확히 충족하는지",
            "코드가 짧은지",
          ],
          correct_index: 2,
          explanation:
            "아무리 깔끔한 코드라도 원래 요청한 기능을 제대로 구현하지 않으면 의미가 없습니다. 정확성이 최우선!",
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 6, MODULE 6-2: 프롬프트 작성법
  // =========================================================================
  {
    id: "lesson-6-2-1",
    module_id: "module-6-2",
    title: "좋은 프롬프트 vs 나쁜 프롬프트",
    slug: "good-vs-bad-prompts",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 👍 좋은 프롬프트 vs 👎 나쁜 프롬프트

프롬프트의 품질 = 결과의 품질! 🎯

**나쁜 프롬프트의 특징:**
- 모호함: "좋은 코드 써줘"
- 너무 짧음: "로그인"
- 맥락 부재: 기술 스택, 현재 상황 누락
- 한 번에 너무 많은 요청

**좋은 프롬프트의 특징:**
- 구체적: 기능, 기술, 제약 조건 명시
- 맥락 있음: 현재 프로젝트 상태 설명
- 단계적: 하나씩 요청
- 예시 포함: 원하는 결과의 예시`,
        },
        {
          type: "text",
          content: `## 📊 Before & After 비교

**요청: API 만들기**

❌ Before: "게시글 API 만들어줘"

✅ After:
"Express.js + Prisma로 게시글 CRUD REST API를 만들어줘.

환경:
- Node.js 20, TypeScript
- PostgreSQL (Prisma ORM)
- 현재 User 모델은 이미 있음

요구사항:
- GET /api/posts (목록, 페이지네이션: page, limit 쿼리)
- GET /api/posts/:id (상세)
- POST /api/posts (생성, title과 body 필수)
- PUT /api/posts/:id (수정)
- DELETE /api/posts/:id (삭제)
- 인증 미들웨어 적용 (POST/PUT/DELETE)
- 에러 응답 형식: { error: string, code: number }
- Zod로 입력 검증"

> 💡 **결과 차이**: 나쁜 프롬프트는 5번 수정해야 할 것을, 좋은 프롬프트는 1번에 끝냅니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "프롬프트 품질에 따른 결과 차이",
          code: `// ❌ 나쁜 프롬프트: "유효성 검사 함수 만들어줘"
// → AI 결과: 뭘 검사하는지 몰라서 일반적인 코드 생성
function validate(input) {
  return input !== null && input !== undefined;
}

// ✅ 좋은 프롬프트:
// "회원가입 폼의 유효성 검사 함수를 만들어줘.
//  필드: email, password, name
//  조건:
//  - email: 유효한 이메일 형식
//  - password: 8자 이상, 대문자+소문자+숫자 포함
//  - name: 2-20자, 특수문자 불가
//  반환: { valid: boolean, errors: { [field]: string } }"

// → AI 결과: 정확히 원하는 코드!
function validateSignup({ email, password, name }) {
  const errors = {};

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = '유효한 이메일을 입력해주세요';
  }

  if (!password || password.length < 8) {
    errors.password = '비밀번호는 8자 이상이어야 합니다';
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.password = '대문자, 소문자, 숫자를 모두 포함해주세요';
  }

  if (!name || name.length < 2 || name.length > 20) {
    errors.name = '이름은 2-20자여야 합니다';
  } else if (/[^a-zA-Z가-힣\s]/.test(name)) {
    errors.name = '특수문자는 사용할 수 없습니다';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}`,
        },
        {
          type: "quiz",
          question: "프롬프트를 개선하는 가장 효과적인 방법은?",
          options: [
            "더 길게 쓰기",
            "전문 용어를 많이 사용하기",
            "구체적인 요구사항과 제약 조건을 포함하기",
            "AI에게 칭찬하기",
          ],
          correct_index: 2,
          explanation:
            "구체적인 요구사항(기능, 기술 스택, 입출력 형식)과 제약 조건을 명시하면 AI가 원하는 결과를 더 정확히 생성합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-2-2",
    module_id: "module-6-2",
    title: "EPCT 방법론",
    slug: "epct-methodology",
    type: "concept",
    language: "javascript",
    order: 2,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📐 EPCT 프롬프트 방법론

체계적인 프롬프트 작성을 위한 프레임워크!

**E** — Expert (전문가 역할)
"당신은 10년 경력의 풀스택 개발자입니다"

**P** — Purpose (목적)
"사용자 인증 시스템을 구현하려고 합니다"

**C** — Context (맥락)
"Next.js 14 + Supabase 프로젝트, TypeScript 사용"

**T** — Task (구체적 작업)
"이메일/비밀번호 로그인 API를 만들어주세요"`,
        },
        {
          type: "text",
          content: `## 📝 EPCT 실전 예시

**E**: "당신은 React와 Tailwind CSS 전문 프론트엔드 개발자입니다."

**P**: "SaaS 대시보드의 사이드바 네비게이션을 만들고 싶습니다."

**C**:
- Next.js 14 App Router
- Tailwind CSS + shadcn/ui
- 메뉴 항목: 대시보드, 프로젝트, 팀, 설정
- 모바일에서는 햄버거 메뉴로 변경
- 현재 페이지 하이라이트 필요

**T**: "반응형 사이드바 컴포넌트를 만들어주세요. 데스크톱에서는 왼쪽 고정, 모바일에서는 슬라이드 인/아웃 방식으로요."

> 💡 EPCT를 매번 완벽히 지킬 필요는 없어요. "맥락이 부족하다"고 느낄 때 이 프레임워크를 떠올리세요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "EPCT로 작성한 프롬프트 결과",
          code: `// EPCT 프롬프트:
// E: 시니어 백엔드 개발자
// P: 파일 업로드 기능 구현
// C: Express.js, multer, S3, 이미지만 허용, 5MB 제한
// T: 프로필 이미지 업로드 API 엔드포인트 구현

// → AI 결과 (EPCT 덕분에 한 번에 정확!)
const multer = require('multer');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const sharp = require('sharp');

const s3 = new S3Client({ region: process.env.AWS_REGION });

const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('이미지 파일만 업로드 가능합니다'));
  },
});

app.post('/api/profile/avatar',
  authenticate,
  upload.single('avatar'),
  async (req, res) => {
    try {
      // 이미지 리사이즈
      const optimized = await sharp(req.file.buffer)
        .resize(200, 200, { fit: 'cover' })
        .webp({ quality: 80 })
        .toBuffer();

      const key = \`avatars/\${req.user.id}.webp\`;
      await s3.send(new PutObjectCommand({
        Bucket: process.env.S3_BUCKET,
        Key: key,
        Body: optimized,
        ContentType: 'image/webp',
      }));

      const url = \`https://\${process.env.S3_BUCKET}.s3.amazonaws.com/\${key}\`;
      await db.user.update({ where: { id: req.user.id }, data: { avatar: url } });

      res.json({ avatar: url });
    } catch (error) {
      res.status(500).json({ error: '업로드에 실패했습니다' });
    }
  }
);`,
        },
        {
          type: "quiz",
          question: "EPCT에서 C(Context)가 중요한 이유는?",
          options: [
            "AI가 더 친절하게 답변해서",
            "프로젝트의 기술 스택과 상황을 알아야 맞는 코드를 생성하니까",
            "코드가 더 짧아져서",
            "AI가 더 빨리 답변해서",
          ],
          correct_index: 1,
          explanation:
            "React 프로젝트에 Vue 코드를 줄 수 있고, TypeScript 프로젝트에 JavaScript를 줄 수 있습니다. 맥락이 있어야 정확한 결과를 얻습니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-2-3",
    module_id: "module-6-2",
    title: "맥락 제공하기",
    slug: "providing-context",
    type: "code_along",
    language: "javascript",
    order: 3,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📋 맥락 제공하기

AI에게 맥락을 잘 주면 결과가 10배 좋아집니다! 🚀

**맥락의 종류:**
1. **프로젝트 맥락**: 기술 스택, 구조, 규칙
2. **파일 맥락**: 관련 코드, 기존 패턴
3. **비즈니스 맥락**: 왜 이것을 만드는지, 사용자는 누구인지
4. **대화 맥락**: 이전 대화에서 정한 것들

**비유: 의사에게 증상 설명하기** 🏥
- ❌ "배가 아파요" → 수십 가지 가능성
- ✅ "어제 회 먹었고, 오늘 아침부터 왼쪽 아랫배가 콕콕 쑤셔요, 열은 없어요" → 정확한 진단!`,
        },
        {
          type: "text",
          content: `## 🎯 효과적인 맥락 제공 방법

**1. CLAUDE.md 파일 (Claude Code용)**
- 프로젝트 루트에 규칙/컨벤션 정의
- AI가 자동으로 읽고 따름

**2. 코드 블록으로 기존 코드 공유**
\`\`\`
"현재 이런 코드가 있어:
[기존 코드]
여기에 ~기능을 추가해줘"
\`\`\`

**3. 디렉토리 구조 공유**
\`\`\`
"프로젝트 구조:
src/
  components/
  pages/
  lib/
  styles/"
\`\`\`

**4. 에러 메시지 전체 복사**
- 에러의 일부가 아니라 전체 스택 트레이스!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "CLAUDE.md 예시와 맥락 제공",
          code: `// CLAUDE.md 예시
// # 프로젝트: CodeVerse 코딩 교육 SaaS
//
// ## 기술 스택
// - Next.js 14 App Router (TypeScript)
// - Supabase (Auth, DB, Storage)
// - Tailwind CSS + shadcn/ui
// - Framer Motion (애니메이션)
//
// ## 코딩 규칙
// - 컴포넌트: PascalCase, 한 파일에 한 컴포넌트
// - 함수: camelCase, async/await 사용
// - 서버 컴포넌트 기본, 필요시만 'use client'
// - 에러는 한국어로 표시
// - console.log 프로덕션 코드에 금지
//
// ## 디렉토리 규칙
// - app/ : 라우트 (page, layout, loading, error)
// - components/ : 공유 컴포넌트
// - lib/ : 유틸리티, Supabase 클라이언트
// - types/ : TypeScript 타입 정의

// 맥락 제공 프롬프트 예시:
// "현재 사용자 인증은 Supabase Auth를 사용하고 있고,
//  lib/supabase/server.ts에 서버 클라이언트가 있어.
//  아래는 현재 로그인 페이지 코드야:
//  [코드 붙여넣기]
//  여기에 비밀번호 재설정 기능을 추가해줘.
//  - /auth/reset-password 페이지
//  - 이메일 입력 → 재설정 링크 발송
//  - 링크 클릭 → 새 비밀번호 입력 페이지"`,
        },
        {
          type: "quiz",
          question:
            "Claude Code에서 프로젝트 규칙을 AI에게 자동으로 전달하는 방법은?",
          options: [
            "매번 프롬프트에 복사 붙여넣기",
            "프로젝트 루트에 CLAUDE.md 파일 생성",
            "환경변수에 설정",
            "package.json에 추가",
          ],
          correct_index: 1,
          explanation:
            "CLAUDE.md 파일에 프로젝트 규칙을 정의하면 Claude Code가 자동으로 읽고 따릅니다.",
        },
        {
          type: "challenge",
          title: "CLAUDE.md 작성하기",
          description: "자신만의 프로젝트를 위한 CLAUDE.md 파일을 작성하세요.",
          starter_code: `// 아래 CLAUDE.md 템플릿을 완성하세요
// 가상의 프로젝트: 온라인 서점

const claudeMd = \`
# 프로젝트: (프로젝트 이름)

## 기술 스택
- TODO: 사용하는 기술 나열

## 코딩 규칙
- TODO: 최소 5개의 코딩 규칙

## 디렉토리 구조
- TODO: 주요 폴더 설명

## 금지 사항
- TODO: AI가 하면 안 되는 것
\`;

module.exports = claudeMd;`,
          solution_code: `const claudeMd = \`
# 프로젝트: BookStore - 온라인 서점

## 기술 스택
- Next.js 14 App Router (TypeScript)
- Supabase (Auth, PostgreSQL, Storage)
- Tailwind CSS + shadcn/ui
- Stripe (결제)
- Zustand (상태 관리)

## 코딩 규칙
- 컴포넌트: PascalCase, 한 파일에 한 컴포넌트
- 함수: camelCase, async/await 사용 (then 체이닝 금지)
- 서버 컴포넌트 기본, useState/useEffect 필요시만 'use client'
- 에러 메시지는 한국어로 표시
- console.log 프로덕션 코드에 사용 금지
- import 순서: React → 외부 라이브러리 → 내부 모듈

## 디렉토리 구조
- app/ : 라우트 페이지 (page, layout, loading, error)
- components/ : 공유 UI 컴포넌트
- lib/ : Supabase 클라이언트, 유틸 함수
- types/ : TypeScript 타입/인터페이스
- hooks/ : 커스텀 React 훅

## 금지 사항
- any 타입 사용 금지
- 시크릿/API 키 하드코딩 금지
- node_modules 수정 금지
- 기존 테스트 삭제 금지
\`;

module.exports = claudeMd;`,
          test_cases: [
            { input: "claudeMd includes '기술 스택'", expected_output: "true" },
            { input: "claudeMd includes '코딩 규칙'", expected_output: "true" },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-6-2-4",
    module_id: "module-6-2",
    title: "코드 리뷰 요청하기",
    slug: "code-review-prompts",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🔍 AI에게 코드 리뷰 요청하기

AI는 코드 생성뿐만 아니라 **코드 리뷰**에도 매우 뛰어납니다! 👀

**AI 코드 리뷰의 장점:**
- 24시간 가능, 기다릴 필요 없음 ⏰
- 감정 없이 객관적 피드백 🎯
- 보안, 성능, 가독성 동시 체크
- 시니어 개발자가 없어도 높은 수준의 리뷰

**효과적인 리뷰 요청 프롬프트:**
> "이 코드를 리뷰해줘. 다음 관점에서 분석해줘:
> 1. 보안 취약점
> 2. 성능 개선점
> 3. 코드 스타일/가독성
> 4. 엣지 케이스 처리
> 각 이슈에 대해 심각도(상/중/하)와 수정 코드를 제안해줘."`,
        },
        {
          type: "text",
          content: `## 📋 리뷰 요청 템플릿

**버그 찾기:**
"이 코드에서 버그를 찾아줘. 특히 [특정 기능]이 제대로 동작하지 않아."

**성능 개선:**
"이 함수의 시간 복잡도를 분석하고, O(n) 이하로 개선할 수 있는지 확인해줘."

**리팩토링:**
"이 코드를 SOLID 원칙에 맞게 리팩토링해줘. 현재 구조의 문제점을 먼저 설명하고 수정해줘."

**테스트:**
"이 함수에 대한 유닛 테스트를 작성해줘. 엣지 케이스를 포함해서 최소 5개의 테스트 케이스."

> 💡 리뷰를 요청할 때 "왜 그런지"도 물어보면 학습에 도움이 됩니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "AI 코드 리뷰 예시",
          code: `// AI에게 리뷰 요청할 코드
async function handlePurchase(userId, productId, quantity) {
  const product = await db.product.findFirst({ where: { id: productId }});
  const total = product.price * quantity;

  await db.order.create({
    data: { userId, productId, quantity, total }
  });

  product.stock -= quantity;
  await db.product.update({
    where: { id: productId },
    data: { stock: product.stock }
  });

  return { success: true, total };
}

// AI의 리뷰 결과:
// 🔴 심각도 상:
// 1. 레이스 컨디션: 동시 주문 시 재고가 음수될 수 있음 → 트랜잭션 필요
// 2. 재고 확인 없음: quantity > stock일 때 처리 없음
//
// 🟡 심각도 중:
// 3. null 체크 없음: product가 없을 때 에러
// 4. 에러 처리 없음: try-catch 필요
//
// ✅ 수정된 코드:
async function handlePurchase(userId, productId, quantity) {
  return db.$transaction(async (tx) => {
    const product = await tx.product.findUnique({
      where: { id: productId }
    });

    if (!product) throw new Error('상품을 찾을 수 없습니다');
    if (product.stock < quantity) throw new Error('재고가 부족합니다');

    const total = product.price * quantity;

    const order = await tx.order.create({
      data: { userId, productId, quantity, total }
    });

    await tx.product.update({
      where: { id: productId },
      data: { stock: { decrement: quantity } }
    });

    return { success: true, orderId: order.id, total };
  });
}`,
        },
        {
          type: "quiz",
          question: "AI에게 코드 리뷰를 요청할 때 가장 좋은 방법은?",
          options: [
            '"리뷰해줘"라고만 요청',
            "구체적인 관점(보안, 성능 등)을 지정해서 요청",
            "코드 전체 대신 함수 이름만 전달",
            "AI의 리뷰를 무조건 따르기",
          ],
          correct_index: 1,
          explanation:
            "구체적인 관점을 지정하면 AI가 그 부분을 집중적으로 분석하여 더 유용한 피드백을 줍니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-2-5",
    module_id: "module-6-2",
    title: "프롬프트만으로 Todo 앱 만들기",
    slug: "todo-with-prompts",
    type: "project",
    language: "javascript",
    order: 5,
    estimated_minutes: 25,
    xp_reward: 40,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎯 프롬프트만으로 Todo 앱 만들기

이제 배운 프롬프트 기법을 활용해서 Todo 앱을 만들어봅시다! 📝

**규칙:**
- 코드를 직접 작성하지 않고 프롬프트만 사용
- EPCT 방법론 적용
- 단계별로 요청
- 결과를 검토하고 피드백 제공

**완성 기능:**
1. 할 일 추가/삭제/완료
2. 필터링 (전체/완료/미완료)
3. localStorage 저장
4. 깔끔한 UI`,
        },
        {
          type: "text",
          content: `## 📝 프롬프트 시퀀스

**1단계 (구조):**
"React + TypeScript로 Todo 앱의 프로젝트 구조를 설계해줘. 컴포넌트 트리와 타입 정의를 먼저 보여줘."

**2단계 (핵심 로직):**
"Todo CRUD 로직을 커스텀 훅(useTodos)으로 만들어줘. localStorage에 자동 저장되도록."

**3단계 (UI):**
"TodoList, TodoItem, AddTodoForm 컴포넌트를 만들어줘. Tailwind CSS로 모던하게."

**4단계 (기능 추가):**
"필터링 기능을 추가해줘. 전체/완료/미완료 탭으로."

**5단계 (리뷰):**
"전체 코드를 리뷰하고 개선점을 알려줘."

> 🎯 **핵심**: 각 단계의 결과를 확인한 후 다음 단계로!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "프롬프트 결과로 만든 Todo 앱",
          code: `// 2단계 프롬프트 결과: useTodos 커스텀 훅
import { useState, useEffect } from 'react';

interface Todo {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
}

type Filter = 'all' | 'active' | 'completed';

function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    setTodos(prev => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false, createdAt: Date.now() }
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'completed') return t.done;
    return true;
  });

  return { todos: filteredTodos, addTodo, toggleTodo, deleteTodo, filter, setFilter };
}

export default useTodos;`,
        },
        {
          type: "quiz",
          question:
            "AI에게 프로젝트를 만들어달라고 할 때 가장 효과적인 방법은?",
          options: [
            '"Todo 앱 전체 코드 한 번에 만들어줘"',
            "단계별로 나누어 요청하고 각 단계를 검토한 후 다음으로 넘어가기",
            "가장 어려운 부분부터 요청하기",
            "코드만 요청하고 설명은 필요 없다고 하기",
          ],
          correct_index: 1,
          explanation:
            "단계별 접근이 가장 효과적입니다. 한 번에 모든 것을 요청하면 품질이 낮아지고, 수정하기도 어렵습니다.",
        },
        {
          type: "challenge",
          title: "프롬프트 작성 연습",
          description:
            "Todo 앱에 '우선순위' 기능을 추가하기 위한 EPCT 프롬프트를 작성하세요.",
          starter_code: `// EPCT 프롬프트를 완성하세요
const prompt = {
  expert: "", // E: 전문가 역할
  purpose: "", // P: 목적
  context: "", // C: 맥락
  task: "", // T: 구체적 작업
};

module.exports = prompt;`,
          solution_code: `const prompt = {
  expert: "당신은 React와 TypeScript 전문 프론트엔드 개발자입니다.",
  purpose: "기존 Todo 앱에 우선순위(높음/중간/낮음) 기능을 추가하려고 합니다.",
  context: "React + TypeScript + Tailwind CSS 기반의 Todo 앱이 있습니다. useTodos 커스텀 훅으로 상태를 관리하고 localStorage에 저장합니다. Todo 타입은 { id, text, done, createdAt }입니다.",
  task: "1. Todo 타입에 priority 필드 추가 (high/medium/low). 2. AddTodoForm에 우선순위 선택 드롭다운 추가. 3. 우선순위별 색상 표시 (빨강/노랑/초록). 4. 우선순위별 정렬 기능. 기존 localStorage 데이터와 호환되도록 마이그레이션도 포함해주세요.",
};

module.exports = prompt;`,
          test_cases: [
            { input: "prompt.expert.length > 0", expected_output: "true" },
            {
              input: "prompt.context.includes('React')",
              expected_output: "true",
            },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 6, MODULE 6-3: Claude Code 마스터
  // =========================================================================
  {
    id: "lesson-6-3-1",
    module_id: "module-6-3",
    title: "Claude Code 설치와 기본 사용",
    slug: "claude-code-setup",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🤖 Claude Code 시작하기

**Claude Code**는 터미널에서 동작하는 AI 코딩 에이전트입니다!

**설치:**
\`\`\`bash
npm install -g @anthropic-ai/claude-code
\`\`\`

**시작:**
\`\`\`bash
cd my-project
claude
\`\`\`

**비유: AI 동료 개발자** 👨‍💻
- 프로젝트 전체를 이해하고
- 파일을 읽고 쓸 수 있고
- 터미널 명령도 실행하고
- 여러 파일을 동시에 수정!`,
        },
        {
          type: "text",
          content: `## 🎮 기본 명령어

| 명령 | 설명 |
|------|------|
| \`/help\` | 도움말 |
| \`/clear\` | 대화 초기화 |
| \`/cost\` | 사용 비용 확인 |
| \`/compact\` | 대화 요약 (토큰 절약) |

**사용 예시:**
- "이 프로젝트의 구조를 설명해줘"
- "src/components에 있는 버그를 찾아줘"
- "다크 모드를 추가해줘"
- "테스트를 작성하고 실행해줘"

> 💡 Claude Code는 **파일 수정 전에 항상 허락을 구합니다**. 안심하세요! 🛡️

**팁:**
- 프로젝트 루트에서 실행하세요
- CLAUDE.md를 만들어 규칙을 정해두세요
- 구체적으로 요청할수록 좋은 결과!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Claude Code 사용 예시 대화",
          code: `// 사용자: "이 프로젝트에 다크 모드를 추가해줘"
//
// Claude Code의 동작:
// 1. 프로젝트 구조 파악 (package.json, tailwind.config 읽기)
// 2. 현재 스타일링 방식 확인
// 3. 계획 수립:
//    - tailwind.config.js에 darkMode 설정 추가
//    - ThemeProvider 컴포넌트 생성
//    - 레이아웃에 다크 모드 토글 버튼 추가
//    - 주요 컴포넌트에 dark: 클래스 추가
// 4. 파일 수정 (하나씩 승인받으며)

// Claude Code가 수정하는 파일들:

// tailwind.config.js
module.exports = {
  darkMode: 'class',  // ← 추가
  // ...
};

// components/ThemeToggle.tsx (새 파일)
'use client';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}

// app/layout.tsx (수정)
// ThemeProvider로 감싸기
// <body className="dark:bg-gray-900 dark:text-white">
//   <ThemeProvider>{children}</ThemeProvider>
// </body>`,
        },
        {
          type: "quiz",
          question: "Claude Code가 일반 ChatGPT/Claude 웹과 다른 점은?",
          options: [
            "더 똑똑하다",
            "파일을 직접 읽고 쓸 수 있고, 명령을 실행할 수 있다",
            "무료다",
            "코드만 생성한다",
          ],
          correct_index: 1,
          explanation:
            "Claude Code는 에이전트로서 파일 시스템에 접근하고, 터미널 명령을 실행하고, 프로젝트 전체 맥락을 이해할 수 있습니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-3-2",
    module_id: "module-6-3",
    title: "CLAUDE.md로 프로젝트 규칙 정의",
    slug: "claude-md-rules",
    type: "code_along",
    language: "javascript",
    order: 2,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 📋 CLAUDE.md로 프로젝트 규칙 정의

**CLAUDE.md**는 Claude Code에게 프로젝트의 규칙과 맥락을 전달하는 파일입니다.

**비유: 회사의 코딩 컨벤션 문서** 📖
- 새로 온 개발자(Claude)가 이 문서를 읽고
- 프로젝트의 규칙에 맞게 코드를 작성

**CLAUDE.md의 위치:**
- 프로젝트 루트: \`./CLAUDE.md\` (프로젝트별 규칙)
- 홈 디렉토리: \`~/.claude/CLAUDE.md\` (전역 규칙)`,
        },
        {
          type: "text",
          content: `## 📝 CLAUDE.md 필수 섹션

| 섹션 | 내용 |
|------|------|
| 프로젝트 소개 | 무엇을 만드는 프로젝트인지 |
| 기술 스택 | 사용하는 기술과 버전 |
| 디렉토리 구조 | 폴더별 역할 |
| 코딩 규칙 | 네이밍, 스타일, 패턴 |
| 명령어 | 빌드, 테스트, 린트 명령 |
| 금지 사항 | AI가 하면 안 되는 것 |

> 💡 CLAUDE.md는 계속 업데이트하세요! 프로젝트가 성장하면 규칙도 같이 성장합니다.

> 🎯 **팁**: Claude Code에게 "CLAUDE.md를 만들어줘"라고 하면 현재 프로젝트를 분석해서 초안을 만들어줍니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "실전 CLAUDE.md 예시",
          code: `// CLAUDE.md 실전 예시

/*
# CodeVerse - 코딩 교육 SaaS

## 기술 스택
- Next.js 14 (App Router, TypeScript)
- Supabase (Auth, PostgreSQL, Realtime)
- Tailwind CSS + shadcn/ui + Framer Motion
- Zustand (상태 관리)
- Vitest + Testing Library (테스트)

## 디렉토리
- app/(auth)/ : 인증 관련 라우트
- app/(main)/ : 메인 서비스 라우트
- components/ui/ : shadcn/ui 컴포넌트
- components/features/ : 비즈니스 컴포넌트
- lib/supabase/ : Supabase 클라이언트 (server.ts, client.ts)
- lib/utils/ : 유틸리티 함수

## 명령어
- npm run dev : 개발 서버 (port 3000)
- npm run build : 프로덕션 빌드
- npm run test : Vitest 테스트
- npm run lint : ESLint

## 코딩 규칙
- 서버 컴포넌트 기본, 인터랙션 필요시만 'use client'
- 데이터 페칭: 서버 컴포넌트에서 Supabase 직접 조회
- 에러 메시지: 한국어, Toast로 표시
- 커밋: conventional commits (feat, fix, docs...)
- 함수: 30줄 이하, 단일 책임

## 금지 사항
- any 타입 사용 금지
- console.log 프로덕션 금지 (logger 사용)
- 하드코딩된 시크릿 금지
- node_modules 커밋 금지
- 기존 테스트 삭제 금지
*/`,
        },
        {
          type: "quiz",
          question: "CLAUDE.md에 '금지 사항'을 적는 이유는?",
          options: [
            "AI를 혼내기 위해",
            "AI가 실수하기 쉬운 부분을 미리 방지하기 위해",
            "파일 크기를 늘리기 위해",
            "다른 개발자를 위해",
          ],
          correct_index: 1,
          explanation:
            "AI는 가끔 any 타입을 쓰거나 console.log를 남기는 등의 실수를 합니다. 금지 사항을 명시하면 이를 방지할 수 있습니다.",
        },
        {
          type: "challenge",
          title: "CLAUDE.md 검증 함수",
          description:
            "CLAUDE.md의 필수 섹션이 모두 포함되었는지 검증하는 함수를 만드세요.",
          starter_code: `// CLAUDE.md 내용이 필수 섹션을 포함하는지 확인
function validateClaudeMd(content) {
  const requiredSections = [
    '기술 스택',
    '디렉토리',
    '코딩 규칙',
    '명령어',
    '금지 사항'
  ];

  // TODO: 각 필수 섹션이 content에 포함되어 있는지 확인
  // 누락된 섹션 목록을 반환
}

module.exports = validateClaudeMd;`,
          solution_code: `function validateClaudeMd(content) {
  const requiredSections = [
    '기술 스택',
    '디렉토리',
    '코딩 규칙',
    '명령어',
    '금지 사항'
  ];

  const missing = requiredSections.filter(
    section => !content.includes(section)
  );

  return {
    valid: missing.length === 0,
    missing,
    message: missing.length === 0
      ? 'CLAUDE.md가 완벽합니다! ✅'
      : \`누락된 섹션: \${missing.join(', ')} ❌\`
  };
}

module.exports = validateClaudeMd;`,
          test_cases: [
            {
              input: "'기술 스택\\n디렉토리\\n코딩 규칙\\n명령어\\n금지 사항'",
              expected_output: "{ valid: true }",
            },
            {
              input: "'기술 스택\\n코딩 규칙'",
              expected_output:
                "{ valid: false, missing: ['디렉토리', '명령어', '금지 사항'] }",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-6-3-3",
    module_id: "module-6-3",
    title: "자동화 워크플로우",
    slug: "automation-workflows",
    type: "concept",
    language: "javascript",
    order: 3,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# ⚡ Claude Code 자동화 워크플로우

Claude Code는 단순 코드 생성을 넘어 **복잡한 워크플로우를 자동화**할 수 있습니다! 🤖

**자동화 가능한 작업:**
- 🧪 테스트 작성 → 실행 → 수정 → 통과까지
- 🐛 에러 발견 → 분석 → 수정 → 확인
- 📦 새 기능 → 코드 작성 → 테스트 → 린트
- 🔄 리팩토링 → 테스트 확인 → 커밋

**비유: 개발자 비서** 👩‍💼
"이 작업 해줘" → 알아서 파일 찾고, 수정하고, 테스트하고, 보고!`,
        },
        {
          type: "text",
          content: `## 🔧 Claude Code Hooks

**Hooks**는 특정 이벤트에 자동으로 실행되는 스크립트입니다.

\`\`\`json
// .claude/settings.json
{
  "hooks": {
    "preCommit": "npm run lint && npm run test",
    "afterFileChange": "npm run typecheck"
  }
}
\`\`\`

**CLI 파이프라인 모드:**
\`\`\`bash
# 비대화형 모드로 자동화
echo "이 프로젝트의 모든 TODO 주석을 찾아서 이슈로 정리해줘" | claude --no-interactive

# 파이프라인
cat error.log | claude "이 에러를 분석하고 수정해줘"
\`\`\`

> 💡 CI/CD에서도 활용 가능! PR 리뷰, 코드 품질 체크 등`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "자동화 워크플로우 예시",
          code: `// 1. 기능 추가 자동화 프롬프트
// "검색 기능을 추가해줘.
//  1. SearchInput 컴포넌트 생성
//  2. API 라우트 추가 (/api/search)
//  3. 검색 결과 페이지 만들기
//  4. 테스트 작성
//  5. npm run test로 테스트 통과 확인
//  6. npm run lint로 린트 확인
//  7. 모든 것이 통과하면 알려줘"

// 2. 버그 수정 자동화
// "users 페이지에서 에러가 발생해.
//  에러: TypeError: Cannot read property 'name' of undefined
//  1. 관련 코드를 찾아줘
//  2. 원인을 분석해줘
//  3. 수정해줘
//  4. 같은 패턴의 다른 버그도 찾아서 수정해줘
//  5. 테스트로 확인해줘"

// 3. 마이그레이션 자동화
// "프로젝트의 모든 컴포넌트를 TypeScript로 변환해줘.
//  한 파일씩:
//  1. .jsx → .tsx로 변경
//  2. prop 타입 추가
//  3. 빌드 확인
//  4. 다음 파일로
//  진행 상황을 알려줘."

// 4. GitHub Actions에서 Claude Code 사용
// .github/workflows/ai-review.yml
const reviewWorkflow = {
  name: 'AI Code Review',
  on: { pull_request: { types: ['opened'] } },
  jobs: {
    review: {
      'runs-on': 'ubuntu-latest',
      steps: [
        { uses: 'actions/checkout@v4' },
        { run: 'npx @anthropic-ai/claude-code --no-interactive "이 PR의 변경사항을 리뷰해줘"' }
      ]
    }
  }
};`,
        },
        {
          type: "quiz",
          question: "Claude Code로 자동화할 수 없는 작업은?",
          options: [
            "테스트 작성 및 실행",
            "코드 리팩토링",
            "물리적 서버 하드웨어 교체",
            "버그 분석 및 수정",
          ],
          correct_index: 2,
          explanation:
            "Claude Code는 소프트웨어 작업만 수행할 수 있습니다. 물리적 하드웨어 작업은 사람이 해야 합니다!",
        },
      ],
    },
  },
  {
    id: "lesson-6-3-4",
    module_id: "module-6-3",
    title: "멀티 프로젝트 관리",
    slug: "multi-project",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 15,
    xp_reward: 20,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🗂️ 멀티 프로젝트 관리

여러 프로젝트를 Claude Code로 효율적으로 관리하는 방법! 📁

**글로벌 설정** (\`~/.claude/CLAUDE.md\`):
- 모든 프로젝트에 공통으로 적용
- 개인 코딩 스타일, 선호하는 패턴

**프로젝트별 설정** (\`./CLAUDE.md\`):
- 해당 프로젝트만의 규칙
- 기술 스택, 디렉토리 구조

**비유: 회사 규칙과 팀 규칙** 🏢
- 글로벌 = 회사 전체 코딩 컨벤션
- 프로젝트 = 각 팀만의 추가 규칙`,
        },
        {
          type: "text",
          content: `## 🎯 멀티 프로젝트 팁

**1. 메모리 파일 활용:**
\`\`\`
~/.claude/memory/
├── cross-project-learnings.md  # 범용 교훈
├── errors.md                   # 에러 해결 기록
└── patterns.md                 # 유용한 패턴
\`\`\`

**2. 프로젝트 전환:**
\`\`\`bash
cd ~/project-a && claude  # 프로젝트 A
cd ~/project-b && claude  # 프로젝트 B
\`\`\`

**3. 워크트리 활용:**
- 같은 레포의 다른 브랜치를 동시에 작업
- Claude Code 세션을 각각 열어서 병렬 작업

> 💡 각 프로젝트의 CLAUDE.md가 잘 정의되어 있으면, 컨텍스트 스위칭이 빠릅니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "글로벌 vs 프로젝트 CLAUDE.md",
          code: `// ~/.claude/CLAUDE.md (글로벌)
/*
## Mode
- Deep Thinking + 자율 에이전트 모드
- 에러 시 3가지 해결법 자동 시도

## Work Style
- 코드 수정 전 관련 파일 먼저 읽기
- 병렬 파일 읽기/검색 수행
- 빌드/테스트 에러 자동 수정

## Don'ts
- 요청하지 않은 리팩토링 금지
- git push는 사용자 확인 후에만

## Commit
형식: type(scope): description
*/

// ~/project-a/CLAUDE.md (프로젝트 A)
/*
# Project A: E-commerce

## Tech Stack
- Next.js 14, Supabase, Stripe
- Tailwind CSS + shadcn/ui

## Rules
- 결제 관련 코드 수정 시 반드시 알림
- 가격은 항상 정수(원)로 저장
*/

// ~/project-b/CLAUDE.md (프로젝트 B)
/*
# Project B: 게임 서버

## Tech Stack
- Node.js, Socket.io, Redis
- PostgreSQL + Prisma

## Rules
- 실시간 기능은 Socket.io로만 구현
- 게임 로직은 서버 사이드에서만 처리
*/`,
        },
        {
          type: "quiz",
          question:
            "글로벌 CLAUDE.md와 프로젝트 CLAUDE.md가 충돌하면 어떻게 될까요?",
          options: [
            "에러가 발생한다",
            "글로벌이 우선이다",
            "프로젝트가 우선이다",
            "둘 다 무시된다",
          ],
          correct_index: 2,
          explanation:
            "프로젝트별 CLAUDE.md가 더 구체적이므로 우선 적용됩니다. 글로벌은 기본 규칙, 프로젝트는 덮어쓰기(override)하는 구조입니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-3-5",
    module_id: "module-6-3",
    title: "Claude Code로 포트폴리오 만들기",
    slug: "portfolio-with-claude",
    type: "project",
    language: "javascript",
    order: 5,
    estimated_minutes: 30,
    xp_reward: 50,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎨 Claude Code로 포트폴리오 만들기

Claude Code를 활용해서 자신만의 포트폴리오 웹사이트를 만들어봅시다! 🌟

**기능:**
- 자기소개 섹션
- 프로젝트 갤러리
- 기술 스택 표시
- 연락처/링크
- 반응형 디자인
- 다크 모드

**프로세스:**
1. CLAUDE.md 작성 → 2. 구조 설계 요청 → 3. 섹션별 구현 → 4. 디자인 다듬기 → 5. 배포`,
        },
        {
          type: "text",
          content: `## 📝 포트폴리오 프롬프트 시퀀스

**1단계**: "개발자 포트폴리오의 CLAUDE.md를 작성해줘. Next.js 14 + Tailwind CSS + Framer Motion 사용."

**2단계**: "포트폴리오의 전체 구조를 설계해줘. 섹션: Hero, About, Skills, Projects, Contact."

**3단계**: "Hero 섹션을 만들어줘. 타이핑 애니메이션으로 이름이 나타나고, 간단한 자기소개와 CTA 버튼."

**4단계**: "Projects 섹션을 만들어줘. 카드 형태로 프로젝트 목록, 호버 시 상세 설명, 링크 포함."

**5단계**: "전체 디자인을 검토하고 일관성을 맞춰줘. 다크 모드도 추가."

> 🎯 **핵심**: 한 번에 다 만들지 말고, 섹션별로 만들며 품질을 관리!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "포트폴리오 핵심 코드",
          code: `// app/page.tsx
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

// components/Hero.tsx
'use client';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl font-bold mb-4">
          안녕하세요, 저는{' '}
          <TypeAnimation
            sequence={['개발자', 2000, '문제 해결사', 2000, '코드버스 졸업생', 2000]}
            wrapper="span"
            repeat={Infinity}
            className="text-blue-500"
          />
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          웹 개발을 사랑하는 풀스택 개발자입니다
        </p>
        <div className="flex gap-4 justify-center">
          <a href="#projects" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            프로젝트 보기
          </a>
          <a href="#contact" className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
            연락하기
          </a>
        </div>
      </motion.div>
    </section>
  );
}`,
        },
        {
          type: "quiz",
          question: "포트폴리오를 Claude Code로 만들 때 가장 좋은 접근 방식은?",
          options: [
            '"포트폴리오 전체를 만들어줘"라고 한 번에 요청',
            "섹션별로 나누어 단계적으로 요청하고 검토",
            "다른 사람의 포트폴리오를 그대로 복사해달라고 요청",
            "디자인 없이 기능만 요청",
          ],
          correct_index: 1,
          explanation:
            "섹션별로 나누면 각 부분의 품질을 관리하기 쉽고, 수정이 필요할 때도 해당 부분만 다시 요청하면 됩니다.",
        },
        {
          type: "challenge",
          title: "포트폴리오 프로젝트 데이터 정의",
          description:
            "포트폴리오에 표시할 프로젝트 데이터 배열을 TypeScript로 정의하세요.",
          starter_code: `// 포트폴리오 프로젝트 데이터를 정의하세요
// 최소 3개의 프로젝트, 각각 다음 필드 포함:
// title, description, techStack(배열), imageUrl, liveUrl, githubUrl

interface Project {
  // TODO: 타입 정의
}

const projects: Project[] = [
  // TODO: 프로젝트 데이터
];

module.exports = { projects };`,
          solution_code: `interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'CodeVerse 학습 앱',
    description: '게이미피케이션 기반의 코딩 교육 플랫폼. RPG 스타일로 코딩을 배울 수 있습니다.',
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    imageUrl: '/projects/codeverse.png',
    liveUrl: 'https://codeverse.app',
    githubUrl: 'https://github.com/user/codeverse',
    featured: true,
  },
  {
    id: '2',
    title: '실시간 채팅 앱',
    description: 'Socket.io를 활용한 실시간 채팅 애플리케이션. 그룹 채팅, 파일 전송 지원.',
    techStack: ['React', 'Node.js', 'Socket.io', 'Redis'],
    imageUrl: '/projects/chat.png',
    liveUrl: 'https://chat-demo.app',
    githubUrl: 'https://github.com/user/chat',
    featured: true,
  },
  {
    id: '3',
    title: '날씨 대시보드',
    description: '위치 기반 날씨 정보를 제공하는 대시보드. 5일 예보와 차트 시각화.',
    techStack: ['React', 'Chart.js', 'OpenWeather API', 'CSS Modules'],
    imageUrl: '/projects/weather.png',
    liveUrl: 'https://weather-dash.app',
    githubUrl: 'https://github.com/user/weather',
    featured: false,
  },
];

module.exports = { projects };`,
          test_cases: [
            { input: "projects.length >= 3", expected_output: "true" },
            {
              input: "projects[0].techStack.length > 0",
              expected_output: "true",
            },
          ],
        },
      ],
    },
  },

  // =========================================================================
  // TRACK 6, MODULE 6-4: 실전 바이브 코딩
  // =========================================================================
  {
    id: "lesson-6-4-1",
    module_id: "module-6-4",
    title: "SaaS 프로젝트 설계",
    slug: "saas-design",
    type: "concept",
    language: "javascript",
    order: 1,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🏗️ SaaS 프로젝트 설계

바이브 코딩으로 진짜 SaaS를 만들어봅시다!

**SaaS(Software as a Service)**란?
- 웹에서 사용하는 소프트웨어 서비스
- 예: Notion, Slack, Figma, GitHub

**바이브 코딩으로 SaaS를 만드는 과정:**
1. 🎯 아이디어 정의
2. 📋 기능 목록 작성
3. 🗃️ DB 스키마 설계
4. 🖥️ UI/UX 설계
5. ⚡ AI와 함께 구현
6. 🚀 배포`,
        },
        {
          type: "text",
          content: `## 📋 SaaS 기능 체크리스트

**필수 기능 (MVP):**
- [ ] 사용자 인증 (회원가입/로그인)
- [ ] 핵심 기능 (서비스의 주요 가치)
- [ ] 대시보드 (사용자 데이터 조회)
- [ ] 반응형 디자인

**선택 기능 (v2):**
- [ ] 결제/구독 (Stripe)
- [ ] 팀/조직 기능
- [ ] 알림 (이메일, 푸시)
- [ ] 분석/통계
- [ ] 관리자 페이지

> 💡 **MVP(Minimum Viable Product)**: 최소한의 기능으로 먼저 출시하고, 사용자 피드백을 받아 개선!

> 🎯 **팁**: AI에게 "이 SaaS의 MVP 기능 목록을 우선순위로 정리해줘"라고 요청하세요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "SaaS DB 스키마 설계 예시",
          code: `// AI에게 요청: "할 일 관리 SaaS의 DB 스키마를 설계해줘"

// Prisma 스키마 결과
/*
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  name      String?
  avatar    String?
  plan      Plan     @default(FREE)
  createdAt DateTime @default(now())

  workspaces WorkspaceMember[]
  tasks      Task[]
}

model Workspace {
  id        String   @id @default(uuid())
  name      String
  slug      String   @unique
  createdAt DateTime @default(now())

  members   WorkspaceMember[]
  projects  Project[]
}

model WorkspaceMember {
  userId      String
  workspaceId String
  role        Role @default(MEMBER)

  user      User      @relation(fields: [userId], references: [id])
  workspace Workspace @relation(fields: [workspaceId], references: [id])

  @@id([userId, workspaceId])
}

model Project {
  id          String   @id @default(uuid())
  name        String
  description String?
  workspaceId String

  workspace Workspace @relation(fields: [workspaceId], references: [id])
  tasks     Task[]
}

model Task {
  id          String    @id @default(uuid())
  title       String
  description String?
  status      Status    @default(TODO)
  priority    Priority  @default(MEDIUM)
  dueDate     DateTime?
  assigneeId  String?
  projectId   String
  createdAt   DateTime  @default(now())

  assignee User?   @relation(fields: [assigneeId], references: [id])
  project  Project @relation(fields: [projectId], references: [id])
}

enum Plan { FREE, PRO, TEAM }
enum Role { OWNER, ADMIN, MEMBER }
enum Status { TODO, IN_PROGRESS, DONE }
enum Priority { LOW, MEDIUM, HIGH, URGENT }
*/`,
        },
        {
          type: "quiz",
          question: "SaaS의 MVP를 만들 때 가장 중요한 원칙은?",
          options: [
            "모든 기능을 완벽하게 구현",
            "디자인을 최대한 화려하게",
            "핵심 기능만 빠르게 만들고 피드백 받기",
            "결제 기능을 먼저 구현",
          ],
          correct_index: 2,
          explanation:
            "MVP의 핵심은 최소한의 기능으로 빠르게 출시하여 사용자의 실제 반응을 확인하는 것입니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-4-2",
    module_id: "module-6-4",
    title: "AI 페어 프로그래밍",
    slug: "ai-pair-programming",
    type: "code_along",
    language: "javascript",
    order: 2,
    estimated_minutes: 25,
    xp_reward: 30,
    content: {
      sections: [
        {
          type: "text",
          content: `# 👥 AI 페어 프로그래밍

**페어 프로그래밍** = 두 명이 함께 코딩하는 것
- **Driver**: 키보드를 잡는 사람 (코드 작성)
- **Navigator**: 방향을 잡는 사람 (리뷰, 제안)

**AI 페어 프로그래밍에서는:**
- 🤖 AI = Driver (코드 생성)
- 🧑 나 = Navigator (방향 제시, 검토, 결정)

**비유: 자동차 내비게이션** 🗺️
- AI가 길을 찾아주지만 (코드 생성)
- 운전(결정)은 내가 한다!`,
        },
        {
          type: "text",
          content: `## 🎯 효과적인 AI 페어 프로그래밍 방법

**1. 작은 단위로 요청:**
- ❌ "전체 앱을 만들어줘"
- ✅ "먼저 회원가입 폼 컴포넌트만 만들어줘"

**2. 결과를 꼼꼼히 검토:**
- 코드를 읽고 이해하기
- "이 부분은 왜 이렇게 했어?" 질문하기
- 수정 요청하기

**3. 점진적 개선:**
- 기본 동작 확인 → 에러 처리 추가 → 스타일링 → 최적화

**4. 대화 흐름 유지:**
- 이전 맥락을 활용 ("아까 만든 컴포넌트에 ~를 추가해줘")
- 명확한 피드백 ("좋아, 근데 에러 처리가 필요해")

> 💡 **"AI와 대화하듯이 코딩한다"** — 이것이 바이브 코딩의 핵심!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "AI 페어 프로그래밍 대화 예시",
          code: `// 대화 1: 기본 구현
// 나: "이메일 구독 폼을 만들어줘. React + TypeScript."
// AI 결과:
function SubscribeForm() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('구독:', email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="이메일 주소"
      />
      <button type="submit">구독하기</button>
    </form>
  );
}

// 대화 2: 피드백 & 개선
// 나: "좋아! 근데 다음을 추가해줘:
//  1. 로딩 상태
//  2. 성공/에러 메시지
//  3. 이메일 유효성 검사
//  4. API 호출 (POST /api/subscribe)"

// 대화 3: 스타일링
// 나: "Tailwind로 예쁘게 스타일링해줘.
//  카드 형태, 그림자, 호버 효과 포함."

// 대화 4: 최적화
// 나: "이 컴포넌트를 리뷰해줘.
//  성능이나 접근성 문제가 있으면 알려줘."

// → AI: "aria-label 추가, 디바운스 적용 추천..."

// 이런 식으로 대화를 이어가면
// 간단한 폼 → 프로덕션급 컴포넌트로 진화!`,
        },
        {
          type: "quiz",
          question: "AI 페어 프로그래밍에서 '나'의 역할은?",
          options: [
            "모든 코드를 직접 작성하기",
            "AI의 결과를 무조건 수용하기",
            "방향을 제시하고, 결과를 검토하고, 결정하기",
            "AI에게 모든 것을 맡기기",
          ],
          correct_index: 2,
          explanation:
            "Navigator로서 방향 제시, 결과 검토, 최종 결정은 사람의 역할입니다. AI는 Driver로 코드를 생성합니다.",
        },
        {
          type: "challenge",
          title: "AI 페어 프로그래밍 프롬프트 시퀀스",
          description:
            "댓글 기능을 만들기 위한 4단계 프롬프트 시퀀스를 작성하세요.",
          starter_code: `// 블로그 댓글 기능을 만들기 위한
// 4단계 프롬프트 시퀀스를 작성하세요
const promptSequence = [
  {
    step: 1,
    purpose: "기본 구현",
    prompt: "", // TODO: 작성
  },
  {
    step: 2,
    purpose: "에러 처리 & 유효성 검사",
    prompt: "", // TODO: 작성
  },
  {
    step: 3,
    purpose: "UI/UX 개선",
    prompt: "", // TODO: 작성
  },
  {
    step: 4,
    purpose: "리뷰 & 최적화",
    prompt: "", // TODO: 작성
  },
];

module.exports = promptSequence;`,
          solution_code: `const promptSequence = [
  {
    step: 1,
    purpose: "기본 구현",
    prompt: "블로그 게시글의 댓글 기능을 만들어줘. React + TypeScript + Supabase 사용. CommentList(댓글 목록)와 CommentForm(댓글 작성) 컴포넌트를 만들고, 기본 CRUD를 구현해줘. comments 테이블 스키마도 포함.",
  },
  {
    step: 2,
    purpose: "에러 처리 & 유효성 검사",
    prompt: "좋아. 이제 다음을 추가해줘: 1) 빈 댓글 방지(최소 2자), 2) 로그인한 사용자만 작성 가능, 3) API 에러 시 토스트 메시지, 4) 본인 댓글만 삭제 가능, 5) 낙관적 업데이트(Optimistic UI).",
  },
  {
    step: 3,
    purpose: "UI/UX 개선",
    prompt: "Tailwind CSS로 스타일링해줘: 1) 아바타와 작성자명 표시, 2) 작성 시간 상대적 표시(n분 전), 3) 삭제 시 확인 모달, 4) 작성 중 로딩 스피너, 5) 빈 상태 메시지(댓글이 없습니다). 애니메이션은 Framer Motion으로.",
  },
  {
    step: 4,
    purpose: "리뷰 & 최적화",
    prompt: "전체 댓글 기능 코드를 리뷰해줘. 보안(XSS, 인젝션), 성능(불필요한 리렌더링), 접근성(키보드 내비게이션, aria 속성), 코드 품질을 분석하고 개선점을 적용해줘.",
  },
];

module.exports = promptSequence;`,
          test_cases: [
            { input: "promptSequence.length === 4", expected_output: "true" },
            {
              input: "promptSequence.every(p => p.prompt.length > 20)",
              expected_output: "true",
            },
          ],
        },
      ],
    },
  },
  {
    id: "lesson-6-4-3",
    module_id: "module-6-4",
    title: "AI로 디버깅과 리팩토링",
    slug: "ai-debugging-refactoring",
    type: "concept",
    language: "javascript",
    order: 3,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🐛 AI로 디버깅과 리팩토링

AI는 디버깅과 리팩토링에서 특히 강력합니다! 💪

**AI 디버깅 장점:**
- 에러 메시지를 붙여넣으면 즉시 원인 분석 🔍
- 스택 트레이스 해석
- 비슷한 에러 패턴 인식
- 여러 해결법 제안

**AI 리팩토링 장점:**
- 코드 스멜 자동 감지
- 디자인 패턴 적용 제안
- 일관된 스타일로 변환
- 성능 최적화 포인트 발견`,
        },
        {
          type: "text",
          content: `## 🎯 디버깅 프롬프트 패턴

**1. 에러 메시지 + 맥락:**
"이 에러가 발생해: [에러 메시지 전체]
관련 코드: [코드]
환경: [Node 버전, 패키지 등]"

**2. 동작 안 하는 경우:**
"[기능]이 제대로 동작하지 않아.
기대 동작: [원하는 동작]
실제 동작: [현재 동작]
코드: [코드]"

**3. 성능 문제:**
"이 페이지가 느려. 초기 로딩에 3초 걸려.
프로파일링 결과: [데이터]
관련 코드: [코드]"

## 🔧 리팩토링 프롬프트 패턴

**"이 코드를 리팩토링해줘. SOLID 원칙을 적용하고, 함수는 20줄 이하로, 타입을 엄격하게."**

> 💡 리팩토링 후 반드시 기존 테스트가 통과하는지 확인!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "AI 디버깅/리팩토링 예시",
          code: `// ❌ 디버깅 대상: "이 코드에서 무한 루프가 발생해"
function fetchData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      });
  }); // ← AI 진단: 의존성 배열 누락! 매 렌더마다 실행

  // ✅ 수정
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      });
  }, []); // ← 빈 배열 = 마운트 시 1회만 실행
}

// ❌ 리팩토링 대상: 거대한 함수
function handleOrder(user, items, coupon, address, paymentMethod) {
  // ... 200줄의 코드 ...
}

// ✅ AI 리팩토링 결과: 단일 책임 원칙
async function handleOrder(orderInput) {
  const validatedItems = validateItems(orderInput.items);
  const discount = applyCoupon(orderInput.coupon, validatedItems);
  const total = calculateTotal(validatedItems, discount);
  const payment = await processPayment(orderInput.paymentMethod, total);
  const order = await createOrder({
    userId: orderInput.userId,
    items: validatedItems,
    total,
    paymentId: payment.id,
    address: orderInput.address,
  });
  await sendConfirmationEmail(orderInput.userId, order);
  return order;
}`,
        },
        {
          type: "quiz",
          question: "AI에게 디버깅을 요청할 때 가장 효과적인 방법은?",
          options: [
            '"버그 있어 고쳐줘"',
            "에러 메시지 전체 + 관련 코드 + 기대 동작 + 실제 동작",
            "코드 파일 전체를 보내기",
            "스크린샷만 보내기",
          ],
          correct_index: 1,
          explanation:
            "AI가 정확히 진단하려면 에러 메시지, 관련 코드, 기대 vs 실제 동작 등 충분한 맥락이 필요합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-4-4",
    module_id: "module-6-4",
    title: "배포와 운영",
    slug: "deploy-and-ops",
    type: "concept",
    language: "javascript",
    order: 4,
    estimated_minutes: 20,
    xp_reward: 25,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🚀 배포와 운영

코드를 만들었으면 세상에 공개해야죠! 🌍

**배포 파이프라인:**
1. 코드 작성 → 2. Git 커밋/푸시 → 3. CI/CD 파이프라인 → 4. 자동 배포 → 5. 모니터링

**무료로 시작할 수 있는 플랫폼:**
| 플랫폼 | 적합한 용도 | 무료 한도 |
|--------|-----------|----------|
| **Vercel** | Next.js 앱 | 100GB 대역폭/월 |
| **Supabase** | DB, Auth | 500MB DB, 50K MAU |
| **Cloudflare** | Workers, Pages | 100K 요청/일 |
| **GitHub Actions** | CI/CD | 2,000분/월 |`,
        },
        {
          type: "text",
          content: `## 📊 운영 체크리스트

**배포 전:**
- [ ] 환경변수 설정 확인
- [ ] \`npm run build\` 성공
- [ ] 테스트 통과
- [ ] 보안 검사 (시크릿 노출 없음)

**배포 후:**
- [ ] 사이트 접속 확인
- [ ] 핵심 기능 테스트
- [ ] 에러 모니터링 설정 (Sentry)
- [ ] 성능 모니터링 (Web Vitals)

**지속적 운영:**
- [ ] 에러 알림 설정 (Slack/Discord)
- [ ] 백업 정책
- [ ] 로그 관리
- [ ] 업데이트/보안 패치

> 💡 AI에게 "이 프로젝트의 배포 체크리스트를 만들어줘"라고 요청하면 맞춤형 체크리스트를 받을 수 있어요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "배포 설정 예시",
          code: `// Vercel 배포 (vercel.json)
{
  "framework": "nextjs",
  "regions": ["icn1"],
  "env": {
    "NEXT_PUBLIC_SUPABASE_URL": "@supabase-url",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase-anon-key",
    "SUPABASE_SERVICE_ROLE_KEY": "@supabase-service-key"
  }
}

// GitHub Actions CI/CD
// .github/workflows/deploy.yml
/*
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
*/

// Sentry 에러 모니터링 설정
// npm install @sentry/nextjs
const Sentry = require('@sentry/nextjs');
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 0.1, // 10% 샘플링
  environment: process.env.NODE_ENV,
});`,
        },
        {
          type: "quiz",
          question: "프로덕션 배포 전 반드시 확인해야 할 것은?",
          options: [
            "코드가 예쁜지",
            "주석이 충분한지",
            "환경변수에 시크릿이 하드코딩되어 있지 않은지",
            "코드 줄 수가 적은지",
          ],
          correct_index: 2,
          explanation:
            "시크릿(API 키, DB 비밀번호 등)이 코드에 하드코딩되면 공개 저장소에 노출될 수 있습니다. 환경변수로 관리해야 합니다.",
        },
      ],
    },
  },
  {
    id: "lesson-6-4-5",
    module_id: "module-6-4",
    title: "AI SaaS 프로젝트",
    slug: "ai-saas-project",
    type: "project",
    language: "javascript",
    order: 5,
    estimated_minutes: 40,
    xp_reward: 60,
    content: {
      sections: [
        {
          type: "text",
          content: `# 🎯 AI SaaS 프로젝트

지금까지 배운 모든 것을 활용해서 **바이브 코딩으로 SaaS를 만드는** 최종 프로젝트! 🚀

**프로젝트: 링크 단축 서비스 (URL Shortener SaaS)**

**기능:**
- 긴 URL을 짧은 URL로 변환
- 클릭 수 추적 및 통계
- 사용자 계정 (회원가입/로그인)
- 대시보드 (내 링크 관리)
- QR 코드 생성

**이 프로젝트를 100% 바이브 코딩으로 만듭니다!** 🎵`,
        },
        {
          type: "text",
          content: `## 📋 바이브 코딩 프로젝트 플랜

**Day 1: 설계 (30분)**
1. Claude Code에게 CLAUDE.md 생성 요청
2. DB 스키마 설계 요청
3. 페이지 구조 설계 요청

**Day 2: 핵심 기능 (1시간)**
4. URL 단축 API 구현 요청
5. 리다이렉트 기능 구현 요청
6. 기본 UI 구현 요청

**Day 3: 사용자 기능 (1시간)**
7. 인증 (Supabase Auth) 구현 요청
8. 대시보드 구현 요청
9. 클릭 추적 구현 요청

**Day 4: 마무리 (30분)**
10. 스타일링 & 반응형
11. 리뷰 & 버그 수정
12. Vercel 배포

> 🎯 **목표**: 코드를 직접 쓰지 않고 AI와 대화로만 완성!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "AI SaaS 핵심 코드",
          code: `// AI에게 요청해서 받은 핵심 코드들

// 1. URL 단축 API
// app/api/shorten/route.ts
import { nanoid } from 'nanoid';
import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request) {
  const supabase = createClient();
  const { url } = await request.json();

  // URL 유효성 검사
  try {
    new URL(url);
  } catch {
    return NextResponse.json({ error: '유효하지 않은 URL입니다' }, { status: 400 });
  }

  const shortCode = nanoid(7); // 7자리 고유 코드

  const { data, error } = await supabase
    .from('links')
    .insert({
      original_url: url,
      short_code: shortCode,
      user_id: (await supabase.auth.getUser()).data.user?.id,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({
    shortUrl: \`\${process.env.NEXT_PUBLIC_BASE_URL}/\${shortCode}\`,
    ...data,
  });
}

// 2. 리다이렉트 + 클릭 추적
// app/[code]/route.ts
import { redirect } from 'next/navigation';

export async function GET(request, { params }) {
  const supabase = createClient();
  const { data: link } = await supabase
    .from('links')
    .select('original_url')
    .eq('short_code', params.code)
    .single();

  if (!link) return new Response('Not Found', { status: 404 });

  // 클릭 기록 (비동기, 리다이렉트 지연 없음)
  supabase.from('clicks').insert({
    link_code: params.code,
    referrer: request.headers.get('referer'),
    user_agent: request.headers.get('user-agent'),
  });

  redirect(link.original_url);
}`,
        },
        {
          type: "quiz",
          question: "바이브 코딩으로 프로젝트를 만들 때 가장 중요한 것은?",
          options: [
            "AI에게 한 번에 전체 코드를 요청하기",
            "단계별로 요청하고, 각 단계를 검토하며, 방향을 잡아주기",
            "AI의 결과를 수정 없이 사용하기",
            "가능한 많은 기능을 동시에 요청하기",
          ],
          correct_index: 1,
          explanation:
            "바이브 코딩은 AI와의 대화로 진행됩니다. 단계별로 요청하고 검토하며 방향을 잡아주는 것이 핵심입니다.",
        },
        {
          type: "challenge",
          title: "URL 단축기 프롬프트 시퀀스 작성",
          description:
            "URL 단축 서비스의 대시보드를 만들기 위한 프롬프트 시퀀스를 작성하세요.",
          starter_code: `// URL 단축 서비스의 대시보드 페이지를 만들기 위한
// 프롬프트 시퀀스를 작성하세요 (최소 3단계)
const dashboardPrompts = [
  // TODO: 프롬프트 시퀀스 작성
];

module.exports = dashboardPrompts;`,
          solution_code: `const dashboardPrompts = [
  {
    step: 1,
    prompt: \`대시보드 페이지를 만들어줘.
기술: Next.js 14 App Router + Supabase + Tailwind CSS.
기능:
- 내가 만든 링크 목록 (short URL, 원본 URL, 생성일, 클릭 수)
- 총 링크 수, 총 클릭 수 요약 카드
- 서버 컴포넌트로 데이터 페칭
- 로그인 안 했으면 /login으로 리다이렉트\`
  },
  {
    step: 2,
    prompt: \`대시보드에 다음 기능을 추가해줘:
1. 링크 복사 버튼 (클릭 시 클립보드에 복사 + 토스트)
2. 링크 삭제 (확인 모달 + Server Action)
3. 클릭 수 기준 정렬 토글
4. 링크 검색 (URL 필터링)
5. 빈 상태 UI (링크가 없을 때 CTA)\`
  },
  {
    step: 3,
    prompt: \`대시보드에 클릭 통계 차트를 추가해줘:
- 최근 7일 클릭 추이 (라인 차트, recharts 사용)
- 인기 링크 TOP 5 (바 차트)
- 클릭 데이터는 clicks 테이블에서 집계
- 로딩 중 스켈레톤 UI 표시
- 모바일 반응형\`
  },
  {
    step: 4,
    prompt: \`전체 대시보드를 리뷰하고:
1. 성능: 불필요한 리렌더링, N+1 쿼리 문제 확인
2. 보안: 다른 사용자의 링크 접근 방지 (RLS 확인)
3. 접근성: 키보드 내비게이션, 스크린 리더
4. 엣지 케이스: 매우 긴 URL, 특수문자 URL 처리\`
  }
];

module.exports = dashboardPrompts;`,
          test_cases: [
            { input: "dashboardPrompts.length >= 3", expected_output: "true" },
            {
              input: "dashboardPrompts[0].prompt.length > 50",
              expected_output: "true",
            },
          ],
        },
      ],
    },
  },
];
