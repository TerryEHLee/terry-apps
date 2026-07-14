# terryehlee (monorepo)

pnpm + Turborepo 모노레포.

## 구조
- `apps/portfolio` — 개인 포트폴리오/홍보 사이트 (Next.js)
- `apps/planner` — 목표/계획 앱 (Expo / React Native) — *코드네임 임시*
- `packages/*` — 공유 패키지 (필요 시 추출)

## 개발
```bash
pnpm install
pnpm dev                        # 전체
pnpm --filter portfolio dev     # 포트폴리오 사이트
pnpm --filter planner start     # 계획 앱 (Expo)
```

설계 문서는 `notes/` (비공개, gitignored).

## 원칙
- 제품은 여기 모노레포에, 외주 클라이언트 코드는 별도 레포.
- 공유 코드는 `packages/`로 추출. 제품이 커지면 단독 레포로 졸업(extract).
