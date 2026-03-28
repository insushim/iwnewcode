import { SupabaseClient } from "@supabase/supabase-js";

interface ChallengeData {
  title: string;
  description: string;
  difficulty: string;
  starter_code: string;
  test_code: string;
  xp_reward: number;
  challenge_date: string;
  language: string;
}

export const dailyChallenges: ChallengeData[] = [
  {
    title: "두 수의 합",
    description:
      "두 정수 a, b를 받아 합을 반환하는 함수 add를 작성하세요.\n\n예시:\n- add(1, 2) → 3\n- add(-1, 1) → 0",
    difficulty: "easy",
    starter_code: "def add(a, b):\n    # 여기에 코드를 작성하세요\n    pass",
    test_code:
      "assert add(1, 2) == 3\nassert add(-1, 1) == 0\nassert add(0, 0) == 0\nassert add(100, 200) == 300",
    xp_reward: 30,
    challenge_date: "2026-03-28",
    language: "python",
  },
  {
    title: "짝수 판별",
    description:
      "정수 n이 짝수인지 판별하는 함수 is_even을 작성하세요.\n\n예시:\n- is_even(4) → True\n- is_even(7) → False",
    difficulty: "easy",
    starter_code: "def is_even(n):\n    pass",
    test_code:
      "assert is_even(4) == True\nassert is_even(7) == False\nassert is_even(0) == True\nassert is_even(-2) == True",
    xp_reward: 30,
    challenge_date: "2026-03-29",
    language: "python",
  },
  {
    title: "문자열 뒤집기",
    description:
      "문자열 s를 뒤집어 반환하는 함수 reverse를 작성하세요.\n\n예시:\n- reverse('hello') → 'olleh'",
    difficulty: "easy",
    starter_code: "def reverse(s):\n    pass",
    test_code:
      "assert reverse('hello') == 'olleh'\nassert reverse('') == ''\nassert reverse('a') == 'a'",
    xp_reward: 30,
    challenge_date: "2026-03-30",
    language: "python",
  },
  {
    title: "팰린드롬 확인",
    description:
      "문자열이 팰린드롬인지 확인하세요. 대소문자를 구분하지 않습니다.\n\n예시:\n- is_palindrome('racecar') → True",
    difficulty: "medium",
    starter_code: "def is_palindrome(s):\n    pass",
    test_code:
      "assert is_palindrome('racecar') == True\nassert is_palindrome('hello') == False\nassert is_palindrome('Madam') == True\nassert is_palindrome('') == True",
    xp_reward: 50,
    challenge_date: "2026-03-31",
    language: "python",
  },
  {
    title: "최대값 찾기",
    description:
      "숫자 리스트에서 가장 큰 값을 반환하세요. (내장 max 함수 사용 금지)\n\n예시:\n- find_max([1, 5, 3, 9, 2]) → 9",
    difficulty: "easy",
    starter_code: "def find_max(numbers):\n    pass",
    test_code:
      "assert find_max([1, 5, 3, 9, 2]) == 9\nassert find_max([1]) == 1\nassert find_max([-1, -5, -3]) == -1",
    xp_reward: 30,
    challenge_date: "2026-04-01",
    language: "python",
  },
  {
    title: "피보나치 수열",
    description:
      "n번째 피보나치 수를 반환하세요.\nfib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2)",
    difficulty: "medium",
    starter_code: "def fibonacci(n):\n    pass",
    test_code:
      "assert fibonacci(0) == 0\nassert fibonacci(1) == 1\nassert fibonacci(6) == 8\nassert fibonacci(10) == 55",
    xp_reward: 50,
    challenge_date: "2026-04-02",
    language: "python",
  },
  {
    title: "이진 탐색",
    description:
      "정렬된 리스트에서 target의 인덱스를 반환하세요. 없으면 -1.\n\n예시:\n- binary_search([1,3,5,7,9], 5) → 2",
    difficulty: "hard",
    starter_code: "def binary_search(arr, target):\n    pass",
    test_code:
      "assert binary_search([1,3,5,7,9], 5) == 2\nassert binary_search([1,3,5,7,9], 1) == 0\nassert binary_search([1,3,5,7,9], 4) == -1\nassert binary_search([], 1) == -1",
    xp_reward: 80,
    challenge_date: "2026-04-03",
    language: "python",
  },
  {
    title: "FizzBuzz",
    description:
      "1부터 n까지 FizzBuzz 결과를 리스트로 반환하세요.\n3의 배수: 'Fizz', 5의 배수: 'Buzz', 15의 배수: 'FizzBuzz', 그 외: 숫자 문자열",
    difficulty: "easy",
    starter_code: "def fizzbuzz(n):\n    pass",
    test_code:
      "result = fizzbuzz(15)\nassert result[2] == 'Fizz'\nassert result[4] == 'Buzz'\nassert result[14] == 'FizzBuzz'\nassert result[0] == '1'",
    xp_reward: 30,
    challenge_date: "2026-04-04",
    language: "python",
  },
  {
    title: "아나그램 확인",
    description:
      "두 문자열이 아나그램인지 확인하세요.\n\n예시:\n- is_anagram('listen', 'silent') → True",
    difficulty: "medium",
    starter_code: "def is_anagram(s1, s2):\n    pass",
    test_code:
      "assert is_anagram('listen', 'silent') == True\nassert is_anagram('hello', 'world') == False\nassert is_anagram('', '') == True",
    xp_reward: 50,
    challenge_date: "2026-04-05",
    language: "python",
  },
  {
    title: "중복 제거",
    description:
      "리스트에서 중복을 제거하고 원래 순서를 유지하세요.\n\n예시:\n- remove_duplicates([1,2,2,3,1]) → [1,2,3]",
    difficulty: "easy",
    starter_code: "def remove_duplicates(lst):\n    pass",
    test_code:
      "assert remove_duplicates([1,2,2,3,1]) == [1,2,3]\nassert remove_duplicates([]) == []\nassert remove_duplicates([1,1,1]) == [1]",
    xp_reward: 30,
    challenge_date: "2026-04-06",
    language: "python",
  },
  {
    title: "소수 판별",
    description:
      "n이 소수인지 판별하세요.\n\n예시:\n- is_prime(7) → True\n- is_prime(4) → False",
    difficulty: "medium",
    starter_code: "def is_prime(n):\n    pass",
    test_code:
      "assert is_prime(2) == True\nassert is_prime(7) == True\nassert is_prime(4) == False\nassert is_prime(1) == False",
    xp_reward: 50,
    challenge_date: "2026-04-07",
    language: "python",
  },
  {
    title: "카이사르 암호",
    description:
      "문자열을 n만큼 시프트하는 카이사르 암호를 구현하세요. 영문 소문자만.\n\n예시:\n- caesar('abc', 1) → 'bcd'",
    difficulty: "medium",
    starter_code: "def caesar(text, shift):\n    pass",
    test_code:
      "assert caesar('abc', 1) == 'bcd'\nassert caesar('xyz', 3) == 'abc'\nassert caesar('hello', 0) == 'hello'",
    xp_reward: 50,
    challenge_date: "2026-04-08",
    language: "python",
  },
  {
    title: "괄호 유효성 검사",
    description:
      "괄호 문자열이 유효한지 확인하세요. (), [], {} 모두 처리.\n\n예시:\n- is_valid('()[]{}') → True\n- is_valid('([)]') → False",
    difficulty: "hard",
    starter_code: "def is_valid(s):\n    pass",
    test_code:
      "assert is_valid('()[]{}') == True\nassert is_valid('([)]') == False\nassert is_valid('{[()]}') == True\nassert is_valid('') == True\nassert is_valid('(') == False",
    xp_reward: 80,
    challenge_date: "2026-04-09",
    language: "python",
  },
  {
    title: "행렬 전치",
    description:
      "2D 리스트(행렬)를 전치하세요.\n\n예시:\n- transpose([[1,2],[3,4]]) → [[1,3],[2,4]]",
    difficulty: "medium",
    starter_code: "def transpose(matrix):\n    pass",
    test_code:
      "assert transpose([[1,2],[3,4]]) == [[1,3],[2,4]]\nassert transpose([[1,2,3]]) == [[1],[2],[3]]",
    xp_reward: 50,
    challenge_date: "2026-04-10",
    language: "python",
  },
  {
    title: "단어 빈도수",
    description:
      "문장에서 각 단어의 등장 횟수를 딕셔너리로 반환하세요.\n\n예시:\n- word_count('hello world hello') → {'hello': 2, 'world': 1}",
    difficulty: "easy",
    starter_code: "def word_count(text):\n    pass",
    test_code:
      "assert word_count('hello world hello') == {'hello': 2, 'world': 1}\nassert word_count('') == {}\nassert word_count('a') == {'a': 1}",
    xp_reward: 30,
    challenge_date: "2026-04-11",
    language: "python",
  },
  {
    title: "최대공약수 (GCD)",
    description:
      "유클리드 호제법으로 최대공약수를 구하세요.\n\n예시:\n- gcd(12, 8) → 4",
    difficulty: "medium",
    starter_code: "def gcd(a, b):\n    pass",
    test_code:
      "assert gcd(12, 8) == 4\nassert gcd(17, 5) == 1\nassert gcd(100, 25) == 25",
    xp_reward: 50,
    challenge_date: "2026-04-12",
    language: "python",
  },
  {
    title: "문자열 압축",
    description:
      "연속된 같은 문자를 압축하세요.\n\n예시:\n- compress('aaabbc') → 'a3b2c1'",
    difficulty: "medium",
    starter_code: "def compress(s):\n    pass",
    test_code:
      "assert compress('aaabbc') == 'a3b2c1'\nassert compress('abc') == 'a1b1c1'\nassert compress('') == ''",
    xp_reward: 50,
    challenge_date: "2026-04-13",
    language: "python",
  },
  {
    title: "리스트 평탄화",
    description:
      "중첩된 리스트를 1차원으로 평탄화하세요.\n\n예시:\n- flatten([1,[2,[3,4]],5]) → [1,2,3,4,5]",
    difficulty: "hard",
    starter_code: "def flatten(lst):\n    pass",
    test_code:
      "assert flatten([1,[2,[3,4]],5]) == [1,2,3,4,5]\nassert flatten([]) == []\nassert flatten([[1],[2],[3]]) == [1,2,3]",
    xp_reward: 80,
    challenge_date: "2026-04-14",
    language: "python",
  },
  {
    title: "로마 숫자 변환",
    description:
      "정수를 로마 숫자 문자열로 변환하세요 (1~3999).\n\n예시:\n- to_roman(42) → 'XLII'",
    difficulty: "hard",
    starter_code: "def to_roman(num):\n    pass",
    test_code:
      "assert to_roman(1) == 'I'\nassert to_roman(4) == 'IV'\nassert to_roman(42) == 'XLII'\nassert to_roman(1994) == 'MCMXCIV'",
    xp_reward: 80,
    challenge_date: "2026-04-15",
    language: "python",
  },
  {
    title: "정렬된 리스트 합치기",
    description:
      "두 정렬된 리스트를 하나의 정렬된 리스트로 합치세요.\n\n예시:\n- merge_sorted([1,3,5], [2,4,6]) → [1,2,3,4,5,6]",
    difficulty: "medium",
    starter_code: "def merge_sorted(a, b):\n    pass",
    test_code:
      "assert merge_sorted([1,3,5], [2,4,6]) == [1,2,3,4,5,6]\nassert merge_sorted([], [1,2]) == [1,2]\nassert merge_sorted([1], []) == [1]",
    xp_reward: 50,
    challenge_date: "2026-04-16",
    language: "python",
  },
  {
    title: "행렬 곱셈",
    description:
      "두 행렬의 곱을 계산하세요.\n\n예시:\n- matrix_mult([[1,2],[3,4]], [[5,6],[7,8]]) → [[19,22],[43,50]]",
    difficulty: "hard",
    starter_code: "def matrix_mult(a, b):\n    pass",
    test_code:
      "assert matrix_mult([[1,2],[3,4]], [[5,6],[7,8]]) == [[19,22],[43,50]]",
    xp_reward: 80,
    challenge_date: "2026-04-17",
    language: "python",
  },
  {
    title: "숫자 뒤집기",
    description:
      "정수를 뒤집어 반환하세요. 음수도 처리합니다.\n\n예시:\n- reverse_int(123) → 321\n- reverse_int(-456) → -654",
    difficulty: "easy",
    starter_code: "def reverse_int(n):\n    pass",
    test_code:
      "assert reverse_int(123) == 321\nassert reverse_int(-456) == -654\nassert reverse_int(0) == 0",
    xp_reward: 30,
    challenge_date: "2026-04-18",
    language: "python",
  },
  {
    title: "이동 평균",
    description:
      "리스트의 k-이동 평균을 계산하세요.\n\n예시:\n- moving_avg([1,2,3,4,5], 3) → [2.0, 3.0, 4.0]",
    difficulty: "medium",
    starter_code: "def moving_avg(nums, k):\n    pass",
    test_code:
      "assert moving_avg([1,2,3,4,5], 3) == [2.0, 3.0, 4.0]\nassert moving_avg([1,2,3], 1) == [1.0, 2.0, 3.0]",
    xp_reward: 50,
    challenge_date: "2026-04-19",
    language: "python",
  },
  {
    title: "계단 오르기",
    description:
      "한 번에 1칸 또는 2칸 오를 수 있을 때, n개의 계단을 오르는 방법의 수를 구하세요.\n\n예시:\n- climb_stairs(4) → 5",
    difficulty: "medium",
    starter_code: "def climb_stairs(n):\n    pass",
    test_code:
      "assert climb_stairs(1) == 1\nassert climb_stairs(2) == 2\nassert climb_stairs(3) == 3\nassert climb_stairs(4) == 5",
    xp_reward: 50,
    challenge_date: "2026-04-20",
    language: "python",
  },
  {
    title: "최대 부분 배열 합",
    description:
      "카데인 알고리즘으로 연속 부분 배열의 최대 합을 구하세요.\n\n예시:\n- max_subarray([-2,1,-3,4,-1,2,1,-5,4]) → 6",
    difficulty: "hard",
    starter_code: "def max_subarray(nums):\n    pass",
    test_code:
      "assert max_subarray([-2,1,-3,4,-1,2,1,-5,4]) == 6\nassert max_subarray([1]) == 1\nassert max_subarray([-1,-2,-3]) == -1",
    xp_reward: 80,
    challenge_date: "2026-04-21",
    language: "python",
  },
  {
    title: "문자열 회전",
    description:
      "문자열 s를 n만큼 왼쪽으로 회전하세요.\n\n예시:\n- rotate('abcdef', 2) → 'cdefab'",
    difficulty: "easy",
    starter_code: "def rotate(s, n):\n    pass",
    test_code:
      "assert rotate('abcdef', 2) == 'cdefab'\nassert rotate('hello', 0) == 'hello'\nassert rotate('ab', 4) == 'ab'",
    xp_reward: 30,
    challenge_date: "2026-04-22",
    language: "python",
  },
  {
    title: "이진수 변환",
    description:
      "10진수를 2진수 문자열로 변환하세요 (bin() 사용 금지).\n\n예시:\n- to_binary(10) → '1010'",
    difficulty: "medium",
    starter_code: "def to_binary(n):\n    pass",
    test_code:
      "assert to_binary(10) == '1010'\nassert to_binary(0) == '0'\nassert to_binary(1) == '1'\nassert to_binary(255) == '11111111'",
    xp_reward: 50,
    challenge_date: "2026-04-23",
    language: "python",
  },
  {
    title: "숫자 야구",
    description:
      "숫자 야구 게임의 스트라이크/볼을 계산하세요.\n\n예시:\n- check('123', '132') → (1, 2)",
    difficulty: "medium",
    starter_code: "def check(answer, guess):\n    pass",
    test_code:
      "assert check('123', '123') == (3, 0)\nassert check('123', '132') == (1, 2)\nassert check('123', '456') == (0, 0)",
    xp_reward: 50,
    challenge_date: "2026-04-24",
    language: "python",
  },
  {
    title: "최장 공통 접두사",
    description:
      "문자열 리스트에서 가장 긴 공통 접두사를 찾으세요.\n\n예시:\n- longest_prefix(['flower','flow','flight']) → 'fl'",
    difficulty: "medium",
    starter_code: "def longest_prefix(strs):\n    pass",
    test_code:
      "assert longest_prefix(['flower','flow','flight']) == 'fl'\nassert longest_prefix(['dog','car','race']) == ''\nassert longest_prefix([]) == ''",
    xp_reward: 50,
    challenge_date: "2026-04-25",
    language: "python",
  },
  {
    title: "미니 계산기",
    description:
      "문자열 수식을 계산하세요 (eval 사용 금지). +, -, *, / 지원.\n\n예시:\n- calc('3 + 5') → 8",
    difficulty: "hard",
    starter_code: "def calc(expression):\n    pass",
    test_code:
      "assert calc('3 + 5') == 8\nassert calc('10 - 3') == 7\nassert calc('4 * 6') == 24\nassert abs(calc('10 / 3') - 3.3333) < 0.01",
    xp_reward: 80,
    challenge_date: "2026-04-26",
    language: "python",
  },
];

