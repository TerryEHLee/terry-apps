# 개발 규칙 (Branch & Workflow)

모노레포(pnpm + Turborepo). 여러 앱을 한 레포에서 **병렬로 개발**하고, 앱별로 **독립 배포**한다.

## 브랜치
- **`main`** — 안정/배포 포인터. 항상 배포 가능. 프로덕션(Vercel prod / 앱스토어)은 여기 기준.
- **`dev`** — 일상 통합 트렁크. **항상 유지.** 기능들이 여기 모인다.
- **`feat/<앱>-<기능>`** — `dev`에서 분기 → 작업 → 머지 → `dev`. 짧게 살고 삭제.
  - 예: `feat/planner-goal-crud`, `feat/portfolio-about-copy`

## 흐름
1. `dev`에서 `feat/…` 분기
2. 작업 + 커밋 — **앱 스코프**로: `feat(planner): …`, `fix(portfolio): …`
3. `feat/…` → `dev` 머지, 브랜치 삭제
4. 릴리즈 시 `dev` → `main` 승격 병합
5. 모바일 릴리즈는 태그: `planner-v0.1.0`

## 환경 (브랜치 아님, 배포 도구가 담당)
- 웹: 스테이징 = Vercel **브랜치 프리뷰**(자동) / 프로덕션 = `main`
- 모바일: 스테이징 = EAS **preview 채널** / 프로덕션 = EAS **production** + 스토어 제출

## 앱별 명령
```bash
pnpm install                    # 전체 설치
pnpm --filter planner start     # 계획 앱 (Expo)
pnpm --filter portfolio dev     # 포트폴리오 (Next)
```

## 원칙
- 제품은 이 모노레포에, **외주 클라이언트 코드는 별도 레포**.
- 공유 코드는 `packages/`로 추출. 제품이 커지면 단독 레포로 졸업(extract).
- 설계 문서는 `notes/` (비공개, gitignored).
