// 케이스 스터디 콘텐츠 모델 — 타입 안전 · 한/영 이중언어.
// 실제 서사는 여기 타입에 맞춰 채우고, 스크린샷·숫자는 placeholder 플래그로
// 눈에 띄는 빈 슬롯을 남긴다. 재료가 준비되면 그 자리만 교체하면 됨.

export type CaseLocale = "ko" | "en";

/** 결과 지표 한 칸. placeholder=true 면 아직 집계 전(숫자 대기) 슬롯으로 렌더. */
export interface CaseMetric {
  value: string;
  label: string;
  placeholder?: boolean;
}

/** 화면/스크린샷 한 장. placeholder=true 면 이미지 대기 슬롯(점선 박스)으로 렌더. */
export interface CaseImage {
  /** public/ 기준 경로. 예: /work/cmate/admin.png */
  src: string;
  alt: string;
  caption?: string;
  placeholder?: boolean;
}

/** 제목 + 문단(들) 블록. Problem / Approach 각 비트에 사용. */
export interface CaseBlock {
  heading: string;
  body: string[];
}

/** 한 언어분 케이스 본문. */
export interface CaseContent {
  /** 카드/상세 상단에 노출되는 클라이언트·프로젝트명 */
  client: string;
  /** 한 줄 정의 */
  tagline: string;
  /** 맡은 역할 — 예: ["기획", "디자인", "개발", "운영"] */
  role: string[];
  period: string;
  stack: string[];
  liveUrl?: string;
  /** 목록 카드용 2~3줄 요약 */
  summary: string;
  /** 이 서비스가 무엇인지 — 상세 페이지 상단 "서비스 소개" 블록 */
  service?: CaseBlock;
  problem: CaseBlock;
  /** 접근·판단 비트들 — "파트너"라는 포지셔닝을 증명하는 핵심 */
  approach: CaseBlock[];
  gallery: CaseImage[];
  metrics: CaseMetric[];
}

export interface CaseStudy {
  slug: string;
  /** 목록 정렬용 (작을수록 먼저) */
  order: number;
  /** 대표 케이스면 true — 홈·목록 상단에 크게 */
  featured: boolean;
  typeLabel: Record<CaseLocale, string>;
  cover: CaseImage;
  ko: CaseContent;
  en: CaseContent;
}

/** 케이스에서 해당 언어 본문을 꺼낸다. */
export function localizeCase(
  study: CaseStudy,
  locale: CaseLocale,
): CaseContent {
  return study[locale];
}
