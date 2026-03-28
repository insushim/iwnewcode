// ============================================================
// CodeVerse Seed Data — Tracks 1-3
// ============================================================

// --------------- Types ---------------
interface TrackData {
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  difficulty: string;
  estimated_hours: number;
  sort_order: number;
}

interface ModuleData {
  slug: string;
  title: string;
  description: string;
  track_slug: string;
  sort_order: number;
  estimated_minutes: number;
}

interface LessonData {
  slug: string;
  title: string;
  lesson_type: string;
  content: Record<string, unknown>;
  xp_reward: number;
  estimated_minutes: number;
  sort_order: number;
  language: string;
  difficulty_score: number;
  hints: string[];
  module_slug: string;
}

// ============================================================
// TRACKS
// ============================================================
export const tracks1to3: TrackData[] = [
  {
    slug: "seed",
    title: "씨앗 — 코딩이 뭐야?",
    description:
      "프로그래밍의 기초 개념을 재미있게 배워요. 코딩을 처음 접하는 분들을 위한 트랙입니다.",
    icon: "🌱",
    color: "#10B981",
    difficulty: "beginner",
    estimated_hours: 10,
    sort_order: 1,
  },
  {
    slug: "sprout",
    title: "새싹 — 웹 기초",
    description: "HTML, CSS, JavaScript를 배워 나만의 웹페이지를 만들어요.",
    icon: "🌿",
    color: "#06B6D4",
    difficulty: "elementary",
    estimated_hours: 20,
    sort_order: 2,
  },
  {
    slug: "tree",
    title: "나무 — 프론트엔드 개발",
    description:
      "JavaScript 심화, TypeScript, React를 익혀 실전 프론트엔드 개발자로 성장해요.",
    icon: "🌳",
    color: "#7C3AED",
    difficulty: "intermediate",
    estimated_hours: 30,
    sort_order: 3,
  },
];

// ============================================================
// MODULES
// ============================================================
export const modules1to3: ModuleData[] = [
  // --- Track 1 ---
  {
    slug: "how-computers-think",
    title: "컴퓨터는 어떻게 생각할까?",
    description: "컴퓨터의 기본 원리와 프로그래밍의 개념을 알아봅니다.",
    track_slug: "seed",
    sort_order: 1,
    estimated_minutes: 60,
  },
  {
    slug: "sequential",
    title: "순서대로 명령하기",
    description: "순차 구조를 이해하고 명령을 순서대로 실행하는 법을 배웁니다.",
    track_slug: "seed",
    sort_order: 2,
    estimated_minutes: 60,
  },
  {
    slug: "loops",
    title: "반복하기",
    description:
      "반복문을 사용해 같은 작업을 효율적으로 수행하는 법을 배웁니다.",
    track_slug: "seed",
    sort_order: 3,
    estimated_minutes: 60,
  },
  {
    slug: "conditions",
    title: "조건 판단하기",
    description: "조건문을 사용해 상황에 따라 다른 동작을 하는 법을 배웁니다.",
    track_slug: "seed",
    sort_order: 4,
    estimated_minutes: 60,
  },
  // --- Track 2 ---
  {
    slug: "html-basics",
    title: "HTML — 웹의 뼈대",
    description: "웹페이지의 구조를 만드는 HTML을 배웁니다.",
    track_slug: "sprout",
    sort_order: 1,
    estimated_minutes: 90,
  },
  {
    slug: "css-basics",
    title: "CSS — 웹의 옷",
    description: "웹페이지를 예쁘게 꾸미는 CSS를 배웁니다.",
    track_slug: "sprout",
    sort_order: 2,
    estimated_minutes: 90,
  },
  {
    slug: "js-basics",
    title: "JavaScript 기초",
    description: "웹페이지에 동적 기능을 추가하는 JavaScript를 배웁니다.",
    track_slug: "sprout",
    sort_order: 3,
    estimated_minutes: 120,
  },
  {
    slug: "first-web-project",
    title: "첫 번째 웹 프로젝트",
    description: "배운 것을 종합해 나만의 웹사이트를 만듭니다.",
    track_slug: "sprout",
    sort_order: 4,
    estimated_minutes: 60,
  },
  // --- Track 3 ---
  {
    slug: "js-advanced",
    title: "JavaScript 심화",
    description: "고급 JavaScript 개념을 익혀 실력을 한 단계 올립니다.",
    track_slug: "tree",
    sort_order: 1,
    estimated_minutes: 120,
  },
  {
    slug: "typescript-intro",
    title: "TypeScript 입문",
    description: "타입 시스템으로 안전한 코드를 작성하는 법을 배웁니다.",
    track_slug: "tree",
    sort_order: 2,
    estimated_minutes: 90,
  },
  {
    slug: "react-basics",
    title: "React 기초",
    description: "현대 프론트엔드의 핵심, React의 기본을 배웁니다.",
    track_slug: "tree",
    sort_order: 3,
    estimated_minutes: 150,
  },
  {
    slug: "react-practice",
    title: "React 실전",
    description: "React로 실전 프로젝트를 만들며 실력을 다집니다.",
    track_slug: "tree",
    sort_order: 4,
    estimated_minutes: 120,
  },
];

