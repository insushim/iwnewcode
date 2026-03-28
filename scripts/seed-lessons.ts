import { SupabaseClient } from "@supabase/supabase-js";

export interface LessonData {
  module_slug: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  lesson_type: string;
  difficulty: string;
  xp_reward: number;
  estimated_minutes: number;
  starter_code?: string;
  solution_code?: string;
  test_code?: string;
  hints: string[];
  sort_order: number;
  is_published: boolean;
  is_premium: boolean;
}

// ============================================================
// Track 1: 씨앗 (seed)
// Module 1: 컴퓨터는 어떻게 생각할까? (how-computers-think)
// ============================================================

const seed_m1_lessons: LessonData[] = [
  {
    module_slug: "how-computers-think",
    title: "컴퓨터의 언어: 0과 1",
    slug: "binary-language",
    description: "컴퓨터가 사용하는 이진수 체계를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 컴퓨터의 언어: 0과 1\n\n컴퓨터는 우리처럼 한국어나 영어를 이해하지 못합니다. 컴퓨터가 이해하는 언어는 오직 **0과 1** 두 가지뿐이에요!\n\n이것을 **이진수(Binary)** 체계라고 합니다. 전기가 흐르면 1, 흐르지 않으면 0이라고 생각하면 됩니다.\n\n마치 방의 전등 스위치처럼요:\n- 스위치 ON = 1\n- 스위치 OFF = 0\n\n이 간단한 원리로 컴퓨터는 글자, 그림, 음악, 영상 등 모든 것을 표현할 수 있습니다!",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 문자 'A'를 숫자로 변환\nprint(ord('A'))  # 65\n\n# 숫자 65를 문자로 변환\nprint(chr(65))  # A\n\n# 65를 이진수로 변환\nprint(bin(65))  # 0b1000001\n\n# 이진수를 십진수로 변환\nprint(int('1000001', 2))  # 65",
          description: "파이썬에서 문자와 숫자, 이진수 사이의 변환을 해봅니다.",
        },
        {
          type: "quiz",
          question: "컴퓨터가 사용하는 숫자 체계는 무엇인가요?",
          options: ["십진수", "이진수", "팔진수", "십육진수"],
          correct: 1,
          explanation:
            "컴퓨터는 0과 1 두 가지 숫자만 사용하는 이진수(Binary) 체계를 사용합니다. 전기 신호의 ON/OFF로 데이터를 표현하기 때문입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 5,
    hints: [
      "전등 스위치를 생각해보세요!",
      "컴퓨터의 모든 데이터는 결국 0과 1로 이루어져 있습니다.",
    ],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "how-computers-think",
    title: "프로그래밍이란?",
    slug: "what-is-programming",
    description: "프로그래밍의 개념을 이해합니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 프로그래밍이란?\n\n프로그래밍은 **컴퓨터에게 일을 시키는 방법**입니다.\n\n요리 레시피를 생각해보세요:\n1. 물을 끓인다\n2. 면을 넣는다\n3. 5분 기다린다\n4. 그릇에 담는다\n\n프로그래밍도 마찬가지입니다. 컴퓨터가 해야 할 일을 **순서대로** 적어주는 것이죠.\n\n이렇게 적은 명령어들의 모음을 **프로그램** 또는 **코드**라고 합니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 컴퓨터에게 인사하기\nprint("안녕하세요!")\nprint("저는 컴퓨터입니다.")\nprint("만나서 반갑습니다!")',
          description:
            "print 명령어로 컴퓨터에게 화면에 글자를 표시하라고 시킬 수 있습니다.",
        },
        {
          type: "quiz",
          question: "프로그래밍은 무엇과 비슷한가요?",
          options: [
            "그림 그리기",
            "요리 레시피 작성",
            "노래 부르기",
            "운동하기",
          ],
          correct: 1,
          explanation:
            "프로그래밍은 요리 레시피처럼 컴퓨터가 해야 할 일을 순서대로 적어주는 것입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 5,
    hints: ["프로그래밍은 컴퓨터에게 명령을 내리는 것입니다."],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "how-computers-think",
    title: "첫 코드 작성하기",
    slug: "first-code",
    description: "print 함수로 첫 코드를 작성합니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 첫 코드 작성하기\n\n드디어 직접 코드를 작성할 시간입니다! 모든 프로그래머의 첫 번째 프로그램은 **"Hello, World!"**를 화면에 출력하는 것입니다.\n\n파이썬에서는 `print()` 함수를 사용합니다:\n\n```python\nprint("Hello, World!")\n```\n\n`print()` 안에 큰따옴표("")로 감싼 텍스트를 넣으면 화면에 그대로 표시됩니다.',
        },
        {
          type: "code_example",
          language: "python",
          code: '# 여러 가지 출력 해보기\nprint("Hello, World!")\nprint("안녕하세요!")\nprint("코드버스에 오신 것을 환영합니다!")\nprint()  # 빈 줄 출력\nprint("프로그래밍은 재미있어요!")',
          description: "print() 함수를 사용하여 다양한 텍스트를 출력해봅니다.",
        },
        {
          type: "challenge",
          description: "print() 함수를 사용하여 자신의 이름을 출력해보세요!",
          starterCode:
            "# 아래에 자신의 이름을 출력하는 코드를 작성하세요\nprint()",
          testCases: [{ input: [], expected: "이름이 출력되어야 합니다" }],
          solution: 'print("홍길동")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code: "# 자신의 이름을 출력해보세요\nprint()",
    solution_code: 'print("홍길동")',
    hints: [
      "print() 괄호 안에 큰따옴표로 이름을 감싸세요.",
      '예: print("홍길동")',
    ],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "how-computers-think",
    title: "변수 — 상자에 이름 붙이기",
    slug: "variables-intro",
    description: "변수의 개념을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 변수 — 상자에 이름 붙이기\n\n**변수(Variable)**는 데이터를 저장하는 상자입니다.\n\n상자에 이름을 붙여두면 나중에 그 이름으로 상자 속 내용물을 꺼내볼 수 있죠!\n\n```python\nname = "코드버스"\nage = 1\n```\n\n- `name`이라는 상자에 "코드버스"를 넣었습니다.\n- `age`라는 상자에 1을 넣었습니다.\n\n변수를 사용하면 같은 값을 여러 번 쓸 때 편리합니다.',
        },
        {
          type: "code_example",
          language: "python",
          code: '# 변수 만들기\nname = "코드버스"\nage = 1\nfavorite_color = "파란색"\n\n# 변수 사용하기\nprint(name)\nprint(age)\nprint(favorite_color)\n\n# 변수 값 변경하기\nage = 2\nprint(age)  # 2',
          description:
            "변수를 만들고, 사용하고, 값을 변경하는 방법을 배웁니다.",
        },
        {
          type: "challenge",
          description: "변수 name에 자신의 이름을 넣고 출력해보세요.",
          starterCode: "name = ___\nprint(name)",
          testCases: [{ input: [], expected: "이름이 출력되어야 합니다" }],
          solution: 'name = "홍길동"\nprint(name)',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code: "name = ___\nprint(name)",
    solution_code: 'name = "홍길동"\nprint(name)',
    hints: [
      "___에 큰따옴표로 감싼 이름을 넣으세요.",
      "문자열은 항상 따옴표로 감싸야 합니다.",
    ],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "how-computers-think",
    title: "숫자와 계산",
    slug: "numbers-and-math",
    description: "파이썬으로 계산하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 숫자와 계산\n\n파이썬은 훌륭한 계산기입니다! 사칙연산을 모두 할 수 있어요.\n\n| 연산자 | 의미 | 예시 |\n|--------|------|------|\n| + | 더하기 | 3 + 2 = 5 |\n| - | 빼기 | 5 - 2 = 3 |\n| * | 곱하기 | 4 * 3 = 12 |\n| / | 나누기 | 10 / 3 = 3.33 |\n| // | 몫 | 10 // 3 = 3 |\n| % | 나머지 | 10 % 3 = 1 |\n| ** | 거듭제곱 | 2 ** 3 = 8 |",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 기본 사칙연산\nprint(10 + 3)   # 13\nprint(10 - 3)   # 7\nprint(10 * 3)   # 30\nprint(10 / 3)   # 3.3333...\n\n# 몫과 나머지\nprint(10 // 3)  # 3\nprint(10 % 3)   # 1\n\n# 거듭제곱\nprint(2 ** 10)  # 1024\n\n# 변수를 이용한 계산\nheight = 175  # cm\nweight = 70   # kg\nbmi = weight / (height / 100) ** 2\nprint(f"BMI: {bmi:.1f}")',
          description:
            "파이썬의 산술 연산자를 사용하여 다양한 계산을 해봅니다.",
        },
        {
          type: "challenge",
          description:
            "키와 몸무게를 변수에 저장하고 BMI를 계산하세요. BMI = 몸무게(kg) / (키(m))^2",
          starterCode:
            'height = 170  # cm\nweight = 65   # kg\n\n# BMI를 계산하세요\nbmi = ___\nprint(f"BMI: {bmi:.1f}")',
          testCases: [{ input: [], expected: "BMI: 22.5" }],
          solution:
            'height = 170\nweight = 65\nbmi = weight / (height / 100) ** 2\nprint(f"BMI: {bmi:.1f}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 20,
    estimated_minutes: 10,
    starter_code:
      'height = 170\nweight = 65\nbmi = ___\nprint(f"BMI: {bmi:.1f}")',
    solution_code:
      'height = 170\nweight = 65\nbmi = weight / (height / 100) ** 2\nprint(f"BMI: {bmi:.1f}")',
    hints: [
      "키를 cm에서 m로 변환하려면 100으로 나누세요.",
      "거듭제곱은 ** 연산자를 사용합니다.",
    ],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 1, Module 2: 첫 프로그래밍 언어 (first-language)
// ============================================================

const seed_m2_lessons: LessonData[] = [
  {
    module_slug: "first-language",
    title: "파이썬 소개",
    slug: "python-intro",
    description: "파이썬이 무엇인지 알아봅니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 파이썬은 어떤 언어일까?\n\n**Python(파이썬)**은 세계에서 가장 인기 있는 프로그래밍 언어 중 하나입니다.\n\n파이썬의 장점:\n- 배우기 쉽다: 영어와 비슷한 문법\n- 할 수 있는 것이 많다: 웹, AI, 데이터 분석, 게임 등\n- 커뮤니티가 크다: 도움을 받기 쉽다\n\n파이썬은 1991년에 귀도 반 로섬(Guido van Rossum)이 만들었습니다.\n이름의 유래는 뱀이 아니라 영국 코미디 그룹 '몬티 파이썬'입니다!",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 파이썬은 간결합니다\nimport this  # 파이썬의 철학(The Zen of Python)\n\n# 다른 언어와 비교\n# Java: System.out.println("Hello");\n# C: printf("Hello\\n");\n# Python:\nprint("Hello")',
          description:
            "파이썬이 다른 언어에 비해 얼마나 간결한지 비교해봅니다.",
        },
        {
          type: "quiz",
          question: "파이썬의 이름은 어디서 유래했나요?",
          options: [
            "뱀 파이썬",
            "몬티 파이썬 코미디 그룹",
            "그리스 신화",
            "발명가의 이름",
          ],
          correct: 1,
          explanation:
            "파이썬의 이름은 영국 코미디 그룹 '몬티 파이썬의 날으는 서커스(Monty Python's Flying Circus)'에서 따왔습니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 5,
    hints: [],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "first-language",
    title: "주석 달기",
    slug: "comments",
    description: "코드에 설명을 다는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 주석 — 코드에 메모 남기기\n\n**주석(Comment)**은 코드에 남기는 메모입니다. 컴퓨터는 주석을 무시하고 사람만 읽습니다.\n\n### 한 줄 주석\n```python\n# 이것은 주석입니다\nprint("Hello")  # 이것도 주석!\n```\n\n### 여러 줄 주석\n```python\n"""\n이것은\n여러 줄\n주석입니다\n"""\n```\n\n주석은 왜 필요할까요?\n- 코드의 목적을 설명\n- 나중에 다시 볼 때 이해하기 쉽게\n- 다른 사람과 협업할 때 의사소통',
        },
        {
          type: "code_example",
          language: "python",
          code: '# 사용자 이름 저장\nname = "코드버스"\n\n# 인사말 출력\nprint(f"안녕하세요, {name}님!")  # f-string 사용\n\n"""\n아래 코드는 아직 개발 중이므로\n실행하지 않습니다.\n"""\n# print("미완성 기능")',
          description: "주석을 활용하여 코드를 설명하는 예시입니다.",
        },
        {
          type: "quiz",
          question: "파이썬에서 한 줄 주석을 시작하는 기호는?",
          options: ["//", "#", "/*", "--"],
          correct: 1,
          explanation:
            "파이썬에서 한 줄 주석은 # 기호로 시작합니다. //는 JavaScript/Java에서 사용합니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 5,
    hints: [],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "first-language",
    title: "입력 받기",
    slug: "user-input",
    description: "사용자로부터 입력을 받는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 입력 받기\n\n`input()` 함수를 사용하면 사용자로부터 키보드 입력을 받을 수 있습니다.\n\n```python\nname = input("이름을 입력하세요: ")\nprint(f"안녕하세요, {name}님!")\n```\n\n주의: `input()`은 항상 **문자열(str)**로 입력을 받습니다. 숫자를 받으려면 변환이 필요합니다.\n\n```python\nage = int(input("나이를 입력하세요: "))\n```',
        },
        {
          type: "code_example",
          language: "python",
          code: '# 이름 입력받기\nname = input("이름을 입력하세요: ")\nprint(f"반갑습니다, {name}님!")\n\n# 숫자 입력받기\nage = int(input("나이를 입력하세요: "))\nprint(f"{name}님은 {age}살입니다.")\n\n# 계산하기\nbirth_year = 2026 - age\nprint(f"태어난 해: {birth_year}년")',
          description: "input() 함수로 사용자 입력을 받고 활용하는 예시입니다.",
        },
        {
          type: "challenge",
          description: "사용자의 이름과 좋아하는 음식을 입력받아 출력하세요.",
          starterCode:
            'name = input("이름: ")\nfood = input("좋아하는 음식: ")\nprint(___)',
          testCases: [
            {
              input: ["홍길동", "피자"],
              expected: "홍길동님이 좋아하는 음식은 피자입니다.",
            },
          ],
          solution:
            'name = input("이름: ")\nfood = input("좋아하는 음식: ")\nprint(f"{name}님이 좋아하는 음식은 {food}입니다.")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      'name = input("이름: ")\nfood = input("좋아하는 음식: ")\nprint(___)',
    solution_code:
      'name = input("이름: ")\nfood = input("좋아하는 음식: ")\nprint(f"{name}님이 좋아하는 음식은 {food}입니다.")',
    hints: ["f-string을 사용하면 변수를 문자열 안에 넣을 수 있습니다."],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "first-language",
    title: "문자열 다루기",
    slug: "strings-basics",
    description: "문자열의 기본 조작법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 문자열 다루기\n\n**문자열(String)**은 글자들의 모음입니다. 따옴표로 감싸서 만듭니다.\n\n```python\ngreeting = \"안녕하세요\"\nname = '코드버스'\n```\n\n### 유용한 문자열 기능\n- `len()` : 길이\n- `.upper()` / `.lower()` : 대소문자\n- `+` : 문자열 연결\n- `*` : 문자열 반복\n- `[n]` : n번째 글자 (0부터 시작)",
        },
        {
          type: "code_example",
          language: "python",
          code: 'text = "Hello, Python!"\n\n# 길이\nprint(len(text))  # 14\n\n# 대소문자 변환\nprint(text.upper())  # HELLO, PYTHON!\nprint(text.lower())  # hello, python!\n\n# 연결과 반복\nprint("Ha" * 3)  # HaHaHa\nprint("Hello" + " " + "World")  # Hello World\n\n# 인덱싱\nprint(text[0])   # H\nprint(text[-1])  # !\n\n# 슬라이싱\nprint(text[0:5])  # Hello',
          description: "문자열의 다양한 조작 방법을 보여줍니다.",
        },
        {
          type: "quiz",
          question: "text = 'Python'일 때, text[0]의 값은?",
          options: ["P", "y", "t", "1"],
          correct: 0,
          explanation:
            "파이썬의 인덱스는 0부터 시작합니다. text[0]은 첫 번째 글자 'P'입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "first-language",
    title: "자료형 이해하기",
    slug: "data-types",
    description: "파이썬의 기본 자료형을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 자료형(Data Types)\n\n파이썬에는 여러 종류의 데이터가 있습니다:\n\n| 자료형 | 예시 | 설명 |\n|--------|------|------|\n| int | 42 | 정수 |\n| float | 3.14 | 소수 |\n| str | "hello" | 문자열 |\n| bool | True/False | 참/거짓 |\n\n`type()` 함수로 자료형을 확인할 수 있습니다.',
        },
        {
          type: "code_example",
          language: "python",
          code: "# 자료형 확인하기\nprint(type(42))       # <class 'int'>\nprint(type(3.14))     # <class 'float'>\nprint(type(\"hello\"))  # <class 'str'>\nprint(type(True))     # <class 'bool'>\n\n# 형 변환\nnum_str = \"123\"\nnum = int(num_str)     # 문자열 → 정수\nprint(num + 1)         # 124\n\npi = float(\"3.14\")     # 문자열 → 소수\nprint(pi)              # 3.14\n\nresult = str(42)       # 정수 → 문자열\nprint(\"답: \" + result)  # 답: 42",
          description: "파이썬의 기본 자료형과 형 변환 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "사용자로부터 두 숫자를 입력받아 합을 출력하세요. (input은 문자열을 반환한다는 것을 기억하세요!)",
          starterCode:
            'a = input("첫 번째 숫자: ")\nb = input("두 번째 숫자: ")\n# 합을 계산하여 출력하세요\nresult = ___\nprint(f"합: {result}")',
          testCases: [{ input: ["3", "5"], expected: "합: 8" }],
          solution:
            'a = input("첫 번째 숫자: ")\nb = input("두 번째 숫자: ")\nresult = int(a) + int(b)\nprint(f"합: {result}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      'a = input("첫 번째 숫자: ")\nb = input("두 번째 숫자: ")\nresult = ___\nprint(f"합: {result}")',
    solution_code:
      'a = input("첫 번째 숫자: ")\nb = input("두 번째 숫자: ")\nresult = int(a) + int(b)\nprint(f"합: {result}")',
    hints: [
      "input()은 문자열을 반환합니다.",
      "int()로 문자열을 정수로 변환하세요.",
    ],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 1, Module 3: 데이터 다루기 (handling-data)
// ============================================================

const seed_m3_lessons: LessonData[] = [
  {
    module_slug: "handling-data",
    title: "불리언과 비교 연산",
    slug: "booleans-comparison",
    description: "참과 거짓, 비교 연산을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 불리언(Boolean)과 비교 연산\n\n**불리언(bool)**은 **참(True)** 또는 **거짓(False)** 두 가지 값만 가집니다.\n\n비교 연산자를 사용하면 불리언 값을 얻을 수 있습니다:\n\n| 연산자 | 의미 | 예시 |\n|--------|------|------|\n| == | 같다 | 3 == 3 → True |\n| != | 다르다 | 3 != 5 → True |\n| > | 크다 | 5 > 3 → True |\n| < | 작다 | 3 < 5 → True |\n| >= | 크거나 같다 | 5 >= 5 → True |\n| <= | 작거나 같다 | 3 <= 5 → True |",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 비교 연산\nprint(10 > 5)    # True\nprint(3 == 4)    # False\nprint(7 != 7)    # False\nprint(10 >= 10)  # True\n\n# 변수와 비교\nage = 20\nis_adult = age >= 18\nprint(is_adult)  # True\n\n# 문자열 비교\nprint("apple" == "apple")  # True\nprint("a" < "b")  # True (알파벳 순서)',
          description: "비교 연산자를 사용하여 값을 비교합니다.",
        },
        {
          type: "quiz",
          question: "10 >= 10의 결과는?",
          options: ["True", "False", "10", "에러"],
          correct: 0,
          explanation:
            ">= 는 '크거나 같다'입니다. 10은 10과 같으므로 True입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 5,
    hints: [],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "handling-data",
    title: "논리 연산자",
    slug: "logical-operators",
    description: "and, or, not 논리 연산자를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 논리 연산자\n\n여러 조건을 조합할 때 **논리 연산자**를 사용합니다.\n\n| 연산자 | 의미 | 설명 |\n|--------|------|------|\n| and | 그리고 | 둘 다 True여야 True |\n| or | 또는 | 하나만 True여도 True |\n| not | 아님 | True↔False 반전 |\n\n예시: 놀이공원에 타려면 키 120cm **이상**이고(and) 나이 7세 **이상**이어야 합니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: 'age = 10\nheight = 130\n\n# and: 둘 다 만족해야\ncan_ride = age >= 7 and height >= 120\nprint(f"놀이기구 탑승 가능: {can_ride}")  # True\n\n# or: 하나만 만족하면\nhas_ticket = True\nhas_pass = False\ncan_enter = has_ticket or has_pass\nprint(f"입장 가능: {can_enter}")  # True\n\n# not: 반전\nis_raining = False\ngo_outside = not is_raining\nprint(f"외출: {go_outside}")  # True',
          description: "논리 연산자를 활용한 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "나이(age)와 학생 여부(is_student)로 할인 가능 여부를 판단하세요. 65세 이상이거나 학생이면 할인됩니다.",
          starterCode:
            'age = 20\nis_student = True\n\n# 할인 가능 여부를 계산하세요\ncan_discount = ___\nprint(f"할인 가능: {can_discount}")',
          testCases: [{ input: [], expected: "할인 가능: True" }],
          solution:
            'age = 20\nis_student = True\ncan_discount = age >= 65 or is_student\nprint(f"할인 가능: {can_discount}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 8,
    starter_code:
      'age = 20\nis_student = True\ncan_discount = ___\nprint(f"할인 가능: {can_discount}")',
    solution_code:
      'age = 20\nis_student = True\ncan_discount = age >= 65 or is_student\nprint(f"할인 가능: {can_discount}")',
    hints: ["'이거나'는 or 연산자를 사용합니다."],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "handling-data",
    title: "문자열 포매팅",
    slug: "string-formatting",
    description: "문자열 안에 변수를 넣는 다양한 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 문자열 포매팅\n\n변수를 문자열 안에 넣는 방법은 여러 가지가 있습니다.\n\n### 1. f-string (추천!)\n```python\nname = "코드버스"\nprint(f"안녕, {name}!")\n```\n\n### 2. .format()\n```python\nprint("안녕, {}!".format(name))\n```\n\n### 3. % 연산자\n```python\nprint("안녕, %s!" % name)\n```\n\nf-string이 가장 읽기 쉽고 편리합니다!',
        },
        {
          type: "code_example",
          language: "python",
          code: 'name = "홍길동"\nage = 25\nscore = 95.5\n\n# f-string으로 다양한 포매팅\nprint(f"이름: {name}")\nprint(f"나이: {age}세")\nprint(f"점수: {score:.1f}점")\nprint(f"내년 나이: {age + 1}세")\n\n# 정렬\nprint(f"{\'왼쪽\':<10}|")\nprint(f"{\'오른쪽\':>10}|")\nprint(f"{\'가운데\':^10}|")\n\n# 숫자 포맷\nbig_number = 1000000\nprint(f"{big_number:,}"  )  # 1,000,000',
          description: "f-string의 다양한 포매팅 기능을 보여줍니다.",
        },
        {
          type: "quiz",
          question: "f-string에서 변수를 넣을 때 사용하는 기호는?",
          options: ["()", "[]", "{}", "<>"],
          correct: 2,
          explanation:
            'f-string에서는 중괄호 {}를 사용하여 변수를 넣습니다. 예: f"{name}"',
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "handling-data",
    title: "리스트 맛보기",
    slug: "list-preview",
    description: "리스트의 기초를 살짝 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 리스트 — 여러 데이터를 한꺼번에!\n\n**리스트(List)**는 여러 개의 데이터를 순서대로 저장하는 자료형입니다.\n\n대괄호 `[]`로 만들고, 쉼표로 구분합니다.\n\n```python\nfruits = ["사과", "바나나", "포도"]\nnumbers = [1, 2, 3, 4, 5]\nmixed = ["hello", 42, True]\n```',
        },
        {
          type: "code_example",
          language: "python",
          code: "fruits = [\"사과\", \"바나나\", \"포도\", \"딸기\"]\n\n# 길이\nprint(len(fruits))  # 4\n\n# 인덱싱\nprint(fruits[0])   # 사과\nprint(fruits[-1])  # 딸기\n\n# 추가\nfruits.append(\"수박\")\nprint(fruits)  # ['사과', '바나나', '포도', '딸기', '수박']\n\n# 삭제\nfruits.remove(\"바나나\")\nprint(fruits)  # ['사과', '포도', '딸기', '수박']\n\n# 포함 여부\nprint(\"사과\" in fruits)  # True",
          description: "리스트의 기본적인 사용법을 보여줍니다.",
        },
        {
          type: "challenge",
          description:
            "좋아하는 영화 3개를 리스트로 만들고, 하나를 더 추가한 후 전체를 출력하세요.",
          starterCode: "movies = [___]\nmovies.append(___)\nprint(movies)",
          testCases: [{ input: [], expected: "영화 4개가 들어있는 리스트" }],
          solution:
            'movies = ["어벤져스", "인터스텔라", "기생충"]\nmovies.append("라라랜드")\nprint(movies)',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code: "movies = [___]\nmovies.append(___)\nprint(movies)",
    solution_code:
      'movies = ["어벤져스", "인터스텔라", "기생충"]\nmovies.append("라라랜드")\nprint(movies)',
    hints: [
      "리스트는 대괄호 []로 만듭니다.",
      "append()로 항목을 추가할 수 있습니다.",
    ],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "handling-data",
    title: "딕셔너리 맛보기",
    slug: "dict-preview",
    description: "딕셔너리의 기초를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 딕셔너리 — 이름표가 달린 서랍장\n\n**딕셔너리(Dictionary)**는 **키(key)**와 **값(value)**의 쌍으로 데이터를 저장합니다.\n\n중괄호 `{}`로 만듭니다.\n\n```python\nstudent = {\n    "이름": "홍길동",\n    "나이": 20,\n    "전공": "컴퓨터공학"\n}\n```\n\n리스트는 순서(번호)로 찾지만, 딕셔너리는 **이름(키)**으로 찾습니다.',
        },
        {
          type: "code_example",
          language: "python",
          code: 'student = {\n    "이름": "홍길동",\n    "나이": 20,\n    "점수": 95\n}\n\n# 값 가져오기\nprint(student["이름"])  # 홍길동\n\n# 값 변경\nstudent["점수"] = 100\nprint(student["점수"])  # 100\n\n# 새 키-값 추가\nstudent["학년"] = 2\nprint(student)\n\n# 모든 키/값 확인\nprint(student.keys())\nprint(student.values())',
          description: "딕셔너리의 기본적인 사용법을 보여줍니다.",
        },
        {
          type: "quiz",
          question: "딕셔너리를 만드는 기호는?",
          options: ["[]", "()", "{}", "<>"],
          correct: 2,
          explanation:
            "딕셔너리는 중괄호 {}로 만듭니다. 리스트는 [], 튜플은 ()를 사용합니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 1, Module 4: 선택과 반복 (selection-and-loops)
// ============================================================

const seed_m4_lessons: LessonData[] = [
  {
    module_slug: "selection-and-loops",
    title: "if 조건문",
    slug: "if-statement",
    description: "조건에 따라 다른 코드를 실행하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## if 조건문\n\n**조건문**은 특정 조건이 참일 때만 코드를 실행합니다.\n\n```python\nif 조건:\n    실행할 코드\n```\n\n파이썬에서는 **들여쓰기(인덴트)**가 매우 중요합니다! 보통 스페이스 4칸을 사용합니다.\n\n```python\nage = 20\nif age >= 18:\n    print("성인입니다")\n```',
        },
        {
          type: "code_example",
          language: "python",
          code: 'temperature = 35\n\nif temperature >= 30:\n    print("더워요! 시원한 음료를 마시세요.")\n    print("에어컨을 켜세요!")\n\nprint("오늘의 온도:", temperature, "도")',
          description: "if 조건문의 기본 사용법입니다.",
        },
        {
          type: "challenge",
          description: "점수(score)가 60점 이상이면 '합격'을 출력하세요.",
          starterCode: "score = 75\n\n# 조건문을 작성하세요\n___",
          testCases: [{ input: [], expected: "합격" }],
          solution: 'score = 75\n\nif score >= 60:\n    print("합격")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code: "score = 75\n\n# 조건문을 작성하세요",
    solution_code: 'score = 75\n\nif score >= 60:\n    print("합격")',
    hints: [
      "if 키워드 뒤에 조건을 적고 콜론(:)을 붙이세요.",
      "다음 줄은 반드시 들여쓰기를 해야 합니다.",
    ],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "selection-and-loops",
    title: "if-elif-else",
    slug: "if-elif-else",
    description: "여러 조건을 처리하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## if-elif-else\n\n조건이 여러 개일 때는 `elif`와 `else`를 사용합니다.\n\n```python\nif 조건1:\n    # 조건1이 참일 때\nelif 조건2:\n    # 조건2가 참일 때\nelse:\n    # 모든 조건이 거짓일 때\n```\n\n`elif`는 'else if'의 줄임말입니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: 'score = 85\n\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelif score >= 70:\n    grade = "C"\nelif score >= 60:\n    grade = "D"\nelse:\n    grade = "F"\n\nprint(f"점수: {score}, 학점: {grade}")',
          description: "점수에 따라 학점을 부여하는 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "온도(temp)에 따라 날씨 메시지를 출력하세요. 30 이상: '더워요', 20-29: '쾌적해요', 10-19: '선선해요', 10 미만: '추워요'",
          starterCode: "temp = 25\n\n# 조건문을 작성하세요\n___",
          testCases: [{ input: [], expected: "쾌적해요" }],
          solution:
            'temp = 25\n\nif temp >= 30:\n    print("더워요")\nelif temp >= 20:\n    print("쾌적해요")\nelif temp >= 10:\n    print("선선해요")\nelse:\n    print("추워요")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code: "temp = 25\n\n# 조건문을 작성하세요",
    solution_code:
      'temp = 25\n\nif temp >= 30:\n    print("더워요")\nelif temp >= 20:\n    print("쾌적해요")\nelif temp >= 10:\n    print("선선해요")\nelse:\n    print("추워요")',
    hints: [
      "큰 범위부터 확인하세요.",
      "elif는 앞의 조건이 거짓일 때만 확인됩니다.",
    ],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "selection-and-loops",
    title: "for 반복문",
    slug: "for-loop",
    description: "반복 실행하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## for 반복문\n\n**반복문**은 같은 코드를 여러 번 실행합니다.\n\n```python\nfor 변수 in 반복대상:\n    반복할 코드\n```\n\n`range(n)`을 사용하면 0부터 n-1까지 반복합니다.\n\n```python\nfor i in range(5):\n    print(i)  # 0, 1, 2, 3, 4\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# range로 반복\nfor i in range(5):\n    print(f"{i+1}번째 반복")\n\n# 리스트 반복\nfruits = ["사과", "바나나", "포도"]\nfor fruit in fruits:\n    print(f"과일: {fruit}")\n\n# range 응용\nfor i in range(1, 10, 2):  # 1부터 9까지 2씩 증가\n    print(i)  # 1, 3, 5, 7, 9\n\n# 구구단\ndan = 3\nfor i in range(1, 10):\n    print(f"{dan} x {i} = {dan * i}")',
          description: "for 반복문의 다양한 사용법입니다.",
        },
        {
          type: "challenge",
          description: "1부터 10까지의 합을 구하세요.",
          starterCode:
            'total = 0\nfor i in range(___):\n    total += i\nprint(f"합: {total}")',
          testCases: [{ input: [], expected: "합: 55" }],
          solution:
            'total = 0\nfor i in range(1, 11):\n    total += i\nprint(f"합: {total}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 20,
    estimated_minutes: 12,
    starter_code:
      'total = 0\nfor i in range(___):\n    total += i\nprint(f"합: {total}")',
    solution_code:
      'total = 0\nfor i in range(1, 11):\n    total += i\nprint(f"합: {total}")',
    hints: [
      "range(1, 11)은 1부터 10까지를 의미합니다.",
      "+= 는 누적 더하기입니다.",
    ],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "selection-and-loops",
    title: "while 반복문",
    slug: "while-loop",
    description: "조건이 참인 동안 반복하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## while 반복문\n\n`while`은 **조건이 참인 동안** 계속 반복합니다.\n\n```python\nwhile 조건:\n    반복할 코드\n```\n\n주의: 조건이 항상 참이면 무한 루프에 빠집니다! `break`로 탈출할 수 있습니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 카운트다운\ncount = 5\nwhile count > 0:\n    print(count)\n    count -= 1\nprint("발사!")\n\n# break 사용\nwhile True:\n    answer = input("종료하려면 \'q\' 입력: ")\n    if answer == \'q\':\n        break\n    print(f"입력: {answer}")\n\n# continue 사용\nfor i in range(10):\n    if i % 2 == 0:  # 짝수면 건너뛰기\n        continue\n    print(i)  # 홀수만 출력',
          description: "while 반복문, break, continue 예시입니다.",
        },
        {
          type: "quiz",
          question: "무한 루프를 탈출하는 키워드는?",
          options: ["exit", "stop", "break", "end"],
          correct: 2,
          explanation:
            "break 키워드를 사용하면 반복문을 즉시 탈출할 수 있습니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "selection-and-loops",
    title: "반복문 실전 연습",
    slug: "loop-practice",
    description: "반복문을 활용한 실전 문제를 풀어봅니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 반복문 실전 연습\n\n배운 조건문과 반복문을 활용하여 실제 문제를 풀어봅시다!\n\n반복문과 조건문을 조합하면 복잡한 문제도 해결할 수 있습니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 별 피라미드 그리기\nfor i in range(1, 6):\n    print("*" * i)\n# *\n# **\n# ***\n# ****\n# *****\n\n# 짝수만 모으기\neven_numbers = []\nfor i in range(1, 21):\n    if i % 2 == 0:\n        even_numbers.append(i)\nprint(even_numbers)  # [2, 4, 6, ..., 20]\n\n# FizzBuzz\nfor i in range(1, 16):\n    if i % 15 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)',
          description: "조건문과 반복문을 조합한 다양한 예시입니다.",
        },
        {
          type: "challenge",
          description: "1부터 100까지의 숫자 중 3의 배수의 합을 구하세요.",
          starterCode:
            'total = 0\nfor i in range(1, 101):\n    # 3의 배수인지 확인하고 합에 더하세요\n    ___\nprint(f"3의 배수의 합: {total}")',
          testCases: [{ input: [], expected: "3의 배수의 합: 1683" }],
          solution:
            'total = 0\nfor i in range(1, 101):\n    if i % 3 == 0:\n        total += i\nprint(f"3의 배수의 합: {total}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 25,
    estimated_minutes: 15,
    starter_code:
      'total = 0\nfor i in range(1, 101):\n    ___\nprint(f"3의 배수의 합: {total}")',
    solution_code:
      'total = 0\nfor i in range(1, 101):\n    if i % 3 == 0:\n        total += i\nprint(f"3의 배수의 합: {total}")',
    hints: [
      "% 연산자로 나머지를 구할 수 있습니다.",
      "3의 배수는 3으로 나눈 나머지가 0입니다.",
    ],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 2: 새싹 (sprout)
// Module 1: 함수의 세계 (world-of-functions)
// ============================================================

const sprout_m1_lessons: LessonData[] = [
  {
    module_slug: "world-of-functions",
    title: "함수란 무엇인가?",
    slug: "what-is-function",
    description: "함수의 개념과 필요성을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 함수란 무엇인가?\n\n**함수(Function)**는 특정 작업을 수행하는 코드 묶음입니다.\n\n왜 함수가 필요할까요?\n- **재사용**: 같은 코드를 반복 작성하지 않아도 됩니다\n- **정리**: 코드를 기능별로 깔끔하게 정리할 수 있습니다\n- **유지보수**: 한 곳만 수정하면 모든 곳에 적용됩니다\n\n```python\ndef 함수이름(매개변수):\n    실행할 코드\n    return 결과\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 함수 정의\ndef greet(name):\n    return f"안녕하세요, {name}님!"\n\n# 함수 호출\nmessage = greet("코드버스")\nprint(message)  # 안녕하세요, 코드버스님!\n\n# 여러 번 재사용\nprint(greet("홍길동"))\nprint(greet("김철수"))\nprint(greet("이영희"))',
          description: "함수를 정의하고 호출하는 기본 예시입니다.",
        },
        {
          type: "quiz",
          question: "함수를 정의할 때 사용하는 키워드는?",
          options: ["func", "function", "def", "define"],
          correct: 2,
          explanation: "파이썬에서 함수를 정의할 때는 def 키워드를 사용합니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "world-of-functions",
    title: "매개변수와 반환값",
    slug: "params-and-return",
    description: "함수의 입력과 출력을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 매개변수와 반환값\n\n- **매개변수(Parameter)**: 함수가 받는 입력값\n- **반환값(Return)**: 함수가 내보내는 결과값\n\n함수는 0개 이상의 매개변수를 가질 수 있습니다.\n\n```python\ndef add(a, b):     # a, b가 매개변수\n    return a + b    # a + b가 반환값\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 매개변수 없는 함수\ndef say_hello():\n    return "안녕하세요!"\n\n# 매개변수 1개\ndef square(n):\n    return n ** 2\n\n# 매개변수 여러 개\ndef add(a, b):\n    return a + b\n\n# 기본값이 있는 매개변수\ndef power(base, exp=2):\n    return base ** exp\n\nprint(say_hello())       # 안녕하세요!\nprint(square(5))         # 25\nprint(add(3, 7))         # 10\nprint(power(3))          # 9 (기본값 2 사용)\nprint(power(2, 10))      # 1024',
          description: "다양한 매개변수 사용법과 반환값 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "두 수를 받아서 큰 수를 반환하는 함수 max_of_two를 작성하세요.",
          starterCode:
            "def max_of_two(a, b):\n    ___\n\nprint(max_of_two(10, 20))  # 20\nprint(max_of_two(7, 3))    # 7",
          testCases: [
            { input: [10, 20], expected: 20 },
            { input: [7, 3], expected: 7 },
          ],
          solution:
            "def max_of_two(a, b):\n    if a > b:\n        return a\n    return b",
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      "def max_of_two(a, b):\n    ___\n\nprint(max_of_two(10, 20))\nprint(max_of_two(7, 3))",
    solution_code:
      "def max_of_two(a, b):\n    if a > b:\n        return a\n    return b",
    hints: ["if 조건문을 사용하세요.", "더 큰 값을 return 하면 됩니다."],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "world-of-functions",
    title: "지역 변수와 전역 변수",
    slug: "scope",
    description: "변수의 범위(스코프)를 이해합니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 지역 변수와 전역 변수\n\n- **전역 변수**: 함수 바깥에서 선언, 어디서든 접근 가능\n- **지역 변수**: 함수 안에서 선언, 함수 안에서만 사용 가능\n\n함수 안에서 만든 변수는 함수가 끝나면 사라집니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 전역 변수\nname = "전역"\n\ndef my_function():\n    # 지역 변수\n    name = "지역"\n    age = 20\n    print(f"함수 안: {name}, {age}")\n\nmy_function()  # 함수 안: 지역, 20\nprint(f"함수 밖: {name}")  # 함수 밖: 전역\n# print(age)  # 에러! age는 지역 변수',
          description: "전역 변수와 지역 변수의 차이를 보여줍니다.",
        },
        {
          type: "quiz",
          question: "함수 안에서 만든 변수를 함수 밖에서 사용할 수 있나요?",
          options: [
            "항상 가능",
            "불가능 (지역 변수)",
            "global 키워드 없으면 불가능",
            "return으로만 가능",
          ],
          correct: 1,
          explanation:
            "함수 안에서 선언된 지역 변수는 함수 밖에서 접근할 수 없습니다. 함수 밖에서 사용하려면 return으로 반환해야 합니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "world-of-functions",
    title: "람다 함수",
    slug: "lambda",
    description: "한 줄 함수인 람다를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 람다(Lambda) 함수\n\n**람다 함수**는 이름 없는 한 줄짜리 간단한 함수입니다.\n\n```python\n# 일반 함수\ndef add(a, b):\n    return a + b\n\n# 람다 함수\nadd = lambda a, b: a + b\n```\n\n간단한 연산에 유용하지만, 복잡한 로직에는 일반 함수를 사용하세요.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 기본 람다\nsquare = lambda x: x ** 2\nprint(square(5))  # 25\n\n# 정렬에 활용\nstudents = [("홍길동", 85), ("김철수", 92), ("이영희", 78)]\nstudents.sort(key=lambda x: x[1])  # 점수로 정렬\nprint(students)\n\n# filter와 함께\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nevens = list(filter(lambda x: x % 2 == 0, numbers))\nprint(evens)  # [2, 4, 6, 8, 10]\n\n# map과 함께\nsquared = list(map(lambda x: x**2, numbers))\nprint(squared)  # [1, 4, 9, 16, ...]',
          description: "람다 함수의 다양한 활용법입니다.",
        },
        {
          type: "challenge",
          description:
            "리스트의 모든 요소를 2배로 만드는 람다 함수를 사용하세요.",
          starterCode:
            "numbers = [1, 2, 3, 4, 5]\ndoubled = list(map(___, numbers))\nprint(doubled)",
          testCases: [{ input: [], expected: "[2, 4, 6, 8, 10]" }],
          solution:
            "numbers = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda x: x * 2, numbers))\nprint(doubled)",
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "medium",
    xp_reward: 20,
    estimated_minutes: 10,
    starter_code:
      "numbers = [1, 2, 3, 4, 5]\ndoubled = list(map(___, numbers))\nprint(doubled)",
    solution_code:
      "numbers = [1, 2, 3, 4, 5]\ndoubled = list(map(lambda x: x * 2, numbers))\nprint(doubled)",
    hints: ["lambda x: x * 2 형태로 작성하세요."],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "world-of-functions",
    title: "재귀 함수",
    slug: "recursion",
    description: "자기 자신을 호출하는 함수를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 재귀 함수\n\n**재귀 함수**는 자기 자신을 호출하는 함수입니다.\n\n러시아 인형(마트료시카)처럼 안에 또 같은 것이 들어있는 구조입니다.\n\n재귀 함수에는 반드시 **종료 조건(Base Case)**이 필요합니다. 없으면 무한 호출!",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 팩토리얼: n! = n * (n-1) * ... * 1\ndef factorial(n):\n    if n <= 1:     # 종료 조건\n        return 1\n    return n * factorial(n - 1)  # 재귀 호출\n\nprint(factorial(5))  # 120 (5*4*3*2*1)\n\n# 카운트다운\ndef countdown(n):\n    if n <= 0:\n        print("발사!")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)  # 3, 2, 1, 발사!',
          description: "팩토리얼과 카운트다운 재귀 함수 예시입니다.",
        },
        {
          type: "quiz",
          question: "재귀 함수에 반드시 필요한 것은?",
          options: [
            "while 루프",
            "종료 조건(Base Case)",
            "전역 변수",
            "클래스",
          ],
          correct: 1,
          explanation:
            "재귀 함수에는 반드시 종료 조건(Base Case)이 필요합니다. 없으면 무한히 자기 자신을 호출하여 에러가 발생합니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "medium",
    xp_reward: 15,
    estimated_minutes: 10,
    hints: [],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 2, Module 2: 리스트와 딕셔너리 (lists-and-dicts)
// ============================================================

const sprout_m2_lessons: LessonData[] = [
  {
    module_slug: "lists-and-dicts",
    title: "리스트 심화",
    slug: "list-advanced",
    description: "리스트의 다양한 메서드를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 리스트 심화\n\n리스트는 파이썬에서 가장 많이 사용하는 자료구조입니다.\n\n### 주요 메서드\n- `append(x)` : 끝에 추가\n- `insert(i, x)` : 위치 i에 삽입\n- `remove(x)` : 값으로 삭제\n- `pop(i)` : 인덱스로 삭제\n- `sort()` : 정렬\n- `reverse()` : 뒤집기\n- `index(x)` : 위치 찾기\n- `count(x)` : 개수 세기",
        },
        {
          type: "code_example",
          language: "python",
          code: "nums = [3, 1, 4, 1, 5, 9, 2, 6]\n\n# 정렬\nnums.sort()\nprint(nums)  # [1, 1, 2, 3, 4, 5, 6, 9]\n\n# 뒤집기\nnums.reverse()\nprint(nums)  # [9, 6, 5, 4, 3, 2, 1, 1]\n\n# 슬라이싱\nprint(nums[2:5])   # [5, 4, 3]\nprint(nums[::2])   # [9, 5, 3, 1] (2칸 간격)\nprint(nums[::-1])  # 뒤집기\n\n# 리스트 컴프리헨션\nsquares = [x**2 for x in range(1, 6)]\nprint(squares)  # [1, 4, 9, 16, 25]",
          description: "리스트의 고급 기능들입니다.",
        },
        {
          type: "challenge",
          description:
            "리스트 컴프리헨션으로 1~20 중 짝수만 담은 리스트를 만드세요.",
          starterCode: "evens = [___]\nprint(evens)",
          testCases: [
            { input: [], expected: "[2, 4, 6, 8, 10, 12, 14, 16, 18, 20]" },
          ],
          solution:
            "evens = [x for x in range(1, 21) if x % 2 == 0]\nprint(evens)",
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code: "evens = [___]\nprint(evens)",
    solution_code:
      "evens = [x for x in range(1, 21) if x % 2 == 0]\nprint(evens)",
    hints: ["리스트 컴프리헨션: [표현식 for 변수 in 범위 if 조건]"],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "lists-and-dicts",
    title: "딕셔너리 심화",
    slug: "dict-advanced",
    description: "딕셔너리의 다양한 활용법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 딕셔너리 심화\n\n### 주요 메서드\n- `get(key, default)` : 안전하게 값 가져오기\n- `keys()` : 모든 키\n- `values()` : 모든 값\n- `items()` : 키-값 쌍\n- `update({})` : 업데이트\n- `pop(key)` : 삭제 후 반환",
        },
        {
          type: "code_example",
          language: "python",
          code: 'scores = {"국어": 90, "수학": 85, "영어": 92}\n\n# 순회\nfor subject, score in scores.items():\n    print(f"{subject}: {score}점")\n\n# 안전한 접근\nscience = scores.get("과학", 0)  # 없으면 0\nprint(f"과학: {science}")\n\n# 딕셔너리 컴프리헨션\nsquare_dict = {x: x**2 for x in range(1, 6)}\nprint(square_dict)  # {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}\n\n# 중첩 딕셔너리\nstudent = {\n    "이름": "홍길동",\n    "점수": {"국어": 90, "수학": 85}\n}\nprint(student["점수"]["국어"])  # 90',
          description: "딕셔너리의 고급 기능들입니다.",
        },
        {
          type: "challenge",
          description: "학생들의 점수 딕셔너리에서 평균을 구하세요.",
          starterCode:
            'scores = {"국어": 90, "수학": 85, "영어": 92, "과학": 88}\navg = ___\nprint(f"평균: {avg:.1f}")',
          testCases: [{ input: [], expected: "평균: 88.8" }],
          solution:
            'scores = {"국어": 90, "수학": 85, "영어": 92, "과학": 88}\navg = sum(scores.values()) / len(scores)\nprint(f"평균: {avg:.1f}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      'scores = {"국어": 90, "수학": 85, "영어": 92, "과학": 88}\navg = ___\nprint(f"평균: {avg:.1f}")',
    solution_code:
      'scores = {"국어": 90, "수학": 85, "영어": 92, "과학": 88}\navg = sum(scores.values()) / len(scores)\nprint(f"평균: {avg:.1f}")',
    hints: [
      "values()로 모든 값을 가져오고, sum()으로 합산, len()으로 개수를 구하세요.",
    ],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "lists-and-dicts",
    title: "튜플과 셋",
    slug: "tuple-and-set",
    description: "튜플과 셋 자료구조를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 튜플(Tuple)과 셋(Set)\n\n### 튜플\n- 리스트와 비슷하지만 **변경 불가(immutable)**\n- 소괄호 `()`로 생성\n- 변경되면 안 되는 데이터에 사용\n\n### 셋\n- **중복 없는** 데이터 모음\n- 중괄호 `{}`로 생성 (딕셔너리와 다름!)\n- 순서가 없음",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 튜플\ncoords = (3, 5)\ncolors = ("빨강", "파랑", "초록")\nprint(coords[0])  # 3\n# coords[0] = 10  # 에러! 수정 불가\n\n# 언패킹\nx, y = coords\nprint(f"x={x}, y={y}")\n\n# 셋\nfruits = {"사과", "바나나", "사과", "포도"}\nprint(fruits)  # {\'사과\', \'바나나\', \'포도\'} (중복 제거)\n\n# 셋 연산\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(a & b)  # {3, 4} (교집합)\nprint(a | b)  # {1, 2, 3, 4, 5, 6} (합집합)\nprint(a - b)  # {1, 2} (차집합)',
          description: "튜플과 셋의 기본 사용법입니다.",
        },
        {
          type: "quiz",
          question: "리스트에서 중복을 제거하는 가장 간단한 방법은?",
          options: [
            "for문으로 제거",
            "set()으로 변환",
            "remove() 사용",
            "filter() 사용",
          ],
          correct: 1,
          explanation:
            "set()으로 변환하면 자동으로 중복이 제거됩니다. list(set([1,1,2,3])) → [1,2,3]",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "lists-and-dicts",
    title: "리스트 컴프리헨션",
    slug: "list-comprehension",
    description: "리스트를 간결하게 만드는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 리스트 컴프리헨션\n\n**리스트 컴프리헨션**은 리스트를 한 줄로 간결하게 만드는 방법입니다.\n\n```python\n# 기본 형태\n[표현식 for 변수 in 반복대상]\n\n# 조건 포함\n[표현식 for 변수 in 반복대상 if 조건]\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 기본\nsquares = [x**2 for x in range(1, 11)]\nprint(squares)  # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]\n\n# 조건 포함\neven_squares = [x**2 for x in range(1, 11) if x % 2 == 0]\nprint(even_squares)  # [4, 16, 36, 64, 100]\n\n# 문자열 처리\nwords = [\"hello\", \"world\", \"python\"]\nupper_words = [w.upper() for w in words]\nprint(upper_words)  # ['HELLO', 'WORLD', 'PYTHON']\n\n# 중첩\nmatrix = [[i*j for j in range(1, 4)] for i in range(1, 4)]\nprint(matrix)  # [[1,2,3],[2,4,6],[3,6,9]]",
          description: "리스트 컴프리헨션의 다양한 패턴입니다.",
        },
        {
          type: "challenge",
          description:
            "문자열 리스트에서 길이가 3 이상인 것만 대문자로 변환하세요.",
          starterCode:
            'words = ["hi", "hello", "ok", "python", "go"]\nresult = [___]\nprint(result)',
          testCases: [{ input: [], expected: "['HELLO', 'PYTHON']" }],
          solution:
            'words = ["hi", "hello", "ok", "python", "go"]\nresult = [w.upper() for w in words if len(w) >= 3]\nprint(result)',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "medium",
    xp_reward: 20,
    estimated_minutes: 10,
    starter_code:
      'words = ["hi", "hello", "ok", "python", "go"]\nresult = [___]\nprint(result)',
    solution_code:
      'words = ["hi", "hello", "ok", "python", "go"]\nresult = [w.upper() for w in words if len(w) >= 3]\nprint(result)',
    hints: ["[표현식 for 변수 in 리스트 if 조건] 형태를 사용하세요."],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "lists-and-dicts",
    title: "데이터 구조 실전",
    slug: "data-structure-practice",
    description: "리스트와 딕셔너리를 활용한 실전 문제를 풀어봅니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 데이터 구조 실전 연습\n\n리스트와 딕셔너리를 조합하면 복잡한 데이터를 효과적으로 관리할 수 있습니다.\n\n실제 프로그래밍에서는 이런 조합을 매우 자주 사용합니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 학생 관리 시스템\nstudents = [\n    {"이름": "홍길동", "점수": [85, 92, 78]},\n    {"이름": "김철수", "점수": [90, 88, 95]},\n    {"이름": "이영희", "점수": [78, 85, 90]},\n]\n\n# 각 학생의 평균 계산\nfor student in students:\n    avg = sum(student["점수"]) / len(student["점수"])\n    print(f"{student[\'이름\']}: 평균 {avg:.1f}점")\n\n# 최고 평균 학생 찾기\nbest = max(students, key=lambda s: sum(s["점수"])/len(s["점수"]))\nprint(f"최고 성적: {best[\'이름\']}")',
          description: "리스트와 딕셔너리를 조합한 실전 예시입니다.",
        },
        {
          type: "challenge",
          description: "단어 빈도수를 세는 프로그램을 작성하세요.",
          starterCode:
            'text = "사과 바나나 사과 포도 바나나 사과"\nwords = text.split()\n\n# 각 단어의 등장 횟수를 딕셔너리로 만드세요\ncounts = {}\n___\n\nprint(counts)',
          testCases: [
            { input: [], expected: "{'사과': 3, '바나나': 2, '포도': 1}" },
          ],
          solution:
            'text = "사과 바나나 사과 포도 바나나 사과"\nwords = text.split()\n\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\n\nprint(counts)',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "medium",
    xp_reward: 25,
    estimated_minutes: 15,
    starter_code:
      'text = "사과 바나나 사과 포도 바나나 사과"\nwords = text.split()\ncounts = {}\n___\nprint(counts)',
    solution_code:
      'text = "사과 바나나 사과 포도 바나나 사과"\nwords = text.split()\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts)',
    hints: [
      "dict.get(key, 기본값)을 활용하세요.",
      "없는 키는 기본값 0을 사용합니다.",
    ],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 2, Module 3: 파일 입출력 (file-io)
// ============================================================

const sprout_m3_lessons: LessonData[] = [
  {
    module_slug: "file-io",
    title: "파일 읽기",
    slug: "file-read",
    description: "텍스트 파일을 읽는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 파일 읽기\n\n파이썬으로 파일을 읽으려면 `open()` 함수를 사용합니다.\n\n```python\nwith open('파일명', 'r', encoding='utf-8') as f:\n    content = f.read()\n```\n\n`with` 문을 사용하면 파일이 자동으로 닫힙니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 전체 읽기\nwith open('data.txt', 'r', encoding='utf-8') as f:\n    content = f.read()\n    print(content)\n\n# 줄 단위로 읽기\nwith open('data.txt', 'r', encoding='utf-8') as f:\n    for line in f:\n        print(line.strip())\n\n# 리스트로 읽기\nwith open('data.txt', 'r', encoding='utf-8') as f:\n    lines = f.readlines()\n    print(f\"총 {len(lines)}줄\")",
          description: "파일을 읽는 다양한 방법입니다.",
        },
        {
          type: "quiz",
          question: "파일을 자동으로 닫아주는 구문은?",
          options: ["try-except", "with-as", "for-in", "if-else"],
          correct: 1,
          explanation:
            "with 문을 사용하면 블록이 끝날 때 파일이 자동으로 닫힙니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "file-io",
    title: "파일 쓰기",
    slug: "file-write",
    description: "텍스트 파일에 쓰는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 파일 쓰기\n\n파일에 쓸 때는 모드를 `'w'`(쓰기) 또는 `'a'`(추가)로 지정합니다.\n\n- `'w'` : 파일을 새로 만듦 (기존 내용 삭제!)\n- `'a'` : 기존 파일 끝에 추가\n- `'r'` : 읽기 전용 (기본값)",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 파일 쓰기 (새로 생성)\nwith open('output.txt', 'w', encoding='utf-8') as f:\n    f.write(\"첫 번째 줄\\n\")\n    f.write(\"두 번째 줄\\n\")\n\n# 파일에 추가\nwith open('output.txt', 'a', encoding='utf-8') as f:\n    f.write(\"추가된 줄\\n\")\n\n# 리스트를 파일에 쓰기\nlines = [\"사과\", \"바나나\", \"포도\"]\nwith open('fruits.txt', 'w', encoding='utf-8') as f:\n    for line in lines:\n        f.write(line + \"\\n\")",
          description: "파일에 데이터를 쓰는 다양한 방법입니다.",
        },
        {
          type: "challenge",
          description: "구구단 3단을 파일에 저장하세요.",
          starterCode:
            "with open('gugudan.txt', 'w', encoding='utf-8') as f:\n    for i in range(1, 10):\n        ___",
          testCases: [{ input: [], expected: "gugudan.txt에 3단 저장" }],
          solution:
            "with open('gugudan.txt', 'w', encoding='utf-8') as f:\n    for i in range(1, 10):\n        f.write(f\"3 x {i} = {3 * i}\\n\")",
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      "with open('gugudan.txt', 'w', encoding='utf-8') as f:\n    for i in range(1, 10):\n        ___",
    solution_code:
      "with open('gugudan.txt', 'w', encoding='utf-8') as f:\n    for i in range(1, 10):\n        f.write(f\"3 x {i} = {3 * i}\\n\")",
    hints: ["f.write()로 한 줄씩 씁니다.", "줄바꿈은 \\n을 사용합니다."],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "file-io",
    title: "CSV 파일 다루기",
    slug: "csv-files",
    description: "CSV 파일을 읽고 쓰는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## CSV 파일\n\n**CSV(Comma-Separated Values)**는 쉼표로 구분된 데이터 파일입니다.\n\n엑셀과 호환되어 데이터를 주고받을 때 많이 사용합니다.\n\n파이썬의 `csv` 모듈을 사용하면 쉽게 다룰 수 있습니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: "import csv\n\n# CSV 쓰기\nwith open('students.csv', 'w', newline='', encoding='utf-8') as f:\n    writer = csv.writer(f)\n    writer.writerow(['이름', '나이', '점수'])\n    writer.writerow(['홍길동', 20, 85])\n    writer.writerow(['김철수', 22, 92])\n\n# CSV 읽기\nwith open('students.csv', 'r', encoding='utf-8') as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row)\n\n# DictReader로 읽기\nwith open('students.csv', 'r', encoding='utf-8') as f:\n    reader = csv.DictReader(f)\n    for row in reader:\n        print(f\"{row['이름']}: {row['점수']}점\")",
          description: "CSV 파일을 읽고 쓰는 방법입니다.",
        },
        {
          type: "quiz",
          question: "CSV에서 C는 무엇의 약자인가요?",
          options: ["Code", "Comma", "Column", "Character"],
          correct: 1,
          explanation:
            "CSV는 Comma-Separated Values의 약자로, 쉼표(Comma)로 구분된 값이라는 뜻입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 10,
    hints: [],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "file-io",
    title: "JSON 파일 다루기",
    slug: "json-files",
    description: "JSON 파일을 읽고 쓰는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## JSON 파일\n\n**JSON(JavaScript Object Notation)**은 데이터를 교환하는 표준 형식입니다.\n\n웹 API에서 가장 많이 사용됩니다. 파이썬의 딕셔너리와 매우 비슷합니다!",
        },
        {
          type: "code_example",
          language: "python",
          code: "import json\n\n# 딕셔너리 → JSON 파일 저장\ndata = {\n    \"이름\": \"홍길동\",\n    \"나이\": 20,\n    \"취미\": [\"코딩\", \"독서\", \"게임\"]\n}\n\nwith open('data.json', 'w', encoding='utf-8') as f:\n    json.dump(data, f, ensure_ascii=False, indent=2)\n\n# JSON 파일 → 딕셔너리 읽기\nwith open('data.json', 'r', encoding='utf-8') as f:\n    loaded = json.load(f)\n    print(loaded[\"이름\"])  # 홍길동\n    print(loaded[\"취미\"])  # ['코딩', '독서', '게임']",
          description: "JSON 파일을 읽고 쓰는 방법입니다.",
        },
        {
          type: "challenge",
          description: "학생 목록을 JSON 파일로 저장하세요.",
          starterCode:
            'import json\n\nstudents = [\n    {"이름": "홍길동", "점수": 85},\n    {"이름": "김철수", "점수": 92}\n]\n\n# JSON 파일로 저장하세요\n___',
          testCases: [{ input: [], expected: "students.json 파일 생성" }],
          solution:
            'import json\n\nstudents = [\n    {"이름": "홍길동", "점수": 85},\n    {"이름": "김철수", "점수": 92}\n]\n\nwith open(\'students.json\', \'w\', encoding=\'utf-8\') as f:\n    json.dump(students, f, ensure_ascii=False, indent=2)',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      'import json\n\nstudents = [\n    {"이름": "홍길동", "점수": 85},\n    {"이름": "김철수", "점수": 92}\n]\n\n___',
    solution_code:
      'import json\n\nstudents = [\n    {"이름": "홍길동", "점수": 85},\n    {"이름": "김철수", "점수": 92}\n]\n\nwith open(\'students.json\', \'w\', encoding=\'utf-8\') as f:\n    json.dump(students, f, ensure_ascii=False, indent=2)',
    hints: [
      "json.dump(데이터, 파일객체)로 저장합니다.",
      "ensure_ascii=False로 한글이 깨지지 않게 합니다.",
    ],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "file-io",
    title: "경로와 파일 관리",
    slug: "path-management",
    description: "파일 경로를 다루는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 경로와 파일 관리\n\n`os`와 `pathlib` 모듈로 파일과 폴더를 관리합니다.\n\n`pathlib`이 더 현대적이고 편리합니다!",
        },
        {
          type: "code_example",
          language: "python",
          code: 'from pathlib import Path\nimport os\n\n# 현재 디렉토리\nprint(Path.cwd())\n\n# 경로 조합\ndata_dir = Path("data")\nfile_path = data_dir / "output.txt"\nprint(file_path)  # data/output.txt\n\n# 폴더 생성\ndata_dir.mkdir(exist_ok=True)\n\n# 파일 존재 확인\nif file_path.exists():\n    print("파일이 존재합니다")\nelse:\n    print("파일이 없습니다")\n\n# 확장자 확인\nprint(file_path.suffix)  # .txt\nprint(file_path.stem)    # output\n\n# 디렉토리 내 파일 목록\nfor f in Path(".").glob("*.py"):\n    print(f)',
          description: "pathlib를 사용한 파일 경로 관리입니다.",
        },
        {
          type: "quiz",
          question: "pathlib에서 경로를 조합할 때 사용하는 연산자는?",
          options: ["+", "/", "\\\\", "."],
          correct: 1,
          explanation:
            "pathlib에서는 / 연산자를 사용하여 경로를 조합합니다. 예: Path('data') / 'file.txt'",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 2, Module 4: 에러와 디버깅 (errors-and-debugging)
// ============================================================

const sprout_m4_lessons: LessonData[] = [
  {
    module_slug: "errors-and-debugging",
    title: "에러의 종류",
    slug: "error-types",
    description: "파이썬에서 발생하는 다양한 에러를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 에러의 종류\n\n프로그래밍에서 에러는 자연스러운 것입니다! 에러를 두려워하지 마세요.\n\n### 주요 에러 유형\n- **SyntaxError**: 문법 오류\n- **NameError**: 정의되지 않은 변수\n- **TypeError**: 잘못된 타입 연산\n- **IndexError**: 잘못된 인덱스\n- **KeyError**: 딕셔너리에 없는 키\n- **ZeroDivisionError**: 0으로 나누기\n- **FileNotFoundError**: 파일 없음",
        },
        {
          type: "code_example",
          language: "python",
          code: '# SyntaxError\n# print("hello"  # 괄호 빼먹음\n\n# NameError\n# print(undefined_variable)\n\n# TypeError\n# result = "3" + 5  # 문자열 + 숫자\n\n# IndexError\nmy_list = [1, 2, 3]\n# print(my_list[10])  # 인덱스 초과\n\n# KeyError\nmy_dict = {"name": "홍길동"}\n# print(my_dict["age"])  # 없는 키\n\n# ZeroDivisionError\n# result = 10 / 0  # 0으로 나누기',
          description: "파이썬에서 발생하는 다양한 에러 유형입니다.",
        },
        {
          type: "quiz",
          question: 'print("hello" 에서 발생하는 에러는?',
          options: ["NameError", "SyntaxError", "TypeError", "ValueError"],
          correct: 1,
          explanation:
            "괄호를 닫지 않아서 SyntaxError(문법 오류)가 발생합니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "errors-and-debugging",
    title: "try-except 예외 처리",
    slug: "try-except",
    description: "에러를 처리하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## try-except 예외 처리\n\n**예외 처리(Exception Handling)**는 에러가 발생해도 프로그램이 멈추지 않게 합니다.\n\n```python\ntry:\n    위험한 코드\nexcept 에러종류:\n    에러 발생 시 실행할 코드\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 기본 try-except\ntry:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("0으로 나눌 수 없습니다!")\n\n# 여러 예외 처리\ntry:\n    num = int(input("숫자 입력: "))\n    result = 100 / num\n    print(f"결과: {result}")\nexcept ValueError:\n    print("숫자를 입력해주세요!")\nexcept ZeroDivisionError:\n    print("0은 입력할 수 없습니다!")\nfinally:\n    print("프로그램 종료")\n\n# else 블록\ntry:\n    num = int("42")\nexcept ValueError:\n    print("변환 실패")\nelse:\n    print(f"변환 성공: {num}")  # 에러 없을 때만 실행',
          description: "try-except의 다양한 사용법입니다.",
        },
        {
          type: "challenge",
          description:
            "사용자 입력을 안전하게 정수로 변환하는 함수를 작성하세요. 변환 실패 시 0을 반환합니다.",
          starterCode:
            'def safe_int(value):\n    ___\n\nprint(safe_int("42"))    # 42\nprint(safe_int("hello")) # 0\nprint(safe_int("3.14"))  # 0',
          testCases: [
            { input: ["42"], expected: 42 },
            { input: ["hello"], expected: 0 },
          ],
          solution:
            "def safe_int(value):\n    try:\n        return int(value)\n    except (ValueError, TypeError):\n        return 0",
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 10,
    starter_code:
      'def safe_int(value):\n    ___\n\nprint(safe_int("42"))\nprint(safe_int("hello"))\nprint(safe_int("3.14"))',
    solution_code:
      "def safe_int(value):\n    try:\n        return int(value)\n    except (ValueError, TypeError):\n        return 0",
    hints: [
      "try-except로 int() 변환을 감싸세요.",
      "ValueError가 발생하면 0을 반환합니다.",
    ],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "errors-and-debugging",
    title: "디버깅 기법",
    slug: "debugging-techniques",
    description: "버그를 찾고 수정하는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 디버깅 기법\n\n**디버깅(Debugging)**은 코드에서 버그를 찾아 수정하는 과정입니다.\n\n### 기본 디버깅 방법\n1. **print 디버깅**: 변수 값을 출력하여 확인\n2. **에러 메시지 읽기**: 에러가 알려주는 정보 활용\n3. **이진 탐색 디버깅**: 코드의 절반씩 주석 처리\n4. **고무 오리 디버깅**: 다른 사람(또는 오리)에게 설명하기",
        },
        {
          type: "code_example",
          language: "python",
          code: '# print 디버깅\ndef calculate_average(numbers):\n    print(f"입력: {numbers}")  # 디버깅용 출력\n    total = sum(numbers)\n    print(f"합계: {total}")    # 디버깅용 출력\n    count = len(numbers)\n    print(f"개수: {count}")    # 디버깅용 출력\n    average = total / count\n    print(f"평균: {average}")  # 디버깅용 출력\n    return average\n\n# 에러 메시지 읽기 예시\ntry:\n    result = calculate_average([])\nexcept ZeroDivisionError as e:\n    print(f"에러 발생: {e}")\n    print("빈 리스트가 전달되었습니다!")',
          description: "print를 사용한 디버깅 예시입니다.",
        },
        {
          type: "quiz",
          question: "버그(Bug)라는 용어의 유래는?",
          options: [
            "프로그램의 오류를 뜻하는 약어",
            "실제 벌레가 컴퓨터에 들어간 사건",
            "프로그래머의 은어",
            "버그 바니에서 유래",
          ],
          correct: 1,
          explanation:
            "1947년 하버드 대학교의 Mark II 컴퓨터에서 실제 나방이 릴레이에 끼어 오류가 발생한 사건에서 유래했습니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 8,
    hints: [],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "errors-and-debugging",
    title: "커스텀 예외",
    slug: "custom-exceptions",
    description: "자신만의 예외를 만드는 방법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 커스텀 예외\n\n파이썬의 기본 예외 외에 자신만의 예외를 만들 수 있습니다.\n\n`Exception` 클래스를 상속하여 만듭니다.\n\n```python\nclass MyError(Exception):\n    pass\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 커스텀 예외 정의\nclass InvalidAgeError(Exception):\n    def __init__(self, age):\n        self.age = age\n        super().__init__(f"유효하지 않은 나이: {age}")\n\n# 사용\ndef set_age(age):\n    if age < 0 or age > 150:\n        raise InvalidAgeError(age)\n    return age\n\ntry:\n    set_age(200)\nexcept InvalidAgeError as e:\n    print(f"에러: {e}")  # 에러: 유효하지 않은 나이: 200',
          description: "커스텀 예외를 만들고 사용하는 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "비밀번호가 8자 미만이면 PasswordTooShortError를 발생시키는 함수를 작성하세요.",
          starterCode:
            'class PasswordTooShortError(Exception):\n    pass\n\ndef validate_password(password):\n    ___\n\ntry:\n    validate_password("abc")\nexcept PasswordTooShortError as e:\n    print(f"에러: {e}")',
          testCases: [
            { input: ["abc"], expected: "PasswordTooShortError 발생" },
          ],
          solution:
            'class PasswordTooShortError(Exception):\n    def __init__(self, length):\n        super().__init__(f"비밀번호가 너무 짧습니다 ({length}자). 8자 이상 필요합니다.")\n\ndef validate_password(password):\n    if len(password) < 8:\n        raise PasswordTooShortError(len(password))\n    return True\n\ntry:\n    validate_password("abc")\nexcept PasswordTooShortError as e:\n    print(f"에러: {e}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "medium",
    xp_reward: 20,
    estimated_minutes: 12,
    starter_code:
      "class PasswordTooShortError(Exception):\n    pass\n\ndef validate_password(password):\n    ___",
    solution_code:
      'class PasswordTooShortError(Exception):\n    def __init__(self, length):\n        super().__init__(f"비밀번호가 너무 짧습니다 ({length}자). 8자 이상 필요합니다.")\n\ndef validate_password(password):\n    if len(password) < 8:\n        raise PasswordTooShortError(len(password))\n    return True',
    hints: [
      "raise 키워드로 예외를 발생시킵니다.",
      "len()으로 문자열 길이를 확인하세요.",
    ],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "errors-and-debugging",
    title: "로깅과 assert",
    slug: "logging-assert",
    description: "전문적인 디버깅 도구를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 로깅(Logging)과 Assert\n\n### logging 모듈\nprint 대신 `logging`을 사용하면 로그 수준을 관리할 수 있습니다.\n\n### assert 문\n조건이 거짓이면 AssertionError를 발생시킵니다. 테스트에 유용합니다.\n\n```python\nassert 조건, "에러 메시지"\n```',
        },
        {
          type: "code_example",
          language: "python",
          code: 'import logging\n\n# 로깅 설정\nlogging.basicConfig(level=logging.DEBUG)\n\ndef divide(a, b):\n    logging.debug(f"divide({a}, {b}) 호출")\n    if b == 0:\n        logging.error("0으로 나누기 시도!")\n        return None\n    result = a / b\n    logging.info(f"결과: {result}")\n    return result\n\ndivide(10, 3)\ndivide(10, 0)\n\n# assert 사용\ndef calculate_area(width, height):\n    assert width > 0, "너비는 양수여야 합니다"\n    assert height > 0, "높이는 양수여야 합니다"\n    return width * height\n\nprint(calculate_area(5, 3))  # 15\n# calculate_area(-1, 3)  # AssertionError!',
          description: "logging과 assert를 사용한 디버깅입니다.",
        },
        {
          type: "quiz",
          question: "assert 문은 언제 에러를 발생시키나요?",
          options: [
            "조건이 True일 때",
            "조건이 False일 때",
            "항상",
            "import 실패 시",
          ],
          correct: 1,
          explanation:
            "assert는 조건이 False일 때 AssertionError를 발생시킵니다. 조건이 True이면 아무 일도 일어나지 않습니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "medium",
    xp_reward: 15,
    estimated_minutes: 10,
    hints: [],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// ============================================================
// Track 3-6: 나무, 산, 정상, 우주 (abbreviated but complete)
// Each module gets 5 lessons
// ============================================================

// Track 3, Module 1: 객체지향 프로그래밍 (oop-basics)
const tree_m1_lessons: LessonData[] = [
  {
    module_slug: "oop-basics",
    title: "클래스와 객체",
    slug: "class-and-object",
    description: "클래스와 객체의 개념을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 클래스와 객체\n\n**클래스(Class)**는 객체를 만들기 위한 **설계도**입니다.\n**객체(Object)**는 설계도로 만든 **실제 물건**입니다.\n\n예: '자동차 설계도'가 클래스, '내 자동차'가 객체\n\n```python\nclass Car:\n    def __init__(self, brand, color):\n        self.brand = brand\n        self.color = color\n\nmy_car = Car(\"현대\", \"빨강\")\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: 'class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self.breed = breed\n    \n    def bark(self):\n        return f"{self.name}: 멍멍!"\n    \n    def info(self):\n        return f"{self.breed}종 {self.name}"\n\n# 객체 생성\ndog1 = Dog("바둑이", "진돗개")\ndog2 = Dog("초코", "푸들")\n\nprint(dog1.bark())  # 바둑이: 멍멍!\nprint(dog2.info())  # 푸들종 초코',
          description: "클래스를 정의하고 객체를 만드는 예시입니다.",
        },
        {
          type: "quiz",
          question: "__init__ 메서드의 역할은?",
          options: [
            "객체를 삭제",
            "객체를 초기화",
            "클래스를 상속",
            "메서드를 호출",
          ],
          correct: 1,
          explanation:
            "__init__은 객체가 생성될 때 자동으로 호출되는 초기화 메서드입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "easy",
    xp_reward: 10,
    estimated_minutes: 10,
    hints: [],
    sort_order: 1,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "oop-basics",
    title: "속성과 메서드",
    slug: "attributes-methods",
    description: "객체의 속성과 메서드를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 속성과 메서드\n\n- **속성(Attribute)**: 객체가 가진 데이터 (변수)\n- **메서드(Method)**: 객체가 할 수 있는 동작 (함수)\n\n`self`는 '자기 자신'을 의미합니다. 모든 메서드의 첫 번째 매개변수입니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    \n    def deposit(self, amount):\n        self.balance += amount\n        return f"{amount}원 입금. 잔액: {self.balance}원"\n    \n    def withdraw(self, amount):\n        if amount > self.balance:\n            return "잔액이 부족합니다!"\n        self.balance -= amount\n        return f"{amount}원 출금. 잔액: {self.balance}원"\n\naccount = BankAccount("홍길동", 10000)\nprint(account.deposit(5000))\nprint(account.withdraw(3000))\nprint(account.withdraw(20000))',
          description: "은행 계좌 클래스 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "학생 클래스를 만들어 이름, 점수 리스트를 저장하고, 평균을 계산하는 메서드를 작성하세요.",
          starterCode:
            'class Student:\n    def __init__(self, name, scores):\n        ___\n    \n    def average(self):\n        ___\n\ns = Student("홍길동", [85, 92, 78])\nprint(f"{s.name}: 평균 {s.average():.1f}")',
          testCases: [{ input: [], expected: "홍길동: 평균 85.0" }],
          solution:
            'class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    \n    def average(self):\n        return sum(self.scores) / len(self.scores)\n\ns = Student("홍길동", [85, 92, 78])\nprint(f"{s.name}: 평균 {s.average():.1f}")',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "easy",
    xp_reward: 15,
    estimated_minutes: 12,
    starter_code:
      "class Student:\n    def __init__(self, name, scores):\n        ___\n    \n    def average(self):\n        ___",
    solution_code:
      "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n    \n    def average(self):\n        return sum(self.scores) / len(self.scores)",
    hints: ["self.name = name으로 속성을 저장하세요."],
    sort_order: 2,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "oop-basics",
    title: "상속",
    slug: "inheritance",
    description: "클래스 상속의 개념을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 상속(Inheritance)\n\n**상속**은 기존 클래스의 기능을 물려받아 새 클래스를 만드는 것입니다.\n\n부모 클래스(Parent) → 자식 클래스(Child)\n\n```python\nclass Animal:      # 부모\n    pass\n\nclass Dog(Animal):  # 자식 (Animal 상속)\n    pass\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name}: 멍멍!"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name}: 야옹!"\n\nanimals = [Dog("바둑이"), Cat("나비"), Dog("초코")]\nfor animal in animals:\n    print(animal.speak())',
          description: "상속과 메서드 오버라이딩 예시입니다.",
        },
        {
          type: "quiz",
          question:
            "자식 클래스가 부모의 메서드를 다시 정의하는 것을 무엇이라 하나요?",
          options: ["오버로딩", "오버라이딩", "캡슐화", "다형성"],
          correct: 1,
          explanation:
            "오버라이딩(Overriding)은 부모 클래스의 메서드를 자식 클래스에서 재정의하는 것입니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "medium",
    xp_reward: 15,
    estimated_minutes: 10,
    hints: [],
    sort_order: 3,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "oop-basics",
    title: "캡슐화와 프로퍼티",
    slug: "encapsulation",
    description: "데이터 보호와 프로퍼티를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 캡슐화(Encapsulation)\n\n캡슐화는 내부 데이터를 보호하고, 정해진 방법으로만 접근하게 하는 것입니다.\n\n파이썬에서는 관례적으로:\n- `_변수` : 보호(protected)\n- `__변수` : 비공개(private)",
        },
        {
          type: "code_example",
          language: "python",
          code: 'class Temperature:\n    def __init__(self, celsius):\n        self._celsius = celsius\n    \n    @property\n    def celsius(self):\n        return self._celsius\n    \n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            raise ValueError("절대영도 이하는 불가!")\n        self._celsius = value\n    \n    @property\n    def fahrenheit(self):\n        return self._celsius * 9/5 + 32\n\ntemp = Temperature(25)\nprint(f"{temp.celsius}°C = {temp.fahrenheit}°F")\ntemp.celsius = 100\nprint(f"{temp.celsius}°C = {temp.fahrenheit}°F")',
          description: "프로퍼티를 사용한 캡슐화 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "나이를 0~150 범위로 제한하는 Person 클래스를 작성하세요.",
          starterCode:
            "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age  # 프로퍼티 setter 호출\n    \n    @property\n    def age(self):\n        return self._age\n    \n    @age.setter\n    def age(self, value):\n        ___",
          testCases: [{ input: [], expected: "ValueError for invalid age" }],
          solution:
            'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    @property\n    def age(self):\n        return self._age\n    \n    @age.setter\n    def age(self, value):\n        if not (0 <= value <= 150):\n            raise ValueError(f"나이는 0~150이어야 합니다: {value}")\n        self._age = value',
        },
      ],
    }),
    lesson_type: "practice",
    difficulty: "medium",
    xp_reward: 20,
    estimated_minutes: 12,
    starter_code: "class Person:\n    ___",
    solution_code:
      'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    @property\n    def age(self):\n        return self._age\n    @age.setter\n    def age(self, value):\n        if not (0 <= value <= 150):\n            raise ValueError(f"나이는 0~150이어야 합니다: {value}")\n        self._age = value',
    hints: ["@property와 @setter를 사용하세요."],
    sort_order: 4,
    is_published: true,
    is_premium: false,
  },
  {
    module_slug: "oop-basics",
    title: "매직 메서드",
    slug: "magic-methods",
    description: "특수 메서드(던더 메서드)를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 매직 메서드 (던더 메서드)\n\n`__이름__` 형태의 특수 메서드를 **매직 메서드** 또는 **던더(dunder) 메서드**라고 합니다.\n\n- `__str__` : print() 시 호출\n- `__repr__` : 객체 표현\n- `__len__` : len() 시 호출\n- `__add__` : + 연산\n- `__eq__` : == 비교",
        },
        {
          type: "code_example",
          language: "python",
          code: 'class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    \n    def __str__(self):\n        return f"Vector({self.x}, {self.y})"\n    \n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    \n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n    \n    def __abs__(self):\n        return (self.x**2 + self.y**2) ** 0.5\n\nv1 = Vector(3, 4)\nv2 = Vector(1, 2)\nv3 = v1 + v2\nprint(v3)         # Vector(4, 6)\nprint(abs(v1))    # 5.0\nprint(v1 == v2)   # False',
          description: "매직 메서드를 사용한 Vector 클래스입니다.",
        },
        {
          type: "quiz",
          question: "print(obj)를 호출할 때 자동으로 실행되는 메서드는?",
          options: ["__repr__", "__str__", "__print__", "__display__"],
          correct: 1,
          explanation:
            "__str__ 메서드가 print() 시 자동으로 호출됩니다. __str__이 없으면 __repr__이 대신 호출됩니다.",
        },
      ],
    }),
    lesson_type: "theory",
    difficulty: "medium",
    xp_reward: 15,
    estimated_minutes: 10,
    hints: [],
    sort_order: 5,
    is_published: true,
    is_premium: false,
  },
];

// Helper function to generate remaining track lessons more concisely
function generateModuleLessons(
  moduleSlug: string,
  lessons: Array<{
    title: string;
    slug: string;
    desc: string;
    content: string;
    type: string;
    diff: string;
    xp: number;
    mins: number;
  }>,
): LessonData[] {
  return lessons.map((l, i) => ({
    module_slug: moduleSlug,
    title: l.title,
    slug: l.slug,
    description: l.desc,
    content: l.content,
    lesson_type: l.type,
    difficulty: l.diff,
    xp_reward: l.xp,
    estimated_minutes: l.mins,
    hints: [],
    sort_order: i + 1,
    is_published: true,
    is_premium:
      moduleSlug.startsWith("web") ||
      moduleSlug.startsWith("api") ||
      moduleSlug.startsWith("database") ||
      moduleSlug.startsWith("git") ||
      moduleSlug.startsWith("frontend") ||
      moduleSlug.startsWith("backend") ||
      moduleSlug.startsWith("auth") ||
      moduleSlug.startsWith("deployment") ||
      moduleSlug.startsWith("ai") ||
      moduleSlug.startsWith("system") ||
      moduleSlug.startsWith("cloud") ||
      moduleSlug.startsWith("open"),
  }));
}

// Track 3, Module 2: 자료구조 기초
const tree_m2_lessons = generateModuleLessons("data-structures", [
  {
    title: "스택",
    slug: "stack",
    desc: "스택 자료구조를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 스택(Stack)\n\n**스택**은 **LIFO(Last In, First Out)** 구조입니다.\n\n마지막에 넣은 것이 먼저 나옵니다. 접시 쌓기와 같습니다!\n\n- push: 데이터 넣기\n- pop: 데이터 꺼내기\n- peek: 맨 위 확인",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 리스트로 스택 구현\nstack = []\nstack.append(1)  # push\nstack.append(2)\nstack.append(3)\nprint(stack)      # [1, 2, 3]\nprint(stack.pop()) # 3 (LIFO)\nprint(stack)      # [1, 2]",
          description: "리스트를 사용한 스택 구현입니다.",
        },
        {
          type: "quiz",
          question: "스택의 원리는?",
          options: ["FIFO", "LIFO", "FILO가 아닌 것", "랜덤"],
          correct: 1,
          explanation: "스택은 LIFO(Last In, First Out) 원리입니다.",
        },
      ],
    }),
    type: "theory",
    diff: "medium",
    xp: 15,
    mins: 10,
  },
  {
    title: "큐",
    slug: "queue",
    desc: "큐 자료구조를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 큐(Queue)\n\n**큐**는 **FIFO(First In, First Out)** 구조입니다.\n\n먼저 넣은 것이 먼저 나옵니다. 줄 서기와 같습니다!",
        },
        {
          type: "code_example",
          language: "python",
          code: "from collections import deque\n\nqueue = deque()\nqueue.append(1)     # enqueue\nqueue.append(2)\nqueue.append(3)\nprint(queue.popleft()) # 1 (FIFO)\nprint(queue)          # deque([2, 3])",
          description: "deque를 사용한 큐 구현입니다.",
        },
        {
          type: "challenge",
          description:
            "대기열 시스템을 구현하세요. enqueue와 dequeue 메서드를 가진 WaitingQueue 클래스를 만드세요.",
          starterCode:
            "from collections import deque\n\nclass WaitingQueue:\n    def __init__(self):\n        self._queue = deque()\n    \n    def enqueue(self, name):\n        ___\n    \n    def dequeue(self):\n        ___",
          testCases: [{ input: [], expected: "FIFO 순서로 출력" }],
          solution:
            'from collections import deque\n\nclass WaitingQueue:\n    def __init__(self):\n        self._queue = deque()\n    \n    def enqueue(self, name):\n        self._queue.append(name)\n        print(f"{name}님이 대기열에 추가되었습니다.")\n    \n    def dequeue(self):\n        if self._queue:\n            name = self._queue.popleft()\n            print(f"{name}님 차례입니다!")\n            return name\n        print("대기열이 비어있습니다.")',
        },
      ],
    }),
    type: "practice",
    diff: "medium",
    xp: 20,
    mins: 12,
  },
  {
    title: "연결 리스트",
    slug: "linked-list",
    desc: "연결 리스트를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 연결 리스트(Linked List)\n\n**연결 리스트**는 노드들이 포인터로 연결된 구조입니다.\n\n각 노드는 **데이터**와 **다음 노드 참조**를 가집니다.\n\n배열과 달리 중간 삽입/삭제가 O(1)입니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: 'class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n    \n    def append(self, data):\n        new_node = Node(data)\n        if not self.head:\n            self.head = new_node\n            return\n        current = self.head\n        while current.next:\n            current = current.next\n        current.next = new_node\n    \n    def display(self):\n        current = self.head\n        while current:\n            print(current.data, end=" -> ")\n            current = current.next\n        print("None")\n\nll = LinkedList()\nll.append(1)\nll.append(2)\nll.append(3)\nll.display()  # 1 -> 2 -> 3 -> None',
          description: "연결 리스트 구현 예시입니다.",
        },
        {
          type: "quiz",
          question: "연결 리스트의 장점은?",
          options: [
            "인덱스 접근이 빠름",
            "중간 삽입/삭제가 빠름",
            "메모리를 적게 사용",
            "정렬이 빠름",
          ],
          correct: 1,
          explanation:
            "연결 리스트는 노드의 포인터만 바꾸면 되므로 중간 삽입/삭제가 O(1)로 빠릅니다.",
        },
      ],
    }),
    type: "theory",
    diff: "medium",
    xp: 15,
    mins: 12,
  },
  {
    title: "해시 테이블",
    slug: "hash-table",
    desc: "해시 테이블의 원리를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 해시 테이블\n\n**해시 테이블**은 키-값 쌍을 저장하는 자료구조입니다. 파이썬의 딕셔너리가 바로 해시 테이블입니다!\n\n해시 함수를 사용하여 키를 인덱스로 변환합니다. 평균 O(1)로 검색할 수 있습니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 간단한 해시 테이블 구현\nclass SimpleHashTable:\n    def __init__(self, size=10):\n        self.size = size\n        self.table = [[] for _ in range(size)]\n    \n    def _hash(self, key):\n        return hash(key) % self.size\n    \n    def put(self, key, value):\n        idx = self._hash(key)\n        for i, (k, v) in enumerate(self.table[idx]):\n            if k == key:\n                self.table[idx][i] = (key, value)\n                return\n        self.table[idx].append((key, value))\n    \n    def get(self, key):\n        idx = self._hash(key)\n        for k, v in self.table[idx]:\n            if k == key:\n                return v\n        return None\n\nht = SimpleHashTable()\nht.put("name", "홍길동")\nht.put("age", 20)\nprint(ht.get("name"))  # 홍길동',
          description: "해시 테이블의 간단한 구현입니다.",
        },
        {
          type: "quiz",
          question: "해시 테이블의 평균 검색 시간 복잡도는?",
          options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
          correct: 2,
          explanation:
            "해시 테이블은 해시 함수를 사용하여 평균 O(1)로 검색할 수 있습니다.",
        },
      ],
    }),
    type: "theory",
    diff: "medium",
    xp: 15,
    mins: 10,
  },
  {
    title: "자료구조 비교",
    slug: "ds-comparison",
    desc: "각 자료구조의 특성을 비교합니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 자료구조 비교\n\n| 자료구조 | 검색 | 삽입 | 삭제 | 용도 |\n|----------|------|------|------|------|\n| 리스트 | O(n) | O(1)* | O(n) | 순서 있는 데이터 |\n| 딕셔너리 | O(1) | O(1) | O(1) | 키-값 매핑 |\n| 스택 | O(n) | O(1) | O(1) | LIFO 작업 |\n| 큐 | O(n) | O(1) | O(1) | FIFO 작업 |\n| 셋 | O(1) | O(1) | O(1) | 중복 제거 |\n\n적절한 자료구조를 선택하면 성능이 크게 달라집니다!",
        },
        {
          type: "code_example",
          language: "python",
          code: 'import time\n\n# 리스트 vs 셋: 검색 속도 비교\nn = 100000\nmy_list = list(range(n))\nmy_set = set(range(n))\n\n# 리스트에서 검색\nstart = time.time()\n99999 in my_list\nlist_time = time.time() - start\n\n# 셋에서 검색\nstart = time.time()\n99999 in my_set\nset_time = time.time() - start\n\nprint(f"리스트: {list_time:.6f}초")\nprint(f"셋: {set_time:.6f}초")\nprint(f"셋이 {list_time/max(set_time,0.000001):.0f}배 빠름")',
          description: "리스트와 셋의 검색 속도를 비교합니다.",
        },
        {
          type: "challenge",
          description:
            "두 리스트의 공통 원소를 찾는 가장 효율적인 방법을 구현하세요.",
          starterCode:
            "list_a = [1, 2, 3, 4, 5, 6, 7, 8]\nlist_b = [5, 6, 7, 8, 9, 10, 11]\n\n# 공통 원소를 효율적으로 찾으세요\ncommon = ___\nprint(sorted(common))",
          testCases: [{ input: [], expected: "[5, 6, 7, 8]" }],
          solution:
            "list_a = [1, 2, 3, 4, 5, 6, 7, 8]\nlist_b = [5, 6, 7, 8, 9, 10, 11]\ncommon = list(set(list_a) & set(list_b))\nprint(sorted(common))",
        },
      ],
    }),
    type: "practice",
    diff: "medium",
    xp: 20,
    mins: 12,
  },
]);

// Track 3, Module 3: 알고리즘 입문
const tree_m3_lessons = generateModuleLessons("algorithms-intro", [
  {
    title: "빅오 표기법",
    slug: "big-o",
    desc: "시간 복잡도를 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 빅오 표기법(Big-O)\n\n**빅오 표기법**은 알고리즘의 성능(속도)을 나타내는 방법입니다.\n\n| 표기 | 이름 | 예시 |\n|------|------|------|\n| O(1) | 상수 | 인덱스 접근 |\n| O(log n) | 로그 | 이진 탐색 |\n| O(n) | 선형 | 순차 탐색 |\n| O(n log n) | 선형 로그 | 병합 정렬 |\n| O(n^2) | 이차 | 버블 정렬 |",
        },
        {
          type: "code_example",
          language: "python",
          code: "# O(1) - 상수 시간\ndef get_first(arr):\n    return arr[0]\n\n# O(n) - 선형 시간\ndef find_max(arr):\n    max_val = arr[0]\n    for x in arr:\n        if x > max_val:\n            max_val = x\n    return max_val\n\n# O(n^2) - 이차 시간\ndef has_duplicate(arr):\n    for i in range(len(arr)):\n        for j in range(i+1, len(arr)):\n            if arr[i] == arr[j]:\n                return True\n    return False",
          description: "각 시간 복잡도의 예시 코드입니다.",
        },
        {
          type: "quiz",
          question: "이중 for 루프의 시간 복잡도는?",
          options: ["O(n)", "O(n^2)", "O(log n)", "O(1)"],
          correct: 1,
          explanation: "이중 for 루프는 n * n = n^2번 실행되므로 O(n^2)입니다.",
        },
      ],
    }),
    type: "theory",
    diff: "medium",
    xp: 15,
    mins: 10,
  },
  {
    title: "선형 탐색과 이진 탐색",
    slug: "search-algorithms",
    desc: "탐색 알고리즘을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 탐색 알고리즘\n\n### 선형 탐색 O(n)\n처음부터 끝까지 하나씩 확인합니다.\n\n### 이진 탐색 O(log n)\n**정렬된** 데이터에서 반씩 나누어 찾습니다.\n\n1000개의 데이터에서:\n- 선형 탐색: 최대 1000번\n- 이진 탐색: 최대 10번!",
        },
        {
          type: "code_example",
          language: "python",
          code: 'def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nnumbers = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nresult = binary_search(numbers, 23)\nprint(f"23은 인덱스 {result}에 있습니다")',
          description: "이진 탐색 구현입니다.",
        },
        {
          type: "challenge",
          description: "이진 탐색으로 제곱근을 구하세요 (정수 부분만).",
          starterCode:
            "def integer_sqrt(n):\n    left, right = 0, n\n    while left <= right:\n        mid = (left + right) // 2\n        ___\n    return right\n\nprint(integer_sqrt(16))  # 4\nprint(integer_sqrt(27))  # 5",
          testCases: [
            { input: [16], expected: 4 },
            { input: [27], expected: 5 },
          ],
          solution:
            "def integer_sqrt(n):\n    left, right = 0, n\n    while left <= right:\n        mid = (left + right) // 2\n        if mid * mid <= n:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return right",
        },
      ],
    }),
    type: "practice",
    diff: "medium",
    xp: 25,
    mins: 15,
  },
  {
    title: "버블 정렬",
    slug: "bubble-sort",
    desc: "가장 간단한 정렬 알고리즘을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 버블 정렬(Bubble Sort)\n\n인접한 두 요소를 비교하여 정렬합니다. 가장 큰 값이 '거품'처럼 올라갑니다.\n\n시간 복잡도: O(n^2) — 비효율적이지만 이해하기 쉽습니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: "def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        swapped = False\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n                swapped = True\n        if not swapped:\n            break\n    return arr\n\nnums = [64, 34, 25, 12, 22, 11, 90]\nprint(bubble_sort(nums))",
          description: "버블 정렬 구현입니다.",
        },
        {
          type: "quiz",
          question: "버블 정렬의 시간 복잡도는?",
          options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
          correct: 2,
          explanation: "버블 정렬은 이중 반복문을 사용하므로 O(n^2)입니다.",
        },
      ],
    }),
    type: "theory",
    diff: "medium",
    xp: 15,
    mins: 10,
  },
  {
    title: "선택 정렬과 삽입 정렬",
    slug: "selection-insertion-sort",
    desc: "두 가지 기본 정렬을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 선택 정렬과 삽입 정렬\n\n### 선택 정렬\n매번 가장 작은 것을 찾아 앞에 놓습니다.\n\n### 삽입 정렬\n카드를 정리하듯, 하나씩 올바른 위치에 삽입합니다.\n\n둘 다 O(n^2)이지만 삽입 정렬이 거의 정렬된 데이터에서 더 빠릅니다.",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 선택 정렬\ndef selection_sort(arr):\n    for i in range(len(arr)):\n        min_idx = i\n        for j in range(i+1, len(arr)):\n            if arr[j] < arr[min_idx]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]\n    return arr\n\n# 삽입 정렬\ndef insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and arr[j] > key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr\n\nprint(selection_sort([64, 25, 12, 22, 11]))\nprint(insertion_sort([64, 25, 12, 22, 11]))",
          description: "선택 정렬과 삽입 정렬 구현입니다.",
        },
        {
          type: "challenge",
          description: "삽입 정렬을 내림차순으로 수정하세요.",
          starterCode:
            "def insertion_sort_desc(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and ___:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr\n\nprint(insertion_sort_desc([3, 1, 4, 1, 5]))",
          testCases: [{ input: [], expected: "[5, 4, 3, 1, 1]" }],
          solution:
            "def insertion_sort_desc(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and arr[j] < key:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr",
        },
      ],
    }),
    type: "practice",
    diff: "medium",
    xp: 20,
    mins: 12,
  },
  {
    title: "재귀와 분할 정복",
    slug: "divide-and-conquer",
    desc: "분할 정복 전략을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 분할 정복(Divide and Conquer)\n\n큰 문제를 작은 문제로 **분할**하고, 각각 **정복**한 후, 결과를 **합치는** 전략입니다.\n\n병합 정렬(Merge Sort)이 대표적입니다. O(n log n)으로 효율적!",
        },
        {
          type: "code_example",
          language: "python",
          code: "def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    \n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    \n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nprint(merge_sort([38, 27, 43, 3, 9, 82, 10]))",
          description: "병합 정렬 구현입니다.",
        },
        {
          type: "quiz",
          question: "병합 정렬의 시간 복잡도는?",
          options: ["O(n)", "O(n^2)", "O(n log n)", "O(log n)"],
          correct: 2,
          explanation:
            "병합 정렬은 배열을 반씩 나누고(log n) 합치면서(n) 정렬하므로 O(n log n)입니다.",
        },
      ],
    }),
    type: "theory",
    diff: "hard",
    xp: 20,
    mins: 15,
  },
]);

// Track 3, Module 4: 모듈과 패키지
const tree_m4_lessons = generateModuleLessons("modules-and-packages", [
  {
    title: "모듈이란?",
    slug: "what-is-module",
    desc: "파이썬 모듈의 개념을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 모듈(Module)\n\n**모듈**은 파이썬 코드가 담긴 `.py` 파일입니다.\n\n`import`로 다른 모듈의 기능을 가져올 수 있습니다.\n\n```python\nimport math\nprint(math.sqrt(16))  # 4.0\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: "# 다양한 import 방법\nimport math\nprint(math.pi)  # 3.14159...\n\nfrom math import sqrt, ceil\nprint(sqrt(25))  # 5.0\n\nfrom math import *  # 전부 가져오기 (비추천)\n\nimport math as m  # 별명\nprint(m.factorial(5))  # 120\n\nfrom datetime import datetime as dt\nprint(dt.now())",
          description: "import의 다양한 방법입니다.",
        },
        {
          type: "quiz",
          question: "특정 함수만 가져오는 구문은?",
          options: [
            "import math.sqrt",
            "from math import sqrt",
            "import sqrt from math",
            "require math.sqrt",
          ],
          correct: 1,
          explanation:
            "from 모듈 import 함수 형태로 특정 함수만 가져올 수 있습니다.",
        },
      ],
    }),
    type: "theory",
    diff: "easy",
    xp: 10,
    mins: 8,
  },
  {
    title: "표준 라이브러리",
    slug: "standard-library",
    desc: "파이썬 표준 라이브러리를 탐험합니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 표준 라이브러리\n\n파이썬에는 설치 없이 바로 쓸 수 있는 **표준 라이브러리**가 풍부합니다.\n\n주요 모듈:\n- `math`: 수학 함수\n- `random`: 난수\n- `datetime`: 날짜/시간\n- `os`: 운영체제\n- `json`: JSON 처리\n- `collections`: 고급 자료구조",
        },
        {
          type: "code_example",
          language: "python",
          code: 'import random\nimport datetime\nfrom collections import Counter, defaultdict\n\n# random\nprint(random.randint(1, 100))\nprint(random.choice(["가위", "바위", "보"]))\n\n# datetime\nnow = datetime.datetime.now()\nprint(now.strftime("%Y년 %m월 %d일"))\n\n# Counter\nwords = "사과 바나나 사과 포도 사과 바나나".split()\nprint(Counter(words))  # Counter({\'사과\': 3, \'바나나\': 2, \'포도\': 1})\n\n# defaultdict\ndd = defaultdict(list)\ndd["과일"].append("사과")\ndd["과일"].append("바나나")\nprint(dict(dd))',
          description: "표준 라이브러리 활용 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "random 모듈을 사용하여 로또 번호(1~45 중 6개)를 생성하세요.",
          starterCode:
            'import random\n\ndef generate_lotto():\n    ___\n\nnumbers = generate_lotto()\nprint(f"로또 번호: {numbers}")',
          testCases: [{ input: [], expected: "6개의 정렬된 고유 숫자" }],
          solution:
            'import random\n\ndef generate_lotto():\n    return sorted(random.sample(range(1, 46), 6))\n\nnumbers = generate_lotto()\nprint(f"로또 번호: {numbers}")',
        },
      ],
    }),
    type: "practice",
    diff: "easy",
    xp: 15,
    mins: 10,
  },
  {
    title: "패키지와 pip",
    slug: "packages-pip",
    desc: "외부 패키지 설치와 사용법을 배웁니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 패키지와 pip\n\n**패키지(Package)**는 여러 모듈을 모아놓은 폴더입니다.\n\n**pip**는 파이썬 패키지 관리자입니다.\n\n```bash\npip install requests\npip install pandas\npip list\npip uninstall 패키지명\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# requests 패키지 사용 예시\nimport requests\n\nresponse = requests.get("https://api.github.com")\nprint(response.status_code)  # 200\nprint(response.json())\n\n# requirements.txt 생성\n# pip freeze > requirements.txt\n\n# requirements.txt로 설치\n# pip install -r requirements.txt',
          description: "외부 패키지 사용 예시입니다.",
        },
        {
          type: "quiz",
          question: "파이썬 패키지를 설치하는 명령어는?",
          options: [
            "npm install",
            "pip install",
            "apt install",
            "brew install",
          ],
          correct: 1,
          explanation: "파이썬 패키지는 pip install 패키지명 으로 설치합니다.",
        },
      ],
    }),
    type: "theory",
    diff: "easy",
    xp: 10,
    mins: 8,
  },
  {
    title: "가상 환경",
    slug: "virtual-env",
    desc: "프로젝트별 독립 환경을 만듭니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            "## 가상 환경(Virtual Environment)\n\n프로젝트마다 다른 패키지 버전이 필요할 수 있습니다.\n\n**가상 환경**은 프로젝트별 독립된 파이썬 환경을 제공합니다.\n\n```bash\npython -m venv myenv\nsource myenv/bin/activate  # Mac/Linux\nmyenv\\Scripts\\activate     # Windows\npip install 패키지\ndeactivate\n```",
        },
        {
          type: "code_example",
          language: "python",
          code: '# 가상 환경 생성 및 활용 (터미널 명령)\n"""\n# 1. 가상 환경 생성\npython -m venv venv\n\n# 2. 활성화\nsource venv/bin/activate\n\n# 3. 패키지 설치\npip install flask requests\n\n# 4. 설치 목록 저장\npip freeze > requirements.txt\n\n# 5. 비활성화\ndeactivate\n\n# 6. 다른 환경에서 복원\npip install -r requirements.txt\n"""',
          description: "가상 환경 사용 흐름입니다.",
        },
        {
          type: "quiz",
          question: "가상 환경을 사용하는 이유는?",
          options: [
            "속도 향상",
            "프로젝트별 독립 패키지 관리",
            "보안 강화",
            "코드 암호화",
          ],
          correct: 1,
          explanation:
            "가상 환경은 프로젝트마다 독립적인 패키지 버전을 관리할 수 있게 해줍니다.",
        },
      ],
    }),
    type: "theory",
    diff: "easy",
    xp: 10,
    mins: 8,
  },
  {
    title: "나만의 모듈 만들기",
    slug: "create-module",
    desc: "모듈을 직접 만들어봅니다.",
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content:
            '## 나만의 모듈 만들기\n\n`.py` 파일을 만들면 그것이 모듈입니다!\n\n```python\n# utils.py (모듈)\ndef greet(name):\n    return f"안녕, {name}!"\n\nPI = 3.14159\n```\n\n```python\n# main.py\nimport utils\nprint(utils.greet("코드버스"))\nprint(utils.PI)\n```',
        },
        {
          type: "code_example",
          language: "python",
          code: '# calculator.py 모듈 만들기\ndef add(a, b):\n    return a + b\n\ndef subtract(a, b):\n    return a - b\n\ndef multiply(a, b):\n    return a * b\n\ndef divide(a, b):\n    if b == 0:\n        raise ValueError("0으로 나눌 수 없습니다")\n    return a / b\n\n# __name__ 활용\nif __name__ == "__main__":\n    # 직접 실행할 때만 실행되는 코드\n    print(add(3, 5))\n    print("테스트 완료!")',
          description: "모듈을 만들고 __name__을 활용하는 예시입니다.",
        },
        {
          type: "challenge",
          description:
            "__name__ == '__main__'의 역할을 설명하고, 간단한 유틸리티 모듈을 작성하세요.",
          starterCode:
            '# string_utils.py\ndef reverse_string(s):\n    ___\n\ndef is_palindrome(s):\n    ___\n\nif __name__ == "__main__":\n    print(reverse_string("hello"))\n    print(is_palindrome("racecar"))',
          testCases: [{ input: ["hello"], expected: "olleh" }],
          solution:
            'def reverse_string(s):\n    return s[::-1]\n\ndef is_palindrome(s):\n    return s == s[::-1]\n\nif __name__ == "__main__":\n    print(reverse_string("hello"))\n    print(is_palindrome("racecar"))',
        },
      ],
    }),
    type: "practice",
    diff: "easy",
    xp: 15,
    mins: 10,
  },
]);