export const sampleProjects = [
  {
    title: "가위바위보 게임",
    description: "컴퓨터와 가위바위보를 하는 간단한 게임입니다.",
    code: `import random\n\ndef play():\n    choices = ["가위", "바위", "보"]\n    computer = random.choice(choices)\n    user = input("가위, 바위, 보 중 하나를 입력하세요: ")\n    if user not in choices:\n        print("잘못된 입력입니다!")\n        return\n    print(f"컴퓨터: {computer}")\n    if user == computer:\n        print("비겼습니다!")\n    elif (user == "가위" and computer == "보") or (user == "바위" and computer == "가위") or (user == "보" and computer == "바위"):\n        print("이겼습니다!")\n    else:\n        print("졌습니다!")\n\nif __name__ == "__main__":\n    play()`,
    language: "python",
    is_public: true,
  },
  {
    title: "할 일 관리 (Todo List)",
    description: "커맨드라인에서 할 일을 관리하는 프로그램입니다.",
    code: `import json\nfrom pathlib import Path\n\nTODO_FILE = "todos.json"\n\ndef load_todos():\n    path = Path(TODO_FILE)\n    if path.exists():\n        return json.loads(path.read_text(encoding="utf-8"))\n    return []\n\ndef save_todos(todos):\n    Path(TODO_FILE).write_text(json.dumps(todos, ensure_ascii=False, indent=2), encoding="utf-8")\n\ndef add_todo(title):\n    todos = load_todos()\n    todos.append({"title": title, "done": False})\n    save_todos(todos)\n    print(f"추가됨: {title}")\n\ndef list_todos():\n    todos = load_todos()\n    for i, todo in enumerate(todos, 1):\n        status = "V" if todo["done"] else " "\n        print(f"{i}. [{status}] {todo['title']}")\n\nif __name__ == "__main__":\n    add_todo("파이썬 공부하기")\n    list_todos()`,
    language: "python",
    is_public: true,
  },
  {
    title: "단위 변환기",
    description: "길이, 무게, 온도를 변환하는 프로그램입니다.",
    code: `def convert_length(value, from_unit, to_unit):\n    to_meter = {"mm": 0.001, "cm": 0.01, "m": 1, "km": 1000}\n    meters = value * to_meter[from_unit]\n    return meters / to_meter[to_unit]\n\ndef convert_temp(value, from_unit, to_unit):\n    if from_unit == "C" and to_unit == "F":\n        return value * 9/5 + 32\n    if from_unit == "F" and to_unit == "C":\n        return (value - 32) * 5/9\n    return value\n\nif __name__ == "__main__":\n    print(f"100cm = {convert_length(100, 'cm', 'm')}m")\n    print(f"0C = {convert_temp(0, 'C', 'F')}F")`,
    language: "python",
    is_public: true,
  },
  {
    title: "비밀번호 생성기",
    description: "안전한 랜덤 비밀번호를 생성하는 프로그램입니다.",
    code: `import random\nimport string\n\ndef generate_password(length=16):\n    chars = string.ascii_letters + string.digits + "!@#$%^&*"\n    password = [random.choice(string.ascii_uppercase),\n                random.choice(string.ascii_lowercase),\n                random.choice(string.digits),\n                random.choice("!@#$%^&*")]\n    password += [random.choice(chars) for _ in range(length - 4)]\n    random.shuffle(password)\n    return "".join(password)\n\nif __name__ == "__main__":\n    for _ in range(5):\n        print(generate_password())`,
    language: "python",
    is_public: true,
  },
  {
    title: "간단한 웹 스크래퍼",
    description: "requests와 BeautifulSoup를 사용한 웹 스크래퍼입니다.",
    code: `import requests\nfrom bs4 import BeautifulSoup\n\ndef scrape_headlines(url):\n    response = requests.get(url)\n    soup = BeautifulSoup(response.text, 'html.parser')\n    headlines = []\n    for tag in soup.find_all(['h1', 'h2']):\n        text = tag.get_text(strip=True)\n        if text:\n            headlines.append({'tag': tag.name, 'text': text})\n    return headlines\n\nif __name__ == "__main__":\n    results = scrape_headlines("https://example.com")\n    for item in results:\n        print(f"[{item['tag']}] {item['text']}")`,
    language: "python",
    is_public: true,
  },
];

export async function seedChallenges(supabase: SupabaseClient) {
  console.log("Seeding daily challenges...");

  await supabase
    .from("challenge_submissions")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase
    .from("daily_challenges")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  const { data, error } = await supabase
    .from("daily_challenges")
    .insert(dailyChallenges)
    .select();

  if (error) {
    console.error("Error inserting challenges:", error);
    throw error;
  }

  console.log(`  Inserted ${data.length} daily challenges`);
}

export async function seedProjects(supabase: SupabaseClient) {
  console.log("Seeding sample projects...");
  console.log(
    "  Skipped (requires user_id - projects will be created after first user signup)",
  );
}