// ============================================================
// LESSONS
// ============================================================
export const lessons1to3: LessonData[] = [
  // ================================================================
  // MODULE 1-1: 컴퓨터는 어떻게 생각할까?
  // ================================================================
  {
    slug: "binary-language",
    title: "컴퓨터의 언어: 0과 1",
    lesson_type: "concept",
    language: "python",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 1,
    module_slug: "how-computers-think",
    hints: [
      "컴퓨터는 전기 신호 ON/OFF로 모든 걸 표현해요",
      "이진수는 0과 1 두 숫자만 사용해요",
      "ASCII 코드표를 검색해보면 문자와 숫자의 관계를 알 수 있어요",
    ],
    content: {
      title: "컴퓨터의 언어: 0과 1",
      sections: [
        {
          type: "text",
          content: `## 🤖 컴퓨터는 어떻게 말할까?

우리는 한국어, 영어 같은 **자연어**로 이야기해요. 하지만 컴퓨터는 **전기 신호**로 이야기합니다!

- 전기가 **흐르면** → \`1\` (ON 💡)
- 전기가 **안 흐르면** → \`0\` (OFF 🌑)

이 0과 1만으로 숫자, 문자, 사진, 영상까지 모든 것을 표현할 수 있어요. 이것을 **이진법(Binary)**이라고 합니다.

### 🧮 이진법 예시
| 십진수 | 이진수 |
|--------|--------|
| 0 | 0000 |
| 1 | 0001 |
| 5 | 0101 |
| 10 | 1010 |`,
        },
        {
          type: "text",
          content: `## 📝 문자도 숫자로!

컴퓨터는 문자 하나하나를 숫자로 바꿔서 저장해요. 예를 들어:
- \`A\` → 65
- \`B\` → 66
- \`a\` → 97

이 규칙을 **ASCII 코드**라고 부릅니다. 파이썬에서는 \`ord()\`와 \`chr()\` 함수로 확인할 수 있어요!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "문자와 숫자 변환하기",
          code: `# 문자를 숫자(ASCII)로 변환
print(ord('A'))  # 65
print(ord('a'))  # 97
print(ord('가')) # 44032

# 숫자를 문자로 변환
print(chr(65))   # A
print(chr(66))   # B
print(chr(44032)) # 가

# 이진수로 변환
print(bin(65))   # 0b1000001
print(bin(10))   # 0b1010`,
        },
        {
          type: "quiz",
          question: "컴퓨터가 사용하는 이진법에서 사용하는 숫자는 무엇일까요?",
          options: ["0과 1", "1부터 9", "0부터 9", "A부터 Z"],
          correct: 0,
          explanation:
            "컴퓨터는 전기 신호의 ON(1)과 OFF(0), 즉 0과 1만으로 모든 정보를 표현합니다. 이것이 이진법(Binary)이에요!",
        },
      ],
    },
  },
  {
    slug: "what-is-programming",
    title: "프로그래밍이란? — 요리 레시피로 이해하기",
    lesson_type: "concept",
    language: "python",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 2,
    difficulty_score: 1,
    module_slug: "how-computers-think",
    hints: [
      "프로그래밍은 컴퓨터에게 할 일을 순서대로 알려주는 거예요",
      "요리 레시피처럼 단계별로 명령을 작성해요",
      "알고리즘은 문제를 해결하는 순서와 방법이에요",
    ],
    content: {
      title: "프로그래밍이란? — 요리 레시피로 이해하기",
      sections: [
        {
          type: "text",
          content: `## 🍳 요리와 코딩의 공통점

라면을 끓인다고 생각해볼까요?

1. 냄비에 물 550ml를 넣는다
2. 물이 끓으면 면과 스프를 넣는다
3. 4분 30초 기다린다
4. 그릇에 담아 먹는다

이것이 바로 **알고리즘**이에요! 문제를 해결하기 위한 **단계별 절차**입니다.

**프로그래밍**은 이런 알고리즘을 **컴퓨터가 이해하는 언어**로 작성하는 것이에요! 🎉`,
        },
        {
          type: "text",
          content: `## 🗣️ 프로그래밍 언어란?

사람마다 다른 언어를 쓰듯, 프로그래밍에도 다양한 언어가 있어요:

- **Python** 🐍 — 쉽고 읽기 좋음 (우리가 배울 언어!)
- **JavaScript** — 웹 개발에 필수
- **Java** — 기업용 프로그램에 많이 사용
- **C** — 운영체제, 게임 엔진에 사용

우리는 가장 배우기 쉬운 **Python**부터 시작합니다!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "라면 레시피를 코드로!",
          code: `# 라면 요리 레시피 (의사코드 → 파이썬)
def make_ramen():
    print("1. 냄비에 물 550ml를 넣는다")
    print("2. 물이 끓을 때까지 기다린다")
    print("3. 면과 스프를 넣는다")
    print("4. 4분 30초 기다린다")
    print("5. 완성! 맛있게 먹자 🍜")

# 함수 실행
make_ramen()`,
        },
        {
          type: "quiz",
          question: "프로그래밍을 가장 잘 설명한 것은?",
          options: [
            "컴퓨터를 조립하는 것",
            "컴퓨터에게 할 일을 순서대로 알려주는 것",
            "인터넷에서 검색하는 것",
            "게임을 하는 것",
          ],
          correct: 1,
          explanation:
            "프로그래밍은 컴퓨터에게 할 일을 순서대로 알려주는 것이에요. 마치 요리 레시피처럼 단계별로 명령을 작성합니다!",
        },
      ],
    },
  },
  {
    slug: "giving-commands",
    title: "블록으로 명령 내리기",
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 1,
    module_slug: "how-computers-think",
    hints: [
      "print() 함수는 괄호 안의 내용을 화면에 출력해요",
      "문자열은 큰따옴표(\"\") 또는 작은따옴표('')로 감싸요",
      "여러 줄을 출력하려면 print()를 여러 번 사용해요",
    ],
    content: {
      title: "블록으로 명령 내리기",
      sections: [
        {
          type: "text",
          content: `## 📢 컴퓨터에게 말 걸기: print()

파이썬에서 화면에 무언가를 보여주고 싶다면 \`print()\` 함수를 사용합니다!

\`\`\`python
print("안녕하세요!")
\`\`\`

이렇게 하면 화면에 **안녕하세요!**가 나타나요. 이것이 컴퓨터에게 내리는 **첫 번째 명령**입니다! 🎉`,
        },
        {
          type: "text",
          content: `## 🎯 print() 다양하게 사용하기

\`print()\`는 정말 다양한 것을 출력할 수 있어요:

- **문자열**: \`print("Hello!")\`
- **숫자**: \`print(42)\`
- **계산 결과**: \`print(3 + 5)\`
- **여러 값**: \`print("나이:", 15)\`

각 \`print()\`는 자동으로 **줄바꿈**을 해줍니다!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "print() 실습",
          code: `# 문자열 출력
print("안녕하세요!")
print("코딩의 세계에 오신 것을 환영합니다!")

# 숫자와 계산
print(42)
print(10 + 20)

# 여러 값 함께 출력
print("1 + 1 =", 1 + 1)
print("내 이름은", "코드버스", "입니다")`,
        },
        {
          type: "quiz",
          question: "print(3 + 4)의 출력 결과는?",
          options: ["3 + 4", "7", "34", "에러 발생"],
          correct: 1,
          explanation:
            "print() 안에 계산식을 넣으면 계산 결과가 출력됩니다. 3 + 4 = 7이므로 7이 출력되어요!",
        },
        {
          type: "challenge",
          title: "나를 소개해보자!",
          description:
            "print()를 사용해서 자신의 이름, 나이, 좋아하는 것을 출력해보세요!",
          starter_code: `# 아래에 print()를 사용해서 자기소개를 완성해보세요!
# 예시: print("안녕! 내 이름은 ○○○야")

`,
          solution_code: `print("안녕! 내 이름은 코드버스야")
print("나이는 15살이야")
print("좋아하는 것은 코딩이야!")`,
          test_cases: [
            {
              input: "",
              expected_pattern: ".+",
              description: "최소 한 줄 이상 출력되어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "rpg-first-command",
    title: "RPG: 첫 번째 명령 — 캐릭터 움직이기",
    lesson_type: "rpg_battle",
    language: "python",
    estimated_minutes: 15,
    xp_reward: 30,
    sort_order: 4,
    difficulty_score: 1,
    module_slug: "how-computers-think",
    hints: [
      "함수는 def 키워드로 만들어요",
      "return은 함수의 결과를 돌려주는 명령이에요",
      "x + 1은 오른쪽으로 한 칸 이동한다는 뜻이에요",
    ],
    content: {
      title: "RPG: 첫 번째 명령 — 캐릭터 움직이기",
      sections: [
        {
          type: "text",
          content: `## ⚔️ 모험의 시작!

당신은 **코드 왕국**의 새로운 모험가입니다! 🏰

첫 번째 미션은 캐릭터를 움직이는 것이에요. 캐릭터의 위치는 \`(x, y)\` 좌표로 표현됩니다:
- **x**가 커지면 → 오른쪽으로 이동 ➡️
- **y**가 커지면 → 위로 이동 ⬆️

\`move_character\` 함수를 완성해서 캐릭터를 원하는 방향으로 움직여보세요!`,
        },
        {
          type: "text",
          content: `## 🎮 좌표 시스템 이해하기

게임에서 캐릭터 위치를 나타낼 때 좌표를 사용해요:

\`\`\`
      y=3  . . . .
      y=2  . . . .
      y=1  . ★ . .
      y=0  . . . .
           x=0 x=1 x=2 x=3
\`\`\`

★ 위치는 \`(1, 1)\`이에요. 오른쪽으로 이동하면 \`(2, 1)\`이 됩니다!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "좌표 이동 예시",
          code: `# 캐릭터 위치
x = 0
y = 0
print(f"시작 위치: ({x}, {y})")

# 오른쪽으로 이동
x = x + 1
print(f"오른쪽 이동: ({x}, {y})")

# 위로 이동
y = y + 1
print(f"위로 이동: ({x}, {y})")`,
        },
        {
          type: "quiz",
          question:
            "캐릭터가 (2, 3)에 있을 때, 오른쪽으로 한 칸 이동하면 좌표는?",
          options: ["(3, 3)", "(2, 4)", "(1, 3)", "(2, 2)"],
          correct: 0,
          explanation:
            "오른쪽으로 이동하면 x값이 1 증가합니다. (2, 3)에서 x+1을 하면 (3, 3)이 됩니다!",
        },
        {
          type: "challenge",
          title: "캐릭터 이동 함수 만들기",
          description:
            "move_character 함수를 완성하세요. direction에 따라 캐릭터를 이동시킵니다.",
          starter_code: `def move_character(x, y, direction):
    """
    캐릭터를 이동시키는 함수
    direction: "right", "left", "up", "down"
    이동한 후의 (x, y)를 튜플로 반환
    """
    # 여기에 코드를 작성하세요!
    pass`,
          solution_code: `def move_character(x, y, direction):
    if direction == "right":
        return (x + 1, y)
    elif direction == "left":
        return (x - 1, y)
    elif direction == "up":
        return (x, y + 1)
    elif direction == "down":
        return (x, y - 1)
    return (x, y)`,
          test_cases: [
            {
              input: "move_character(0, 0, 'right')",
              expected: "(1, 0)",
              description: "오른쪽 이동",
            },
            {
              input: "move_character(0, 0, 'up')",
              expected: "(0, 1)",
              description: "위로 이동",
            },
            {
              input: "move_character(3, 3, 'left')",
              expected: "(2, 3)",
              description: "왼쪽 이동",
            },
            {
              input: "move_character(3, 3, 'down')",
              expected: "(3, 2)",
              description: "아래로 이동",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 1-2: 순서대로 명령하기
  // ================================================================
  {
    slug: "sequential-intro",
    title: "순차 구조란?",
    lesson_type: "concept",
    language: "python",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 1,
    module_slug: "sequential",
    hints: [
      "코드는 위에서 아래로 순서대로 실행돼요",
      "순서가 바뀌면 결과도 달라져요",
      "각 줄이 하나의 명령이에요",
    ],
    content: {
      title: "순차 구조란?",
      sections: [
        {
          type: "text",
          content: `## 📋 순서가 중요해요!

아침에 일어나서 학교 가는 과정을 생각해봐요:

1. 알람 끄기 ⏰
2. 세수하기 🚿
3. 옷 입기 👕
4. 아침 먹기 🍞
5. 학교 가기 🏫

이 순서를 바꾸면? 옷을 입고 세수하면 옷이 젖겠죠! 😂

코딩에서도 **순서가 매우 중요**합니다. 코드는 **위에서 아래로** 한 줄씩 실행되어요. 이것을 **순차 구조**라고 합니다.`,
        },
        {
          type: "text",
          content: `## 🔢 변수에 값 저장하기

순차 구조에서 중요한 개념이 바로 **변수**에요. 변수는 값을 담는 상자예요 📦

\`\`\`python
name = "코드버스"  # name 상자에 "코드버스"를 담는다
age = 15          # age 상자에 15를 담는다
\`\`\`

**순서에 따라 변수 값이 달라질 수 있어요!**`,
        },
        {
          type: "code_example",
          language: "python",
          title: "순서에 따른 결과 변화",
          code: `# 순서가 중요한 예시
x = 10
print("처음:", x)    # 10

x = x + 5
print("5를 더하면:", x)  # 15

x = x * 2
print("2를 곱하면:", x)  # 30

# 만약 곱하기를 먼저 하면?
y = 10
y = y * 2      # 20
y = y + 5      # 25 (결과가 다르다!)
print("순서를 바꾸면:", y)`,
        },
        {
          type: "quiz",
          question:
            "다음 코드의 결과는?\n```python\na = 5\na = a + 3\nprint(a)\n```",
          options: ["5", "3", "8", "에러"],
          correct: 2,
          explanation:
            "a에 5를 넣고, a + 3 (= 5 + 3 = 8)을 다시 a에 넣으므로 8이 출력됩니다!",
        },
      ],
    },
  },
  {
    slug: "block-ordering",
    title: "블록으로 순서 만들기",
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 2,
    difficulty_score: 1,
    module_slug: "sequential",
    hints: [
      "input()으로 사용자에게 입력을 받을 수 있어요",
      "int()로 문자열을 숫자로 변환해요",
      "변수를 사용해 중간 결과를 저장해요",
    ],
    content: {
      title: "블록으로 순서 만들기",
      sections: [
        {
          type: "text",
          content: `## 🧩 코드 블록 이해하기

프로그래밍에서 각 줄은 하나의 **명령 블록**이에요. 이 블록들이 순서대로 실행됩니다.

- **입력** → **처리** → **출력** 순서가 기본이에요!
  1. 데이터를 받고 (input)
  2. 계산하고 (process)
  3. 결과를 보여줘요 (output)`,
        },
        {
          type: "text",
          content: `## 💡 변수를 활용한 순차 처리

여러 단계를 거쳐 결과를 만들 수 있어요:

\`\`\`python
# 1단계: 입력
price = 10000
quantity = 3

# 2단계: 처리
total = price * quantity
discount = total * 0.1
final = total - discount

# 3단계: 출력
print(f"최종 금액: {final}원")
\`\`\``,
        },
        {
          type: "code_example",
          language: "python",
          title: "BMI 계산기 만들기",
          code: `# 순차 구조 예시: BMI 계산기
# 1단계: 입력
name = "코드버스"
height_cm = 170
weight_kg = 65

# 2단계: 처리
height_m = height_cm / 100
bmi = weight_kg / (height_m ** 2)
bmi_rounded = round(bmi, 1)

# 3단계: 출력
print(f"{name}님의 BMI: {bmi_rounded}")
print(f"키: {height_cm}cm, 몸무게: {weight_kg}kg")`,
        },
        {
          type: "quiz",
          question: "입력 → 처리 → 출력 순서에서 '처리'에 해당하는 것은?",
          options: [
            "print()로 결과를 보여주기",
            "input()으로 값을 받기",
            "계산하고 변수에 저장하기",
            "프로그램을 종료하기",
          ],
          correct: 2,
          explanation:
            "'처리'는 입력받은 데이터를 계산하거나 변환해서 변수에 저장하는 과정이에요!",
        },
        {
          type: "challenge",
          title: "온도 변환기 만들기",
          description:
            "섭씨 온도를 화씨로 변환하는 프로그램을 순서대로 작성하세요. 공식: 화씨 = 섭씨 × 9/5 + 32",
          starter_code: `# 1단계: 섭씨 온도 저장
celsius = 30

# 2단계: 화씨로 변환 (공식: 화씨 = 섭씨 * 9/5 + 32)
# 여기에 코드를 작성하세요!
fahrenheit = 0  # 이 줄을 수정하세요

# 3단계: 결과 출력
print(f"{celsius}°C = {fahrenheit}°F")`,
          solution_code: `celsius = 30
fahrenheit = celsius * 9/5 + 32
print(f"{celsius}°C = {fahrenheit}°F")`,
          test_cases: [
            {
              input: "",
              expected_pattern: "86",
              description: "30°C는 86°F여야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "print-hello",
    title: 'print("안녕!") — 텍스트로 전환',
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 1,
    module_slug: "sequential",
    hints: [
      'f-string은 f"" 안에 {변수명}을 넣어 사용해요',
      "\\n은 줄바꿈 문자예요",
      "+로 문자열을 이어붙일 수 있어요",
    ],
    content: {
      title: 'print("안녕!") — 텍스트로 전환',
      sections: [
        {
          type: "text",
          content: `## 🖨️ print() 마스터하기!

\`print()\`는 파이썬에서 가장 많이 쓰는 함수예요. 다양한 방법으로 출력할 수 있어요!

### 기본 출력
\`\`\`python
print("안녕하세요!")
print(123)
print(3.14)
\`\`\`

### 여러 값 출력
\`\`\`python
print("이름:", "코드버스", "나이:", 15)
\`\`\``,
        },
        {
          type: "text",
          content: `## ✨ f-string: 가장 편한 출력법

Python 3.6부터 사용할 수 있는 **f-string**은 정말 편리해요!

\`\`\`python
name = "코드버스"
age = 15
print(f"안녕! 나는 {name}이고, {age}살이야!")
\`\`\`

중괄호 \`{}\` 안에 변수 이름을 넣으면 값이 자동으로 들어갑니다! 🎉`,
        },
        {
          type: "code_example",
          language: "python",
          title: "다양한 print() 활용",
          code: `# 기본 출력
print("안녕하세요!")

# 변수와 함께
name = "코드버스"
level = 1
print(f"🎮 {name} (Lv.{level})")

# 계산과 함께
hp = 100
damage = 25
print(f"❤️ HP: {hp} → {hp - damage}")

# 줄바꿈 없이 출력
print("로딩", end="")
print(".", end="")
print(".", end="")
print("완료!")  # 로딩..완료!`,
        },
        {
          type: "quiz",
          question: "다음 중 f-string의 올바른 사용법은?",
          options: [
            'print("이름: {name}")',
            'print(f"이름: {name}")',
            'print(f"이름: name")',
            'print("이름:", f{name})',
          ],
          correct: 1,
          explanation:
            'f-string은 문자열 앞에 f를 붙이고, 변수를 중괄호 {} 안에 넣어야 해요! f"이름: {name}"이 정답입니다.',
        },
        {
          type: "challenge",
          title: "캐릭터 상태창 만들기",
          description: "변수를 활용해 RPG 캐릭터 상태창을 출력하세요!",
          starter_code: `# 캐릭터 정보
char_name = "용사"
char_level = 5
char_hp = 120
char_mp = 45

# 아래에 상태창을 출력하세요!
# 출력 형식:
# ====== 상태창 ======
# 이름: 용사
# 레벨: 5
# HP: 120 | MP: 45
# ===================
`,
          solution_code: `char_name = "용사"
char_level = 5
char_hp = 120
char_mp = 45

print("====== 상태창 ======")
print(f"이름: {char_name}")
print(f"레벨: {char_level}")
print(f"HP: {char_hp} | MP: {char_mp}")
print("===================")`,
          test_cases: [
            {
              input: "",
              expected_pattern: "용사",
              description: "캐릭터 이름이 출력되어야 합니다",
            },
            {
              input: "",
              expected_pattern: "HP.*120",
              description: "HP가 올바르게 출력되어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "rpg-maze-escape",
    title: "RPG: 미로 탈출 — 순서대로 이동",
    lesson_type: "rpg_battle",
    language: "python",
    estimated_minutes: 15,
    xp_reward: 30,
    sort_order: 4,
    difficulty_score: 2,
    module_slug: "sequential",
    hints: [
      "리스트는 여러 값을 순서대로 저장해요",
      "for문으로 리스트의 값을 하나씩 꺼낼 수 있어요",
      "함수 안에서 변수를 변경하며 위치를 추적해요",
    ],
    content: {
      title: "RPG: 미로 탈출 — 순서대로 이동",
      sections: [
        {
          type: "text",
          content: `## 🏰 미로를 탈출하자!

코드 왕국의 던전에 갇혔어요! 탈출하려면 **정확한 순서**로 이동해야 합니다.

미로 지도:
\`\`\`
[시작] → → → ↓
              ↓
        ↑ ← ←
        ↑
[출구] ← ←
\`\`\`

이동 명령을 순서대로 실행해서 탈출하세요! 🗝️`,
        },
        {
          type: "text",
          content: `## 📍 이동 명령 리스트

여러 이동을 한번에 처리할 때는 **리스트**를 사용해요:

\`\`\`python
moves = ["right", "right", "right", "down", "down"]
\`\`\`

이 명령들을 순서대로 실행하면 캐릭터가 이동합니다!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "이동 실행하기",
          code: `def execute_moves(start_x, start_y, moves):
    x, y = start_x, start_y
    print(f"시작: ({x}, {y})")

    for move in moves:
        if move == "right":
            x += 1
        elif move == "left":
            x -= 1
        elif move == "up":
            y += 1
        elif move == "down":
            y -= 1
        print(f"  {move} → ({x}, {y})")

    return (x, y)

# 테스트
result = execute_moves(0, 0, ["right", "right", "up"])
print(f"최종 위치: {result}")`,
        },
        {
          type: "quiz",
          question:
            "(0,0)에서 right, right, up, left 순서로 이동하면 최종 위치는?",
          options: ["(1, 1)", "(2, 1)", "(1, 0)", "(0, 1)"],
          correct: 0,
          explanation:
            "(0,0) → right(1,0) → right(2,0) → up(2,1) → left(1,1). 최종 위치는 (1, 1)입니다!",
        },
        {
          type: "challenge",
          title: "미로 탈출 경로 찾기",
          description:
            "solve_maze 함수를 완성하세요. 시작점 (0,0)에서 출구 (3,2)까지 이동하는 명령 리스트를 반환해야 합니다.",
          starter_code: `def solve_maze():
    """
    시작: (0, 0)
    출구: (3, 2)
    이동 명령 리스트를 반환하세요.
    사용 가능한 명령: "right", "left", "up", "down"
    """
    moves = []
    # 여기에 이동 명령을 추가하세요!

    return moves`,
          solution_code: `def solve_maze():
    moves = ["right", "right", "right", "up", "up"]
    return moves`,
          test_cases: [
            {
              input: "solve_maze()",
              expected: "최종 위치가 (3, 2)",
              description: "출구 (3,2)에 도달해야 합니다",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 1-3: 반복하기
  // ================================================================
  {
    slug: "why-loops",
    title: "반복이 필요한 이유",
    lesson_type: "concept",
    language: "python",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 1,
    module_slug: "loops",
    hints: [
      "같은 코드를 여러 번 쓰는 대신 반복문을 사용해요",
      "반복문은 코드를 짧고 효율적으로 만들어요",
      "range(n)은 0부터 n-1까지의 숫자를 만들어요",
    ],
    content: {
      title: "반복이 필요한 이유",
      sections: [
        {
          type: "text",
          content: `## 🔄 같은 일을 100번 해야 한다면?

"안녕하세요!"를 10번 출력하려면?

\`\`\`python
print("안녕하세요!")
print("안녕하세요!")
print("안녕하세요!")
# ... 7번 더?! 😱
\`\`\`

이렇게 하면 너무 힘들어요! **반복문**을 사용하면 한 줄이면 됩니다:

\`\`\`python
for i in range(10):
    print("안녕하세요!")
\`\`\`

✨ 코드가 훨씬 깔끔해졌죠?`,
        },
        {
          type: "text",
          content: `## 🌍 일상 속의 반복

반복은 우리 생활 곳곳에 있어요:
- 매일 아침 알람 울리기 ⏰
- 노래 후렴구 반복하기 🎵
- 계단 한 칸씩 올라가기 🪜
- 게임에서 몬스터 처치하기 ⚔️

프로그래밍에서 반복문은 크게 **두 가지**가 있어요:
1. **for문** — 횟수가 정해진 반복
2. **while문** — 조건이 맞는 동안 반복`,
        },
        {
          type: "code_example",
          language: "python",
          title: "반복문 맛보기",
          code: `# 반복 없이 별 5개 출력
print("★")
print("★")
print("★")
print("★")
print("★")

print("---")

# 반복문으로 별 5개 출력
for i in range(5):
    print("★")

print("---")

# 반복문으로 1~5 출력
for i in range(1, 6):
    print(f"{i}번째 별 ★")`,
        },
        {
          type: "quiz",
          question: "for i in range(3): print(i) 의 출력 결과는?",
          options: ["1 2 3", "0 1 2", "0 1 2 3", "1 2"],
          correct: 1,
          explanation:
            "range(3)은 0, 1, 2를 만들어요. 파이썬의 range는 0부터 시작하고, 지정한 숫자 전까지만 포함해요!",
        },
      ],
    },
  },
  {
    slug: "for-loop",
    title: "for 반복문",
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 2,
    difficulty_score: 2,
    module_slug: "loops",
    hints: [
      "range(시작, 끝)에서 끝 값은 포함되지 않아요",
      "range(시작, 끝, 간격)으로 간격을 지정할 수 있어요",
      "리스트의 각 요소에 대해서도 for문을 쓸 수 있어요",
    ],
    content: {
      title: "for 반복문",
      sections: [
        {
          type: "text",
          content: `## 🔁 for 반복문 마스터하기

\`for\` 반복문은 **정해진 횟수**만큼 반복할 때 사용해요.

### 기본 구조
\`\`\`python
for 변수 in range(횟수):
    반복할 코드
\`\`\`

> ⚠️ 반복할 코드 앞에는 **들여쓰기(스페이스 4칸)**가 필요해요!`,
        },
        {
          type: "text",
          content: `## 📊 range() 함수 활용

\`range()\`는 숫자 범위를 만들어줘요:

| 사용법 | 결과 |
|--------|------|
| range(5) | 0, 1, 2, 3, 4 |
| range(1, 6) | 1, 2, 3, 4, 5 |
| range(0, 10, 2) | 0, 2, 4, 6, 8 |
| range(5, 0, -1) | 5, 4, 3, 2, 1 |`,
        },
        {
          type: "code_example",
          language: "python",
          title: "for문 다양한 활용",
          code: `# 구구단 3단
print("=== 3단 ===")
for i in range(1, 10):
    print(f"3 × {i} = {3 * i}")

# 리스트 반복
fruits = ["🍎 사과", "🍌 바나나", "🍇 포도"]
for fruit in fruits:
    print(f"좋아하는 과일: {fruit}")

# 별 피라미드
for i in range(1, 6):
    print("★" * i)`,
        },
        {
          type: "quiz",
          question:
            "다음 코드의 출력에서 마지막 숫자는?\n```python\nfor i in range(2, 10, 3):\n    print(i)\n```",
          options: ["9", "10", "8", "11"],
          correct: 2,
          explanation:
            "range(2, 10, 3)은 2에서 시작해 3씩 증가: 2, 5, 8. 다음은 11인데 10 미만이어야 하므로 포함 안 됩니다!",
        },
        {
          type: "challenge",
          title: "구구단 출력기",
          description:
            "사용자가 원하는 단의 구구단을 출력하는 함수를 만드세요!",
          starter_code: `def print_multiplication(n):
    """n단 구구단을 출력하는 함수"""
    # 여기에 for문을 사용해 구구단을 출력하세요!
    pass

# 테스트
print_multiplication(5)`,
          solution_code: `def print_multiplication(n):
    for i in range(1, 10):
        print(f"{n} × {i} = {n * i}")

print_multiplication(5)`,
          test_cases: [
            {
              input: "print_multiplication(5)",
              expected_pattern: "5 × 9 = 45",
              description: "5단의 마지막은 5×9=45",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "while-loop",
    title: "while 반복문",
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 2,
    module_slug: "loops",
    hints: [
      "while은 조건이 True인 동안 계속 반복해요",
      "반복할 때마다 조건이 변하도록 해야 무한루프를 막아요",
      "break로 반복을 강제 종료할 수 있어요",
    ],
    content: {
      title: "while 반복문",
      sections: [
        {
          type: "text",
          content: `## 🔄 while — 조건이 맞는 동안 반복!

\`while\` 반복문은 **조건이 True인 동안** 계속 반복해요.

\`\`\`python
while 조건:
    반복할 코드
\`\`\`

🎮 게임에서 **HP가 0이 될 때까지 전투**하는 것과 같아요!

> ⚠️ 주의: 조건이 영원히 True면 **무한루프**에 빠져요! 반드시 조건이 변하도록 만들어야 해요.`,
        },
        {
          type: "text",
          content: `## 🆚 for vs while

| | for | while |
|---|---|---|
| 사용 시기 | 횟수가 정해졌을 때 | 언제 끝날지 모를 때 |
| 예시 | 10번 반복 | HP가 0이 될 때까지 |
| 무한루프 위험 | 거의 없음 | 주의 필요! |

\`break\`와 \`continue\`로 반복을 제어할 수도 있어요!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "while문 활용 예시",
          code: `# 카운트다운
count = 5
while count > 0:
    print(f"{count}...")
    count -= 1
print("🚀 발사!")

print("---")

# HP 시스템
hp = 100
attack = 30
turn = 1
while hp > 0:
    hp -= attack
    if hp < 0:
        hp = 0
    print(f"턴 {turn}: 💥 {attack} 데미지! HP: {hp}")
    turn += 1
print("☠️ 전투 종료!")`,
        },
        {
          type: "quiz",
          question:
            "다음 코드에서 '반복!' 이 몇 번 출력될까?\n```python\nx = 1\nwhile x < 4:\n    print('반복!')\n    x += 1\n```",
          options: ["2번", "3번", "4번", "무한"],
          correct: 1,
          explanation:
            "x가 1, 2, 3일 때 반복합니다. x가 4가 되면 4 < 4는 False이므로 멈춰요. 총 3번!",
        },
        {
          type: "challenge",
          title: "숫자 맞추기 게임 로직",
          description:
            "while문을 사용해 guess가 answer와 같아질 때까지 반복하는 함수를 만드세요.",
          starter_code: `def guess_game(answer, guesses):
    """
    guesses 리스트에서 하나씩 꺼내 answer와 비교합니다.
    맞추면 시도 횟수를 반환합니다.
    """
    attempts = 0
    index = 0
    # while문을 사용해서 구현하세요!

    return attempts

# 테스트: 3번째에 맞춤
print(guess_game(7, [3, 5, 7, 9]))  # 3`,
          solution_code: `def guess_game(answer, guesses):
    attempts = 0
    index = 0
    while index < len(guesses):
        attempts += 1
        if guesses[index] == answer:
            return attempts
        index += 1
    return attempts

print(guess_game(7, [3, 5, 7, 9]))`,
          test_cases: [
            {
              input: "guess_game(7, [3, 5, 7, 9])",
              expected: "3",
              description: "7은 3번째에 있으므로 3 반환",
            },
            {
              input: "guess_game(1, [1, 2, 3])",
              expected: "1",
              description: "1은 1번째에 있으므로 1 반환",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "rpg-defeat-100-monsters",
    title: "RPG: 몬스터 100마리 물리치기",
    lesson_type: "rpg_battle",
    language: "python",
    estimated_minutes: 15,
    xp_reward: 30,
    sort_order: 4,
    difficulty_score: 2,
    module_slug: "loops",
    hints: [
      "for문으로 정해진 수의 몬스터를 처리하세요",
      "누적 변수를 사용해 총 경험치를 계산하세요",
      "조건문과 반복문을 같이 쓸 수 있어요",
    ],
    content: {
      title: "RPG: 몬스터 100마리 물리치기",
      sections: [
        {
          type: "text",
          content: `## ⚔️ 몬스터 대군이 나타났다!

코드 왕국에 몬스터 100마리가 침입했어요! 🧟

용사의 능력:
- ⚔️ 공격력: 25
- 각 몬스터의 HP는 서로 달라요 (10~50 랜덤)
- 몬스터를 처치하면 경험치를 얻어요!

반복문을 사용해서 모든 몬스터를 물리치세요!`,
        },
        {
          type: "text",
          content: `## 🎯 전투 시스템 설계

전투 루프의 기본 구조:

\`\`\`
for 각 몬스터:
    while 몬스터 HP > 0:
        몬스터 HP -= 공격력
        턴 수 += 1
    총 경험치 += 보상
\`\`\`

**중첩 반복문** — 반복문 안에 반복문을 넣을 수 있어요!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "간단 전투 시스템",
          code: `import random

def battle(hero_attack, monster_hp):
    """한 마리와 전투. 필요한 턴 수 반환"""
    turns = 0
    while monster_hp > 0:
        monster_hp -= hero_attack
        turns += 1
    return turns

# 몬스터 5마리와 전투
hero_attack = 25
total_xp = 0

for i in range(5):
    monster_hp = random.randint(10, 50)
    turns = battle(hero_attack, monster_hp)
    xp = monster_hp  # HP만큼 경험치 획득
    total_xp += xp
    print(f"몬스터 {i+1}: HP {monster_hp} → {turns}턴 만에 처치! (+{xp} XP)")

print(f"\\n총 획득 경험치: {total_xp} XP")`,
        },
        {
          type: "quiz",
          question: "공격력이 30이고 몬스터 HP가 80이면, 몇 턴 만에 처치할까?",
          options: ["2턴", "3턴", "4턴", "5턴"],
          correct: 1,
          explanation:
            "30, 60, 90 — 3번째 공격에서 80을 넘으므로 3턴 만에 처치! (30+30+30=90 > 80)",
        },
        {
          type: "challenge",
          title: "몬스터 대전투",
          description:
            "defeat_monsters 함수를 완성하세요. 몬스터 HP 리스트를 받아 전투 결과를 반환합니다.",
          starter_code: `def defeat_monsters(hero_attack, monster_hps):
    """
    hero_attack: 용사 공격력
    monster_hps: 몬스터 HP 리스트
    반환: {"defeated": 처치 수, "total_turns": 총 턴 수, "total_xp": 총 경험치}
    """
    defeated = 0
    total_turns = 0
    total_xp = 0

    # 여기에 코드를 작성하세요!
    # 각 몬스터와 전투하고 결과를 집계하세요

    return {"defeated": defeated, "total_turns": total_turns, "total_xp": total_xp}

# 테스트
result = defeat_monsters(25, [30, 50, 10, 40, 20])
print(result)`,
          solution_code: `def defeat_monsters(hero_attack, monster_hps):
    defeated = 0
    total_turns = 0
    total_xp = 0

    for hp in monster_hps:
        original_hp = hp
        turns = 0
        while hp > 0:
            hp -= hero_attack
            turns += 1
        defeated += 1
        total_turns += turns
        total_xp += original_hp

    return {"defeated": defeated, "total_turns": total_turns, "total_xp": total_xp}

result = defeat_monsters(25, [30, 50, 10, 40, 20])
print(result)`,
          test_cases: [
            {
              input: "defeat_monsters(25, [30, 50, 10, 40, 20])['defeated']",
              expected: "5",
              description: "5마리 모두 처치",
            },
            {
              input: "defeat_monsters(25, [30, 50, 10, 40, 20])['total_xp']",
              expected: "150",
              description: "총 경험치 150",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 1-4: 조건 판단하기
  // ================================================================
  {
    slug: "if-else-intro",
    title: "if/else란?",
    lesson_type: "concept",
    language: "python",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 1,
    module_slug: "conditions",
    hints: [
      "if는 조건이 True일 때 실행돼요",
      "else는 조건이 False일 때 실행돼요",
      "elif는 추가 조건을 검사할 때 사용해요",
    ],
    content: {
      title: "if/else란?",
      sections: [
        {
          type: "text",
          content: `## 🤔 선택의 순간!

일상에서 우리는 매 순간 선택을 해요:

- 비가 오면 ☔ → 우산을 가져간다
- 비가 안 오면 ☀️ → 그냥 나간다

이처럼 **조건에 따라 다른 행동**을 하는 것을 프로그래밍에서는 **조건문**이라고 해요!

\`\`\`python
if 조건:
    실행할 코드
else:
    다른 코드
\`\`\``,
        },
        {
          type: "text",
          content: `## 🔀 if / elif / else

조건이 여러 개일 때는 \`elif\`를 사용해요:

\`\`\`python
if 점수 >= 90:
    print("A등급! 🏆")
elif 점수 >= 80:
    print("B등급! 👍")
elif 점수 >= 70:
    print("C등급! 😊")
else:
    print("분발하자! 💪")
\`\`\`

위에서부터 순서대로 검사하고, **처음으로 True인 곳**만 실행해요!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "조건문 예시",
          code: `# 나이에 따른 요금
age = 15

if age < 8:
    print("무료입장! 🎉")
    price = 0
elif age < 20:
    print("청소년 할인! 🎫")
    price = 5000
else:
    print("일반 요금 💳")
    price = 10000

print(f"요금: {price}원")

# RPG 레벨 체크
level = 12
if level >= 10:
    print("⚔️ 2차 전직 가능!")
else:
    print(f"레벨 {10 - level}만 더 올리면 전직 가능!")`,
        },
        {
          type: "quiz",
          question:
            "다음 코드의 출력은?\n```python\nx = 15\nif x > 20:\n    print('A')\nelif x > 10:\n    print('B')\nelse:\n    print('C')\n```",
          options: ["A", "B", "C", "A와 B 둘 다"],
          correct: 1,
          explanation:
            "x=15는 x>20이 False, x>10이 True이므로 'B'가 출력됩니다. 처음 True인 곳만 실행해요!",
        },
      ],
    },
  },
  {
    slug: "comparison-operators",
    title: "조건 비교 (>, <, ==)",
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 2,
    difficulty_score: 2,
    module_slug: "conditions",
    hints: [
      "==는 같은지 비교, =는 값 대입이에요",
      "!=는 다른지 비교해요",
      "문자열도 ==로 비교할 수 있어요",
    ],
    content: {
      title: "조건 비교 (>, <, ==)",
      sections: [
        {
          type: "text",
          content: `## ⚖️ 비교 연산자

조건문에서 사용하는 비교 연산자들이에요:

| 연산자 | 의미 | 예시 |
|--------|------|------|
| \`==\` | 같다 | \`5 == 5\` → True |
| \`!=\` | 다르다 | \`5 != 3\` → True |
| \`>\` | 크다 | \`5 > 3\` → True |
| \`<\` | 작다 | \`3 < 5\` → True |
| \`>=\` | 크거나 같다 | \`5 >= 5\` → True |
| \`<=\` | 작거나 같다 | \`3 <= 5\` → True |

> ⚠️ \`=\`(대입)과 \`==\`(비교)를 헷갈리지 마세요!`,
        },
        {
          type: "text",
          content: `## 🧪 비교 결과는 True 또는 False

비교 연산의 결과는 **불리언(Boolean)** 값이에요:

\`\`\`python
print(10 > 5)   # True
print(3 == 7)   # False
print("a" == "a")  # True
\`\`\`

이 True/False 값이 if 문의 조건으로 사용됩니다!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "비교 연산자 활용",
          code: `# 비교 결과 확인
print(10 > 5)     # True
print(10 == 10)   # True
print(10 != 10)   # False
print("hello" == "hello")  # True

# 점수 등급 판정
score = 85
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
print(f"점수: {score}, 등급: {grade}")

# 짝수/홀수 판별
number = 7
if number % 2 == 0:
    print(f"{number}은 짝수!")
else:
    print(f"{number}은 홀수!")`,
        },
        {
          type: "quiz",
          question: "다음 중 True인 것은?",
          options: ["5 == '5'", "10 != 10", "3 >= 3", "7 < 7"],
          correct: 2,
          explanation:
            "3 >= 3은 '3은 3보다 크거나 같다'이므로 True입니다! 파이썬에서 5 == '5'는 타입이 달라 False에요.",
        },
        {
          type: "challenge",
          title: "등급 판정 함수",
          description:
            "점수에 따른 등급을 반환하는 함수를 만드세요. A: 90+, B: 80+, C: 70+, D: 60+, F: 나머지",
          starter_code: `def get_grade(score):
    """점수에 따른 등급을 반환하는 함수"""
    # 여기에 if/elif/else를 사용하세요!
    pass

# 테스트
print(get_grade(95))  # A
print(get_grade(82))  # B
print(get_grade(55))  # F`,
          solution_code: `def get_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    elif score >= 60:
        return "D"
    else:
        return "F"

print(get_grade(95))
print(get_grade(82))
print(get_grade(55))`,
          test_cases: [
            {
              input: "get_grade(95)",
              expected: "A",
              description: "95점은 A등급",
            },
            {
              input: "get_grade(82)",
              expected: "B",
              description: "82점은 B등급",
            },
            {
              input: "get_grade(55)",
              expected: "F",
              description: "55점은 F등급",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "compound-conditions",
    title: "복합 조건 (and, or)",
    lesson_type: "code_along",
    language: "python",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 2,
    module_slug: "conditions",
    hints: [
      "and는 두 조건이 모두 True일 때 True에요",
      "or는 하나라도 True이면 True에요",
      "not은 True를 False로, False를 True로 바꿔요",
    ],
    content: {
      title: "복합 조건 (and, or)",
      sections: [
        {
          type: "text",
          content: `## 🔗 조건을 합치자!

실생활에서도 여러 조건을 동시에 확인하잖아요?

- "비가 오**고** 우산이 없으면 → 편의점에 가서 산다"
- "주말이**거나** 공휴일이면 → 학교 안 간다"

파이썬에서는:
- \`and\` — 두 조건 **모두** True일 때 True
- \`or\` — 하나라도 True이면 True
- \`not\` — True ↔ False 뒤집기`,
        },
        {
          type: "text",
          content: `## 📊 진리표

### and (그리고)
| A | B | A and B |
|---|---|---------|
| True | True | **True** |
| True | False | False |
| False | True | False |
| False | False | False |

### or (또는)
| A | B | A or B |
|---|---|--------|
| True | True | True |
| True | False | **True** |
| False | True | **True** |
| False | False | False |`,
        },
        {
          type: "code_example",
          language: "python",
          title: "복합 조건 활용",
          code: `# RPG 스킬 사용 조건
level = 10
mp = 30
skill_cost = 25

if level >= 10 and mp >= skill_cost:
    print("⚡ 스킬 사용 가능!")
    mp -= skill_cost
else:
    print("❌ 레벨 또는 MP가 부족합니다")

# VIP 판별
is_member = True
purchase = 50000

if is_member and purchase >= 100000:
    print("VIP 할인 20%!")
elif is_member or purchase >= 100000:
    print("일반 할인 10%!")
else:
    print("할인 없음")

# not 활용
is_banned = False
if not is_banned:
    print("✅ 접속 가능!")`,
        },
        {
          type: "quiz",
          question: "True and False or True 의 결과는?",
          options: ["True", "False", "에러", "None"],
          correct: 0,
          explanation:
            "연산 순서: (True and False) or True → False or True → True. and가 or보다 먼저 계산됩니다!",
        },
        {
          type: "challenge",
          title: "입장 자격 검사",
          description:
            "놀이공원 입장 조건을 검사하는 함수를 만드세요. 키 120cm 이상이고 나이 5세 이상이면 입장 가능!",
          starter_code: `def can_enter(height, age):
    """
    놀이공원 입장 가능 여부를 반환
    조건: 키 120cm 이상 AND 나이 5세 이상
    """
    # 여기에 코드를 작성하세요!
    pass

# 테스트
print(can_enter(130, 8))   # True
print(can_enter(110, 8))   # False (키 부족)
print(can_enter(130, 3))   # False (나이 부족)`,
          solution_code: `def can_enter(height, age):
    return height >= 120 and age >= 5

print(can_enter(130, 8))
print(can_enter(110, 8))
print(can_enter(130, 3))`,
          test_cases: [
            {
              input: "can_enter(130, 8)",
              expected: "True",
              description: "조건 모두 만족",
            },
            {
              input: "can_enter(110, 8)",
              expected: "False",
              description: "키 부족",
            },
            {
              input: "can_enter(130, 3)",
              expected: "False",
              description: "나이 부족",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "rpg-crossroads",
    title: "RPG: 갈림길 — 조건에 따라 다른 길",
    lesson_type: "rpg_battle",
    language: "python",
    estimated_minutes: 15,
    xp_reward: 30,
    sort_order: 4,
    difficulty_score: 2,
    module_slug: "conditions",
    hints: [
      "여러 조건을 if/elif/else로 분기하세요",
      "딕셔너리를 사용해 결과를 구조화할 수 있어요",
      "중첩 조건문으로 세부 분기를 만들 수 있어요",
    ],
    content: {
      title: "RPG: 갈림길 — 조건에 따라 다른 길",
      sections: [
        {
          type: "text",
          content: `## 🔀 세 갈래 길이 나타났다!

던전 탐험 중 세 갈래 길을 만났어요:

- 🗡️ **왼쪽 길**: 전사의 길 — 힘이 10 이상이면 통과
- 🧙 **가운데 길**: 마법사의 길 — 지혜가 10 이상이면 통과
- 🏃 **오른쪽 길**: 도적의 길 — 민첩이 10 이상이면 통과

캐릭터 스탯에 따라 갈 수 있는 길이 달라요!`,
        },
        {
          type: "text",
          content: `## 🎭 캐릭터 스탯 시스템

RPG 게임에서 캐릭터는 여러 능력치를 가져요:

\`\`\`python
character = {
    "name": "용사",
    "hp": 100,
    "strength": 12,  # 힘
    "wisdom": 8,     # 지혜
    "agility": 10    # 민첩
}
\`\`\`

조건문으로 스탯을 검사해서 어떤 길을 갈 수 있는지 판단합니다!`,
        },
        {
          type: "code_example",
          language: "python",
          title: "갈림길 선택 시스템",
          code: `def check_path(character, path):
    """길을 통과할 수 있는지 확인"""
    if path == "left" and character["strength"] >= 10:
        return {"success": True, "message": "🗡️ 전사의 길을 통과!"}
    elif path == "center" and character["wisdom"] >= 10:
        return {"success": True, "message": "🧙 마법사의 길을 통과!"}
    elif path == "right" and character["agility"] >= 10:
        return {"success": True, "message": "🏃 도적의 길을 통과!"}
    else:
        return {"success": False, "message": "❌ 능력이 부족합니다!"}

hero = {"name": "용사", "strength": 12, "wisdom": 8, "agility": 10}
print(check_path(hero, "left"))
print(check_path(hero, "center"))`,
        },
        {
          type: "quiz",
          question:
            "strength=8, wisdom=12, agility=6인 캐릭터가 통과할 수 있는 길은?",
          options: [
            "왼쪽 (전사)",
            "가운데 (마법사)",
            "오른쪽 (도적)",
            "모든 길",
          ],
          correct: 1,
          explanation:
            "wisdom이 12로 10 이상이므로 가운데 마법사의 길만 통과할 수 있어요!",
        },
        {
          type: "challenge",
          title: "던전 분기 시스템",
          description:
            "choose_path 함수를 완성하세요. 캐릭터 스탯에 따라 최적의 길을 자동 선택합니다.",
          starter_code: `def choose_path(strength, wisdom, agility):
    """
    스탯에 따라 최적의 길을 선택합니다.
    가장 높은 스탯에 해당하는 길을 반환합니다.
    - strength가 가장 높으면 "warrior"
    - wisdom이 가장 높으면 "mage"
    - agility가 가장 높으면 "rogue"
    - 동점이면 먼저 나오는 것 선택
    반환: {"path": 경로, "stat_value": 해당 스탯값}
    """
    # 여기에 코드를 작성하세요!
    pass

# 테스트
print(choose_path(15, 10, 8))   # {"path": "warrior", "stat_value": 15}
print(choose_path(5, 12, 10))   # {"path": "mage", "stat_value": 12}`,
          solution_code: `def choose_path(strength, wisdom, agility):
    if strength >= wisdom and strength >= agility:
        return {"path": "warrior", "stat_value": strength}
    elif wisdom >= agility:
        return {"path": "mage", "stat_value": wisdom}
    else:
        return {"path": "rogue", "stat_value": agility}

print(choose_path(15, 10, 8))
print(choose_path(5, 12, 10))`,
          test_cases: [
            {
              input: "choose_path(15, 10, 8)['path']",
              expected: "warrior",
              description: "힘이 가장 높을 때",
            },
            {
              input: "choose_path(5, 12, 10)['path']",
              expected: "mage",
              description: "지혜가 가장 높을 때",
            },
            {
              input: "choose_path(3, 3, 9)['path']",
              expected: "rogue",
              description: "민첩이 가장 높을 때",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 2-1: HTML — 웹의 뼈대
  // ================================================================
  {
    slug: "what-is-html",
    title: "HTML이란? — 웹페이지의 구조",
    lesson_type: "concept",
    language: "html",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 2,
    module_slug: "html-basics",
    hints: [
      "HTML은 프로그래밍 언어가 아니라 마크업 언어예요",
      "태그는 < >로 감싸요",
      "대부분의 태그는 여는 태그와 닫는 태그가 한 쌍이에요",
    ],
    content: {
      title: "HTML이란? — 웹페이지의 구조",
      sections: [
        {
          type: "text",
          content: `## 🏗️ HTML = 웹의 뼈대!

**HTML**(HyperText Markup Language)은 웹페이지의 **구조**를 만드는 언어예요.

집을 짓는 것에 비유하면:
- **HTML** = 뼈대 🏗️ (구조)
- **CSS** = 인테리어 🎨 (디자인)
- **JavaScript** = 전기/수도 ⚡ (기능)

모든 웹사이트는 HTML로 시작합니다!`,
        },
        {
          type: "text",
          content: `## 🏷️ 태그(Tag)란?

HTML은 **태그**로 이루어져 있어요. 태그는 내용을 감싸서 의미를 부여합니다.

\`\`\`html
<태그이름>내용</태그이름>
\`\`\`

예시:
- \`<h1>제목</h1>\` — 큰 제목
- \`<p>문단</p>\` — 문단
- \`<strong>강조</strong>\` — 굵은 글씨

닫는 태그에는 \`/\`가 붙어요!`,
        },
        {
          type: "code_example",
          language: "html",
          title: "기본 HTML 문서 구조",
          code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 첫 웹페이지</title>
</head>
<body>
    <h1>안녕하세요! 🎉</h1>
    <p>나의 첫 번째 웹페이지입니다.</p>
    <p>HTML은 정말 <strong>재미있어요!</strong></p>
</body>
</html>`,
        },
        {
          type: "quiz",
          question: "HTML에서 문단(paragraph)을 나타내는 태그는?",
          options: ["<h1>", "<p>", "<div>", "<a>"],
          correct: 1,
          explanation:
            "<p> 태그는 paragraph(문단)의 약자로, 텍스트 문단을 나타냅니다!",
        },
      ],
    },
  },
  {
    slug: "tags-and-attributes",
    title: "태그와 속성 (h1, p, a, img)",
    lesson_type: "code_along",
    language: "html",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 2,
    difficulty_score: 2,
    module_slug: "html-basics",
    hints: [
      "속성은 여는 태그 안에 작성해요",
      '<a href="URL">로 링크를 만들어요',
      "<img>는 닫는 태그가 없는 자체 닫힘 태그예요",
    ],
    content: {
      title: "태그와 속성 (h1, p, a, img)",
      sections: [
        {
          type: "text",
          content: `## 📌 자주 쓰는 HTML 태그

### 제목 태그
- \`<h1>\` ~ \`<h6>\`: 제목 (h1이 가장 큼)

### 텍스트 태그
- \`<p>\`: 문단
- \`<strong>\`: 굵게
- \`<em>\`: 기울임
- \`<br>\`: 줄바꿈

### 링크와 이미지
- \`<a href="URL">\`: 링크
- \`<img src="URL" alt="설명">\`: 이미지`,
        },
        {
          type: "text",
          content: `## 🔧 속성(Attribute)이란?

태그에 추가 정보를 주는 것이 **속성**이에요:

\`\`\`html
<a href="https://google.com" target="_blank">구글</a>
\`\`\`

- \`href\` — 링크 주소
- \`target="_blank"\` — 새 탭에서 열기

속성은 항상 **여는 태그** 안에 \`이름="값"\` 형태로 작성해요!`,
        },
        {
          type: "code_example",
          language: "html",
          title: "태그와 속성 활용",
          code: `<body>
    <!-- 제목 태그 -->
    <h1>코드버스에 오신 것을 환영합니다!</h1>
    <h2>코딩 교육 플랫폼</h2>

    <!-- 문단과 텍스트 꾸미기 -->
    <p>코딩은 <strong>미래의 언어</strong>입니다.</p>
    <p><em>누구나</em> 코딩을 배울 수 있어요!</p>

    <!-- 링크 -->
    <a href="https://python.org" target="_blank">파이썬 공식 사이트</a>

    <!-- 이미지 -->
    <img src="https://via.placeholder.com/300x200" alt="예시 이미지" width="300">
</body>`,
        },
        {
          type: "quiz",
          question: "<img> 태그에서 이미지 경로를 지정하는 속성은?",
          options: ["href", "src", "link", "path"],
          correct: 1,
          explanation:
            "<img> 태그에서는 src(source) 속성으로 이미지 경로를 지정합니다. href는 <a> 태그에서 사용해요!",
        },
        {
          type: "challenge",
          title: "프로필 카드 만들기",
          description:
            "HTML 태그와 속성을 사용해 간단한 프로필 카드를 만들어보세요!",
          starter_code: `<!-- 프로필 카드를 완성하세요! -->
<div>
    <!-- 1. h2 태그로 이름 작성 -->

    <!-- 2. p 태그로 자기소개 작성 -->

    <!-- 3. img 태그로 프로필 이미지 추가 (src는 아무 URL) -->

    <!-- 4. a 태그로 좋아하는 사이트 링크 추가 -->

</div>`,
          solution_code: `<div>
    <h2>코드버스</h2>
    <p>안녕하세요! 코딩을 사랑하는 개발자입니다.</p>
    <img src="https://via.placeholder.com/150" alt="프로필">
    <a href="https://github.com" target="_blank">내 GitHub</a>
</div>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "<h2>",
              description: "h2 태그가 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<img",
              description: "img 태그가 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<a",
              description: "a 태그가 있어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "lists-and-tables",
    title: "목록과 테이블",
    lesson_type: "code_along",
    language: "html",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 2,
    module_slug: "html-basics",
    hints: [
      "<ul>은 순서 없는 목록, <ol>은 순서 있는 목록이에요",
      "<li>는 목록의 각 항목이에요",
      "<table>, <tr>, <td>로 테이블을 만들어요",
    ],
    content: {
      title: "목록과 테이블",
      sections: [
        {
          type: "text",
          content: `## 📝 목록 만들기

### 순서 없는 목록 (ul)
\`\`\`html
<ul>
    <li>사과</li>
    <li>바나나</li>
</ul>
\`\`\`
결과: • 사과 • 바나나

### 순서 있는 목록 (ol)
\`\`\`html
<ol>
    <li>첫 번째</li>
    <li>두 번째</li>
</ol>
\`\`\`
결과: 1. 첫 번째 2. 두 번째`,
        },
        {
          type: "text",
          content: `## 📊 테이블 만들기

\`\`\`html
<table>
    <tr>           <!-- 행(row) -->
        <th>이름</th>   <!-- 헤더 셀 -->
        <th>나이</th>
    </tr>
    <tr>
        <td>코드버스</td>  <!-- 데이터 셀 -->
        <td>15</td>
    </tr>
</table>
\`\`\`

- \`<table>\` — 테이블 전체
- \`<tr>\` — 행 (table row)
- \`<th>\` — 헤더 셀 (굵은 글씨)
- \`<td>\` — 데이터 셀`,
        },
        {
          type: "code_example",
          language: "html",
          title: "목록과 테이블 실습",
          code: `<!-- 좋아하는 과목 목록 -->
<h3>좋아하는 과목 TOP 3</h3>
<ol>
    <li>코딩 🖥️</li>
    <li>수학 🔢</li>
    <li>과학 🔬</li>
</ol>

<!-- 시간표 테이블 -->
<h3>오늘의 시간표</h3>
<table border="1">
    <tr>
        <th>시간</th>
        <th>과목</th>
        <th>교실</th>
    </tr>
    <tr>
        <td>9:00</td>
        <td>국어</td>
        <td>1-1</td>
    </tr>
    <tr>
        <td>10:00</td>
        <td>수학</td>
        <td>1-1</td>
    </tr>
</table>`,
        },
        {
          type: "quiz",
          question: "테이블에서 행(가로줄)을 나타내는 태그는?",
          options: ["<td>", "<th>", "<tr>", "<table>"],
          correct: 2,
          explanation:
            "<tr>은 table row의 약자로, 테이블의 한 행(가로줄)을 나타냅니다!",
        },
        {
          type: "challenge",
          title: "RPG 캐릭터 스탯 테이블",
          description: "테이블을 사용해 RPG 캐릭터의 스탯표를 만들어보세요!",
          starter_code: `<!-- RPG 캐릭터 스탯 테이블을 만드세요! -->
<!-- 열: 능력치, 수치, 등급 -->
<!-- 행: 힘(15, A), 지혜(10, B), 민첩(12, A) -->
<table border="1">
    <!-- 여기에 테이블을 완성하세요! -->
</table>`,
          solution_code: `<table border="1">
    <tr>
        <th>능력치</th>
        <th>수치</th>
        <th>등급</th>
    </tr>
    <tr>
        <td>힘</td>
        <td>15</td>
        <td>A</td>
    </tr>
    <tr>
        <td>지혜</td>
        <td>10</td>
        <td>B</td>
    </tr>
    <tr>
        <td>민첩</td>
        <td>12</td>
        <td>A</td>
    </tr>
</table>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "<tr>",
              description: "tr 태그가 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<th>",
              description: "th 헤더 태그가 있어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "html-forms",
    title: "폼 만들기",
    lesson_type: "code_along",
    language: "html",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 4,
    difficulty_score: 3,
    module_slug: "html-basics",
    hints: [
      "<form> 안에 입력 요소들을 넣어요",
      "<input>의 type 속성으로 입력 종류를 정해요",
      "<label>로 입력란에 설명을 붙여요",
    ],
    content: {
      title: "폼 만들기",
      sections: [
        {
          type: "text",
          content: `## 📝 사용자 입력 받기: Form

로그인, 회원가입, 검색 — 모두 **폼(Form)**으로 만들어요!

주요 입력 요소들:
- \`<input type="text">\` — 텍스트 입력
- \`<input type="password">\` — 비밀번호
- \`<input type="email">\` — 이메일
- \`<input type="number">\` — 숫자
- \`<textarea>\` — 여러 줄 텍스트
- \`<select>\` — 드롭다운
- \`<button>\` — 버튼`,
        },
        {
          type: "text",
          content: `## 🏷️ label과 접근성

\`<label>\`은 입력란에 이름표를 붙여줘요. \`for\` 속성으로 연결합니다:

\`\`\`html
<label for="username">이름:</label>
<input type="text" id="username" name="username">
\`\`\`

이렇게 하면 "이름:"을 클릭해도 입력란에 포커스가 갑니다! ✨`,
        },
        {
          type: "code_example",
          language: "html",
          title: "회원가입 폼",
          code: `<form>
    <h2>회원가입 📝</h2>

    <label for="name">이름:</label><br>
    <input type="text" id="name" placeholder="이름을 입력하세요"><br><br>

    <label for="email">이메일:</label><br>
    <input type="email" id="email" placeholder="example@email.com"><br><br>

    <label for="pw">비밀번호:</label><br>
    <input type="password" id="pw" placeholder="8자 이상"><br><br>

    <label for="age">나이:</label><br>
    <input type="number" id="age" min="1" max="120"><br><br>

    <label for="lang">관심 언어:</label><br>
    <select id="lang">
        <option value="python">Python</option>
        <option value="javascript">JavaScript</option>
        <option value="java">Java</option>
    </select><br><br>

    <button type="submit">가입하기 🚀</button>
</form>`,
        },
        {
          type: "quiz",
          question: "비밀번호 입력에 사용하는 input type은?",
          options: ["text", "secret", "password", "hidden"],
          correct: 2,
          explanation:
            'type="password"를 사용하면 입력한 글자가 ●●● 로 표시되어 보안이 유지됩니다!',
        },
        {
          type: "challenge",
          title: "로그인 폼 만들기",
          description: "이메일과 비밀번호를 입력받는 로그인 폼을 만드세요!",
          starter_code: `<form>
    <h2>로그인</h2>
    <!-- 1. 이메일 입력란 (label + input type="email") -->

    <!-- 2. 비밀번호 입력란 (label + input type="password") -->

    <!-- 3. 로그인 버튼 -->

</form>`,
          solution_code: `<form>
    <h2>로그인</h2>
    <label for="email">이메일:</label><br>
    <input type="email" id="email" placeholder="이메일 입력"><br><br>

    <label for="password">비밀번호:</label><br>
    <input type="password" id="password" placeholder="비밀번호 입력"><br><br>

    <button type="submit">로그인</button>
</form>`,
          test_cases: [
            {
              input: "",
              expected_pattern: 'type="email"',
              description: "이메일 input이 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: 'type="password"',
              description: "비밀번호 input이 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<button",
              description: "버튼이 있어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "self-intro-webpage",
    title: "미션: 자기소개 웹페이지",
    lesson_type: "project",
    language: "html",
    estimated_minutes: 20,
    xp_reward: 50,
    sort_order: 5,
    difficulty_score: 3,
    module_slug: "html-basics",
    hints: [
      "배운 태그들을 모두 활용해보세요: h1, p, img, a, ul, table",
      "시맨틱 태그를 사용해 구조를 잡아보세요",
      "주석으로 각 섹션을 구분하면 읽기 쉬워요",
    ],
    content: {
      title: "미션: 자기소개 웹페이지",
      sections: [
        {
          type: "text",
          content: `## 🎯 미션: 나만의 자기소개 페이지!

지금까지 배운 모든 HTML 태그를 활용해서 **자기소개 웹페이지**를 만들어보세요!

### 필수 포함 요소:
1. ✅ 제목 (h1)
2. ✅ 자기소개 문단 (p)
3. ✅ 프로필 이미지 (img)
4. ✅ 좋아하는 것 목록 (ul 또는 ol)
5. ✅ 링크 (a)
6. ✅ 간단한 테이블 (table)`,
        },
        {
          type: "text",
          content: `## 💡 참고: HTML 문서의 전체 구조

\`\`\`html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>페이지 제목</title>
</head>
<body>
    <!-- 여기에 내용 작성 -->
</body>
</html>
\`\`\`

\`<head>\`에는 메타 정보, \`<body>\`에는 실제 보이는 내용을 넣어요!`,
        },
        {
          type: "code_example",
          language: "html",
          title: "자기소개 페이지 예시",
          code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>코드버스의 자기소개</title>
</head>
<body>
    <h1>안녕하세요! 코드버스입니다 👋</h1>
    <img src="https://via.placeholder.com/200" alt="프로필 사진">
    <h2>자기소개</h2>
    <p>저는 <strong>코딩</strong>을 좋아하는 학생입니다!</p>

    <h2>좋아하는 것</h2>
    <ul>
        <li>🖥️ 프로그래밍</li>
        <li>🎮 게임</li>
        <li>📚 독서</li>
    </ul>

    <h2>기술 스택</h2>
    <table border="1">
        <tr><th>언어</th><th>수준</th></tr>
        <tr><td>Python</td><td>중급</td></tr>
        <tr><td>HTML</td><td>초급</td></tr>
    </table>

    <p><a href="https://github.com">내 GitHub 방문하기</a></p>
</body>
</html>`,
        },
        {
          type: "quiz",
          question: "HTML 문서의 실제 화면에 보이는 내용은 어디에 작성하나요?",
          options: [
            "<head> 안에",
            "<body> 안에",
            "<title> 안에",
            "<meta> 안에",
          ],
          correct: 1,
          explanation:
            "<body> 태그 안에 작성한 내용이 브라우저 화면에 보여집니다. <head>는 메타 정보(제목, 인코딩 등)를 담아요!",
        },
        {
          type: "challenge",
          title: "나만의 자기소개 페이지 만들기",
          description:
            "필수 요소를 모두 포함한 자기소개 웹페이지를 완성하세요!",
          starter_code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 자기소개</title>
</head>
<body>
    <!-- 1. h1으로 인사말 -->

    <!-- 2. img로 프로필 이미지 -->

    <!-- 3. p로 자기소개 -->

    <!-- 4. ul 또는 ol로 좋아하는 것 목록 -->

    <!-- 5. table로 간단한 정보표 -->

    <!-- 6. a로 링크 추가 -->

</body>
</html>`,
          solution_code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 자기소개</title>
</head>
<body>
    <h1>안녕하세요! 저는 ○○○입니다 👋</h1>
    <img src="https://via.placeholder.com/200" alt="프로필">
    <p>코딩을 배우고 있는 학생입니다. 멋진 개발자가 되고 싶어요!</p>
    <h2>좋아하는 것</h2>
    <ul>
        <li>코딩</li>
        <li>게임</li>
        <li>음악</li>
    </ul>
    <h2>나의 정보</h2>
    <table border="1">
        <tr><th>항목</th><th>내용</th></tr>
        <tr><td>이름</td><td>○○○</td></tr>
        <tr><td>취미</td><td>코딩</td></tr>
    </table>
    <p><a href="https://google.com">좋아하는 사이트</a></p>
</body>
</html>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "<h1>",
              description: "h1 태그가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "<img",
              description: "img 태그가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "<table",
              description: "table 태그가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "<a",
              description: "a 태그가 필요합니다",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 2-2: CSS — 웹의 옷
  // ================================================================
  {
    slug: "what-is-css",
    title: "CSS란? — 스타일의 세계",
    lesson_type: "concept",
    language: "css",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 2,
    module_slug: "css-basics",
    hints: [
      "CSS는 HTML의 모양을 꾸며주는 언어예요",
      "선택자 { 속성: 값; } 형식으로 작성해요",
      "<style> 태그나 외부 CSS 파일로 적용할 수 있어요",
    ],
    content: {
      title: "CSS란? — 스타일의 세계",
      sections: [
        {
          type: "text",
          content: `## 🎨 CSS = 웹의 옷!

**CSS**(Cascading Style Sheets)는 HTML 요소에 **디자인**을 입히는 언어예요.

HTML만으로는 밋밋한 페이지지만, CSS를 더하면 화려해져요!

### CSS 적용 방법 3가지:
1. **인라인 스타일**: \`<p style="color: red">\`
2. **내부 스타일**: \`<style>\` 태그 사용
3. **외부 스타일**: \`.css\` 파일 연결 (권장! ✅)`,
        },
        {
          type: "text",
          content: `## 🎯 CSS 기본 문법

\`\`\`css
선택자 {
    속성: 값;
    속성: 값;
}
\`\`\`

예시:
\`\`\`css
h1 {
    color: blue;
    font-size: 32px;
}
\`\`\`

이렇게 하면 모든 \`<h1>\` 태그의 글자가 파란색, 32px 크기가 됩니다!`,
        },
        {
          type: "code_example",
          language: "html",
          title: "CSS 기본 스타일링",
          code: `<!DOCTYPE html>
<html>
<head>
<style>
    body {
        font-family: 'Arial', sans-serif;
        background-color: #f0f0f0;
    }
    h1 {
        color: #2563eb;
        text-align: center;
    }
    p {
        color: #333;
        font-size: 18px;
        line-height: 1.6;
    }
    .highlight {
        background-color: yellow;
        padding: 4px 8px;
        border-radius: 4px;
    }
</style>
</head>
<body>
    <h1>CSS는 마법이에요! ✨</h1>
    <p>이 문단은 <span class="highlight">CSS</span>로 꾸며졌어요.</p>
</body>
</html>`,
        },
        {
          type: "quiz",
          question: "CSS에서 글자 색상을 바꾸는 속성은?",
          options: ["font-color", "text-color", "color", "background-color"],
          correct: 2,
          explanation:
            "글자 색상은 color 속성으로 바꿉니다. background-color는 배경색이에요!",
        },
      ],
    },
  },
  {
    slug: "colors-and-fonts",
    title: "색상과 글꼴",
    lesson_type: "code_along",
    language: "css",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 2,
    difficulty_score: 2,
    module_slug: "css-basics",
    hints: [
      "색상은 이름(red), HEX(#ff0000), RGB(rgb(255,0,0))로 지정해요",
      "font-family로 글꼴을 바꿔요",
      "opacity로 투명도를 조절할 수 있어요",
    ],
    content: {
      title: "색상과 글꼴",
      sections: [
        {
          type: "text",
          content: `## 🌈 색상 표현 방법

CSS에서 색상을 표현하는 3가지 방법:

| 방법 | 예시 | 설명 |
|------|------|------|
| 이름 | \`red\`, \`blue\` | 미리 정의된 색상명 |
| HEX | \`#FF5733\` | 16진수 (RR GG BB) |
| RGB | \`rgb(255, 87, 51)\` | 빨강, 초록, 파랑 조합 |

> 💡 \`#FF5733\`에서 FF=빨강, 57=초록, 33=파랑 양이에요!`,
        },
        {
          type: "text",
          content: `## ✍️ 글꼴 스타일링

\`\`\`css
p {
    font-family: 'Noto Sans KR', sans-serif;
    font-size: 16px;
    font-weight: bold;       /* 굵기 */
    line-height: 1.6;        /* 줄 간격 */
    letter-spacing: 1px;     /* 자간 */
    text-align: center;      /* 정렬 */
    text-decoration: underline; /* 밑줄 */
}
\`\`\``,
        },
        {
          type: "code_example",
          language: "html",
          title: "색상과 글꼴 실습",
          code: `<style>
    .title {
        color: #7C3AED;
        font-size: 36px;
        font-weight: bold;
        text-align: center;
    }
    .subtitle {
        color: rgb(100, 100, 100);
        font-size: 18px;
        text-align: center;
    }
    .colorful {
        background: linear-gradient(to right, #ff6b6b, #feca57, #48dbfb, #ff9ff3);
        color: white;
        padding: 20px;
        border-radius: 10px;
        text-align: center;
        font-size: 24px;
    }
</style>
<div>
    <p class="title">코드버스</p>
    <p class="subtitle">코딩 교육의 새로운 시작</p>
    <p class="colorful">무지개 그라데이션! 🌈</p>
</div>`,
        },
        {
          type: "quiz",
          question: "#00FF00은 무슨 색일까요?",
          options: ["빨간색", "파란색", "초록색", "노란색"],
          correct: 2,
          explanation:
            "#00FF00에서 RR=00, GG=FF, BB=00입니다. 초록(Green)만 최대값이므로 초록색이에요!",
        },
        {
          type: "challenge",
          title: "테마 색상 카드",
          description:
            "3가지 색상 테마(빨강, 초록, 파랑) 카드를 CSS로 만들어보세요!",
          starter_code: `<style>
    .card {
        padding: 20px;
        margin: 10px;
        border-radius: 8px;
        color: white;
        font-size: 20px;
    }
    /* 여기에 .red, .green, .blue 클래스를 추가하세요! */
</style>
<div class="card red">빨간 카드</div>
<div class="card green">초록 카드</div>
<div class="card blue">파란 카드</div>`,
          solution_code: `<style>
    .card {
        padding: 20px;
        margin: 10px;
        border-radius: 8px;
        color: white;
        font-size: 20px;
    }
    .red { background-color: #ef4444; }
    .green { background-color: #22c55e; }
    .blue { background-color: #3b82f6; }
</style>
<div class="card red">빨간 카드</div>
<div class="card green">초록 카드</div>
<div class="card blue">파란 카드</div>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "background-color",
              description: "배경색이 설정되어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "box-model",
    title: "박스 모델 이해하기",
    lesson_type: "code_along",
    language: "css",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 3,
    module_slug: "css-basics",
    hints: [
      "모든 HTML 요소는 박스(상자)예요",
      "margin은 바깥 여백, padding은 안쪽 여백",
      "border는 테두리예요",
    ],
    content: {
      title: "박스 모델 이해하기",
      sections: [
        {
          type: "text",
          content: `## 📦 모든 것은 박스!

HTML의 모든 요소는 **박스(Box)** 형태예요. 박스 모델은 4개 층으로 구성됩니다:

\`\`\`
┌──── margin (바깥 여백) ────┐
│ ┌──── border (테두리) ────┐ │
│ │ ┌── padding (안쪽 여백) ┐│ │
│ │ │     content (내용)    ││ │
│ │ └──────────────────────┘│ │
│ └────────────────────────┘ │
└────────────────────────────┘
\`\`\`

- **content** — 실제 내용 (텍스트, 이미지)
- **padding** — 내용과 테두리 사이 여백
- **border** — 테두리선
- **margin** — 다른 요소와의 간격`,
        },
        {
          type: "text",
          content: `## 🔧 box-sizing: border-box

기본적으로 width는 content만의 너비예요. 이러면 계산이 복잡해져요!

\`box-sizing: border-box\`를 사용하면 **padding과 border를 포함**한 전체 크기가 width가 됩니다:

\`\`\`css
* {
    box-sizing: border-box; /* 추천! */
}
\`\`\``,
        },
        {
          type: "code_example",
          language: "html",
          title: "박스 모델 실습",
          code: `<style>
    * { box-sizing: border-box; }
    .box {
        width: 300px;
        padding: 20px;
        border: 3px solid #333;
        margin: 15px;
        background-color: #e0f2fe;
        border-radius: 8px;
    }
    .box-inner {
        background-color: #bae6fd;
        padding: 10px;
        border: 2px dashed #0284c7;
    }
</style>
<div class="box">
    <p>이것은 바깥 박스입니다</p>
    <div class="box-inner">
        <p>이것은 안쪽 박스입니다</p>
    </div>
</div>`,
        },
        {
          type: "quiz",
          question: "박스 모델에서 테두리와 내용 사이의 여백은?",
          options: ["margin", "padding", "border", "gap"],
          correct: 1,
          explanation:
            "padding은 테두리(border)와 내용(content) 사이의 안쪽 여백입니다. margin은 바깥 여백이에요!",
        },
        {
          type: "challenge",
          title: "카드 컴포넌트 만들기",
          description: "박스 모델을 활용해 예쁜 카드 컴포넌트를 만들어보세요!",
          starter_code: `<style>
    .card {
        /* 너비 300px, 패딩 20px, 테두리 1px solid #ddd */
        /* 둥근 모서리 12px, 그림자 추가 */
        /* 여기에 스타일을 작성하세요! */
    }
</style>
<div class="card">
    <h3>카드 제목</h3>
    <p>카드 내용입니다.</p>
</div>`,
          solution_code: `<style>
    .card {
        width: 300px;
        padding: 20px;
        border: 1px solid #ddd;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        margin: 20px;
    }
</style>
<div class="card">
    <h3>카드 제목</h3>
    <p>카드 내용입니다.</p>
</div>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "border-radius",
              description: "둥근 모서리가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "padding",
              description: "패딩이 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "flexbox-layout",
    title: "Flexbox 레이아웃",
    lesson_type: "code_along",
    language: "css",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 4,
    difficulty_score: 3,
    module_slug: "css-basics",
    hints: [
      "display: flex를 부모에 적용해요",
      "justify-content로 가로 정렬을 해요",
      "align-items로 세로 정렬을 해요",
    ],
    content: {
      title: "Flexbox 레이아웃",
      sections: [
        {
          type: "text",
          content: `## 📐 Flexbox = 유연한 배치!

\`display: flex\`를 사용하면 요소들을 **가로/세로로 자유롭게 배치**할 수 있어요!

### 주요 속성:
- \`justify-content\` — 가로 방향 정렬 (center, space-between, space-around)
- \`align-items\` — 세로 방향 정렬 (center, flex-start, flex-end)
- \`flex-direction\` — 방향 (row, column)
- \`gap\` — 요소 간 간격`,
        },
        {
          type: "text",
          content: `## 🎯 자주 쓰는 Flexbox 패턴

### 가운데 정렬 (만능!)
\`\`\`css
.center {
    display: flex;
    justify-content: center;
    align-items: center;
}
\`\`\`

### 균등 배치
\`\`\`css
.spread {
    display: flex;
    justify-content: space-between;
}
\`\`\`

### 세로 배치
\`\`\`css
.vertical {
    display: flex;
    flex-direction: column;
    gap: 10px;
}
\`\`\``,
        },
        {
          type: "code_example",
          language: "html",
          title: "Flexbox 실습",
          code: `<style>
    .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 20px;
        background-color: #1e293b;
        color: white;
    }
    .nav-links {
        display: flex;
        gap: 20px;
        list-style: none;
    }
    .card-container {
        display: flex;
        gap: 16px;
        padding: 20px;
        flex-wrap: wrap;
    }
    .card {
        flex: 1;
        min-width: 150px;
        padding: 16px;
        background: #f1f5f9;
        border-radius: 8px;
        text-align: center;
    }
</style>
<nav class="navbar">
    <span>코드버스</span>
    <ul class="nav-links">
        <li>홈</li>
        <li>강의</li>
        <li>프로필</li>
    </ul>
</nav>
<div class="card-container">
    <div class="card">카드 1</div>
    <div class="card">카드 2</div>
    <div class="card">카드 3</div>
</div>`,
        },
        {
          type: "quiz",
          question:
            "Flexbox에서 요소들 사이에 동일한 간격을 주는 justify-content 값은?",
          options: ["center", "flex-start", "space-between", "space-evenly"],
          correct: 3,
          explanation:
            "space-evenly는 모든 요소 사이와 양 끝에 동일한 간격을 줍니다. space-between은 양 끝 요소가 가장자리에 붙어요!",
        },
        {
          type: "challenge",
          title: "Flexbox 네비게이션 바",
          description:
            "Flexbox를 사용해 로고(왼쪽)와 메뉴(오른쪽)가 있는 네비게이션 바를 만드세요!",
          starter_code: `<style>
    .nav {
        /* Flexbox로 로고와 메뉴를 양쪽 끝에 배치하세요 */

        padding: 15px 20px;
        background: #1e293b;
        color: white;
    }
</style>
<nav class="nav">
    <div class="logo">CodeVerse</div>
    <div class="menu">Home | Courses | Profile</div>
</nav>`,
          solution_code: `<style>
    .nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 20px;
        background: #1e293b;
        color: white;
    }
</style>
<nav class="nav">
    <div class="logo">CodeVerse</div>
    <div class="menu">Home | Courses | Profile</div>
</nav>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "display:\\s*flex",
              description: "display: flex가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "justify-content",
              description: "justify-content가 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "css-portfolio-project",
    title: "미션: 포트폴리오 페이지",
    lesson_type: "project",
    language: "css",
    estimated_minutes: 20,
    xp_reward: 50,
    sort_order: 5,
    difficulty_score: 3,
    module_slug: "css-basics",
    hints: [
      "header, main, footer로 큰 구조를 잡으세요",
      "Flexbox로 레이아웃을 만들어요",
      "hover 효과로 인터랙티브하게 만드세요",
    ],
    content: {
      title: "미션: 포트폴리오 페이지",
      sections: [
        {
          type: "text",
          content: `## 🎨 미션: CSS 포트폴리오!

HTML + CSS를 활용해 **포트폴리오 페이지**를 만들어보세요!

### 필수 포함:
1. ✅ 네비게이션 바 (Flexbox)
2. ✅ 히어로 섹션 (배경색 + 큰 텍스트)
3. ✅ 프로젝트 카드 3개 (Flexbox 그리드)
4. ✅ 푸터`,
        },
        {
          type: "text",
          content: `## 💡 디자인 팁

- **일관된 색상**: 메인 색상 2-3개만 사용
- **여백**: padding과 margin을 충분히
- **둥근 모서리**: border-radius로 부드럽게
- **그림자**: box-shadow로 입체감
- **호버 효과**: :hover로 인터랙티브하게`,
        },
        {
          type: "code_example",
          language: "html",
          title: "포트폴리오 예시 구조",
          code: `<style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: sans-serif; }
    .hero {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 80px 20px;
        text-align: center;
    }
    .hero h1 { font-size: 48px; margin-bottom: 16px; }
    .projects {
        display: flex;
        gap: 20px;
        padding: 40px 20px;
        flex-wrap: wrap;
        justify-content: center;
    }
    .project-card {
        width: 280px;
        padding: 24px;
        border-radius: 12px;
        background: white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        transition: transform 0.2s;
    }
    .project-card:hover { transform: translateY(-4px); }
    footer {
        background: #1e293b;
        color: white;
        text-align: center;
        padding: 20px;
    }
</style>
<div class="hero">
    <h1>안녕하세요! 👋</h1>
    <p>풀스택 개발자 코드버스입니다</p>
</div>
<div class="projects">
    <div class="project-card">
        <h3>프로젝트 1</h3>
        <p>설명...</p>
    </div>
    <div class="project-card">
        <h3>프로젝트 2</h3>
        <p>설명...</p>
    </div>
    <div class="project-card">
        <h3>프로젝트 3</h3>
        <p>설명...</p>
    </div>
</div>
<footer>
    <p>&copy; 2024 CodeVerse</p>
</footer>`,
        },
        {
          type: "quiz",
          question:
            "CSS에서 마우스를 올렸을 때 스타일을 변경하려면 어떤 선택자를 사용하나요?",
          options: [":active", ":hover", ":focus", ":visited"],
          correct: 1,
          explanation:
            ":hover는 마우스를 요소 위에 올렸을 때 적용되는 가상 클래스 선택자입니다!",
        },
        {
          type: "challenge",
          title: "나만의 포트폴리오 만들기",
          description:
            "네비게이션, 히어로 섹션, 프로젝트 카드 3개, 푸터가 포함된 포트폴리오를 완성하세요!",
          starter_code: `<!DOCTYPE html>
<html>
<head>
<style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    /* 여기에 CSS를 작성하세요! */
</style>
</head>
<body>
    <!-- 네비게이션 -->
    <!-- 히어로 섹션 -->
    <!-- 프로젝트 카드 3개 -->
    <!-- 푸터 -->
</body>
</html>`,
          solution_code: `<!DOCTYPE html>
<html>
<head>
<style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: sans-serif; }
    nav { display: flex; justify-content: space-between; padding: 15px 30px; background: #1e293b; color: white; }
    .hero { background: #7c3aed; color: white; padding: 60px 20px; text-align: center; }
    .cards { display: flex; gap: 20px; padding: 40px; justify-content: center; flex-wrap: wrap; }
    .card { width: 250px; padding: 20px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    footer { background: #1e293b; color: white; text-align: center; padding: 15px; }
</style>
</head>
<body>
    <nav><span>My Portfolio</span><span>Home | About</span></nav>
    <div class="hero"><h1>Hello!</h1><p>Developer</p></div>
    <div class="cards">
        <div class="card"><h3>Project 1</h3><p>Description</p></div>
        <div class="card"><h3>Project 2</h3><p>Description</p></div>
        <div class="card"><h3>Project 3</h3><p>Description</p></div>
    </div>
    <footer><p>&copy; 2024</p></footer>
</body>
</html>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "display:\\s*flex",
              description: "Flexbox가 사용되어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<nav",
              description: "네비게이션이 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<footer",
              description: "푸터가 있어야 합니다",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 2-3: JavaScript 기초
  // ================================================================
  {
    slug: "what-is-javascript",
    title: "JavaScript란?",
    lesson_type: "concept",
    language: "javascript",
    estimated_minutes: 5,
    xp_reward: 15,
    sort_order: 1,
    difficulty_score: 2,
    module_slug: "js-basics",
    hints: [
      "JavaScript는 웹페이지에 동적 기능을 추가해요",
      "HTML=구조, CSS=디자인, JS=기능이에요",
      "console.log()로 값을 확인할 수 있어요",
    ],
    content: {
      title: "JavaScript란?",
      sections: [
        {
          type: "text",
          content: `## ⚡ JavaScript = 웹의 두뇌!

HTML이 뼈대, CSS가 옷이라면, **JavaScript**는 **두뇌**예요!

JavaScript로 할 수 있는 것:
- 🖱️ 버튼 클릭 시 반응
- 📝 폼 데이터 검증
- 🎨 실시간 화면 변경
- 🌐 서버와 데이터 주고받기
- 🎮 게임 만들기

브라우저에서 바로 실행되는 유일한 프로그래밍 언어!`,
        },
        {
          type: "text",
          content: `## 🛠️ JavaScript 기본 문법

Python과 비슷하지만 약간 달라요:

| Python | JavaScript |
|--------|------------|
| \`print()\` | \`console.log()\` |
| \`:\`로 블록 시작 | \`{}\`로 블록 감싸기 |
| 들여쓰기 필수 | 들여쓰기 선택 (하지만 권장!) |
| \`def\` | \`function\` 또는 \`=>\` |`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "JavaScript 첫 걸음",
          code: `// 출력
console.log("안녕하세요! 🎉");
console.log(42);
console.log(3 + 7);

// 변수 선언
let name = "코드버스";
const age = 15;
console.log(\`이름: \${name}, 나이: \${age}\`);

// 조건문
if (age >= 19) {
    console.log("성인입니다");
} else {
    console.log("미성년입니다");
}

// 반복문
for (let i = 1; i <= 5; i++) {
    console.log(\`\${i}번째 반복\`);
}`,
        },
        {
          type: "quiz",
          question: "JavaScript에서 화면(콘솔)에 출력하는 함수는?",
          options: [
            "print()",
            "echo()",
            "console.log()",
            "System.out.println()",
          ],
          correct: 2,
          explanation:
            "JavaScript에서는 console.log()를 사용해 브라우저 콘솔에 값을 출력합니다!",
        },
      ],
    },
  },
  {
    slug: "js-variables",
    title: "변수와 데이터 타입",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 2,
    difficulty_score: 2,
    module_slug: "js-basics",
    hints: [
      "let은 변경 가능, const는 변경 불가예요",
      "var는 오래된 방식이라 쓰지 않는 게 좋아요",
      "typeof로 타입을 확인할 수 있어요",
    ],
    content: {
      title: "변수와 데이터 타입",
      sections: [
        {
          type: "text",
          content: `## 📦 변수 선언: let vs const

\`\`\`javascript
let score = 0;     // 변경 가능 (게임 점수처럼 바뀌는 값)
const PI = 3.14;   // 변경 불가 (수학 상수처럼 안 바뀌는 값)
\`\`\`

> 💡 기본적으로 \`const\`를 쓰고, 변경이 필요할 때만 \`let\`을 쓰세요!`,
        },
        {
          type: "text",
          content: `## 🏷️ JavaScript의 데이터 타입

| 타입 | 예시 | 설명 |
|------|------|------|
| String | \`"hello"\` | 문자열 |
| Number | \`42\`, \`3.14\` | 숫자 |
| Boolean | \`true\`, \`false\` | 참/거짓 |
| Array | \`[1, 2, 3]\` | 배열 |
| Object | \`{name: "A"}\` | 객체 |
| null | \`null\` | 없음 (의도적) |
| undefined | \`undefined\` | 정의 안 됨 |`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "변수와 타입 실습",
          code: `// 문자열
const greeting = "안녕하세요!";
console.log(typeof greeting);  // "string"

// 숫자
let score = 100;
score += 50;
console.log(score);  // 150

// 배열
const fruits = ["사과", "바나나", "포도"];
console.log(fruits[0]);      // "사과"
console.log(fruits.length);  // 3

// 객체
const player = {
    name: "용사",
    level: 10,
    hp: 100
};
console.log(player.name);   // "용사"
console.log(player["level"]); // 10

// 템플릿 리터럴
console.log(\`\${player.name} Lv.\${player.level}\`);`,
        },
        {
          type: "quiz",
          question: "const로 선언한 변수를 나중에 바꾸면?",
          options: ["정상 동작", "경고만 표시", "에러 발생", "undefined가 됨"],
          correct: 2,
          explanation:
            "const는 상수(constant)라서 한번 값을 넣으면 변경할 수 없어요. 변경하려면 let을 사용하세요!",
        },
        {
          type: "challenge",
          title: "RPG 캐릭터 객체 만들기",
          description:
            "객체와 변수를 활용해 RPG 캐릭터를 만들고 레벨업 함수를 작성하세요.",
          starter_code: `// 캐릭터 객체를 만드세요
const hero = {
    // name, level, hp, mp, xp 속성을 추가하세요
};

// 레벨업 함수
function levelUp(character) {
    // level +1, hp +20, mp +10, xp = 0으로 만드세요
    // 변경된 character를 반환하세요
}

console.log(hero);
levelUp(hero);
console.log(hero);`,
          solution_code: `const hero = {
    name: "용사",
    level: 1,
    hp: 100,
    mp: 30,
    xp: 100
};

function levelUp(character) {
    character.level += 1;
    character.hp += 20;
    character.mp += 10;
    character.xp = 0;
    return character;
}

console.log(hero);
levelUp(hero);
console.log(hero);`,
          test_cases: [
            {
              input: "hero.level after levelUp",
              expected: "2",
              description: "레벨이 1 증가해야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "js-functions",
    title: "함수와 화살표 함수",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 3,
    module_slug: "js-basics",
    hints: [
      "function 키워드 또는 => 화살표로 함수를 만들어요",
      "매개변수에 기본값을 줄 수 있어요",
      "화살표 함수는 간결한 표현에 좋아요",
    ],
    content: {
      title: "함수와 화살표 함수",
      sections: [
        {
          type: "text",
          content: `## 🔧 함수 = 재사용 가능한 코드 블록

### 함수 선언식
\`\`\`javascript
function greet(name) {
    return \`안녕, \${name}!\`;
}
\`\`\`

### 화살표 함수 (Arrow Function)
\`\`\`javascript
const greet = (name) => \`안녕, \${name}!\`;
\`\`\`

둘 다 같은 결과예요! 화살표 함수는 더 간결합니다.`,
        },
        {
          type: "text",
          content: `## 🎯 함수 활용 팁

### 기본 매개변수
\`\`\`javascript
function greet(name = "친구") {
    return \`안녕, \${name}!\`;
}
greet();       // "안녕, 친구!"
greet("용사");  // "안녕, 용사!"
\`\`\`

### 여러 값 반환 (객체)
\`\`\`javascript
function getStats() {
    return { hp: 100, mp: 50, level: 1 };
}
const { hp, mp } = getStats();
\`\`\``,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "함수 실습",
          code: `// 함수 선언식
function add(a, b) {
    return a + b;
}
console.log(add(3, 5)); // 8

// 화살표 함수
const multiply = (a, b) => a * b;
console.log(multiply(4, 7)); // 28

// 배열 메서드와 화살표 함수
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

const evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2, 4]

// 데미지 계산 함수
const calcDamage = (attack, defense, critical = false) => {
    let damage = attack - defense;
    if (critical) damage *= 2;
    return Math.max(damage, 1);
};
console.log(calcDamage(30, 10));       // 20
console.log(calcDamage(30, 10, true)); // 40`,
        },
        {
          type: "quiz",
          question:
            "다음 화살표 함수의 결과는?\n```javascript\nconst f = (x) => x * x;\nconsole.log(f(5));\n```",
          options: ["10", "25", "55", "에러"],
          correct: 1,
          explanation:
            "f(5)는 5 * 5 = 25입니다. 화살표 함수에서 => 뒤의 표현식이 자동으로 return됩니다!",
        },
        {
          type: "challenge",
          title: "배열 유틸리티 함수 만들기",
          description:
            "화살표 함수로 배열의 합계, 평균, 최대값을 구하는 함수를 만드세요.",
          starter_code: `// 배열의 합계를 구하는 함수
const sum = (arr) => {
    // 여기에 코드 작성
};

// 배열의 평균을 구하는 함수
const average = (arr) => {
    // 여기에 코드 작성
};

// 배열의 최대값을 구하는 함수
const max = (arr) => {
    // 여기에 코드 작성
};

const scores = [85, 92, 78, 96, 88];
console.log(sum(scores));     // 439
console.log(average(scores)); // 87.8
console.log(max(scores));     // 96`,
          solution_code: `const sum = (arr) => arr.reduce((a, b) => a + b, 0);
const average = (arr) => sum(arr) / arr.length;
const max = (arr) => Math.max(...arr);

const scores = [85, 92, 78, 96, 88];
console.log(sum(scores));
console.log(average(scores));
console.log(max(scores));`,
          test_cases: [
            {
              input: "sum([85, 92, 78, 96, 88])",
              expected: "439",
              description: "합계는 439",
            },
            {
              input: "average([85, 92, 78, 96, 88])",
              expected: "87.8",
              description: "평균은 87.8",
            },
            {
              input: "max([85, 92, 78, 96, 88])",
              expected: "96",
              description: "최대값은 96",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "js-dom",
    title: "DOM 조작하기",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 4,
    difficulty_score: 3,
    module_slug: "js-basics",
    hints: [
      "document.querySelector()로 요소를 선택해요",
      ".textContent로 텍스트를 바꿔요",
      ".style로 CSS를 변경할 수 있어요",
    ],
    content: {
      title: "DOM 조작하기",
      sections: [
        {
          type: "text",
          content: `## 🌳 DOM이란?

**DOM**(Document Object Model)은 HTML 문서를 **자바스크립트로 조작**할 수 있게 해주는 인터페이스예요.

HTML의 모든 요소가 **객체**로 변환되어 JS에서 접근할 수 있습니다!

### 요소 선택하기
\`\`\`javascript
document.querySelector("#id")      // ID로 선택
document.querySelector(".class")   // 클래스로 선택
document.querySelectorAll("p")     // 모든 p 태그 선택
\`\`\``,
        },
        {
          type: "text",
          content: `## 🔧 DOM 조작 메서드

| 동작 | 메서드 |
|------|--------|
| 텍스트 변경 | \`.textContent = "새 텍스트"\` |
| HTML 변경 | \`.innerHTML = "<b>굵게</b>"\` |
| 속성 변경 | \`.setAttribute("src", "url")\` |
| 스타일 변경 | \`.style.color = "red"\` |
| 클래스 추가 | \`.classList.add("active")\` |
| 요소 생성 | \`document.createElement("div")\` |
| 요소 추가 | \`.appendChild(newElement)\` |`,
        },
        {
          type: "code_example",
          language: "html",
          title: "DOM 조작 실습",
          code: `<h1 id="title">원래 제목</h1>
<p class="message">원래 메시지</p>
<button id="changeBtn">바꾸기!</button>
<div id="list"></div>

<script>
    // 요소 선택
    const title = document.querySelector("#title");
    const message = document.querySelector(".message");
    const btn = document.querySelector("#changeBtn");
    const list = document.querySelector("#list");

    // 텍스트 변경
    title.textContent = "새로운 제목! ✨";

    // 스타일 변경
    message.style.color = "#7c3aed";
    message.style.fontSize = "20px";

    // 요소 생성 및 추가
    for (let i = 1; i <= 3; i++) {
        const item = document.createElement("p");
        item.textContent = \`항목 \${i}\`;
        list.appendChild(item);
    }
</script>`,
        },
        {
          type: "quiz",
          question: "document.querySelector('.box')는 무엇을 선택하나요?",
          options: [
            "id가 box인 요소",
            "class가 box인 첫 번째 요소",
            "모든 box 요소",
            "box 태그",
          ],
          correct: 1,
          explanation:
            ".box는 CSS 클래스 선택자입니다. querySelector는 일치하는 첫 번째 요소만 반환해요!",
        },
        {
          type: "challenge",
          title: "동적 리스트 만들기",
          description:
            "JavaScript로 배열의 데이터를 HTML 리스트로 만들어 추가하세요.",
          starter_code: `<ul id="fruit-list"></ul>
<script>
    const fruits = ["🍎 사과", "🍌 바나나", "🍇 포도", "🍊 오렌지"];
    const list = document.querySelector("#fruit-list");

    // fruits 배열의 각 항목을 <li>로 만들어 list에 추가하세요!

</script>`,
          solution_code: `<ul id="fruit-list"></ul>
<script>
    const fruits = ["🍎 사과", "🍌 바나나", "🍇 포도", "🍊 오렌지"];
    const list = document.querySelector("#fruit-list");

    fruits.forEach(fruit => {
        const li = document.createElement("li");
        li.textContent = fruit;
        list.appendChild(li);
    });
</script>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "createElement",
              description: "createElement를 사용해야 합니다",
            },
            {
              input: "",
              expected_pattern: "appendChild",
              description: "appendChild로 추가해야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "js-events",
    title: "이벤트 처리",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 5,
    difficulty_score: 3,
    module_slug: "js-basics",
    hints: [
      "addEventListener로 이벤트를 등록해요",
      "click, input, submit 등 다양한 이벤트가 있어요",
      "event.preventDefault()로 기본 동작을 막을 수 있어요",
    ],
    content: {
      title: "이벤트 처리",
      sections: [
        {
          type: "text",
          content: `## 🖱️ 이벤트란?

사용자의 행동에 반응하는 것이 **이벤트**예요!

- **click** — 클릭할 때
- **input** — 입력할 때
- **submit** — 폼 제출할 때
- **keydown** — 키보드 누를 때
- **mouseover** — 마우스 올릴 때

\`\`\`javascript
element.addEventListener("이벤트명", 함수);
\`\`\``,
        },
        {
          type: "text",
          content: `## 🎯 이벤트 활용 패턴

### 기본 패턴
\`\`\`javascript
const btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
    alert("클릭됨!");
});
\`\`\`

### 폼 이벤트
\`\`\`javascript
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault(); // 페이지 새로고침 방지
    // 폼 데이터 처리
});
\`\`\``,
        },
        {
          type: "code_example",
          language: "html",
          title: "이벤트 처리 실습",
          code: `<button id="counter-btn">클릭: 0</button>
<input type="text" id="name-input" placeholder="이름 입력">
<p id="greeting"></p>

<script>
    // 클릭 카운터
    let count = 0;
    const btn = document.querySelector("#counter-btn");
    btn.addEventListener("click", () => {
        count++;
        btn.textContent = \`클릭: \${count}\`;
    });

    // 실시간 인사말
    const input = document.querySelector("#name-input");
    const greeting = document.querySelector("#greeting");
    input.addEventListener("input", (e) => {
        const name = e.target.value;
        if (name) {
            greeting.textContent = \`안녕하세요, \${name}님! 👋\`;
        } else {
            greeting.textContent = "";
        }
    });
</script>`,
        },
        {
          type: "quiz",
          question: "폼 제출 시 페이지 새로고침을 막으려면?",
          options: [
            "return false",
            "event.stopPropagation()",
            "event.preventDefault()",
            "event.cancel()",
          ],
          correct: 2,
          explanation:
            "event.preventDefault()는 이벤트의 기본 동작(폼 제출 시 새로고침)을 막아줍니다!",
        },
        {
          type: "challenge",
          title: "좋아요 버튼 만들기",
          description:
            "클릭할 때마다 좋아요 수가 증가하고, 더블클릭하면 초기화되는 버튼을 만드세요.",
          starter_code: `<button id="like-btn">❤️ 0</button>
<script>
    let likes = 0;
    const btn = document.querySelector("#like-btn");

    // 클릭: likes 증가, 버튼 텍스트 업데이트

    // 더블클릭: likes = 0, 버튼 텍스트 초기화

</script>`,
          solution_code: `<button id="like-btn">❤️ 0</button>
<script>
    let likes = 0;
    const btn = document.querySelector("#like-btn");

    btn.addEventListener("click", () => {
        likes++;
        btn.textContent = \`❤️ \${likes}\`;
    });

    btn.addEventListener("dblclick", () => {
        likes = 0;
        btn.textContent = "❤️ 0";
    });
</script>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "addEventListener.*click",
              description: "click 이벤트가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "dblclick",
              description: "dblclick 이벤트가 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "js-todo-app",
    title: "미니 프로젝트: Todo 앱",
    lesson_type: "project",
    language: "javascript",
    estimated_minutes: 20,
    xp_reward: 50,
    sort_order: 6,
    difficulty_score: 4,
    module_slug: "js-basics",
    hints: [
      "배열로 할 일 목록을 관리하세요",
      "DOM 조작으로 화면을 업데이트해요",
      "이벤트로 사용자 입력을 처리해요",
    ],
    content: {
      title: "미니 프로젝트: Todo 앱",
      sections: [
        {
          type: "text",
          content: `## 📝 Todo 앱 만들기!

지금까지 배운 JavaScript를 총동원해서 **할 일 관리 앱**을 만들어보세요!

### 기능 목록:
1. ✅ 할 일 추가
2. ✅ 할 일 완료 체크
3. ✅ 할 일 삭제
4. ✅ 남은 할 일 수 표시`,
        },
        {
          type: "text",
          content: `## 💡 설계 힌트

### 데이터 구조
\`\`\`javascript
const todos = [
    { id: 1, text: "코딩 공부", done: false },
    { id: 2, text: "운동하기", done: true }
];
\`\`\`

### 필요한 함수
- \`addTodo(text)\` — 할 일 추가
- \`toggleTodo(id)\` — 완료/미완료 토글
- \`deleteTodo(id)\` — 삭제
- \`renderTodos()\` — 화면에 그리기`,
        },
        {
          type: "code_example",
          language: "html",
          title: "Todo 앱 구현",
          code: `<div style="max-width:400px;margin:20px auto;font-family:sans-serif">
    <h1>📝 Todo App</h1>
    <div style="display:flex;gap:8px;margin-bottom:16px">
        <input type="text" id="todo-input" placeholder="할 일 입력" style="flex:1;padding:8px">
        <button id="add-btn">추가</button>
    </div>
    <ul id="todo-list" style="list-style:none;padding:0"></ul>
    <p id="count"></p>
</div>
<script>
    let todos = [];
    let nextId = 1;

    const input = document.querySelector("#todo-input");
    const addBtn = document.querySelector("#add-btn");
    const list = document.querySelector("#todo-list");
    const countEl = document.querySelector("#count");

    function addTodo() {
        const text = input.value.trim();
        if (!text) return;
        todos.push({ id: nextId++, text, done: false });
        input.value = "";
        render();
    }

    function toggleTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) todo.done = !todo.done;
        render();
    }

    function deleteTodo(id) {
        todos = todos.filter(t => t.id !== id);
        render();
    }

    function render() {
        list.innerHTML = "";
        todos.forEach(todo => {
            const li = document.createElement("li");
            li.style.cssText = "display:flex;align-items:center;gap:8px;padding:8px;border-bottom:1px solid #eee";
            li.innerHTML = \`
                <input type="checkbox" \${todo.done ? "checked" : ""} onclick="toggleTodo(\${todo.id})">
                <span style="\${todo.done ? 'text-decoration:line-through;color:#999' : ''}">\${todo.text}</span>
                <button onclick="deleteTodo(\${todo.id})" style="margin-left:auto">🗑️</button>
            \`;
            list.appendChild(li);
        });
        const remaining = todos.filter(t => !t.done).length;
        countEl.textContent = \`남은 할 일: \${remaining}개\`;
    }

    addBtn.addEventListener("click", addTodo);
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTodo();
    });
    render();
</script>`,
        },
        {
          type: "quiz",
          question: "todos.filter(t => !t.done).length 는 무엇을 계산하나요?",
          options: [
            "완료된 할 일 수",
            "완료되지 않은 할 일 수",
            "전체 할 일 수",
            "삭제된 할 일 수",
          ],
          correct: 1,
          explanation:
            "filter(t => !t.done)은 done이 false인 것만 필터링합니다. 즉, 아직 완료하지 않은 할 일의 개수를 구해요!",
        },
        {
          type: "challenge",
          title: "Todo 앱 완성하기",
          description:
            "addTodo, toggleTodo, deleteTodo 함수를 직접 구현해보세요!",
          starter_code: `let todos = [];
let nextId = 1;

function addTodo(text) {
    // 새 할 일을 todos 배열에 추가하세요
    // { id, text, done: false }
}

function toggleTodo(id) {
    // id에 해당하는 할 일의 done을 토글하세요
}

function deleteTodo(id) {
    // id에 해당하는 할 일을 삭제하세요
}

function getRemaining() {
    // 완료되지 않은 할 일 개수를 반환하세요
}

// 테스트
addTodo("코딩 공부");
addTodo("운동하기");
console.log(todos.length);     // 2
console.log(getRemaining());   // 2
toggleTodo(1);
console.log(getRemaining());   // 1
deleteTodo(2);
console.log(todos.length);     // 1`,
          solution_code: `let todos = [];
let nextId = 1;

function addTodo(text) {
    todos.push({ id: nextId++, text, done: false });
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.done = !todo.done;
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
}

function getRemaining() {
    return todos.filter(t => !t.done).length;
}

addTodo("코딩 공부");
addTodo("운동하기");
console.log(todos.length);
console.log(getRemaining());
toggleTodo(1);
console.log(getRemaining());
deleteTodo(2);
console.log(todos.length);`,
          test_cases: [
            {
              input: "after addTodo x2",
              expected: "todos.length === 2",
              description: "두 개 추가 후 길이 2",
            },
            {
              input: "after toggleTodo(1)",
              expected: "getRemaining() === 1",
              description: "하나 토글 후 남은 수 1",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 2-4: 첫 번째 웹 프로젝트
  // ================================================================
  {
    slug: "project-planning",
    title: "프로젝트 기획하기",
    lesson_type: "concept",
    language: "html",
    estimated_minutes: 15,
    xp_reward: 20,
    sort_order: 1,
    difficulty_score: 3,
    module_slug: "first-web-project",
    hints: [
      "기획서를 먼저 작성하면 개발이 훨씬 수월해요",
      "와이어프레임은 간단한 스케치로도 충분해요",
      "기능을 우선순위별로 정리하세요",
    ],
    content: {
      title: "프로젝트 기획하기",
      sections: [
        {
          type: "text",
          content: `## 📋 기획이 반이다!

좋은 프로젝트는 **기획**에서 시작해요!

### 기획 단계:
1. 🎯 **목표 설정** — 무엇을 만들 건가?
2. 👥 **타겟 사용자** — 누가 쓸 건가?
3. 📝 **기능 목록** — 어떤 기능이 필요한가?
4. 🎨 **와이어프레임** — 대략적인 화면 구성
5. 📐 **기술 스택** — 어떤 기술을 쓸 건가?`,
        },
        {
          type: "text",
          content: `## 🎨 와이어프레임 그리기

와이어프레임은 웹페이지의 **설계도**예요. 복잡하게 그릴 필요 없어요!

\`\`\`
┌─────────────────────────┐
│  [Logo]     [Nav Menu]  │  ← Header
├─────────────────────────┤
│                         │
│     Hero Section        │  ← 메인 영역
│     [큰 제목 + 설명]     │
│                         │
├────────┬────────┬───────┤
│ Card 1 │ Card 2 │Card 3 │  ← 콘텐츠
├────────┴────────┴───────┤
│       Footer            │  ← 푸터
└─────────────────────────┘
\`\`\``,
        },
        {
          type: "code_example",
          language: "html",
          title: "기획서 템플릿 (HTML 주석으로)",
          code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 프로젝트</title>
</head>
<body>
    <!-- ============ 프로젝트 기획서 ============ -->
    <!-- 프로젝트명: 나의 포트폴리오 -->
    <!-- 목표: 나를 소개하는 웹페이지 만들기 -->
    <!-- 타겟: 채용 담당자, 동료 개발자 -->

    <!-- ============ 페이지 구조 ============ -->
    <!-- 1. Header: 네비게이션 + 로고 -->
    <header></header>

    <!-- 2. Hero: 인사말 + 프로필 -->
    <section id="hero"></section>

    <!-- 3. Skills: 기술 스택 소개 -->
    <section id="skills"></section>

    <!-- 4. Projects: 프로젝트 카드 -->
    <section id="projects"></section>

    <!-- 5. Contact: 연락처 -->
    <section id="contact"></section>

    <!-- 6. Footer -->
    <footer></footer>
</body>
</html>`,
        },
        {
          type: "quiz",
          question: "프로젝트 기획에서 가장 먼저 해야 할 것은?",
          options: ["코드 작성", "목표 설정", "배포", "디자인"],
          correct: 1,
          explanation:
            "기획의 첫 단계는 '무엇을 만들 것인가'라는 목표를 명확히 하는 것이에요!",
        },
      ],
    },
  },
  {
    slug: "project-coding",
    title: "프로젝트 코딩하기",
    lesson_type: "code_along",
    language: "html",
    estimated_minutes: 25,
    xp_reward: 30,
    sort_order: 2,
    difficulty_score: 3,
    module_slug: "first-web-project",
    hints: [
      "HTML 구조를 먼저 잡고, CSS → JS 순서로 개발하세요",
      "작은 단위로 나눠서 하나씩 완성하세요",
      "자주 브라우저에서 확인하세요",
    ],
    content: {
      title: "프로젝트 코딩하기",
      sections: [
        {
          type: "text",
          content: `## 🛠️ 코딩 순서

1. **HTML** — 구조 잡기 (뼈대)
2. **CSS** — 스타일링 (디자인)
3. **JavaScript** — 동적 기능 (인터랙션)

> 💡 팁: 한 섹션씩 완성해가면 덜 부담스러워요!`,
        },
        {
          type: "text",
          content: `## 📁 파일 구조

\`\`\`
my-project/
├── index.html      ← 메인 페이지
├── style.css       ← 스타일시트
├── script.js       ← 자바스크립트
└── images/         ← 이미지 폴더
    ├── profile.jpg
    └── project1.png
\`\`\`

CSS와 JS는 별도 파일로 분리하는 것이 좋아요! 🗂️`,
        },
        {
          type: "code_example",
          language: "html",
          title: "완성된 미니 프로젝트",
          code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', sans-serif; color: #333; }
        nav { display: flex; justify-content: space-between; align-items: center;
              padding: 15px 30px; background: #1e293b; color: white; }
        .hero { text-align: center; padding: 80px 20px;
                background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; }
        .hero h1 { font-size: 48px; margin-bottom: 16px; }
        .section { padding: 60px 20px; max-width: 800px; margin: 0 auto; }
        .cards { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; }
        .card { width: 240px; padding: 20px; border-radius: 12px;
                box-shadow: 0 2px 12px rgba(0,0,0,0.1); text-align: center; }
        footer { background: #1e293b; color: #94a3b8; text-align: center; padding: 20px; }
    </style>
</head>
<body>
    <nav><span>🚀 Portfolio</span><span>Home | About | Contact</span></nav>
    <div class="hero">
        <h1>Hello, World! 👋</h1>
        <p>풀스택 개발자를 꿈꾸는 코드버스입니다</p>
    </div>
    <div class="section">
        <h2>프로젝트</h2>
        <div class="cards">
            <div class="card"><h3>Todo App</h3><p>할 일 관리 앱</p></div>
            <div class="card"><h3>Calculator</h3><p>계산기</p></div>
            <div class="card"><h3>Weather</h3><p>날씨 앱</p></div>
        </div>
    </div>
    <footer><p>&copy; 2024 CodeVerse</p></footer>
</body>
</html>`,
        },
        {
          type: "quiz",
          question: "웹 프로젝트에서 권장하는 개발 순서는?",
          options: [
            "JS → CSS → HTML",
            "CSS → HTML → JS",
            "HTML → CSS → JS",
            "순서 상관없음",
          ],
          correct: 2,
          explanation:
            "HTML로 구조를 먼저 잡고, CSS로 디자인하고, 마지막으로 JS로 기능을 추가하는 순서가 가장 효율적이에요!",
        },
        {
          type: "challenge",
          title: "나만의 웹 프로젝트 시작하기",
          description:
            "HTML + CSS + JS를 사용해 간단한 프로필 웹사이트의 기본 구조를 만드세요!",
          starter_code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 웹사이트</title>
    <style>
        /* 여기에 CSS 작성 */
    </style>
</head>
<body>
    <!-- 네비게이션 -->

    <!-- 히어로 섹션 -->

    <!-- 콘텐츠 섹션 -->

    <!-- 푸터 -->

    <script>
        // 여기에 JS 작성
    </script>
</body>
</html>`,
          solution_code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>나의 웹사이트</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: sans-serif; }
        nav { display: flex; justify-content: space-between; padding: 15px 20px; background: #1e293b; color: white; }
        .hero { text-align: center; padding: 60px; background: #7c3aed; color: white; }
        .content { padding: 40px; text-align: center; }
        footer { background: #1e293b; color: white; text-align: center; padding: 15px; }
    </style>
</head>
<body>
    <nav><span>My Site</span><span>About | Contact</span></nav>
    <div class="hero"><h1>Welcome!</h1><p>My first website</p></div>
    <div class="content"><h2>About Me</h2><p>Hello world!</p></div>
    <footer><p>2024</p></footer>
    <script>
        console.log("Hello from JavaScript!");
    </script>
</body>
</html>`,
          test_cases: [
            {
              input: "",
              expected_pattern: "<nav",
              description: "네비게이션이 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<footer",
              description: "푸터가 있어야 합니다",
            },
            {
              input: "",
              expected_pattern: "<script",
              description: "JavaScript가 있어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "project-deploy",
    title: "배포하기: 세상에 공개!",
    lesson_type: "concept",
    language: "html",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 3,
    difficulty_score: 3,
    module_slug: "first-web-project",
    hints: [
      "GitHub Pages는 무료로 웹사이트를 호스팅해요",
      "Vercel이나 Netlify도 무료 호스팅을 제공해요",
      "배포 전에 모바일에서도 확인해보세요",
    ],
    content: {
      title: "배포하기: 세상에 공개!",
      sections: [
        {
          type: "text",
          content: `## 🚀 배포란?

**배포(Deploy)**는 만든 웹사이트를 **인터넷에 올려서 누구나 볼 수 있게** 하는 것이에요!

### 무료 호스팅 서비스:
1. **GitHub Pages** — 가장 간단! GitHub에 올리기만 하면 됨
2. **Vercel** — React 등 프레임워크에 최적화
3. **Netlify** — 드래그 & 드롭으로 배포 가능`,
        },
        {
          type: "text",
          content: `## 📦 GitHub Pages 배포 방법

1. GitHub에 새 Repository 만들기
2. 코드를 push
3. Settings → Pages → Source: main branch
4. 완료! \`https://username.github.io/repo-name\` 으로 접속 가능!

### 배포 전 체크리스트 ✅
- [ ] 모든 링크가 작동하나?
- [ ] 이미지가 모두 보이나?
- [ ] 모바일에서도 괜찮나?
- [ ] 오타는 없나?`,
        },
        {
          type: "code_example",
          language: "html",
          title: "배포용 메타 태그 추가",
          code: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- SEO 메타 태그 -->
    <meta name="description" content="코드버스의 포트폴리오 웹사이트">
    <meta name="keywords" content="개발자, 포트폴리오, 웹개발">
    <meta name="author" content="코드버스">

    <!-- Open Graph (소셜 미디어 공유용) -->
    <meta property="og:title" content="코드버스의 포트폴리오">
    <meta property="og:description" content="풀스택 개발자 코드버스입니다">
    <meta property="og:type" content="website">

    <title>코드버스 포트폴리오</title>

    <!-- 파비콘 -->
    <link rel="icon" href="favicon.ico">
</head>
<body>
    <!-- 웹사이트 내용 -->
</body>
</html>`,
        },
        {
          type: "quiz",
          question: "GitHub Pages에서 무료 호스팅하면 URL 형식은?",
          options: [
            "www.mysite.com",
            "username.github.io/repo-name",
            "github.com/username/repo",
            "pages.github.com/mysite",
          ],
          correct: 1,
          explanation:
            "GitHub Pages는 username.github.io/repository-name 형식의 URL을 무료로 제공합니다!",
        },
      ],
    },
  },

  // ================================================================
  // MODULE 3-1: JavaScript 심화
  // ================================================================
  {
    slug: "array-methods",
    title: "배열 메서드 마스터",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 1,
    difficulty_score: 4,
    module_slug: "js-advanced",
    hints: [
      "map은 변환, filter는 필터링, reduce는 합치기예요",
      "체이닝으로 여러 메서드를 연결할 수 있어요",
      "원본 배열은 변경되지 않아요 (불변성)",
    ],
    content: {
      title: "배열 메서드 마스터",
      sections: [
        {
          type: "text",
          content: `## 🗃️ 배열 고차 함수

JavaScript 배열의 핵심 메서드 3인방:

- **map** — 각 요소를 변환해서 새 배열 반환
- **filter** — 조건에 맞는 요소만 남긴 새 배열 반환
- **reduce** — 배열을 하나의 값으로 축약

이 세 가지를 마스터하면 배열 처리의 고수! 🏆`,
        },
        {
          type: "text",
          content: `## 🔗 메서드 체이닝

여러 메서드를 \`.\`으로 연결할 수 있어요:

\`\`\`javascript
const result = numbers
    .filter(n => n > 0)      // 양수만
    .map(n => n * 2)          // 2배
    .reduce((a, b) => a + b); // 합계
\`\`\`

각 단계가 새 배열을 반환하므로 체이닝이 가능합니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "배열 메서드 실전",
          code: `const students = [
    { name: "민수", score: 85, grade: "B" },
    { name: "지은", score: 92, grade: "A" },
    { name: "현우", score: 78, grade: "C" },
    { name: "서연", score: 95, grade: "A" },
    { name: "준호", score: 88, grade: "B" },
];

// map: 이름만 추출
const names = students.map(s => s.name);
console.log(names); // ["민수", "지은", "현우", "서연", "준호"]

// filter: 90점 이상
const topStudents = students.filter(s => s.score >= 90);
console.log(topStudents.map(s => s.name)); // ["지은", "서연"]

// reduce: 평균 점수
const avg = students.reduce((sum, s) => sum + s.score, 0) / students.length;
console.log(\`평균: \${avg}\`); // 87.6

// 체이닝: B등급 학생의 이름 목록
const bStudents = students
    .filter(s => s.grade === "B")
    .map(s => s.name)
    .join(", ");
console.log(\`B등급: \${bStudents}\`); // "민수, 준호"

// find: 첫 번째 A등급 학생
const firstA = students.find(s => s.grade === "A");
console.log(firstA.name); // "지은"

// some/every
console.log(students.some(s => s.score >= 95));  // true
console.log(students.every(s => s.score >= 70)); // true`,
        },
        {
          type: "quiz",
          question:
            "[1,2,3,4,5].filter(n => n % 2 === 0).map(n => n * 10) 의 결과는?",
          options: [
            "[10, 20, 30, 40, 50]",
            "[20, 40]",
            "[2, 4]",
            "[10, 30, 50]",
          ],
          correct: 1,
          explanation:
            "filter로 짝수(2,4)만 남기고, map으로 10배 하면 [20, 40]이 됩니다!",
        },
        {
          type: "challenge",
          title: "학생 성적 분석기",
          description: "배열 메서드를 활용해 성적 분석 함수들을 구현하세요.",
          starter_code: `const scores = [85, 92, 78, 96, 88, 72, 95, 60, 83, 91];

// 1. 80점 이상인 점수만 필터링
const passing = // 여기에 코드

// 2. 각 점수의 등급 배열 (90+: A, 80+: B, 70+: C, else: F)
const grades = // 여기에 코드

// 3. 전체 평균 (소수점 1자리)
const average = // 여기에 코드

// 4. 최고점과 최저점의 차이
const range = // 여기에 코드

console.log(passing);  // [85, 92, 96, 88, 95, 83, 91]
console.log(grades);   // ["B", "A", "C", "A", "B", "C", "A", "F", "B", "A"]
console.log(average);  // 84.0
console.log(range);    // 36`,
          solution_code: `const scores = [85, 92, 78, 96, 88, 72, 95, 60, 83, 91];

const passing = scores.filter(s => s >= 80);

const grades = scores.map(s => {
    if (s >= 90) return "A";
    if (s >= 80) return "B";
    if (s >= 70) return "C";
    return "F";
});

const average = Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1));

const range = Math.max(...scores) - Math.min(...scores);

console.log(passing);
console.log(grades);
console.log(average);
console.log(range);`,
          test_cases: [
            {
              input: "passing.length",
              expected: "7",
              description: "80점 이상은 7개",
            },
            { input: "average", expected: "84", description: "평균은 84.0" },
            { input: "range", expected: "36", description: "범위는 96-60=36" },
          ],
        },
      ],
    },
  },
  {
    slug: "objects-and-classes",
    title: "객체와 클래스",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 2,
    difficulty_score: 5,
    module_slug: "js-advanced",
    hints: [
      "class는 객체를 만드는 설계도예요",
      "constructor는 객체 생성 시 호출되는 함수예요",
      "this는 현재 객체를 가리켜요",
    ],
    content: {
      title: "객체와 클래스",
      sections: [
        {
          type: "text",
          content: `## 🏗️ 클래스 = 설계도

**클래스**는 객체를 만들기 위한 **설계도(blueprint)**예요!

\`\`\`javascript
class Character {
    constructor(name, hp) {
        this.name = name;
        this.hp = hp;
    }

    attack(target) {
        console.log(\`\${this.name}이 \${target.name}을 공격!\`);
    }
}
\`\`\`

\`new\` 키워드로 객체(인스턴스)를 만들어요.`,
        },
        {
          type: "text",
          content: `## 🧬 상속 (extends)

기존 클래스를 확장해 새 클래스를 만들 수 있어요:

\`\`\`javascript
class Warrior extends Character {
    constructor(name) {
        super(name, 150); // 부모 constructor 호출
        this.weapon = "sword";
    }
}
\`\`\`

\`super()\`로 부모 클래스의 생성자를 호출합니다!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "클래스 실전 활용",
          code: `class Character {
    constructor(name, hp, attack) {
        this.name = name;
        this.hp = hp;
        this.maxHp = hp;
        this.attack = attack;
        this.isAlive = true;
    }

    takeDamage(damage) {
        this.hp = Math.max(0, this.hp - damage);
        if (this.hp === 0) this.isAlive = false;
        console.log(\`\${this.name}: HP \${this.hp}/\${this.maxHp}\`);
    }

    attackTarget(target) {
        console.log(\`⚔️ \${this.name} → \${target.name} (\${this.attack} 데미지)\`);
        target.takeDamage(this.attack);
    }
}

class Warrior extends Character {
    constructor(name) {
        super(name, 150, 25);
        this.shield = 10;
    }

    takeDamage(damage) {
        const reduced = Math.max(0, damage - this.shield);
        console.log(\`🛡️ \${this.shield} 방어! 실제 데미지: \${reduced}\`);
        super.takeDamage(reduced);
    }
}

const hero = new Warrior("용사");
const monster = new Character("슬라임", 50, 10);

hero.attackTarget(monster);
monster.attackTarget(hero);`,
        },
        {
          type: "quiz",
          question: "class에서 super()의 역할은?",
          options: [
            "현재 클래스의 메서드 호출",
            "부모 클래스의 constructor 호출",
            "새로운 인스턴스 생성",
            "클래스를 삭제",
          ],
          correct: 1,
          explanation:
            "super()는 부모 클래스의 constructor를 호출합니다. 상속받은 클래스에서 부모의 초기화 로직을 실행할 때 사용해요!",
        },
        {
          type: "challenge",
          title: "RPG 클래스 시스템",
          description:
            "Character 기본 클래스와 Mage(마법사) 하위 클래스를 구현하세요.",
          starter_code: `class Character {
    constructor(name, hp, attack) {
        // 기본 속성 설정
    }

    takeDamage(damage) {
        // HP 감소 로직
    }

    getStatus() {
        // "{name}: HP {hp}/{maxHp}" 문자열 반환
    }
}

class Mage extends Character {
    constructor(name) {
        // hp: 80, attack: 15, mp: 100 으로 초기화
    }

    castSpell(target) {
        // mp가 20 이상이면: mp -= 20, target에게 attack*2 데미지
        // mp 부족하면: "MP가 부족합니다!" 반환
    }
}

// 테스트
const mage = new Mage("마법사");
const enemy = new Character("고블린", 100, 10);
mage.castSpell(enemy);
console.log(enemy.getStatus());`,
          solution_code: `class Character {
    constructor(name, hp, attack) {
        this.name = name;
        this.hp = hp;
        this.maxHp = hp;
        this.attack = attack;
    }

    takeDamage(damage) {
        this.hp = Math.max(0, this.hp - damage);
    }

    getStatus() {
        return \`\${this.name}: HP \${this.hp}/\${this.maxHp}\`;
    }
}

class Mage extends Character {
    constructor(name) {
        super(name, 80, 15);
        this.mp = 100;
    }

    castSpell(target) {
        if (this.mp >= 20) {
            this.mp -= 20;
            target.takeDamage(this.attack * 2);
            return \`✨ \${target.name}에게 \${this.attack * 2} 마법 데미지!\`;
        }
        return "MP가 부족합니다!";
    }
}

const mage = new Mage("마법사");
const enemy = new Character("고블린", 100, 10);
console.log(mage.castSpell(enemy));
console.log(enemy.getStatus());`,
          test_cases: [
            {
              input: "after castSpell",
              expected: "enemy.hp === 70",
              description: "마법 데미지 30 (15*2)",
            },
            {
              input: "mage.mp",
              expected: "80",
              description: "MP가 20 소모되어 80",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "async-await",
    title: "async/await — 비동기 처리",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 3,
    difficulty_score: 5,
    module_slug: "js-advanced",
    hints: [
      "async 함수는 항상 Promise를 반환해요",
      "await는 async 함수 안에서만 사용 가능해요",
      "비동기는 '나중에 완료될 작업'을 의미해요",
    ],
    content: {
      title: "async/await — 비동기 처리",
      sections: [
        {
          type: "text",
          content: `## ⏳ 비동기란?

커피숍에서 주문하는 상황을 생각해보세요:

**동기(Sync)**: 커피 나올 때까지 서서 기다림 → 다음 주문
**비동기(Async)**: 주문 후 진동벨 받고 자리에 앉음 → 벨 울리면 가져감

JavaScript에서 **API 호출, 파일 읽기** 등은 시간이 걸리므로 비동기로 처리해요!`,
        },
        {
          type: "text",
          content: `## 🔄 Promise → async/await

### Promise (옛날 방식)
\`\`\`javascript
fetch(url)
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error(err));
\`\`\`

### async/await (현대 방식) ✅
\`\`\`javascript
async function getData() {
    try {
        const res = await fetch(url);
        const data = await res.json();
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}
\`\`\`

훨씬 읽기 쉽죠? 🎉`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "async/await 실습",
          code: `// 비동기 함수 시뮬레이션
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function makeCoffee(name) {
    console.log(\`☕ \${name} 주문 접수\`);
    await delay(1000); // 1초 대기
    console.log(\`☕ \${name} 완성!\`);
    return name;
}

// 순차 실행
async function orderSequential() {
    console.log("=== 순차 실행 ===");
    const coffee1 = await makeCoffee("아메리카노");
    const coffee2 = await makeCoffee("라떼");
    console.log(\`주문 완료: \${coffee1}, \${coffee2}\`);
}

// 병렬 실행
async function orderParallel() {
    console.log("=== 병렬 실행 ===");
    const [coffee1, coffee2] = await Promise.all([
        makeCoffee("아메리카노"),
        makeCoffee("라떼"),
    ]);
    console.log(\`주문 완료: \${coffee1}, \${coffee2}\`);
}

orderSequential();
// orderParallel(); // 이건 더 빨라요!`,
        },
        {
          type: "quiz",
          question: "async/await에서 에러를 처리하는 방법은?",
          options: [".catch()", "try/catch", "if/else", "onerror"],
          correct: 1,
          explanation:
            "async/await에서는 try/catch 구문으로 에러를 처리합니다. .catch()는 Promise 체이닝 방식에서 사용해요!",
        },
        {
          type: "challenge",
          title: "비동기 데이터 처리",
          description:
            "async/await를 사용해 여러 API를 호출하고 결과를 합치는 함수를 만드세요.",
          starter_code: `// 가짜 API 함수들
function fetchUser(id) {
    return new Promise(resolve =>
        setTimeout(() => resolve({ id, name: \`User\${id}\` }), 100)
    );
}

function fetchPosts(userId) {
    return new Promise(resolve =>
        setTimeout(() => resolve([
            { title: \`Post by User\${userId}\` },
        ]), 100)
    );
}

// getUserWithPosts: 사용자 정보와 게시글을 함께 가져오는 함수
async function getUserWithPosts(id) {
    // 1. fetchUser로 사용자 정보 가져오기
    // 2. fetchPosts로 게시글 가져오기
    // 3. { user, posts } 형태로 반환
}

// 테스트
getUserWithPosts(1).then(result => console.log(result));`,
          solution_code: `function fetchUser(id) {
    return new Promise(resolve =>
        setTimeout(() => resolve({ id, name: \`User\${id}\` }), 100)
    );
}

function fetchPosts(userId) {
    return new Promise(resolve =>
        setTimeout(() => resolve([
            { title: \`Post by User\${userId}\` },
        ]), 100)
    );
}

async function getUserWithPosts(id) {
    const user = await fetchUser(id);
    const posts = await fetchPosts(user.id);
    return { user, posts };
}

getUserWithPosts(1).then(result => console.log(result));`,
          test_cases: [
            {
              input: "getUserWithPosts(1)",
              expected: "{ user: { id: 1, name: 'User1' }, posts: [...] }",
              description: "사용자와 게시글 반환",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "fetch-api",
    title: "Fetch API — 서버와 통신",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 4,
    difficulty_score: 5,
    module_slug: "js-advanced",
    hints: [
      "fetch()는 Promise를 반환해요",
      "response.json()으로 JSON 데이터를 파싱해요",
      "POST 요청 시 method, headers, body를 설정해요",
    ],
    content: {
      title: "Fetch API — 서버와 통신",
      sections: [
        {
          type: "text",
          content: `## 🌐 Fetch API란?

**Fetch API**는 서버에 **HTTP 요청**을 보내는 브라우저 내장 기능이에요!

### HTTP 메서드:
- **GET** — 데이터 가져오기 (읽기)
- **POST** — 데이터 보내기 (생성)
- **PUT** — 데이터 수정하기
- **DELETE** — 데이터 삭제하기

\`\`\`javascript
const response = await fetch("https://api.example.com/data");
const data = await response.json();
\`\`\``,
        },
        {
          type: "text",
          content: `## 📡 요청과 응답

### GET 요청 (기본)
\`\`\`javascript
const res = await fetch("/api/users");
const users = await res.json();
\`\`\`

### POST 요청
\`\`\`javascript
const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "코드버스" })
});
\`\`\``,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "Fetch API 실전",
          code: `// GET: 데이터 가져오기
async function getUsers() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const users = await res.json();
        console.log(\`총 \${users.length}명의 사용자\`);
        users.slice(0, 3).forEach(u =>
            console.log(\`- \${u.name} (\${u.email})\`)
        );
    } catch (err) {
        console.error("에러:", err.message);
    }
}

// POST: 데이터 보내기
async function createPost() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: "새 게시글",
                body: "내용입니다",
                userId: 1
            })
        });
        const data = await res.json();
        console.log("생성됨:", data);
    } catch (err) {
        console.error("에러:", err.message);
    }
}

getUsers();
createPost();`,
        },
        {
          type: "quiz",
          question: "fetch()의 응답에서 JSON 데이터를 추출하는 메서드는?",
          options: [
            "response.data()",
            "response.json()",
            "response.parse()",
            "response.text()",
          ],
          correct: 1,
          explanation:
            "response.json()은 응답 본문을 JSON으로 파싱하여 JavaScript 객체로 변환합니다!",
        },
        {
          type: "challenge",
          title: "API 클라이언트 만들기",
          description: "CRUD 작업을 수행하는 API 클라이언트 클래스를 만드세요.",
          starter_code: `class ApiClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async get(path) {
        // GET 요청 구현
    }

    async post(path, data) {
        // POST 요청 구현
    }
}

// 테스트
const api = new ApiClient("https://jsonplaceholder.typicode.com");
// api.get("/users/1").then(console.log);
// api.post("/posts", { title: "Test", body: "Hello" }).then(console.log);`,
          solution_code: `class ApiClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async get(path) {
        const res = await fetch(this.baseUrl + path);
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
    }

    async post(path, data) {
        const res = await fetch(this.baseUrl + path, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json();
    }
}

const api = new ApiClient("https://jsonplaceholder.typicode.com");
api.get("/users/1").then(console.log);`,
          test_cases: [
            {
              input: "api.get('/users/1')",
              expected: "object with name",
              description: "GET 요청이 작동해야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "error-handling",
    title: "에러 처리: try/catch",
    lesson_type: "code_along",
    language: "javascript",
    estimated_minutes: 10,
    xp_reward: 25,
    sort_order: 5,
    difficulty_score: 4,
    module_slug: "js-advanced",
    hints: [
      "try 안에서 에러가 나면 catch로 이동해요",
      "finally는 에러 유무와 관계없이 항상 실행돼요",
      "throw new Error()로 직접 에러를 발생시킬 수 있어요",
    ],
    content: {
      title: "에러 처리: try/catch",
      sections: [
        {
          type: "text",
          content: `## 🛡️ 에러를 두려워하지 마세요!

프로그램에서 에러는 **당연히 발생**할 수 있어요. 중요한 건 **어떻게 처리하느냐**예요!

\`\`\`javascript
try {
    // 에러가 발생할 수 있는 코드
} catch (error) {
    // 에러 발생 시 실행할 코드
} finally {
    // 항상 실행할 코드
}
\`\`\``,
        },
        {
          type: "text",
          content: `## 🎯 커스텀 에러

자체 에러를 만들어 던질 수도 있어요:

\`\`\`javascript
function divide(a, b) {
    if (b === 0) {
        throw new Error("0으로 나눌 수 없습니다!");
    }
    return a / b;
}
\`\`\`

\`throw\`로 에러를 발생시키면, 가장 가까운 \`catch\`가 잡아요!`,
        },
        {
          type: "code_example",
          language: "javascript",
          title: "에러 처리 실전",
          code: `// 기본 try/catch
function parseJSON(str) {
    try {
        const data = JSON.parse(str);
        console.log("파싱 성공:", data);
        return data;
    } catch (err) {
        console.error("파싱 실패:", err.message);
        return null;
    } finally {
        console.log("파싱 시도 완료");
    }
}

parseJSON('{"name": "코드버스"}'); // 성공
parseJSON('잘못된 JSON');          // 실패

// 커스텀 에러
class ValidationError extends Error {
    constructor(field, message) {
        super(message);
        this.field = field;
    }
}

function validateAge(age) {
    if (typeof age !== "number") {
        throw new ValidationError("age", "숫자를 입력하세요");
    }
    if (age < 0 || age > 150) {
        throw new ValidationError("age", "유효한 나이를 입력하세요");
    }
    return true;
}

try {
    validateAge(-5);
} catch (err) {
    if (err instanceof ValidationError) {
        console.log(\`필드: \${err.field}, 에러: \${err.message}\`);
    }
}`,
        },
        {
          type: "quiz",
          question: "finally 블록은 언제 실행되나요?",
          options: [
            "에러가 발생했을 때만",
            "에러가 없을 때만",
            "항상 실행",
            "return이 있을 때만",
          ],
          correct: 2,
          explanation:
            "finally 블록은 try에서 에러가 발생하든 안 하든, 심지어 return이 있어도 항상 실행됩니다!",
        },
        {
          type: "challenge",
          title: "안전한 계산기",
          description: "에러 처리가 포함된 계산기 함수를 구현하세요.",
          starter_code: `function safeCalculate(a, operator, b) {
    // try/catch로 에러를 처리하세요
    // 지원 연산자: +, -, *, /
    // 0으로 나누기: "0으로 나눌 수 없습니다" 에러
    // 잘못된 연산자: "지원하지 않는 연산자입니다" 에러
    // 성공: { success: true, result: 계산결과 }
    // 실패: { success: false, error: 에러메시지 }
}

console.log(safeCalculate(10, "+", 5));   // { success: true, result: 15 }
console.log(safeCalculate(10, "/", 0));   // { success: false, error: "..." }
console.log(safeCalculate(10, "^", 2));   // { success: false, error: "..." }`,
          solution_code: `function safeCalculate(a, operator, b) {
    try {
        let result;
        switch (operator) {
            case "+": result = a + b; break;
            case "-": result = a - b; break;
            case "*": result = a * b; break;
            case "/":
                if (b === 0) throw new Error("0으로 나눌 수 없습니다");
                result = a / b;
                break;
            default:
                throw new Error("지원하지 않는 연산자입니다");
        }
        return { success: true, result };
    } catch (err) {
        return { success: false, error: err.message };
    }
}

console.log(safeCalculate(10, "+", 5));
console.log(safeCalculate(10, "/", 0));
console.log(safeCalculate(10, "^", 2));`,
          test_cases: [
            {
              input: "safeCalculate(10, '+', 5)",
              expected: "{ success: true, result: 15 }",
              description: "덧셈 성공",
            },
            {
              input: "safeCalculate(10, '/', 0).success",
              expected: "false",
              description: "0 나누기 에러",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 3-2: TypeScript 입문
  // ================================================================
  {
    slug: "why-types",
    title: "타입이 왜 필요할까?",
    lesson_type: "concept",
    language: "typescript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 1,
    difficulty_score: 4,
    module_slug: "typescript-intro",
    hints: [
      "TypeScript는 JavaScript + 타입 시스템이에요",
      "타입은 코드의 오류를 미리 잡아줘요",
      "IDE에서 자동완성이 훨씬 좋아져요",
    ],
    content: {
      title: "타입이 왜 필요할까?",
      sections: [
        {
          type: "text",
          content: `## 🤔 JavaScript의 문제점

\`\`\`javascript
function add(a, b) {
    return a + b;
}

add(1, 2);        // 3 ✅
add("1", 2);      // "12" 😱 (문자열 연결!)
add(null, undefined); // NaN 💀
\`\`\`

JavaScript는 **타입이 자유로워서** 예상치 못한 버그가 생길 수 있어요!

**TypeScript**는 이런 문제를 **코드 작성 시점**에 잡아줍니다! 🎯`,
        },
        {
          type: "text",
          content: `## ✨ TypeScript의 장점

1. **버그 사전 방지** — 실행 전에 에러 발견
2. **자동완성** — IDE가 속성/메서드를 추천
3. **코드 문서화** — 타입이 곧 문서
4. **리팩토링 안전** — 변경 시 관련 에러 즉시 표시

### TypeScript = JavaScript + 타입
\`\`\`typescript
function add(a: number, b: number): number {
    return a + b;
}

add(1, 2);     // ✅
add("1", 2);   // ❌ 컴파일 에러!
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "TypeScript 첫 걸음",
          code: `// 변수에 타입 지정
let name: string = "코드버스";
let age: number = 15;
let isStudent: boolean = true;

// 배열 타입
let scores: number[] = [85, 92, 78];
let names: string[] = ["민수", "지은"];

// 함수 타입
function greet(name: string): string {
    return \`안녕, \${name}!\`;
}

// 객체 타입
interface User {
    name: string;
    age: number;
    email?: string; // ?는 선택적 속성
}

const user: User = {
    name: "코드버스",
    age: 15
};

console.log(greet(user.name));`,
        },
        {
          type: "quiz",
          question: "TypeScript에서 선택적 속성을 나타내는 기호는?",
          options: ["!", "*", "?", "&"],
          correct: 2,
          explanation:
            "속성명 뒤에 ?를 붙이면 해당 속성이 있어도 되고 없어도 되는 선택적(optional) 속성이 됩니다!",
        },
      ],
    },
  },
  {
    slug: "basic-types-interfaces",
    title: "기본 타입과 인터페이스",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 2,
    difficulty_score: 5,
    module_slug: "typescript-intro",
    hints: [
      "interface로 객체의 형태를 정의해요",
      "type으로도 타입을 정의할 수 있어요",
      "union type (|)으로 여러 타입을 허용해요",
    ],
    content: {
      title: "기본 타입과 인터페이스",
      sections: [
        {
          type: "text",
          content: `## 🏷️ TypeScript 기본 타입

| 타입 | 설명 | 예시 |
|------|------|------|
| \`string\` | 문자열 | \`"hello"\` |
| \`number\` | 숫자 | \`42\`, \`3.14\` |
| \`boolean\` | 참/거짓 | \`true\`, \`false\` |
| \`any\` | 아무 타입 (지양) | 뭐든 |
| \`void\` | 반환값 없음 | \`undefined\` |
| \`null\` | null | \`null\` |
| \`undefined\` | undefined | \`undefined\` |
| \`unknown\` | 안전한 any | 타입 확인 필요 |`,
        },
        {
          type: "text",
          content: `## 📐 interface vs type

### interface — 객체 형태 정의 (확장 가능)
\`\`\`typescript
interface User {
    name: string;
    age: number;
}
interface Admin extends User {
    role: string;
}
\`\`\`

### type — 다양한 타입 정의
\`\`\`typescript
type Status = "active" | "inactive" | "banned";
type ID = string | number;
type Point = { x: number; y: number };
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "타입과 인터페이스 실전",
          code: `// Interface
interface Character {
    name: string;
    level: number;
    hp: number;
    class: "warrior" | "mage" | "rogue";
    skills: string[];
    guild?: string;
}

// 함수에 인터페이스 적용
function createCharacter(name: string, charClass: Character["class"]): Character {
    return {
        name,
        level: 1,
        hp: charClass === "warrior" ? 150 : charClass === "mage" ? 80 : 100,
        class: charClass,
        skills: [],
    };
}

const hero: Character = createCharacter("용사", "warrior");
console.log(hero);

// Type aliases
type AttackResult = {
    damage: number;
    critical: boolean;
    message: string;
};

function attack(attacker: Character, target: Character): AttackResult {
    const damage = attacker.level * 10;
    const critical = Math.random() > 0.8;
    return {
        damage: critical ? damage * 2 : damage,
        critical,
        message: \`\${attacker.name}이 \${target.name}을 공격! \${critical ? "크리티컬!" : ""}\`
    };
}`,
        },
        {
          type: "quiz",
          question:
            "type Direction = 'up' | 'down' | 'left' | 'right' 에서 | 의 의미는?",
          options: ["AND (그리고)", "OR (또는)", "NOT (아닌)", "XOR (배타적)"],
          correct: 1,
          explanation:
            "|는 Union Type으로, 'up' 또는 'down' 또는 'left' 또는 'right' 중 하나의 값을 가질 수 있다는 의미예요!",
        },
        {
          type: "challenge",
          title: "타입 안전한 API 응답",
          description: "API 응답을 위한 타입과 처리 함수를 구현하세요.",
          starter_code: `// API 응답 타입을 정의하세요
// 성공: { success: true, data: T }
// 실패: { success: false, error: string }
type ApiResponse<T> = // 여기에 타입 정의

interface Product {
    id: number;
    name: string;
    price: number;
}

// 안전하게 응답을 처리하는 함수
function handleResponse<T>(response: ApiResponse<T>): T | null {
    // success면 data 반환, 아니면 에러 로그 후 null 반환
}

// 테스트
const success: ApiResponse<Product> = {
    success: true,
    data: { id: 1, name: "노트북", price: 1000000 }
};
const failure: ApiResponse<Product> = {
    success: false,
    error: "상품을 찾을 수 없습니다"
};

console.log(handleResponse(success));
console.log(handleResponse(failure));`,
          solution_code: `type ApiResponse<T> =
    | { success: true; data: T }
    | { success: false; error: string };

interface Product {
    id: number;
    name: string;
    price: number;
}

function handleResponse<T>(response: ApiResponse<T>): T | null {
    if (response.success) {
        return response.data;
    } else {
        console.error("API Error:", response.error);
        return null;
    }
}

const success: ApiResponse<Product> = {
    success: true,
    data: { id: 1, name: "노트북", price: 1000000 }
};
const failure: ApiResponse<Product> = {
    success: false,
    error: "상품을 찾을 수 없습니다"
};

console.log(handleResponse(success));
console.log(handleResponse(failure));`,
          test_cases: [
            {
              input: "handleResponse(success)",
              expected: "{ id: 1, ... }",
              description: "성공 시 data 반환",
            },
            {
              input: "handleResponse(failure)",
              expected: "null",
              description: "실패 시 null 반환",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "generics",
    title: "제네릭 (Generics)",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 3,
    difficulty_score: 6,
    module_slug: "typescript-intro",
    hints: [
      "<T>는 타입 매개변수로, 어떤 타입이든 될 수 있어요",
      "제네릭은 타입을 변수처럼 사용하는 거예요",
      "Array<number>에서 <number>가 제네릭이에요",
    ],
    content: {
      title: "제네릭 (Generics)",
      sections: [
        {
          type: "text",
          content: `## 🔧 제네릭이란?

**제네릭**은 타입을 **변수처럼** 사용하는 것이에요!

### 제네릭 없이
\`\`\`typescript
function getFirst(arr: number[]): number { return arr[0]; }
function getFirstStr(arr: string[]): string { return arr[0]; }
// 타입마다 함수를 만들어야 해요 😰
\`\`\`

### 제네릭으로
\`\`\`typescript
function getFirst<T>(arr: T[]): T { return arr[0]; }
getFirst<number>([1, 2, 3]);     // number
getFirst<string>(["a", "b"]);    // string
\`\`\`

하나의 함수로 모든 타입을 처리! 🎉`,
        },
        {
          type: "text",
          content: `## 🎯 제네릭 활용 패턴

### 제네릭 인터페이스
\`\`\`typescript
interface Box<T> {
    value: T;
    label: string;
}

const numBox: Box<number> = { value: 42, label: "숫자" };
const strBox: Box<string> = { value: "hello", label: "문자" };
\`\`\`

### 제네릭 제약 조건
\`\`\`typescript
function getLength<T extends { length: number }>(item: T): number {
    return item.length;
}
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "제네릭 실전",
          code: `// 제네릭 함수
function identity<T>(value: T): T {
    return value;
}

console.log(identity<string>("hello")); // "hello"
console.log(identity(42)); // 42 (타입 추론)

// 제네릭 클래스
class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    get size(): number {
        return this.items.length;
    }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);
console.log(numberStack.pop()); // 3
console.log(numberStack.size);  // 2

const stringStack = new Stack<string>();
stringStack.push("hello");
stringStack.push("world");
console.log(stringStack.peek()); // "world"`,
        },
        {
          type: "quiz",
          question: "function identity<T>(arg: T): T 에서 T는 무엇인가요?",
          options: ["고정된 타입", "타입 매개변수", "변수 이름", "클래스 이름"],
          correct: 1,
          explanation:
            "<T>는 타입 매개변수로, 함수를 호출할 때 실제 타입으로 대체됩니다. 마치 함수의 매개변수처럼요!",
        },
        {
          type: "challenge",
          title: "제네릭 유틸리티 만들기",
          description: "제네릭을 사용한 유틸리티 함수들을 구현하세요.",
          starter_code: `// 1. 두 값을 swap하는 함수
function swap<T>(a: T, b: T): [T, T] {
    // 구현하세요
}

// 2. 배열의 마지막 요소를 반환하는 함수
function last<T>(arr: T[]): T | undefined {
    // 구현하세요
}

// 3. 키-값 쌍을 만드는 함수
function makePair<K, V>(key: K, value: V): { key: K; value: V } {
    // 구현하세요
}

// 테스트
console.log(swap(1, 2));           // [2, 1]
console.log(last([1, 2, 3]));      // 3
console.log(makePair("name", "코드버스")); // { key: "name", value: "코드버스" }`,
          solution_code: `function swap<T>(a: T, b: T): [T, T] {
    return [b, a];
}

function last<T>(arr: T[]): T | undefined {
    return arr[arr.length - 1];
}

function makePair<K, V>(key: K, value: V): { key: K; value: V } {
    return { key, value };
}

console.log(swap(1, 2));
console.log(last([1, 2, 3]));
console.log(makePair("name", "코드버스"));`,
          test_cases: [
            {
              input: "swap(1, 2)",
              expected: "[2, 1]",
              description: "값이 교환되어야 합니다",
            },
            {
              input: "last([1, 2, 3])",
              expected: "3",
              description: "마지막 요소 반환",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "tsconfig-setup",
    title: "tsconfig와 프로젝트 설정",
    lesson_type: "concept",
    language: "typescript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 4,
    difficulty_score: 4,
    module_slug: "typescript-intro",
    hints: [
      "tsconfig.json은 TypeScript 프로젝트의 설정 파일이에요",
      "strict: true로 가장 안전한 타입 검사를 해요",
      "target으로 출력할 JavaScript 버전을 정해요",
    ],
    content: {
      title: "tsconfig와 프로젝트 설정",
      sections: [
        {
          type: "text",
          content: `## ⚙️ tsconfig.json

\`tsconfig.json\`은 TypeScript 프로젝트의 **설정 파일**이에요. 컴파일 방식, 타입 검사 수준 등을 설정합니다.

### 생성 방법
\`\`\`bash
npx tsc --init
\`\`\`

이 명령어로 기본 설정 파일이 만들어져요!`,
        },
        {
          type: "text",
          content: `## 📋 주요 설정 항목

| 설정 | 설명 | 추천값 |
|------|------|--------|
| \`target\` | 출력 JS 버전 | \`"ES2020"\` |
| \`module\` | 모듈 시스템 | \`"ESNext"\` |
| \`strict\` | 엄격한 타입 검사 | \`true\` ✅ |
| \`outDir\` | 출력 폴더 | \`"./dist"\` |
| \`rootDir\` | 소스 폴더 | \`"./src"\` |
| \`esModuleInterop\` | import 호환 | \`true\` |
| \`jsx\` | JSX 지원 | \`"react-jsx"\` |`,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "권장 tsconfig.json",
          code: `// tsconfig.json
{
    "compilerOptions": {
        // 기본 설정
        "target": "ES2020",
        "module": "ESNext",
        "lib": ["ES2020", "DOM", "DOM.Iterable"],
        "moduleResolution": "bundler",

        // 엄격한 타입 검사
        "strict": true,
        "noUnusedLocals": true,
        "noUnusedParameters": true,

        // 출력 설정
        "outDir": "./dist",
        "rootDir": "./src",
        "declaration": true,

        // 호환성
        "esModuleInterop": true,
        "skipLibCheck": true,
        "forceConsistentCasingInFileNames": true,

        // React 사용 시
        "jsx": "react-jsx"
    },
    "include": ["src/**/*"],
    "exclude": ["node_modules", "dist"]
}`,
        },
        {
          type: "quiz",
          question: "tsconfig.json에서 strict: true의 효과는?",
          options: [
            "코드를 압축함",
            "모든 엄격한 타입 검사 옵션을 켬",
            "에러 시 프로그램을 중지시킴",
            "타입을 자동으로 추론함",
          ],
          correct: 1,
          explanation:
            "strict: true는 noImplicitAny, strictNullChecks 등 모든 엄격한 타입 검사 옵션을 한번에 활성화합니다!",
        },
      ],
    },
  },

  // ================================================================
  // MODULE 3-3: React 기초
  // ================================================================
  {
    slug: "react-components",
    title: "컴포넌트란?",
    lesson_type: "concept",
    language: "typescript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 1,
    difficulty_score: 5,
    module_slug: "react-basics",
    hints: [
      "컴포넌트는 재사용 가능한 UI 조각이에요",
      "함수형 컴포넌트가 현대 React의 표준이에요",
      "컴포넌트 이름은 대문자로 시작해요",
    ],
    content: {
      title: "컴포넌트란?",
      sections: [
        {
          type: "text",
          content: `## 🧩 컴포넌트 = UI 레고 블록!

React에서 **컴포넌트**는 재사용 가능한 **UI 조각**이에요.

레고 블록처럼 조합해서 복잡한 UI를 만들 수 있어요! 🏗️

\`\`\`
App
├── Header
│   ├── Logo
│   └── Navigation
├── Main
│   ├── ProductCard
│   ├── ProductCard
│   └── ProductCard
└── Footer
\`\`\``,
        },
        {
          type: "text",
          content: `## 📝 함수형 컴포넌트

현대 React에서는 **함수형 컴포넌트**를 사용해요:

\`\`\`tsx
function Welcome() {
    return <h1>안녕하세요!</h1>;
}

// 화살표 함수 스타일
const Welcome = () => {
    return <h1>안녕하세요!</h1>;
};
\`\`\`

> 💡 컴포넌트 이름은 반드시 **대문자**로 시작!`,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "첫 React 컴포넌트",
          code: `import React from 'react';

// 간단한 컴포넌트
function Greeting() {
    const name = "코드버스";
    return (
        <div>
            <h1>안녕하세요! 👋</h1>
            <p>{name}님, 환영합니다!</p>
        </div>
    );
}

// 카드 컴포넌트
function ProfileCard() {
    return (
        <div style={{
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
            <h2>코드버스</h2>
            <p>풀스택 개발자</p>
            <button onClick={() => alert('안녕!')}>인사하기</button>
        </div>
    );
}

// App에서 조합
function App() {
    return (
        <div>
            <Greeting />
            <ProfileCard />
        </div>
    );
}

export default App;`,
        },
        {
          type: "quiz",
          question: "React 컴포넌트 이름의 규칙은?",
          options: [
            "소문자로 시작",
            "대문자로 시작",
            "숫자로 시작",
            "_ 로 시작",
          ],
          correct: 1,
          explanation:
            "React 컴포넌트는 반드시 대문자로 시작해야 해요. 소문자면 HTML 태그로 인식됩니다!",
        },
      ],
    },
  },
  {
    slug: "jsx-and-props",
    title: "JSX와 Props",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 2,
    difficulty_score: 5,
    module_slug: "react-basics",
    hints: [
      "JSX에서 JavaScript 표현식은 {}로 감싸요",
      "Props는 부모→자식으로 데이터를 전달해요",
      "TypeScript에서 Props의 타입을 정의해요",
    ],
    content: {
      title: "JSX와 Props",
      sections: [
        {
          type: "text",
          content: `## ✨ JSX란?

**JSX** = JavaScript + XML. JavaScript 안에서 HTML처럼 UI를 작성할 수 있어요!

\`\`\`tsx
const element = <h1>Hello, {name}!</h1>;
\`\`\`

### JSX 규칙:
1. \`{}\`로 JavaScript 표현식 삽입
2. \`class\` 대신 \`className\`
3. 닫는 태그 필수 (\`<img />\`)
4. 하나의 루트 요소 (또는 \`<>\`Fragment)`,
        },
        {
          type: "text",
          content: `## 📦 Props — 컴포넌트에 데이터 전달

**Props**(Properties)는 부모가 자식에게 전달하는 **읽기 전용 데이터**예요.

\`\`\`tsx
// 타입 정의
interface ButtonProps {
    label: string;
    color?: string;
    onClick: () => void;
}

// Props 받기
function Button({ label, color = "blue", onClick }: ButtonProps) {
    return (
        <button style={{ backgroundColor: color }} onClick={onClick}>
            {label}
        </button>
    );
}

// Props 전달
<Button label="클릭!" color="red" onClick={() => alert("hi")} />
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "Props 활용 실습",
          code: `import React from 'react';

// Props 타입 정의
interface UserCardProps {
    name: string;
    role: string;
    avatar?: string;
    isOnline: boolean;
}

function UserCard({ name, role, avatar, isOnline }: UserCardProps) {
    return (
        <div style={{ display: 'flex', gap: '12px', padding: '16px', border: '1px solid #eee', borderRadius: '8px' }}>
            <img
                src={avatar || 'https://via.placeholder.com/50'}
                alt={name}
                style={{ width: 50, height: 50, borderRadius: '50%' }}
            />
            <div>
                <h3 style={{ margin: 0 }}>
                    {name} {isOnline && '🟢'}
                </h3>
                <p style={{ margin: 0, color: '#666' }}>{role}</p>
            </div>
        </div>
    );
}

// children Props
interface CardProps {
    title: string;
    children: React.ReactNode;
}

function Card({ title, children }: CardProps) {
    return (
        <div style={{ padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h2>{title}</h2>
            {children}
        </div>
    );
}

function App() {
    return (
        <Card title="팀원 목록">
            <UserCard name="민수" role="프론트엔드" isOnline={true} />
            <UserCard name="지은" role="백엔드" isOnline={false} />
        </Card>
    );
}`,
        },
        {
          type: "quiz",
          question: "Props의 특징으로 올바른 것은?",
          options: [
            "자식이 부모에게 전달",
            "읽기/쓰기 모두 가능",
            "부모가 자식에게 전달하는 읽기 전용 데이터",
            "컴포넌트 내부에서만 사용",
          ],
          correct: 2,
          explanation:
            "Props는 부모 → 자식 방향으로 전달되며, 자식 컴포넌트에서 수정할 수 없는 읽기 전용 데이터입니다!",
        },
        {
          type: "challenge",
          title: "재사용 가능한 Button 컴포넌트",
          description: "다양한 스타일을 지원하는 Button 컴포넌트를 만드세요.",
          starter_code: `interface ButtonProps {
    label: string;
    variant: "primary" | "secondary" | "danger";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    onClick: () => void;
}

function Button({ label, variant, size = "md", disabled = false, onClick }: ButtonProps) {
    // variant에 따른 색상
    // size에 따른 패딩
    // disabled 상태 처리
    // 여기에 구현하세요!
    return <button>{label}</button>;
}`,
          solution_code: `interface ButtonProps {
    label: string;
    variant: "primary" | "secondary" | "danger";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    onClick: () => void;
}

function Button({ label, variant, size = "md", disabled = false, onClick }: ButtonProps) {
    const colors = {
        primary: { bg: "#3b82f6", text: "white" },
        secondary: { bg: "#e5e7eb", text: "#333" },
        danger: { bg: "#ef4444", text: "white" },
    };
    const sizes = { sm: "6px 12px", md: "10px 20px", lg: "14px 28px" };

    const style = {
        backgroundColor: disabled ? "#ccc" : colors[variant].bg,
        color: disabled ? "#666" : colors[variant].text,
        padding: sizes[size],
        border: "none",
        borderRadius: "8px",
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: size === "lg" ? "18px" : size === "sm" ? "12px" : "14px",
    };

    return (
        <button style={style} disabled={disabled} onClick={onClick}>
            {label}
        </button>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "colors\\[variant\\]",
              description: "variant에 따른 스타일이 적용되어야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "use-state",
    title: "useState — 상태 관리",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 3,
    difficulty_score: 5,
    module_slug: "react-basics",
    hints: [
      "useState는 컴포넌트에 상태를 추가해요",
      "상태가 바뀌면 컴포넌트가 자동으로 다시 렌더링돼요",
      "set 함수로만 상태를 변경해요",
    ],
    content: {
      title: "useState — 상태 관리",
      sections: [
        {
          type: "text",
          content: `## 📊 상태(State)란?

**상태**는 컴포넌트 내부에서 관리하는 **변경 가능한 데이터**예요.

- Props는 외부에서 받는 읽기 전용 📥
- State는 내부에서 관리하는 변경 가능 📝

\`\`\`tsx
const [count, setCount] = useState(0);
//     값    변경함수           초기값
\`\`\`

상태가 바뀌면 컴포넌트가 **자동으로 다시 그려져요!** ✨`,
        },
        {
          type: "text",
          content: `## 🎯 useState 사용 패턴

### 숫자 상태
\`\`\`tsx
const [count, setCount] = useState(0);
setCount(count + 1);      // 직접 설정
setCount(prev => prev + 1); // 이전 값 기반 (추천!)
\`\`\`

### 객체 상태
\`\`\`tsx
const [user, setUser] = useState({ name: "", age: 0 });
setUser({ ...user, name: "코드버스" }); // 스프레드로 업데이트
\`\`\`

### 배열 상태
\`\`\`tsx
const [items, setItems] = useState<string[]>([]);
setItems([...items, "새 항목"]); // 추가
setItems(items.filter(i => i !== "삭제할 항목")); // 삭제
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "useState 실습",
          code: `import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <h2>카운터: {count}</h2>
            <button onClick={() => setCount(prev => prev + 1)}>+1</button>
            <button onClick={() => setCount(prev => prev - 1)}>-1</button>
            <button onClick={() => setCount(0)}>리셋</button>
        </div>
    );
}

function TodoApp() {
    const [todos, setTodos] = useState<string[]>([]);
    const [input, setInput] = useState("");

    const addTodo = () => {
        if (input.trim()) {
            setTodos([...todos, input.trim()]);
            setInput("");
        }
    };

    const removeTodo = (index: number) => {
        setTodos(todos.filter((_, i) => i !== index));
    };

    return (
        <div>
            <h2>Todo ({todos.length})</h2>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTodo()}
            />
            <button onClick={addTodo}>추가</button>
            <ul>
                {todos.map((todo, i) => (
                    <li key={i}>
                        {todo} <button onClick={() => removeTodo(i)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}`,
        },
        {
          type: "quiz",
          question: "useState에서 상태를 업데이트할 때 권장하는 방법은?",
          options: [
            "count = count + 1",
            "setCount(count + 1)",
            "setCount(prev => prev + 1)",
            "this.setState({count: count + 1})",
          ],
          correct: 2,
          explanation:
            "setCount(prev => prev + 1)처럼 이전 값을 기반으로 업데이트하는 것이 가장 안전해요. 연속 호출 시에도 정확합니다!",
        },
        {
          type: "challenge",
          title: "장바구니 컴포넌트",
          description:
            "상품 추가/삭제/수량변경이 가능한 장바구니를 구현하세요.",
          starter_code: `import { useState } from 'react';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

function Cart() {
    const [items, setItems] = useState<CartItem[]>([]);

    const addItem = (name: string, price: number) => {
        // 이미 있으면 수량+1, 없으면 새로 추가
    };

    const removeItem = (id: number) => {
        // 해당 아이템 삭제
    };

    const getTotal = () => {
        // 총 금액 계산
    };

    return <div>장바구니</div>;
}`,
          solution_code: `import { useState } from 'react';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

function Cart() {
    const [items, setItems] = useState<CartItem[]>([]);
    let nextId = 1;

    const addItem = (name: string, price: number) => {
        setItems(prev => {
            const existing = prev.find(item => item.name === name);
            if (existing) {
                return prev.map(item =>
                    item.name === name
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { id: nextId++, name, price, quantity: 1 }];
        });
    };

    const removeItem = (id: number) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const getTotal = () => {
        return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    };

    return (
        <div>
            <h2>장바구니 ({items.length}개)</h2>
            {items.map(item => (
                <div key={item.id}>
                    {item.name} x{item.quantity} = {item.price * item.quantity}원
                    <button onClick={() => removeItem(item.id)}>삭제</button>
                </div>
            ))}
            <p>총 금액: {getTotal()}원</p>
        </div>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "useState",
              description: "useState를 사용해야 합니다",
            },
            {
              input: "",
              expected_pattern: "reduce",
              description: "총 금액 계산에 reduce 사용",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "use-effect",
    title: "useEffect — 사이드 이펙트",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 4,
    difficulty_score: 6,
    module_slug: "react-basics",
    hints: [
      "useEffect는 컴포넌트 렌더링 후 실행돼요",
      "의존성 배열로 실행 조건을 제어해요",
      "cleanup 함수로 리소스를 정리해요",
    ],
    content: {
      title: "useEffect — 사이드 이펙트",
      sections: [
        {
          type: "text",
          content: `## ⚡ useEffect란?

**useEffect**는 컴포넌트가 렌더링된 후 **부수 효과(Side Effect)**를 실행해요:

- API 호출 📡
- 타이머 설정 ⏰
- 이벤트 리스너 등록 👂
- DOM 직접 조작

### 의존성 배열
\`\`\`tsx
useEffect(() => { ... }, []);        // 마운트 시 1번
useEffect(() => { ... }, [count]);   // count 변경 시
useEffect(() => { ... });            // 매 렌더링마다
\`\`\``,
        },
        {
          type: "text",
          content: `## 🧹 Cleanup 함수

useEffect에서 반환하는 함수는 **정리(cleanup)** 함수예요:

\`\`\`tsx
useEffect(() => {
    const timer = setInterval(() => {
        console.log("tick");
    }, 1000);

    // cleanup: 컴포넌트 언마운트 시 실행
    return () => clearInterval(timer);
}, []);
\`\`\`

타이머, 이벤트 리스너 등은 반드시 정리해야 메모리 누수를 방지해요!`,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "useEffect 실습",
          code: `import React, { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) return;

        const timer = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [isRunning]);

    return (
        <div>
            <h2>⏱️ {seconds}초</h2>
            <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? "정지" : "시작"}
            </button>
            <button onClick={() => { setSeconds(0); setIsRunning(false); }}>
                리셋
            </button>
        </div>
    );
}

function DataFetcher() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
                const json = await res.json();
                setData(json);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []); // 마운트 시 1번만 실행

    if (loading) return <p>로딩 중...</p>;
    return <p>이름: {data?.name}</p>;
}`,
        },
        {
          type: "quiz",
          question: "useEffect(() => { ... }, []) 에서 빈 배열 []의 의미는?",
          options: [
            "매 렌더링마다 실행",
            "컴포넌트 마운트 시 한 번만 실행",
            "절대 실행하지 않음",
            "에러가 발생함",
          ],
          correct: 1,
          explanation:
            "빈 의존성 배열 []은 '어떤 값에도 의존하지 않음'이므로, 컴포넌트가 처음 마운트될 때 딱 한 번만 실행됩니다!",
        },
        {
          type: "challenge",
          title: "실시간 검색 컴포넌트",
          description:
            "useEffect와 debounce를 활용한 실시간 검색 컴포넌트를 만드세요.",
          starter_code: `import { useState, useEffect } from 'react';

function SearchComponent() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<string[]>([]);

    // useEffect로 query가 변경될 때 300ms 후 검색 실행
    // (디바운스 패턴)

    return (
        <div>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="검색어 입력..."
            />
            <ul>
                {results.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
        </div>
    );
}`,
          solution_code: `import { useState, useEffect } from 'react';

const allItems = ["React", "Redux", "Router", "Remix", "RSC", "Angular", "Vue", "Svelte"];

function SearchComponent() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<string[]>([]);

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const timer = setTimeout(() => {
            const filtered = allItems.filter(item =>
                item.toLowerCase().includes(query.toLowerCase())
            );
            setResults(filtered);
        }, 300);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div>
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="검색어 입력..."
            />
            <ul>
                {results.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
        </div>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "useEffect",
              description: "useEffect를 사용해야 합니다",
            },
            {
              input: "",
              expected_pattern: "setTimeout|clearTimeout",
              description: "디바운스 패턴이 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "list-rendering",
    title: "리스트와 조건부 렌더링",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 10,
    xp_reward: 20,
    sort_order: 5,
    difficulty_score: 5,
    module_slug: "react-basics",
    hints: [
      "map()으로 배열을 JSX 리스트로 변환해요",
      "key prop은 각 항목에 고유해야 해요",
      "조건부 렌더링에는 &&, 삼항연산자, 조기반환을 써요",
    ],
    content: {
      title: "리스트와 조건부 렌더링",
      sections: [
        {
          type: "text",
          content: `## 📋 리스트 렌더링

배열을 \`map()\`으로 JSX 배열로 변환해요:

\`\`\`tsx
const fruits = ["사과", "바나나", "포도"];

return (
    <ul>
        {fruits.map((fruit, index) => (
            <li key={index}>{fruit}</li>
        ))}
    </ul>
);
\`\`\`

> ⚠️ \`key\` prop은 **필수**! React가 어떤 항목이 변했는지 알 수 있어요.`,
        },
        {
          type: "text",
          content: `## 🔀 조건부 렌더링

### && 연산자 (간단한 조건)
\`\`\`tsx
{isLoggedIn && <p>환영합니다!</p>}
\`\`\`

### 삼항 연산자 (둘 중 하나)
\`\`\`tsx
{isLoggedIn ? <Dashboard /> : <Login />}
\`\`\`

### 조기 반환 (Early Return)
\`\`\`tsx
if (loading) return <Spinner />;
if (error) return <Error />;
return <Content />;
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "리스트 & 조건부 렌더링",
          code: `import React, { useState } from 'react';

interface Task {
    id: number;
    text: string;
    done: boolean;
}

function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, text: "React 배우기", done: true },
        { id: 2, text: "프로젝트 만들기", done: false },
        { id: 3, text: "배포하기", done: false },
    ]);
    const [filter, setFilter] = useState<"all" | "done" | "todo">("all");

    const filteredTasks = tasks.filter(task => {
        if (filter === "done") return task.done;
        if (filter === "todo") return !task.done;
        return true;
    });

    const toggle = (id: number) => {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, done: !t.done } : t
        ));
    };

    return (
        <div>
            <h2>할 일 목록 ({filteredTasks.length})</h2>

            {/* 필터 버튼 */}
            <div>
                {(["all", "done", "todo"] as const).map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                        style={{ fontWeight: filter === f ? "bold" : "normal" }}>
                        {f === "all" ? "전체" : f === "done" ? "완료" : "미완료"}
                    </button>
                ))}
            </div>

            {/* 리스트 */}
            {filteredTasks.length === 0 ? (
                <p>항목이 없습니다 📭</p>
            ) : (
                <ul>
                    {filteredTasks.map(task => (
                        <li key={task.id} onClick={() => toggle(task.id)}
                            style={{ textDecoration: task.done ? "line-through" : "none", cursor: "pointer" }}>
                            {task.done ? "✅" : "⬜"} {task.text}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}`,
        },
        {
          type: "quiz",
          question: "React에서 리스트 렌더링 시 key prop이 중요한 이유는?",
          options: [
            "스타일링을 위해",
            "React가 변경된 항목을 효율적으로 식별하기 위해",
            "이벤트 처리를 위해",
            "필수가 아님",
          ],
          correct: 1,
          explanation:
            "key는 React가 어떤 항목이 추가/수정/삭제되었는지 식별하는 데 사용합니다. 효율적인 DOM 업데이트를 위해 필수예요!",
        },
        {
          type: "challenge",
          title: "필터링 가능한 상품 리스트",
          description:
            "카테고리별 필터링과 검색이 가능한 상품 리스트를 구현하세요.",
          starter_code: `import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

const products: Product[] = [
    { id: 1, name: "노트북", price: 1200000, category: "전자기기" },
    { id: 2, name: "키보드", price: 80000, category: "전자기기" },
    { id: 3, name: "노트", price: 3000, category: "문구" },
    { id: 4, name: "펜", price: 1500, category: "문구" },
    { id: 5, name: "가방", price: 50000, category: "패션" },
];

function ProductList() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    // 검색어와 카테고리로 필터링된 상품 목록을 보여주세요

    return <div>상품 목록</div>;
}`,
          solution_code: `import { useState } from 'react';

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

const products: Product[] = [
    { id: 1, name: "노트북", price: 1200000, category: "전자기기" },
    { id: 2, name: "키보드", price: 80000, category: "전자기기" },
    { id: 3, name: "노트", price: 3000, category: "문구" },
    { id: 4, name: "펜", price: 1500, category: "문구" },
    { id: 5, name: "가방", price: 50000, category: "패션" },
];

function ProductList() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    const categories = ["all", ...new Set(products.map(p => p.category))];

    const filtered = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchCategory = category === "all" || p.category === category;
        return matchSearch && matchCategory;
    });

    return (
        <div>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="검색..." />
            <div>
                {categories.map(c => (
                    <button key={c} onClick={() => setCategory(c)}
                        style={{ fontWeight: category === c ? "bold" : "normal" }}>
                        {c === "all" ? "전체" : c}
                    </button>
                ))}
            </div>
            {filtered.length === 0 ? (
                <p>상품이 없습니다</p>
            ) : (
                <ul>
                    {filtered.map(p => (
                        <li key={p.id}>{p.name} - {p.price.toLocaleString()}원</li>
                    ))}
                </ul>
            )}
        </div>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "filter",
              description: "필터링 로직이 필요합니다",
            },
            {
              input: "",
              expected_pattern: "key=",
              description: "key prop이 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "weather-app-project",
    title: "미니 프로젝트: 날씨 앱",
    lesson_type: "project",
    language: "typescript",
    estimated_minutes: 25,
    xp_reward: 50,
    sort_order: 6,
    difficulty_score: 6,
    module_slug: "react-basics",
    hints: [
      "useState로 도시명, 날씨 데이터, 로딩 상태를 관리하세요",
      "useEffect로 API를 호출하세요",
      "에러 처리를 잊지 마세요",
    ],
    content: {
      title: "미니 프로젝트: 날씨 앱",
      sections: [
        {
          type: "text",
          content: `## 🌤️ React로 날씨 앱 만들기!

지금까지 배운 React 기초를 총동원해서 **날씨 앱**을 만들어보세요!

### 사용할 기술:
- ✅ 함수형 컴포넌트 & Props
- ✅ useState (상태 관리)
- ✅ useEffect (API 호출)
- ✅ 조건부 렌더링 (로딩, 에러)
- ✅ 리스트 렌더링 (예보)`,
        },
        {
          type: "text",
          content: `## 🏗️ 컴포넌트 설계

\`\`\`
WeatherApp
├── SearchBar      (도시 검색)
├── CurrentWeather (현재 날씨)
│   ├── WeatherIcon
│   └── WeatherDetails
└── Forecast       (5일 예보)
    └── ForecastCard (x5)
\`\`\`

각 컴포넌트를 독립적으로 만들고 조합해요!`,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "날씨 앱 구현",
          code: `import React, { useState, useEffect } from 'react';

// 타입 정의
interface WeatherData {
    city: string;
    temperature: number;
    condition: string;
    humidity: number;
    wind: number;
    icon: string;
}

// 가짜 API (실제로는 OpenWeatherMap 등 사용)
async function fetchWeather(city: string): Promise<WeatherData> {
    await new Promise(r => setTimeout(r, 500));
    const conditions = ["맑음 ☀️", "흐림 ☁️", "비 🌧️", "눈 ❄️"];
    return {
        city,
        temperature: Math.round(Math.random() * 30 + 5),
        condition: conditions[Math.floor(Math.random() * conditions.length)],
        humidity: Math.round(Math.random() * 50 + 30),
        wind: Math.round(Math.random() * 20),
        icon: "🌤️"
    };
}

function SearchBar({ onSearch }: { onSearch: (city: string) => void }) {
    const [input, setInput] = useState("");
    return (
        <div style={{ display: 'flex', gap: 8 }}>
            <input value={input} onChange={e => setInput(e.target.value)}
                placeholder="도시 이름 입력" onKeyPress={e => e.key === "Enter" && onSearch(input)} />
            <button onClick={() => onSearch(input)}>검색</button>
        </div>
    );
}

function WeatherCard({ data }: { data: WeatherData }) {
    return (
        <div style={{ padding: 24, borderRadius: 16, background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', textAlign: 'center' }}>
            <h2>{data.city}</h2>
            <p style={{ fontSize: 48 }}>{data.temperature}°C</p>
            <p style={{ fontSize: 24 }}>{data.condition}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 16 }}>
                <span>💧 {data.humidity}%</span>
                <span>💨 {data.wind}m/s</span>
            </div>
        </div>
    );
}

function WeatherApp() {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (city: string) => {
        if (!city.trim()) return;
        setLoading(true);
        setError("");
        try {
            const data = await fetchWeather(city);
            setWeather(data);
        } catch {
            setError("날씨 정보를 가져올 수 없습니다");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: '20px auto', fontFamily: 'sans-serif' }}>
            <h1>🌤️ 날씨 앱</h1>
            <SearchBar onSearch={handleSearch} />
            {loading && <p>로딩 중...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {weather && !loading && <WeatherCard data={weather} />}
        </div>
    );
}

export default WeatherApp;`,
        },
        {
          type: "quiz",
          question: "날씨 앱에서 API 호출은 어떤 Hook에서 하나요?",
          options: ["useState", "useEffect", "useRef", "useMemo"],
          correct: 1,
          explanation:
            "API 호출은 사이드 이펙트이므로 useEffect에서 처리합니다. 또는 이벤트 핸들러에서 직접 호출할 수도 있어요!",
        },
        {
          type: "challenge",
          title: "날씨 앱 확장하기",
          description: "기본 날씨 앱에 5일 예보 기능을 추가하세요.",
          starter_code: `import { useState, useEffect } from 'react';

interface ForecastDay {
    day: string;
    high: number;
    low: number;
    condition: string;
}

function ForecastCard({ forecast }: { forecast: ForecastDay }) {
    // 하루 예보 카드 구현
    return <div></div>;
}

function Forecast({ city }: { city: string }) {
    const [forecasts, setForecasts] = useState<ForecastDay[]>([]);

    // city가 변경되면 5일 예보 데이터 fetch
    // ForecastCard 리스트 렌더링

    return <div></div>;
}`,
          solution_code: `import { useState, useEffect } from 'react';

interface ForecastDay {
    day: string;
    high: number;
    low: number;
    condition: string;
}

function ForecastCard({ forecast }: { forecast: ForecastDay }) {
    return (
        <div style={{ padding: 12, textAlign: 'center', borderRadius: 8, background: '#f1f5f9', minWidth: 80 }}>
            <p style={{ fontWeight: 'bold' }}>{forecast.day}</p>
            <p>{forecast.condition}</p>
            <p>{forecast.high}° / {forecast.low}°</p>
        </div>
    );
}

function Forecast({ city }: { city: string }) {
    const [forecasts, setForecasts] = useState<ForecastDay[]>([]);

    useEffect(() => {
        const days = ["월", "화", "수", "목", "금"];
        const conditions = ["☀️", "⛅", "☁️", "🌧️", "❄️"];
        const data = days.map(day => ({
            day,
            high: Math.round(Math.random() * 15 + 15),
            low: Math.round(Math.random() * 10 + 5),
            condition: conditions[Math.floor(Math.random() * conditions.length)]
        }));
        setForecasts(data);
    }, [city]);

    return (
        <div>
            <h3>5일 예보</h3>
            <div style={{ display: 'flex', gap: 8 }}>
                {forecasts.map((f, i) => <ForecastCard key={i} forecast={f} />)}
            </div>
        </div>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "useEffect",
              description: "useEffect로 데이터를 가져와야 합니다",
            },
            {
              input: "",
              expected_pattern: "map",
              description: "map으로 예보 리스트를 렌더링해야 합니다",
            },
          ],
        },
      ],
    },
  },

  // ================================================================
  // MODULE 3-4: React 실전
  // ================================================================
  {
    slug: "react-router",
    title: "React Router — 페이지 이동",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 1,
    difficulty_score: 6,
    module_slug: "react-practice",
    hints: [
      "BrowserRouter로 앱을 감싸요",
      "Route로 경로와 컴포넌트를 매핑해요",
      "Link로 페이지 간 이동해요",
    ],
    content: {
      title: "React Router — 페이지 이동",
      sections: [
        {
          type: "text",
          content: `## 🗺️ SPA에서 페이지 이동

**SPA**(Single Page Application)는 페이지를 새로 로드하지 않고 컴포넌트만 교체해요!

**React Router**로 URL에 따라 다른 컴포넌트를 보여줍니다:

\`\`\`
/          → Home
/about     → About
/posts     → PostList
/posts/1   → PostDetail
\`\`\``,
        },
        {
          type: "text",
          content: `## 📦 React Router 주요 API

\`\`\`bash
npm install react-router-dom
\`\`\`

| API | 역할 |
|-----|------|
| \`BrowserRouter\` | 라우터 래퍼 |
| \`Routes\` | 라우트 그룹 |
| \`Route\` | 경로 ↔ 컴포넌트 매핑 |
| \`Link\` | 페이지 이동 링크 |
| \`useParams\` | URL 파라미터 가져오기 |
| \`useNavigate\` | 프로그래밍 방식 이동 |`,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "React Router 실습",
          code: `import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

function Navbar() {
    return (
        <nav style={{ display: 'flex', gap: 16, padding: 16, background: '#1e293b', color: 'white' }}>
            <Link to="/" style={{ color: 'white' }}>홈</Link>
            <Link to="/about" style={{ color: 'white' }}>소개</Link>
            <Link to="/posts" style={{ color: 'white' }}>게시글</Link>
        </nav>
    );
}

function Home() {
    return <h1>🏠 홈페이지</h1>;
}

function About() {
    return <h1>📖 소개 페이지</h1>;
}

function PostList() {
    const posts = [
        { id: 1, title: "React 시작하기" },
        { id: 2, title: "TypeScript 배우기" },
        { id: 3, title: "Next.js 입문" },
    ];
    return (
        <div>
            <h1>게시글 목록</h1>
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <Link to={\`/posts/\${post.id}\`}>{post.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function PostDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    return (
        <div>
            <h1>게시글 #{id}</h1>
            <button onClick={() => navigate("/posts")}>목록으로</button>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/posts" element={<PostList />} />
                <Route path="/posts/:id" element={<PostDetail />} />
            </Routes>
        </BrowserRouter>
    );
}`,
        },
        {
          type: "quiz",
          question: "React Router에서 URL 파라미터를 가져오는 Hook은?",
          options: ["useLocation", "useParams", "useRoute", "useQuery"],
          correct: 1,
          explanation:
            "useParams()는 URL의 동적 파라미터(예: /posts/:id에서 id)를 가져오는 Hook입니다!",
        },
        {
          type: "challenge",
          title: "라우터가 있는 미니 앱",
          description:
            "홈, 프로필, 설정 페이지가 있는 미니 앱의 라우터를 구성하세요.",
          starter_code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() { return <h1>홈</h1>; }
function Profile() { return <h1>프로필</h1>; }
function Settings() { return <h1>설정</h1>; }

function App() {
    // BrowserRouter, Routes, Route, Link를 사용해 라우터를 구성하세요
    return <div>라우터를 구성하세요</div>;
}`,
          solution_code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() { return <h1>홈</h1>; }
function Profile() { return <h1>프로필</h1>; }
function Settings() { return <h1>설정</h1>; }

function App() {
    return (
        <BrowserRouter>
            <nav style={{ display: 'flex', gap: 16, padding: 16 }}>
                <Link to="/">홈</Link>
                <Link to="/profile">프로필</Link>
                <Link to="/settings">설정</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
            </Routes>
        </BrowserRouter>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "BrowserRouter",
              description: "BrowserRouter가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "Route",
              description: "Route가 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "state-management",
    title: "상태 관리 전략",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 2,
    difficulty_score: 6,
    module_slug: "react-practice",
    hints: [
      "useContext로 전역 상태를 공유해요",
      "Prop drilling을 피하기 위해 Context를 써요",
      "복잡한 상태는 useReducer로 관리해요",
    ],
    content: {
      title: "상태 관리 전략",
      sections: [
        {
          type: "text",
          content: `## 🏗️ 상태 관리가 필요한 이유

컴포넌트가 많아지면 **상태 전달이 복잡**해져요:

\`\`\`
App (user 상태)
  └── Layout
      └── Sidebar
          └── UserInfo (user가 필요!)
\`\`\`

중간 컴포넌트들이 user를 안 쓰는데도 전달해야 해요 😰
이것을 **Prop Drilling**이라고 해요.

**Context API**로 해결! 🎉`,
        },
        {
          type: "text",
          content: `## 🔧 Context API 사용법

### 3단계:
1. \`createContext()\` — Context 생성
2. \`<Context.Provider>\` — 값 제공
3. \`useContext()\` — 값 사용

### useReducer — 복잡한 상태 로직
\`\`\`typescript
const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: "INCREMENT" });
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "Context + useReducer",
          code: `import React, { createContext, useContext, useReducer } from 'react';

// 타입 정의
interface AppState {
    user: { name: string; level: number } | null;
    theme: "light" | "dark";
}

type Action =
    | { type: "LOGIN"; payload: { name: string } }
    | { type: "LOGOUT" }
    | { type: "TOGGLE_THEME" }
    | { type: "LEVEL_UP" };

// Reducer
function appReducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case "LOGIN":
            return { ...state, user: { name: action.payload.name, level: 1 } };
        case "LOGOUT":
            return { ...state, user: null };
        case "TOGGLE_THEME":
            return { ...state, theme: state.theme === "light" ? "dark" : "light" };
        case "LEVEL_UP":
            if (!state.user) return state;
            return { ...state, user: { ...state.user, level: state.user.level + 1 } };
        default:
            return state;
    }
}

// Context
const AppContext = createContext<{
    state: AppState;
    dispatch: React.Dispatch<Action>;
} | null>(null);

function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error("AppProvider 필요!");
    return context;
}

// Provider
function AppProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, {
        user: null,
        theme: "light"
    });
    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}

// 사용하는 컴포넌트
function Header() {
    const { state, dispatch } = useApp();
    return (
        <header>
            {state.user ? (
                <span>{state.user.name} Lv.{state.user.level}</span>
            ) : (
                <button onClick={() => dispatch({ type: "LOGIN", payload: { name: "코드버스" } })}>
                    로그인
                </button>
            )}
            <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
                {state.theme === "light" ? "🌙" : "☀️"}
            </button>
        </header>
    );
}`,
        },
        {
          type: "quiz",
          question: "Context API가 해결하는 문제는?",
          options: ["성능 최적화", "Prop Drilling", "메모리 누수", "타입 검사"],
          correct: 1,
          explanation:
            "Context API는 중간 컴포넌트를 거치지 않고 깊은 곳의 컴포넌트에 직접 데이터를 전달해 Prop Drilling을 해결합니다!",
        },
        {
          type: "challenge",
          title: "테마 Context 만들기",
          description:
            "다크/라이트 모드를 전환하는 Theme Context를 구현하세요.",
          starter_code: `import { createContext, useContext, useState } from 'react';

// ThemeContext 생성
// ThemeProvider 구현
// useTheme 커스텀 훅 구현
// 테마 토글 버튼이 있는 컴포넌트

function App() {
    // ThemeProvider로 감싸고 테마에 따른 스타일 적용
    return <div>테마 앱</div>;
}`,
          solution_code: `import { createContext, useContext, useState, ReactNode } from 'react';

type Theme = "light" | "dark";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("ThemeProvider needed");
    return ctx;
}

function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>("light");
    const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    return <button onClick={toggleTheme}>{theme === "light" ? "🌙 다크" : "☀️ 라이트"}</button>;
}

function App() {
    return (
        <ThemeProvider>
            <div><ThemeToggle /></div>
        </ThemeProvider>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "createContext",
              description: "Context를 생성해야 합니다",
            },
            {
              input: "",
              expected_pattern: "useContext",
              description: "useContext를 사용해야 합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "react-forms",
    title: "React 폼 다루기",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 3,
    difficulty_score: 6,
    module_slug: "react-practice",
    hints: [
      "Controlled Component로 폼을 관리해요",
      "각 입력 필드의 상태를 useState로 관리해요",
      "onSubmit에서 e.preventDefault()를 잊지 마세요",
    ],
    content: {
      title: "React 폼 다루기",
      sections: [
        {
          type: "text",
          content: `## 📝 Controlled Components

React에서 폼은 **Controlled Component** 패턴을 사용해요:

\`\`\`tsx
const [value, setValue] = useState("");

<input
    value={value}
    onChange={(e) => setValue(e.target.value)}
/>
\`\`\`

React 상태가 **진짜 값(Single Source of Truth)**이 되고, input은 그걸 보여주기만 해요!`,
        },
        {
          type: "text",
          content: `## ✅ 폼 검증 (Validation)

사용자 입력을 검증하는 것이 중요해요:

\`\`\`tsx
const [errors, setErrors] = useState<Record<string, string>>({});

function validate(data: FormData): Record<string, string> {
    const errors: Record<string, string> = {};
    if (!data.email.includes("@")) errors.email = "올바른 이메일을 입력하세요";
    if (data.password.length < 8) errors.password = "8자 이상 입력하세요";
    return errors;
}
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "회원가입 폼 구현",
          code: `import React, { useState } from 'react';

interface FormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface FormErrors {
    [key: string]: string;
}

function SignupForm() {
    const [form, setForm] = useState<FormData>({
        name: "", email: "", password: "", confirmPassword: ""
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        // 입력 시 해당 필드 에러 제거
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const validate = (): FormErrors => {
        const newErrors: FormErrors = {};
        if (!form.name.trim()) newErrors.name = "이름을 입력하세요";
        if (!form.email.includes("@")) newErrors.email = "올바른 이메일을 입력하세요";
        if (form.password.length < 8) newErrors.password = "8자 이상 입력하세요";
        if (form.password !== form.confirmPassword) newErrors.confirmPassword = "비밀번호가 일치하지 않습니다";
        return newErrors;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setSubmitted(true);
        console.log("가입 데이터:", form);
    };

    if (submitted) return <p>✅ 가입 완료! 환영합니다, {form.name}님!</p>;

    return (
        <form onSubmit={handleSubmit}>
            <h2>회원가입</h2>
            <div>
                <label>이름</label>
                <input name="name" value={form.name} onChange={handleChange} />
                {errors.name && <span style={{color: 'red'}}>{errors.name}</span>}
            </div>
            <div>
                <label>이메일</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} />
                {errors.email && <span style={{color: 'red'}}>{errors.email}</span>}
            </div>
            <div>
                <label>비밀번호</label>
                <input name="password" type="password" value={form.password} onChange={handleChange} />
                {errors.password && <span style={{color: 'red'}}>{errors.password}</span>}
            </div>
            <div>
                <label>비밀번호 확인</label>
                <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} />
                {errors.confirmPassword && <span style={{color: 'red'}}>{errors.confirmPassword}</span>}
            </div>
            <button type="submit">가입하기</button>
        </form>
    );
}`,
        },
        {
          type: "quiz",
          question:
            "React의 Controlled Component에서 input의 값은 어디서 관리하나요?",
          options: [
            "DOM에서",
            "React 상태(state)에서",
            "브라우저에서",
            "서버에서",
          ],
          correct: 1,
          explanation:
            "Controlled Component에서 input의 값은 React의 state가 유일한 출처(Single Source of Truth)이며, state 변경을 통해서만 값이 바뀝니다!",
        },
        {
          type: "challenge",
          title: "로그인 폼 with 검증",
          description: "이메일/비밀번호 검증이 포함된 로그인 폼을 구현하세요.",
          starter_code: `import { useState } from 'react';

function LoginForm() {
    // 이메일, 비밀번호 상태
    // 에러 상태
    // 로딩 상태

    // validate 함수
    // handleSubmit 함수

    return (
        <form>
            {/* 이메일 입력 + 에러 표시 */}
            {/* 비밀번호 입력 + 에러 표시 */}
            {/* 로그인 버튼 (로딩 시 비활성화) */}
        </form>
    );
}`,
          solution_code: `import { useState } from 'react';

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{email?: string; password?: string}>({});
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const errs: typeof errors = {};
        if (!email.includes("@")) errs.email = "올바른 이메일을 입력하세요";
        if (password.length < 8) errs.password = "8자 이상 입력하세요";
        return errs;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        setLoading(false);
        alert("로그인 성공!");
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="이메일" />
                {errors.email && <span style={{color:'red'}}>{errors.email}</span>}
            </div>
            <div>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="비밀번호" />
                {errors.password && <span style={{color:'red'}}>{errors.password}</span>}
            </div>
            <button type="submit" disabled={loading}>{loading ? "로딩..." : "로그인"}</button>
        </form>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "preventDefault",
              description: "폼 기본 동작을 막아야 합니다",
            },
            {
              input: "",
              expected_pattern: "validate",
              description: "검증 로직이 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "tailwind-styling",
    title: "Tailwind CSS 입문",
    lesson_type: "code_along",
    language: "typescript",
    estimated_minutes: 15,
    xp_reward: 25,
    sort_order: 4,
    difficulty_score: 5,
    module_slug: "react-practice",
    hints: [
      "Tailwind은 className에 유틸리티 클래스를 조합해요",
      "hover:, md:, dark: 등 접두사로 반응형/상태 스타일을 해요",
      "CSS 파일을 거의 안 써도 돼요",
    ],
    content: {
      title: "Tailwind CSS 입문",
      sections: [
        {
          type: "text",
          content: `## 🎨 Tailwind CSS란?

**Tailwind CSS**는 **유틸리티 클래스**를 조합해서 스타일링하는 CSS 프레임워크예요!

### 기존 CSS
\`\`\`css
.btn { background-color: blue; color: white; padding: 8px 16px; border-radius: 8px; }
\`\`\`

### Tailwind CSS
\`\`\`html
<button class="bg-blue-500 text-white px-4 py-2 rounded-lg">버튼</button>
\`\`\`

CSS 파일 없이 HTML에서 바로 스타일링! ⚡`,
        },
        {
          type: "text",
          content: `## 📋 자주 쓰는 Tailwind 클래스

| 카테고리 | 클래스 | CSS |
|----------|--------|-----|
| 여백 | \`p-4\`, \`m-2\` | padding/margin |
| 크기 | \`w-full\`, \`h-10\` | width/height |
| 배경 | \`bg-blue-500\` | background |
| 글자 | \`text-lg\`, \`font-bold\` | font |
| 둥근 | \`rounded-lg\` | border-radius |
| 그림자 | \`shadow-md\` | box-shadow |
| Flex | \`flex\`, \`gap-4\` | display: flex |
| 반응형 | \`md:text-xl\` | @media |
| 호버 | \`hover:bg-blue-600\` | :hover |`,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "Tailwind + React",
          code: `// Tailwind CSS로 스타일링한 컴포넌트들

function Card({ title, description }: { title: string; description: string }) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    );
}

function Badge({ label, color }: { label: string; color: "green" | "blue" | "red" }) {
    const colors = {
        green: "bg-green-100 text-green-800",
        blue: "bg-blue-100 text-blue-800",
        red: "bg-red-100 text-red-800",
    };
    return (
        <span className={\`inline-block px-3 py-1 rounded-full text-sm font-medium \${colors[color]}\`}>
            {label}
        </span>
    );
}

function Navbar() {
    return (
        <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white">
            <span className="text-xl font-bold">CodeVerse 🚀</span>
            <div className="flex gap-6">
                <a href="#" className="hover:text-blue-400 transition-colors">홈</a>
                <a href="#" className="hover:text-blue-400 transition-colors">강의</a>
                <a href="#" className="hover:text-blue-400 transition-colors">프로필</a>
            </div>
        </nav>
    );
}

function App() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="max-w-4xl mx-auto p-8">
                <h1 className="text-3xl font-bold text-center mb-8">인기 강의</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card title="Python 기초" description="코딩 입문자를 위한 파이썬" />
                    <Card title="웹 개발" description="HTML, CSS, JavaScript" />
                    <Card title="React" description="현대 프론트엔드" />
                </div>
            </main>
        </div>
    );
}`,
        },
        {
          type: "quiz",
          question: "Tailwind CSS에서 반응형 디자인을 위한 접두사는?",
          options: ["@media:", "responsive:", "md:", "screen:"],
          correct: 2,
          explanation:
            "md:, lg:, xl: 등의 접두사로 반응형 스타일을 적용합니다. md:text-xl은 768px 이상에서 text-xl 적용!",
        },
        {
          type: "challenge",
          title: "Tailwind 프로필 카드",
          description: "Tailwind CSS로 예쁜 프로필 카드를 만들어보세요!",
          starter_code: `function ProfileCard({ name, role, avatar }: {
    name: string;
    role: string;
    avatar: string;
}) {
    // Tailwind 클래스를 사용해 프로필 카드를 구현하세요
    // - 카드: 둥근 모서리, 그림자, 흰 배경
    // - 아바타: 원형 이미지
    // - 호버 효과
    return <div>{name}</div>;
}`,
          solution_code: `function ProfileCard({ name, role, avatar }: {
    name: string;
    role: string;
    avatar: string;
}) {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow max-w-xs">
            <img
                src={avatar}
                alt={name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-bold text-gray-900">{name}</h3>
            <p className="text-gray-500 mt-1">{role}</p>
            <button className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                팔로우
            </button>
        </div>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "className",
              description: "Tailwind 클래스가 적용되어야 합니다",
            },
            {
              input: "",
              expected_pattern: "rounded",
              description: "둥근 모서리가 필요합니다",
            },
          ],
        },
      ],
    },
  },
  {
    slug: "blog-frontend-project",
    title: "최종 프로젝트: 블로그 프론트엔드",
    lesson_type: "project",
    language: "typescript",
    estimated_minutes: 30,
    xp_reward: 100,
    sort_order: 5,
    difficulty_score: 7,
    module_slug: "react-practice",
    hints: [
      "컴포넌트를 작은 단위로 나누세요",
      "React Router로 페이지를 구성하세요",
      "Context API로 인증 상태를 관리하세요",
    ],
    content: {
      title: "최종 프로젝트: 블로그 프론트엔드",
      sections: [
        {
          type: "text",
          content: `## 🎯 최종 프로젝트: 블로그 프론트엔드!

지금까지 배운 모든 것을 동원해서 **블로그 프론트엔드**를 만들어보세요!

### 기능 목록:
1. ✅ 글 목록 페이지 (리스트 렌더링)
2. ✅ 글 상세 페이지 (React Router)
3. ✅ 글 작성 페이지 (폼)
4. ✅ 다크 모드 (Context API)
5. ✅ 반응형 디자인 (Tailwind)`,
        },
        {
          type: "text",
          content: `## 🏗️ 프로젝트 구조

\`\`\`
src/
├── components/
│   ├── Layout.tsx       (Navbar + Footer)
│   ├── PostCard.tsx     (글 카드)
│   └── PostForm.tsx     (글 작성 폼)
├── pages/
│   ├── HomePage.tsx     (글 목록)
│   ├── PostPage.tsx     (글 상세)
│   └── WritePage.tsx    (글 작성)
├── context/
│   └── ThemeContext.tsx  (다크모드)
├── types/
│   └── index.ts         (타입 정의)
└── App.tsx              (라우터 설정)
\`\`\``,
        },
        {
          type: "code_example",
          language: "typescript",
          title: "블로그 앱 핵심 코드",
          code: `import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

// 타입
interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
    createdAt: string;
    tags: string[];
}

// 테마 Context
const ThemeContext = createContext<{ dark: boolean; toggle: () => void }>({
    dark: false, toggle: () => {}
});

// 글 카드 컴포넌트
function PostCard({ post }: { post: Post }) {
    return (
        <Link to={\`/posts/\${post.id}\`} className="block">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
                <div className="flex gap-2 mb-2">
                    {post.tags.map(tag => (
                        <span key={tag} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 line-clamp-2">{post.content}</p>
                <div className="mt-4 text-sm text-gray-500">
                    {post.author} · {post.createdAt}
                </div>
            </div>
        </Link>
    );
}

// 홈 페이지
function HomePage({ posts }: { posts: Post[] }) {
    const [search, setSearch] = useState("");
    const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="max-w-4xl mx-auto p-6">
            <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="검색..."
                className="w-full p-3 border rounded-lg mb-6"
            />
            <div className="grid gap-6 md:grid-cols-2">
                {filtered.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
}

// 글 상세 페이지
function PostPage({ posts }: { posts: Post[] }) {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const post = posts.find(p => p.id === Number(id));

    if (!post) return <p className="text-center p-10">글을 찾을 수 없습니다</p>;

    return (
        <article className="max-w-3xl mx-auto p-6">
            <button onClick={() => navigate(-1)} className="text-blue-500 mb-4">← 뒤로</button>
            <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
            <div className="text-gray-500 mb-6">{post.author} · {post.createdAt}</div>
            <div className="prose">{post.content}</div>
        </article>
    );
}

// 앱
function App() {
    const [dark, setDark] = useState(false);
    const [posts] = useState<Post[]>([
        { id: 1, title: "React 시작하기", content: "React는 페이스북이 만든 UI 라이브러리입니다...", author: "코드버스", createdAt: "2024-01-15", tags: ["React", "입문"] },
        { id: 2, title: "TypeScript의 장점", content: "타입 안전성으로 버그를 줄일 수 있습니다...", author: "코드버스", createdAt: "2024-01-20", tags: ["TypeScript"] },
    ]);

    return (
        <ThemeContext.Provider value={{ dark, toggle: () => setDark(!dark) }}>
            <BrowserRouter>
                <div className={dark ? "dark" : ""}>
                    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">
                        <Link to="/" className="text-xl font-bold">📝 Blog</Link>
                        <div className="flex gap-4 items-center">
                            <Link to="/write">글쓰기</Link>
                            <button onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
                        </div>
                    </nav>
                    <Routes>
                        <Route path="/" element={<HomePage posts={posts} />} />
                        <Route path="/posts/:id" element={<PostPage posts={posts} />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </ThemeContext.Provider>
    );
}

export default App;`,
        },
        {
          type: "quiz",
          question: "이 프로젝트에서 사용한 React 기술이 아닌 것은?",
          options: ["React Router", "Context API", "useState", "Redux"],
          correct: 3,
          explanation:
            "이 프로젝트에서는 React Router, Context API, useState/useEffect를 사용했어요. Redux는 별도의 상태 관리 라이브러리입니다!",
        },
        {
          type: "challenge",
          title: "블로그 글 작성 페이지 추가",
          description:
            "제목, 내용, 태그를 입력받아 새 글을 추가하는 WritePage를 구현하세요.",
          starter_code: `import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface WritePageProps {
    onSubmit: (post: { title: string; content: string; tags: string[] }) => void;
}

function WritePage({ onSubmit }: WritePageProps) {
    // 제목, 내용, 태그 입력 폼
    // 검증 (제목 필수, 내용 10자 이상)
    // 제출 시 onSubmit 호출 후 홈으로 이동

    return <div>글 작성 페이지</div>;
}`,
          solution_code: `import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface WritePageProps {
    onSubmit: (post: { title: string; content: string; tags: string[] }) => void;
}

function WritePage({ onSubmit }: WritePageProps) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [tagInput, setTagInput] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const navigate = useNavigate();

    const addTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()]);
            setTagInput("");
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: Record<string, string> = {};
        if (!title.trim()) newErrors.title = "제목을 입력하세요";
        if (content.length < 10) newErrors.content = "10자 이상 입력하세요";
        if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

        onSubmit({ title, content, tags });
        navigate("/");
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">글 작성</h1>
            <div className="mb-4">
                <input value={title} onChange={e => setTitle(e.target.value)}
                    placeholder="제목" className="w-full p-3 border rounded-lg" />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>
            <div className="mb-4">
                <textarea value={content} onChange={e => setContent(e.target.value)}
                    placeholder="내용" rows={10} className="w-full p-3 border rounded-lg" />
                {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
            </div>
            <div className="mb-4 flex gap-2">
                <input value={tagInput} onChange={e => setTagInput(e.target.value)}
                    placeholder="태그" className="p-2 border rounded" onKeyPress={e => e.key === "Enter" && (e.preventDefault(), addTag())} />
                <button type="button" onClick={addTag} className="px-4 py-2 bg-gray-200 rounded">추가</button>
            </div>
            <div className="flex gap-2 mb-4">
                {tags.map(t => (
                    <span key={t} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {t} <button type="button" onClick={() => setTags(tags.filter(x => x !== t))}>×</button>
                    </span>
                ))}
            </div>
            <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600">
                발행하기
            </button>
        </form>
    );
}`,
          test_cases: [
            {
              input: "",
              expected_pattern: "onSubmit",
              description: "폼 제출 처리가 필요합니다",
            },
            {
              input: "",
              expected_pattern: "navigate",
              description: "제출 후 페이지 이동이 필요합니다",
            },
            {
              input: "",
              expected_pattern: "validate|errors",
              description: "입력 검증이 필요합니다",
            },
          ],
        },
      ],
    },
  },
];