// Tracks 4-6: Generate with simpler helper
function makeLesson(
  modSlug: string,
  title: string,
  slug: string,
  desc: string,
  textContent: string,
  codeExample: string,
  codeLang: string,
  codeDesc: string,
  quizOrChallenge: object,
  type: string,
  diff: string,
  xp: number,
  mins: number,
  order: number,
  premium: boolean,
): LessonData {
  const sections: object[] = [
    { type: "text", content: textContent },
    {
      type: "code_example",
      language: codeLang,
      code: codeExample,
      description: codeDesc,
    },
    quizOrChallenge,
  ];
  return {
    module_slug: modSlug,
    title,
    slug,
    description: desc,
    content: JSON.stringify({ sections }),
    lesson_type: type,
    difficulty: diff,
    xp_reward: xp,
    estimated_minutes: mins,
    hints: [],
    sort_order: order,
    is_published: true,
    is_premium: premium,
  };
}

// Track 4: 산 (mountain)
const mountain_m1_lessons: LessonData[] = [
  makeLesson(
    "web-basics",
    "HTML 기초",
    "html-basics",
    "HTML의 기본 구조를 배웁니다.",
    "## HTML 기초\n\n**HTML**은 웹 페이지의 뼈대를 만드는 언어입니다.\n\n```html\n<!DOCTYPE html>\n<html>\n<head><title>제목</title></head>\n<body>\n  <h1>안녕하세요!</h1>\n  <p>첫 웹 페이지입니다.</p>\n</body>\n</html>\n```\n\n태그(Tag)로 구조를 표현합니다.",
    "<!DOCTYPE html>\n<html>\n<head>\n  <title>코드버스</title>\n</head>\n<body>\n  <h1>환영합니다!</h1>\n  <p>코딩을 배워봅시다.</p>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n    <li>JavaScript</li>\n  </ul>\n</body>\n</html>",
    "html",
    "기본 HTML 페이지 구조입니다.",
    {
      type: "quiz",
      question: "HTML에서 제목을 나타내는 태그는?",
      options: ["<p>", "<h1>", "<title>", "<header>"],
      correct: 1,
      explanation: "<h1>~<h6> 태그가 제목(heading)을 나타냅니다.",
    },
    "theory",
    "easy",
    10,
    8,
    1,
    true,
  ),
  makeLesson(
    "web-basics",
    "CSS 기초",
    "css-basics",
    "CSS로 웹 페이지를 꾸밉니다.",
    "## CSS 기초\n\n**CSS**는 HTML 요소의 스타일(색상, 크기, 배치 등)을 지정합니다.\n\n```css\nselector {\n  property: value;\n}\n```",
    "/* 기본 CSS */\nbody {\n  font-family: 'Noto Sans KR', sans-serif;\n  background-color: #f0f0f0;\n}\n\nh1 {\n  color: #333;\n  text-align: center;\n}\n\n.button {\n  background-color: #4CAF50;\n  color: white;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 5px;\n  cursor: pointer;\n}\n\n.button:hover {\n  background-color: #45a049;\n}",
    "css",
    "기본 CSS 스타일링 예시입니다.",
    {
      type: "quiz",
      question: "CSS에서 클래스를 선택하는 기호는?",
      options: ["#", ".", "@", "&"],
      correct: 1,
      explanation:
        "CSS에서 클래스는 점(.)으로 선택합니다. #은 ID 선택자입니다.",
    },
    "theory",
    "easy",
    10,
    10,
    2,
    true,
  ),
  makeLesson(
    "web-basics",
    "JavaScript 기초",
    "js-basics",
    "JavaScript의 기본을 배웁니다.",
    "## JavaScript 기초\n\n**JavaScript**는 웹 페이지에 동적 기능을 추가하는 언어입니다.\n\n브라우저에서 실행되며, 사용자와 상호작용할 수 있습니다.",
    "// 변수\nlet name = '코드버스';\nconst age = 1;\n\n// 함수\nfunction greet(name) {\n  return `안녕하세요, ${name}님!`;\n}\n\n// 화살표 함수\nconst add = (a, b) => a + b;\n\n// DOM 조작\ndocument.getElementById('title').textContent = '변경됨!';\n\n// 이벤트\ndocument.querySelector('button').addEventListener('click', () => {\n  alert('클릭!');\n});",
    "javascript",
    "JavaScript 기본 문법입니다.",
    {
      type: "quiz",
      question: "JavaScript에서 상수를 선언하는 키워드는?",
      options: ["var", "let", "const", "def"],
      correct: 2,
      explanation:
        "const는 재할당 불가능한 상수를 선언합니다. let은 재할당 가능한 변수입니다.",
    },
    "theory",
    "easy",
    10,
    10,
    3,
    true,
  ),
  makeLesson(
    "web-basics",
    "반응형 웹 디자인",
    "responsive-design",
    "다양한 화면에 대응하는 웹을 만듭니다.",
    "## 반응형 웹 디자인\n\n**반응형 디자인**은 화면 크기에 따라 레이아웃이 변하는 디자인입니다.\n\n핵심 기술:\n- Flexbox\n- CSS Grid\n- Media Queries\n- 상대 단위 (%, rem, vw)",
    "/* Flexbox */\n.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n}\n\n/* Grid */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1rem;\n}\n\n/* Media Query */\n@media (max-width: 768px) {\n  .container {\n    flex-direction: column;\n  }\n}",
    "css",
    "반응형 디자인 기법들입니다.",
    {
      type: "quiz",
      question: "Flexbox에서 가로 정렬을 설정하는 속성은?",
      options: [
        "align-items",
        "justify-content",
        "flex-direction",
        "flex-wrap",
      ],
      correct: 1,
      explanation:
        "justify-content는 주축(기본 가로) 방향의 정렬을 설정합니다.",
    },
    "theory",
    "medium",
    15,
    12,
    4,
    true,
  ),
  makeLesson(
    "web-basics",
    "웹 페이지 만들기 실습",
    "web-project",
    "간단한 웹 페이지를 직접 만들어봅니다.",
    "## 웹 페이지 프로젝트\n\n지금까지 배운 HTML, CSS, JavaScript를 활용하여 자기소개 페이지를 만들어봅시다!",
    '<!-- index.html -->\n<!DOCTYPE html>\n<html lang="ko">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>자기소개</title>\n  <style>\n    body { font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }\n    .card { border: 1px solid #ddd; border-radius: 8px; padding: 20px; }\n    .btn { background: #4CAF50; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; }\n  </style>\n</head>\n<body>\n  <div class="card">\n    <h1 id="name">홍길동</h1>\n    <p>코딩을 좋아하는 개발자입니다.</p>\n    <button class="btn" onclick="changeName()">이름 변경</button>\n  </div>\n  <script>\n    function changeName() {\n      const newName = prompt(\'새 이름을 입력하세요\');\n      if (newName) document.getElementById(\'name\').textContent = newName;\n    }\n  </script>\n</body>\n</html>',
    "html",
    "자기소개 페이지 예시입니다.",
    {
      type: "challenge",
      description: "위 코드를 수정하여 나이와 취미를 추가하세요.",
      starterCode: "<!-- 자기소개 페이지를 완성하세요 -->",
      testCases: [{ input: [], expected: "자기소개 페이지" }],
      solution: "<!-- 완성된 자기소개 페이지 -->",
    },
    "project",
    "medium",
    30,
    20,
    5,
    true,
  ),
];

