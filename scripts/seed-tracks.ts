import { SupabaseClient } from "@supabase/supabase-js";

export interface TrackData {
  title: string;
  slug: string;
  description: string;
  icon_url: string;
  color: string;
  difficulty: string;
  estimated_hours: number;
  is_published: boolean;
  is_premium: boolean;
  sort_order: number;
}

export interface ModuleData {
  track_slug: string;
  title: string;
  slug: string;
  description: string;
  sort_order: number;
  is_published: boolean;
}

export const tracks: TrackData[] = [
  {
    title: "씨앗",
    slug: "seed",
    description:
      "프로그래밍의 첫 걸음을 시작하세요. 컴퓨터의 기본 원리와 코딩의 기초를 배웁니다.",
    icon_url: "/icons/seed.svg",
    color: "#4CAF50",
    difficulty: "beginner",
    estimated_hours: 20,
    is_published: true,
    is_premium: false,
    sort_order: 1,
  },
  {
    title: "새싹",
    slug: "sprout",
    description:
      "기본기를 다지고 실력을 키워보세요. 변수, 조건문, 반복문 등 핵심 개념을 마스터합니다.",
    icon_url: "/icons/sprout.svg",
    color: "#8BC34A",
    difficulty: "beginner",
    estimated_hours: 30,
    is_published: true,
    is_premium: false,
    sort_order: 2,
  },
  {
    title: "나무",
    slug: "tree",
    description:
      "탄탄한 기초 위에 실력을 쌓아보세요. 함수, 자료구조, 알고리즘의 기본을 배웁니다.",
    icon_url: "/icons/tree.svg",
    color: "#2196F3",
    difficulty: "intermediate",
    estimated_hours: 40,
    is_published: true,
    is_premium: false,
    sort_order: 3,
  },
  {
    title: "산",
    slug: "mountain",
    description:
      "더 높은 곳을 향해 도전하세요. 객체지향, API, 데이터베이스 등 중급 개념을 학습합니다.",
    icon_url: "/icons/mountain.svg",
    color: "#FF9800",
    difficulty: "intermediate",
    estimated_hours: 50,
    is_published: true,
    is_premium: true,
    sort_order: 4,
  },
  {
    title: "정상",
    slug: "summit",
    description:
      "정상을 향한 마지막 도전. 웹 개발, 프레임워크, 배포 등 실전 기술을 익힙니다.",
    icon_url: "/icons/summit.svg",
    color: "#9C27B0",
    difficulty: "advanced",
    estimated_hours: 60,
    is_published: true,
    is_premium: true,
    sort_order: 5,
  },
  {
    title: "우주",
    slug: "space",
    description:
      "한계를 넘어 우주로! AI, 머신러닝, 시스템 설계 등 고급 주제를 탐험합니다.",
    icon_url: "/icons/space.svg",
    color: "#673AB7",
    difficulty: "advanced",
    estimated_hours: 80,
    is_published: true,
    is_premium: true,
    sort_order: 6,
  },
];

