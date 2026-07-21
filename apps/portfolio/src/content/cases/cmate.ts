import type { CaseStudy } from "./types";

// 대표 케이스 — C-Mate.
// 하나의 실제 프로젝트: 기존 Cafe24 기반 크리스천 결혼 매칭 서비스를
// PHP 레거시 → Next.js 풀스택으로 무중단 리뉴얼하면서
// 매칭 엔진 + 검증 파이프라인 + 관리자 플랫폼을 신규 구축하고 운영까지.
//
// 서사는 실제 코드/문서(FSD 아키텍처, ADR, 이중 DB, 주간 매칭 크론, NICE·서류
// 검증, 감사 로그 등)를 근거로 함. 단, 클라이언트 소유 프로덕션이므로
// 악용 가능한 보안 구현 디테일·실회원 수치는 공개하지 않는다.
// 스크린샷과 실제 성과 숫자는 placeholder 로 남겨둠 — 재료가 준비되면 교체.

export const cmate: CaseStudy = {
  slug: "cmate",
  order: 1,
  featured: true,
  typeLabel: {
    ko: "레거시 리뉴얼 · 신규 구축 · 운영",
    en: "Legacy Renewal · New Build · Ops",
  },
  cover: {
    src: "/work/cmate/cover.png",
    alt: "C-Mate 크리스천 결혼 매칭 서비스",
    placeholder: true,
  },

  ko: {
    client: "C-Mate · 크리스천 결혼 매칭 서비스",
    tagline:
      "레거시에 발목 잡힌 매칭 서비스를, 서비스 중단 없이 모던 풀스택 위에 다시 세우다 — 매칭 엔진과 검증 파이프라인까지 새로.",
    role: ["기획", "디자인", "개발", "운영"],
    period: "2024 – 진행 중",
    stack: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "PostgreSQL · Prisma",
      "레거시 Cafe24 MySQL",
      "TanStack Query · Zustand",
      "Lucia Auth",
      "Cloudflare R2",
      "Vercel",
    ],
    // liveUrl: "https://c-mate.co.kr",  // 공개 노출 여부 확정되면 주석 해제
    summary:
      "PHP 레거시 위의 크리스천 결혼 매칭 서비스를 Next.js 풀스택으로 무중단 리뉴얼. 주간 자동 매칭 엔진, 본인·서류 검증 파이프라인, 매니저 관리자 플랫폼을 신규 구축하고 운영까지 한 사람이.",
    service: {
      heading: "사람이 직접 잇는 크리스천 결혼 매칭 서비스",
      body: [
        "C-Mate는 결혼을 준비하는 크리스천을 매니저(상담사)가 직접 매칭해 주는 멤버십 서비스입니다. 스와이프 앱이 아니라, 검증된 회원을 훈련된 매니저가 손으로 이어주는 신뢰 기반 모델이에요.",
        "회원은 본인·서류 인증을 거쳐 프로필을 만들고 등급을 받은 뒤 매주 매칭을 제공받습니다. 그 뒤에서는 매칭 제공·회원 등급·상담 배정·멤버십 연장·감사 로그까지 매니저 업무 전체를 받쳐주는 관리자 플랫폼이 돌아가고, 6·12개월/프리패스/패스트트랙 멤버십과 Toss 결제, 카카오 알림톡·문자 알림을 포함한 커머스 운영이 함께 붙습니다.",
      ],
    },
    problem: {
      heading: "레거시가 성장의 천장이 되어 있었다",
      body: [
        "Cafe24 기반으로 운영되던 매칭 서비스는 PHP 레거시 위에 쌓여 있었다. 기능을 하나 더할 때마다 비용이 커지고, 사용자 경험은 낡아가고, 매니저는 손으로 메꿔야 하는 일이 늘어갔다.",
        "문제는 서비스가 이미 살아 돌아가고 있다는 것. 실제 회원과 수십만 건의 매칭 데이터가 붙어 있는 채로, 멈추지 않고 갈아엎어야 했다. '언젠가 새로 만들자'가 아니라 '중단 없이 지금부터'가 조건이었다.",
      ],
    },
    approach: [
      {
        heading: "한 번에 엎지 않는다 — 무중단 하이브리드 마이그레이션",
        body: [
          "레거시와 신규 스택을 병렬로 올리고 도메인 단위로 이관했다. 신규는 PostgreSQL(Prisma)을 주 DB로 쓰되, 기존 Cafe24 MySQL은 공유 자산이라 직접 연결 대신 프록시 계층을 두고 파라미터라이즈드 쿼리로만 접근했다 — 서버리스가 강제 종료되기 전에 스스로 끊고 안전하게 대체 흐름으로 넘어가도록 짧은 타임아웃 가드까지.",
          "수십만 행의 매칭 이력을 무손실로 옮기면서도 사용자는 서비스 중단을 겪지 않았다.",
        ],
      },
      {
        heading: "혼자 오래 갈 코드일수록 구조 — FSD + 의사결정 기록",
        body: [
          "Feature-Sliced Design으로 레이어(app·features·entities·widgets·shared)를 갈랐고, 표시·계산 로직은 단일 출처(SoT) 헬퍼 한 곳을 반드시 거치게 강제했다.",
          "중요한 판단은 ADR(아키텍처 결정 기록)로 남겨, 미래의 나와 리뷰어가 '왜 이렇게 했는지'를 코드가 아니라 문서에서 추적할 수 있게 했다.",
        ],
      },
      {
        heading: "서비스의 심장 — 공정성까지 계산하는 매칭 엔진",
        body: [
          "매주 회원을 매니저에게 자동 배정하는 엔진을 새로 만들었다. 금요일 시뮬레이션 → 토요일 실적용의 2단계 스케줄로, 사람이 결과를 검토하고 손볼 창을 사이에 뒀다.",
          "회원 등급·태그·업무 유형 가중치로 부하를 계산하고, 직전 담당자 회피와 제외 조건을 반영한 뒤, 배정의 편차·표준편차·변동계수까지 통계로 내 '정말 공정하게 갈렸는지'를 스스로 검증하게 했다.",
        ],
      },
      {
        heading: "신뢰가 곧 제품 — 본인·서류 검증 파이프라인",
        body: [
          "결혼 매칭에서 신뢰는 부가 기능이 아니라 제품 그 자체다. 본인인증(NICE)에 더해, 공공기관 서류 자동 조회로 혼인·가족관계까지 확인하는 문서 검증 파이프라인을 붙였다.",
          "조회된 서류는 회원 프로필과 자동 대조해, 관리자가 불일치를 한눈에 보고 판단할 수 있게 했다.",
        ],
      },
      {
        heading: "민감정보를 다룬다는 것 — 보안·프라이버시 기본기",
        body: [
          "실명·생년월일·인증 서류가 오가는 서비스라 기본기부터 깔았다. 민감 문서는 단기 만료 방식으로만 내려주고, 발급 링크는 일회용·만료 토큰과 이중 소유권 검증으로 잠갔다.",
          "목록과 이미지의 실명 노출을 마스킹하고, 개인정보 페이지는 검색 색인에서 제외했으며, 관리자 행위는 트랜잭션 안에서 감사 로그로 남겨 추적 가능하게 했다.",
        ],
      },
      {
        heading: "1인 풀사이클 — 그러나 팀급 프로세스",
        body: [
          "기획·디자인·개발·운영을 한 사람이 관통하면서도, 혼자라는 이유로 프로세스를 포기하지 않았다. 이슈 트래커 기반으로 일하고(외부 도구의 200건 넘는 이슈를 자체 트래커로 이관), 여러 워크트리를 트렁크 기반으로 병렬 운용하며, 리뷰가 필요한 변경은 별도 경로로 분리했다.",
          "출시가 끝이 아니라 운영·핫픽스까지 같은 손으로 책임진다.",
        ],
      },
    ],
    gallery: [
      {
        src: "/work/cmate/user.png",
        alt: "사용자 매칭 화면",
        caption: "사용자 — 매칭 경험",
        placeholder: true,
      },
      {
        src: "/work/cmate/admin.png",
        alt: "매니저 관리자 대시보드",
        caption: "매니저 — 관리자 플랫폼",
        placeholder: true,
      },
      {
        src: "/work/cmate/matching.png",
        alt: "주간 자동 매칭 배정 화면",
        caption: "주간 자동 매칭 엔진",
        placeholder: true,
      },
    ],
    metrics: [
      { value: "무중단", label: "레거시 리뉴얼 중 서비스 중단 없음" },
      { value: "1인", label: "기획·디자인·개발·운영 풀사이클" },
      { value: "이중 DB", label: "PostgreSQL + 레거시 MySQL 하이브리드" },
      { value: "○○", label: "누적 회원·매칭 규모", placeholder: true },
    ],
  },

  en: {
    client: "C-Mate · Christian Marriage Matching Service",
    tagline:
      "Rebuilding a legacy-bound matching service on a modern full stack — with zero downtime — down to a new matching engine and verification pipeline.",
    role: ["Product", "Design", "Development", "Operations"],
    period: "2024 – Ongoing",
    stack: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "PostgreSQL · Prisma",
      "Legacy Cafe24 MySQL",
      "TanStack Query · Zustand",
      "Lucia Auth",
      "Cloudflare R2",
      "Vercel",
    ],
    // liveUrl: "https://c-mate.co.kr",
    summary:
      "Zero-downtime renewal of a PHP-legacy Christian marriage-matching service onto a Next.js full stack — a weekly auto-matching engine, an identity/document verification pipeline, and a manager admin platform, all newly built and operated by one person.",
    service: {
      heading: "A manager-run Christian marriage-matching service",
      body: [
        "C-Mate is a membership service where trained managers personally match marriage-minded Christian singles — a trust-first, human-curated model, not a swipe app.",
        "Members pass identity and document verification, build a profile, receive a grade, and are matched weekly. Behind them runs a full admin platform powering the managers' work end to end — match provisioning, member grading, consultation assignment, membership extension, and audit logging — alongside memberships (6/12-month, free-pass, fast-track), Toss payments, and KakaoTalk/SMS notifications.",
      ],
    },
    problem: {
      heading: "The legacy had become the ceiling on growth",
      body: [
        "The matching service ran on a Cafe24-based PHP legacy. Every new feature cost more, the user experience aged, and managers had to patch gaps by hand.",
        "The catch: the service was already live. It had to be rebuilt without stopping — real members and hundreds of thousands of matching records attached, no downtime. Not 'someday we'll rewrite it,' but 'starting now, without interruption.'",
      ],
    },
    approach: [
      {
        heading: "No big-bang rewrite — a zero-downtime hybrid migration",
        body: [
          "Legacy and new stack ran in parallel, migrated domain by domain. The new stack uses PostgreSQL (Prisma) as its primary DB, while the existing Cafe24 MySQL — a shared asset — is reached through a proxy layer with parameterized queries only, never a direct connection, guarded by a short timeout that cuts off and falls back safely before the serverless function is force-killed.",
          "Hundreds of thousands of matching records were migrated without loss, and users never experienced an outage.",
        ],
      },
      {
        heading: "Structure for code that lives long — FSD + decision records",
        body: [
          "Feature-Sliced Design splits the layers (app · features · entities · widgets · shared), and display/computation logic is forced through single-source-of-truth helpers.",
          "Significant decisions are captured as ADRs (Architecture Decision Records), so a future me — and any reviewer — can trace the 'why' from documentation, not by reverse-engineering the code.",
        ],
      },
      {
        heading: "The heart of the service — a matching engine that measures fairness",
        body: [
          "A new engine auto-assigns members to managers each week, on a two-stage schedule — a Friday simulation, then a Saturday apply — leaving a window in between for a human to review and adjust.",
          "It computes load from member grade, tags, and work-type weights, applies last-provider avoidance and exclusion rules, then measures the assignment's own variance, standard deviation, and coefficient of variation to verify it actually distributed fairly.",
        ],
      },
      {
        heading: "Trust is the product — an identity & document verification pipeline",
        body: [
          "In marriage matching, trust isn't a feature — it's the product. Beyond identity verification (NICE), a document pipeline auto-retrieves government records to confirm marital and family status.",
          "Retrieved documents are automatically cross-checked against the member's profile, so an operator can see and judge any mismatch at a glance.",
        ],
      },
      {
        heading: "Handling sensitive data — security & privacy fundamentals",
        body: [
          "With real names, birth dates, and verification documents in flight, the fundamentals come first. Sensitive documents are served only through short-lived, expiring access, and issuance links are locked behind one-time, expiring tokens with dual ownership checks.",
          "Real names are masked in lists and images, personal-data pages are excluded from search indexing, and admin actions are written to an audit log inside the same transaction so they stay traceable.",
        ],
      },
      {
        heading: "Solo full-cycle — but a team-grade process",
        body: [
          "Planning, design, development, and operations run through one person — without giving up process for being solo. Work is issue-tracker driven (200+ issues migrated off an external tool into a purpose-built tracker), multiple worktrees run trunk-based in parallel, and changes needing review are split onto a separate path.",
          "Launch isn't the finish line; operations and hotfixes are owned by the same hands.",
        ],
      },
    ],
    gallery: [
      {
        src: "/work/cmate/user.png",
        alt: "User matching screen",
        caption: "User — matching experience",
        placeholder: true,
      },
      {
        src: "/work/cmate/admin.png",
        alt: "Manager admin dashboard",
        caption: "Manager — admin platform",
        placeholder: true,
      },
      {
        src: "/work/cmate/matching.png",
        alt: "Weekly auto-assignment screen",
        caption: "Weekly auto-matching engine",
        placeholder: true,
      },
    ],
    metrics: [
      { value: "Zero", label: "downtime during the legacy renewal" },
      { value: "Solo", label: "plan · design · build · ops, full cycle" },
      { value: "Dual-DB", label: "PostgreSQL + legacy MySQL hybrid" },
      { value: "○○", label: "cumulative members · matches", placeholder: true },
    ],
  },
};