// Track 4, Module 2-4 and Track 5-6: Generate remaining lessons
function genSimpleLessons(
  moduleSlug: string,
  topics: Array<[string, string, string]>,
  premium: boolean,
): LessonData[] {
  return topics.map(([title, slug, desc], i) => ({
    module_slug: moduleSlug,
    title,
    slug,
    description: desc,
    content: JSON.stringify({
      sections: [
        {
          type: "text",
          content: `## ${title}\n\n${desc}\n\n이 레슨에서는 ${title}의 핵심 개념과 실전 예제를 배웁니다.`,
        },
        {
          type: "code_example",
          language: "python",
          code: `# ${title} 예제\nprint("${title} 학습 중...")`,
          description: `${title} 기본 예제입니다.`,
        },
        {
          type: "quiz",
          question: `${title}에 대한 퀴즈입니다. 올바른 설명은?`,
          options: [
            `${desc}`,
            "관련 없는 설명 A",
            "관련 없는 설명 B",
            "관련 없는 설명 C",
          ],
          correct: 0,
          explanation: `${desc}이(가) 올바른 설명입니다.`,
        },
      ],
    }),
    lesson_type: i % 2 === 0 ? "theory" : "practice",
    difficulty: i < 2 ? "easy" : "medium",
    xp_reward: i % 2 === 0 ? 10 : 15,
    estimated_minutes: 10,
    hints: [],
    sort_order: i + 1,
    is_published: true,
    is_premium: premium,
  }));
}

