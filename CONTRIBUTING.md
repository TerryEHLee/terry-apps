# 개발 규칙 (Branch & Workflow)

모노레포(pnpm + Turborepo). 여러 앱을 한 레포에서 **병렬로 개발**하고, 앱별로 **독립 배포**한다.
같은 규칙을 회사 신사업 모노레포에도 그대로 쓴다.

## 커밋

```
<type>(<앱 또는 패키지>[/<페이지·기능>]): <무엇을 — 한국어 한 줄>
```

예:

```
feat(planner/goals): 목표 진행률 막대 추가
fix(portfolio/case-study): 모바일에서 이미지 잘림 수정
refactor(core/schedule): 반복 일정 계산 함수 분리
chore(repo): turbo 캐시 출력 경로 정리
```

| type | 쓰는 때 |
| --- | --- |
| `feat` | 기능 추가 |
| `fix` | 버그 수정 |
| `refactor` | 동작은 같고 구조만 바꿈 |
| `style` | 화면 다듬기 (여백·색·문구) |
| `docs` | 문서 |
| `test` | 테스트 |
| `chore` | 설정·의존성·잡무 |

- **scope 는 앱 또는 패키지 이름으로 시작한다.** 레포 전체 설정은 `repo`.
- 페이지·기능까지 적으면 `git log --grep "planner/goals"` 로 그 화면의 이력만 볼 수 있다.
- `hotfix` 는 type 이 아니다. 급하게 운영에 올리는 것은 **배포 경로**의 문제고, 커밋은 `fix`.
- 이슈 번호는 협업자가 생기면 끝에 `(#12)` 로 붙인다. 1인 단계에서는 생략.

## 브랜치

- **`main`** — 안정/배포 포인터. 항상 배포 가능. 프로덕션(Vercel prod / 앱스토어)은 여기 기준.
- **`dev`** — 일상 통합 트렁크. **항상 유지.** 기능들이 여기 모인다.
- **`feat/<앱>-<기능>`** — `dev`에서 분기 → 작업 → 머지 → `dev`. 짧게 살고 삭제.
  - 예: `feat/planner-goal-crud`, `feat/portfolio-about-copy`

## 흐름

1. `dev`에서 `feat/…` 분기
2. 작업 + 커밋 (위 형식)
3. `feat/…` → `dev` 머지, 브랜치 삭제
4. `dev` 배포에서 실동작 확인
5. 릴리즈 시 `dev` → `main` 승격 병합
6. 모바일 릴리즈는 태그: `planner-v0.1.0`

## 환경 (브랜치 아님, 배포 도구가 담당)

브랜치는 **코드가 어디까지 합쳐졌나**, 환경은 **어떤 DB·키로 돌아가나**를 나타낸다. 둘을 섞지 않는다.

| 환경 | 웹 | 모바일 (EAS 채널) | DB · 결제 키 |
| --- | --- | --- | --- |
| 작업 확인 | Vercel 브랜치 프리뷰 (자동) | `development` (내 기기) | 개발용 |
| 스테이징 | `dev` 고정 도메인 | `preview` (TestFlight · 내부 테스트) | 개발용 |
| 프로덕션 | `main` | `production` + 스토어 제출 | **운영용** |

- **dev 와 운영은 DB·결제 키를 반드시 나눈다.** 브랜치보다 이것이 먼저다.
- 앱에는 서버가 없다. **preview 앱이 `dev` 서버를 바라보는 것**이 앱의 스테이징이다.
- `staging` 브랜치는 두지 않는다. 다른 개발자나 QA 담당이 함께 올리기 시작하면 그때 `dev`와 `main` 사이에 추가한다.

## 앱별 명령

```bash
pnpm install                    # 전체 설치
pnpm --filter planner start     # 계획 앱 (Expo)
pnpm --filter portfolio dev     # 포트폴리오 (Next)
```

## 원칙

- 제품은 이 모노레포에, **외주 클라이언트 코드는 별도 레포**. 회사 사업 코드도 별도 레포(회사 조직 소유).
- **두 앱 이상이 쓰는 코드는 `packages/`로 추출**, 한 앱만 쓰면 그 앱 안에 둔다. 제품이 커지면 단독 레포로 졸업(extract).
- 의존 방향은 한쪽뿐: 앱 → `packages/`. `packages/`는 앱을 import 하지 않는다.
- 앱 내부는 FSD (`app` · `widgets` · `features` · `entities` · `shared`). 필요한 층만 만든다.
- 설계 문서는 `notes/` (비공개, gitignored).