export const modules: ModuleData[] = [
  // Track 1: 씨앗 (seed)
  {
    track_slug: "seed",
    title: "컴퓨터는 어떻게 생각할까?",
    slug: "how-computers-think",
    description: "컴퓨터의 기본 원리와 프로그래밍의 개념을 배웁니다.",
    sort_order: 1,
    is_published: true,
  },
  {
    track_slug: "seed",
    title: "첫 프로그래밍 언어",
    slug: "first-language",
    description: "Python으로 첫 코드를 작성해봅니다.",
    sort_order: 2,
    is_published: true,
  },
  {
    track_slug: "seed",
    title: "데이터 다루기",
    slug: "handling-data",
    description: "변수, 문자열, 숫자 등 기본 데이터 타입을 배웁니다.",
    sort_order: 3,
    is_published: true,
  },
  {
    track_slug: "seed",
    title: "선택과 반복",
    slug: "selection-and-loops",
    description: "조건문과 반복문으로 프로그램의 흐름을 제어합니다.",
    sort_order: 4,
    is_published: true,
  },

  // Track 2: 새싹 (sprout)
  {
    track_slug: "sprout",
    title: "함수의 세계",
    slug: "world-of-functions",
    description: "코드를 재사용하는 방법, 함수를 배웁니다.",
    sort_order: 1,
    is_published: true,
  },
  {
    track_slug: "sprout",
    title: "리스트와 딕셔너리",
    slug: "lists-and-dicts",
    description: "데이터를 모아서 관리하는 방법을 배웁니다.",
    sort_order: 2,
    is_published: true,
  },
  {
    track_slug: "sprout",
    title: "파일 입출력",
    slug: "file-io",
    description: "파일을 읽고 쓰는 방법을 배웁니다.",
    sort_order: 3,
    is_published: true,
  },
  {
    track_slug: "sprout",
    title: "에러와 디버깅",
    slug: "errors-and-debugging",
    description: "오류를 이해하고 수정하는 방법을 배웁니다.",
    sort_order: 4,
    is_published: true,
  },

  // Track 3: 나무 (tree)
  {
    track_slug: "tree",
    title: "객체지향 프로그래밍",
    slug: "oop-basics",
    description: "클래스와 객체의 세계로 들어갑니다.",
    sort_order: 1,
    is_published: true,
  },
  {
    track_slug: "tree",
    title: "자료구조 기초",
    slug: "data-structures",
    description: "스택, 큐, 연결 리스트 등 기본 자료구조를 배웁니다.",
    sort_order: 2,
    is_published: true,
  },
  {
    track_slug: "tree",
    title: "알고리즘 입문",
    slug: "algorithms-intro",
    description: "정렬, 탐색 등 기본 알고리즘을 배웁니다.",
    sort_order: 3,
    is_published: true,
  },
  {
    track_slug: "tree",
    title: "모듈과 패키지",
    slug: "modules-and-packages",
    description: "코드를 구조화하고 외부 라이브러리를 사용합니다.",
    sort_order: 4,
    is_published: true,
  },

  // Track 4: 산 (mountain)
  {
    track_slug: "mountain",
    title: "웹 개발 기초",
    slug: "web-basics",
    description: "HTML, CSS, JavaScript의 기초를 배웁니다.",
    sort_order: 1,
    is_published: true,
  },
  {
    track_slug: "mountain",
    title: "API와 데이터",
    slug: "api-and-data",
    description: "REST API를 이해하고 데이터를 주고받습니다.",
    sort_order: 2,
    is_published: true,
  },
  {
    track_slug: "mountain",
    title: "데이터베이스 기초",
    slug: "database-basics",
    description: "SQL과 데이터베이스의 기본을 배웁니다.",
    sort_order: 3,
    is_published: true,
  },
  {
    track_slug: "mountain",
    title: "버전 관리와 협업",
    slug: "git-and-collab",
    description: "Git을 사용한 버전 관리와 협업을 배웁니다.",
    sort_order: 4,
    is_published: true,
  },

  // Track 5: 정상 (summit)
  {
    track_slug: "summit",
    title: "프론트엔드 프레임워크",
    slug: "frontend-framework",
    description: "React를 사용한 모던 웹 개발을 배웁니다.",
    sort_order: 1,
    is_published: true,
  },
  {
    track_slug: "summit",
    title: "백엔드 개발",
    slug: "backend-dev",
    description: "Node.js로 서버를 만들어봅니다.",
    sort_order: 2,
    is_published: true,
  },
  {
    track_slug: "summit",
    title: "인증과 보안",
    slug: "auth-and-security",
    description: "사용자 인증과 보안의 기초를 배웁니다.",
    sort_order: 3,
    is_published: true,
  },
  {
    track_slug: "summit",
    title: "배포와 운영",
    slug: "deployment",
    description: "프로젝트를 배포하고 운영하는 방법을 배웁니다.",
    sort_order: 4,
    is_published: true,
  },

  // Track 6: 우주 (space)
  {
    track_slug: "space",
    title: "AI와 머신러닝",
    slug: "ai-ml-intro",
    description: "인공지능과 머신러닝의 기초를 배웁니다.",
    sort_order: 1,
    is_published: true,
  },
  {
    track_slug: "space",
    title: "시스템 설계",
    slug: "system-design",
    description: "대규모 시스템을 설계하는 방법을 배웁니다.",
    sort_order: 2,
    is_published: true,
  },
  {
    track_slug: "space",
    title: "클라우드와 DevOps",
    slug: "cloud-devops",
    description: "클라우드 서비스와 DevOps 문화를 배웁니다.",
    sort_order: 3,
    is_published: true,
  },
  {
    track_slug: "space",
    title: "오픈소스와 커뮤니티",
    slug: "opensource",
    description: "오픈소스 프로젝트에 기여하는 방법을 배웁니다.",
    sort_order: 4,
    is_published: true,
  },
];

export async function seedTracks(supabase: SupabaseClient) {
  console.log("Seeding tracks...");

  // Delete existing data
  await supabase
    .from("lessons")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase
    .from("modules")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");
  await supabase
    .from("tracks")
    .delete()
    .neq("id", "00000000-0000-0000-0000-000000000000");

  // Insert tracks
  const { data: insertedTracks, error: trackError } = await supabase
    .from("tracks")
    .insert(tracks)
    .select();

  if (trackError) {
    console.error("Error inserting tracks:", trackError);
    throw trackError;
  }

  console.log(`  Inserted ${insertedTracks.length} tracks`);

  // Build track ID map
  const trackIdMap: Record<string, string> = {};
  for (const t of insertedTracks) {
    trackIdMap[t.slug] = t.id;
  }

  // Insert modules
  const modulesWithIds = modules.map((m) => ({
    track_id: trackIdMap[m.track_slug],
    title: m.title,
    slug: m.slug,
    description: m.description,
    sort_order: m.sort_order,
    is_published: m.is_published,
  }));

  const { data: insertedModules, error: moduleError } = await supabase
    .from("modules")
    .insert(modulesWithIds)
    .select();

  if (moduleError) {
    console.error("Error inserting modules:", moduleError);
    throw moduleError;
  }

  console.log(`  Inserted ${insertedModules.length} modules`);

  return { trackIdMap, insertedModules };
}