const mountain_m2_lessons = genSimpleLessons(
  "api-and-data",
  [
    [
      "REST API 이해하기",
      "rest-api",
      "REST API의 개념과 HTTP 메서드를 배웁니다.",
    ],
    ["API 호출하기", "api-call", "requests 라이브러리로 API를 호출합니다."],
    [
      "JSON 데이터 파싱",
      "json-parsing",
      "API 응답의 JSON 데이터를 파싱합니다.",
    ],
    ["API 인증", "api-auth", "API 키와 토큰을 사용한 인증을 배웁니다."],
    [
      "간단한 API 서버 만들기",
      "simple-api-server",
      "Flask로 간단한 API 서버를 만들어봅니다.",
    ],
  ],
  true,
);

const mountain_m3_lessons = genSimpleLessons(
  "database-basics",
  [
    ["데이터베이스란?", "what-is-db", "데이터베이스의 개념과 종류를 배웁니다."],
    [
      "SQL 기초: SELECT",
      "sql-select",
      "SQL SELECT 문으로 데이터를 조회합니다.",
    ],
    [
      "SQL: INSERT, UPDATE, DELETE",
      "sql-crud",
      "데이터를 추가, 수정, 삭제하는 SQL을 배웁니다.",
    ],
    ["JOIN과 관계", "sql-join", "테이블 간의 관계와 JOIN을 배웁니다."],
    ["SQLite로 실습", "sqlite-practice", "파이썬에서 SQLite를 사용해봅니다."],
  ],
  true,
);

