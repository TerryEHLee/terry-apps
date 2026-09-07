# terry-apps

개인 모노레포 — **빌드 중입니다.** 완성된 제품이 아니라, 설계 결정과 커밋 로그를 보여주는 저장소입니다.

## 구성

| 앱 | 설명 | 스택 |
|---|---|---|
| `apps/portfolio` | 개인 포트폴리오 사이트 | Next.js 16 · TypeScript · Tailwind · shadcn/ui · next-intl(ko/en) |
| `apps/planner` | 목표·할일 플래너 (로컬 퍼스트) | Expo(React Native) · expo-router · expo-sqlite + Drizzle |

## 설계 결정

- **Turborepo 모노레포** — 웹과 앱이 설정·규칙을 공유합니다. 회사에서 운영 중인 모노레포 경험을 개인 프로젝트에도 같은 기준으로 적용했습니다.
- **FSD-lite 구조** — `entities / screens / shared` 경계로 나눠, 화면과 데이터 접근을 분리합니다 (`entities/goal/goalRepo.ts`).
- **로컬 퍼스트 데이터 레이어** — 플래너는 서버 없이 기기 안에서 완결됩니다. expo-sqlite + Drizzle로 타입이 스키마에서 추론되게 했습니다 (`src/db/schema.ts`).
- **브랜치 전략** — trunk = `dev`, 기능은 `feat/*` 브랜치에서 머지. 규칙은 `docs/`에 문서화되어 있습니다.

## 상태

| 영역 | 진행 |
|---|---|
| portfolio | 브랜드 v1 · 4-섹션 홈 · 서브 페이지 · 대표 케이스 스터디 콘텐츠 모델 |
| planner | 탭 네비게이션 · Today 화면 · 목표 데이터 레이어 + CRUD |

> 실무 코드(서비스 무중단 이관, 어드민, AI 어시스턴트)는 회사 조직의 비공개 저장소에 있습니다.
> 이 저장소는 지금의 코드 스타일을 보여주는 창입니다 — 커밋 로그를 봐주세요.