const mountain_m4_lessons = genSimpleLessons(
  "git-and-collab",
  [
    ["Git이란?", "what-is-git", "버전 관리 시스템 Git의 개념을 배웁니다."],
    [
      "Git 기본 명령어",
      "git-basics",
      "add, commit, push, pull 등 기본 명령어를 배웁니다.",
    ],
    [
      "브랜치와 머지",
      "branch-merge",
      "브랜치를 만들고 합치는 방법을 배웁니다.",
    ],
    ["GitHub 사용하기", "github-usage", "GitHub에 코드를 올리고 관리합니다."],
    [
      "협업 워크플로우",
      "collab-workflow",
      "팀으로 협업하는 Git 워크플로우를 배웁니다.",
    ],
  ],
  true,
);

// Track 5: 정상 (summit)
const summit_m1_lessons = genSimpleLessons(
  "frontend-framework",
  [
    [
      "React 소개",
      "react-intro",
      "React의 개념과 컴포넌트 기반 개발을 배웁니다.",
    ],
    [
      "JSX와 컴포넌트",
      "jsx-components",
      "JSX 문법과 컴포넌트 작성법을 배웁니다.",
    ],
    ["Props와 State", "props-state", "컴포넌트의 데이터 관리를 배웁니다."],
    [
      "이벤트 처리와 조건부 렌더링",
      "events-conditional",
      "사용자 상호작용과 조건부 렌더링을 배웁니다.",
    ],
    [
      "Hooks 기초",
      "hooks-basics",
      "useState, useEffect 등 React Hooks를 배웁니다.",
    ],
  ],
  true,
);

const summit_m2_lessons = genSimpleLessons(
  "backend-dev",
  [
    ["Node.js 소개", "nodejs-intro", "Node.js의 개념과 설치를 배웁니다."],
    [
      "Express.js 기초",
      "express-basics",
      "Express.js로 웹 서버를 만들어봅니다.",
    ],
    [
      "라우팅과 미들웨어",
      "routing-middleware",
      "라우팅과 미들웨어의 개념을 배웁니다.",
    ],
    [
      "데이터베이스 연동",
      "db-integration",
      "서버와 데이터베이스를 연결합니다.",
    ],
    [
      "RESTful API 설계",
      "restful-api-design",
      "RESTful API를 설계하고 구현합니다.",
    ],
  ],
  true,
);

const summit_m3_lessons = genSimpleLessons(
  "auth-and-security",
  [
    [
      "인증과 인가",
      "auth-basics",
      "인증(Authentication)과 인가(Authorization)의 차이를 배웁니다.",
    ],
    [
      "비밀번호 해싱",
      "password-hashing",
      "안전한 비밀번호 저장 방법을 배웁니다.",
    ],
    ["JWT 토큰", "jwt-tokens", "JWT를 사용한 토큰 기반 인증을 배웁니다."],
    [
      "OAuth와 소셜 로그인",
      "oauth-social",
      "OAuth 2.0과 소셜 로그인을 구현합니다.",
    ],
    [
      "보안 모범 사례",
      "security-best-practices",
      "웹 보안의 모범 사례를 배웁니다.",
    ],
  ],
  true,
);

const summit_m4_lessons = genSimpleLessons(
  "deployment",
  [
    ["배포란?", "what-is-deploy", "배포의 개념과 과정을 배웁니다."],
    [
      "Docker 기초",
      "docker-basics",
      "Docker 컨테이너의 개념과 사용법을 배웁니다.",
    ],
    ["CI/CD 파이프라인", "cicd", "자동화된 빌드와 배포 파이프라인을 배웁니다."],
    [
      "클라우드 배포",
      "cloud-deploy",
      "AWS, Vercel 등 클라우드 플랫폼에 배포합니다.",
    ],
    [
      "모니터링과 로깅",
      "monitoring",
      "배포된 서비스를 모니터링하는 방법을 배웁니다.",
    ],
  ],
  true,
);

// Track 6: 우주 (space)
const space_m1_lessons = genSimpleLessons(
  "ai-ml-intro",
  [
    [
      "AI와 머신러닝 소개",
      "ai-overview",
      "인공지능과 머신러닝의 기본 개념을 배웁니다.",
    ],
    [
      "데이터 전처리",
      "data-preprocessing",
      "머신러닝을 위한 데이터 준비를 배웁니다.",
    ],
    [
      "지도 학습",
      "supervised-learning",
      "회귀와 분류 등 지도 학습을 배웁니다.",
    ],
    [
      "비지도 학습",
      "unsupervised-learning",
      "클러스터링 등 비지도 학습을 배웁니다.",
    ],
    [
      "딥러닝 입문",
      "deep-learning-intro",
      "신경망과 딥러닝의 기초를 배웁니다.",
    ],
  ],
  true,
);

const space_m2_lessons = genSimpleLessons(
  "system-design",
  [
    [
      "시스템 설계 개요",
      "system-design-overview",
      "시스템 설계의 기본 개념과 프로세스를 배웁니다.",
    ],
    [
      "확장성과 성능",
      "scalability",
      "시스템의 확장성과 성능 최적화를 배웁니다.",
    ],
    ["캐싱 전략", "caching", "캐싱의 종류와 전략을 배웁니다."],
    ["메시지 큐", "message-queue", "비동기 처리와 메시지 큐를 배웁니다."],
    ["마이크로서비스", "microservices", "마이크로서비스 아키텍처를 배웁니다."],
  ],
  true,
);

const space_m3_lessons = genSimpleLessons(
  "cloud-devops",
  [
    [
      "클라우드 서비스 소개",
      "cloud-intro",
      "AWS, GCP, Azure 등 클라우드 서비스를 배웁니다.",
    ],
    [
      "서버리스 아키텍처",
      "serverless",
      "서버리스 컴퓨팅의 개념과 활용을 배웁니다.",
    ],
    ["인프라 as 코드", "iac", "Terraform, CloudFormation 등 IaC를 배웁니다."],
    [
      "컨테이너 오케스트레이션",
      "container-orchestration",
      "Kubernetes의 기본 개념을 배웁니다.",
    ],
    [
      "DevOps 문화와 실천",
      "devops-culture",
      "DevOps의 철학과 실천 방법을 배웁니다.",
    ],
  ],
  true,
);

const space_m4_lessons = genSimpleLessons(
  "opensource",
  [
    [
      "오픈소스란?",
      "what-is-opensource",
      "오픈소스의 개념과 라이선스를 배웁니다.",
    ],
    [
      "GitHub에서 프로젝트 찾기",
      "finding-projects",
      "기여할 프로젝트를 찾는 방법을 배웁니다.",
    ],
    [
      "첫 기여하기",
      "first-contribution",
      "이슈와 PR로 첫 오픈소스 기여를 해봅니다.",
    ],
    ["코드 리뷰", "code-review", "코드 리뷰의 방법과 에티켓을 배웁니다."],
    [
      "나만의 오픈소스 프로젝트",
      "own-project",
      "자신만의 오픈소스 프로젝트를 시작합니다.",
    ],
  ],
  true,
);

// ============================================================
// Export all lessons
// ============================================================

export const allLessons: LessonData[] = [
  // Track 1: 씨앗
  ...seed_m1_lessons,
  ...seed_m2_lessons,
  ...seed_m3_lessons,
  ...seed_m4_lessons,
  // Track 2: 새싹
  ...sprout_m1_lessons,
  ...sprout_m2_lessons,
  ...sprout_m3_lessons,
  ...sprout_m4_lessons,
  // Track 3: 나무
  ...tree_m1_lessons,
  ...tree_m2_lessons,
  ...tree_m3_lessons,
  ...tree_m4_lessons,
  // Track 4: 산
  ...mountain_m1_lessons,
  ...mountain_m2_lessons,
  ...mountain_m3_lessons,
  ...mountain_m4_lessons,
  // Track 5: 정상
  ...summit_m1_lessons,
  ...summit_m2_lessons,
  ...summit_m3_lessons,
  ...summit_m4_lessons,
  // Track 6: 우주
  ...space_m1_lessons,
  ...space_m2_lessons,
  ...space_m3_lessons,
  ...space_m4_lessons,
];

export async function seedLessons(
  supabase: SupabaseClient,
  insertedModules: Array<{ id: string; slug: string; track_id: string }>,
) {
  console.log("Seeding lessons...");

  // Build module ID map by slug
  const moduleIdMap: Record<string, string> = {};
  for (const m of insertedModules) {
    moduleIdMap[m.slug] = m.id;
  }

  // Map lessons to include module_id
  const lessonsWithIds = allLessons
    .map((l) => {
      const moduleId = moduleIdMap[l.module_slug];
      if (!moduleId) {
        console.warn(`Module not found for slug: ${l.module_slug}`);
        return null;
      }
      return {
        module_id: moduleId,
        title: l.title,
        slug: l.slug,
        description: l.description,
        content: l.content,
        lesson_type: l.lesson_type,
        difficulty: l.difficulty,
        xp_reward: l.xp_reward,
        estimated_minutes: l.estimated_minutes,
        starter_code: l.starter_code || null,
        solution_code: l.solution_code || null,
        test_code: l.test_code || null,
        hints: l.hints,
        sort_order: l.sort_order,
        is_published: l.is_published,
        is_premium: l.is_premium,
      };
    })
    .filter(Boolean);

  // Insert in batches of 20
  const batchSize = 20;
  let insertedCount = 0;
  for (let i = 0; i < lessonsWithIds.length; i += batchSize) {
    const batch = lessonsWithIds.slice(i, i + batchSize);
    const { error } = await supabase.from("lessons").insert(batch);
    if (error) {
      console.error(`Error inserting lessons batch ${i / batchSize}:`, error);
      throw error;
    }
    insertedCount += batch.length;
  }

  console.log(`  Inserted ${insertedCount} lessons`);
}
