# 은하계 글래스 디자인 시스템

색상과 유리 효과는 [`web/color-tokens.css`](web/color-tokens.css)에서, 각 화면의 적용 규칙은 [`web/galaxy-theme.css`](web/galaxy-theme.css)에서 관리해요.

## 글자 굵기와 줄 높이

별의 대사에는 `--type-weight-medium`(500), 성장 표의 현재 단계 강조에는 `--type-weight-semibold`(600), 표의 행 제목과 카드 제목에는 `--type-weight-bold`(700)를 써요.
줄 높이는 카드 제목에 `--line-height-145`(1.45), 보조 정보에 `--line-height-150`(1.5), 카드 설명과 성장 표에 `--line-height-160`(1.6)를 써요.

## 모션 토큰

시간과 속도 곡선은 [모션 토큰 CSS](web/motion-tokens.css)에서 관리해요. 기존 동작에는 역할 이름을 쓰고, 새로운 전환은 Material 3 시간 단계와 곡선을 골라요. 선택기나 버튼이 놓인 화면이 달라져도 같은 조작에는 같은 토큰을 써요. [디자인 위키의 시간표와 곡선 선택 기준](https://crazyjamy.github.io/lmmwiki/wiki/design-guide.html#motion-tokens)

| 동작 | 시간 토큰 | 곡선 토큰 |
| --- | --- | --- |
| 버튼 누름과 해제 | 누름 `--motion-press` 80ms, 크기 복귀 `--motion-settle` 160ms | 크기 변화 `--motion-easing-settle` |
| 버튼 표면과 토스트 | `--motion-state` 180ms | `--motion-easing-state` |
| 모험·별자리 엽서 | 기울임 `--motion-settle`, 광택 농도 `--motion-state`, 열 때 한 번 `--motion-postcard-reveal` 1250ms | 기울임·농도 `--motion-easing-settle`, 첫 광택 `--motion-easing-gesture` |
| 조작 아이콘 | `--motion-icon-gesture` 420ms, 도감 타일 간격 `--motion-icon-stagger` 40ms | `--motion-easing-gesture` |
| 별·가구 팝업의 안내 | 한 문장마다 300ms 쉬고 표시 한 줄당 3200ms. 팝업을 열 때마다 한 차례 재생해요. | `--motion-easing-linear` |
| 이야기의 첫 읽기 | `--motion-story-shimmer` 표시 줄당 2000ms | `--motion-easing-linear` |

누르기, 포커스, 화면 이동은 입력 즉시 처리해요. 기기나 게임의 동작 줄이기에서는 엽서 기울임과 아이콘 제스처를 생략해요. 엽서에는 정적인 광택이 남고, 화면 효과까지 끄면 하단의 별 고유색 줄로 발신자를 표현해요.


## Material 3 색상 역할

새 화면의 색을 정할 때는 역할에 맞는 `--color-*` 토큰을 고르고, 바탕과 그 위의 글자·아이콘(`on-*`)을 짝으로 사용해요. 게임에서 쓰는 버튼, 보상, 오류, 유리 효과 토큰은 화면별 역할이 드러나는 이름으로 공통 색상을 참조해요. [Material 3 색상 역할](https://m3.material.io/styles/color/the-color-system)

| 역할 | 기본 바탕 / 글자·아이콘 | 컨테이너 바탕 / 글자·아이콘 | 게임에서 쓰는 곳 |
| --- | --- | --- | --- |
| Primary | `primary` / `on-primary` | `primary-container` / `on-primary-container` | 파란 주요 행동과 선택 상태 |
| Secondary | `secondary` / `on-secondary` | `secondary-container` / `on-secondary-container` | 골드 보상과 안내 |
| Tertiary | `tertiary` / `on-tertiary` | `tertiary-container` / `on-tertiary-container` | 연보라 지속 혜택 |
| Error | `error` / `on-error` | `error-container` / `on-error-container` | 오류와 실패 안내 |

위 이름 앞에 `--color-`를 붙여 사용해요. 각 강조색에는 `*-fixed`, `*-fixed-dim`, `on-*-fixed`, `on-*-fixed-variant`도 있어요. 고정색은 공통 팔레트의 테마 독립 역할로 두고, 기존 게임 화면은 역할에 맞는 기본색과 컨테이너 색을 사용해요.

| 표면 역할 | 토큰 | 기준 색상 |
| --- | --- | --- |
| 기본·어두운 바탕 | `--color-surface`, `--color-surface-dim` | `#101216` |
| 밝은 바탕 | `--color-surface-bright` | `#313840` |
| 컨테이너 밝기 단계 | `--color-surface-container-lowest`, `-low`, 기본, `-high`, `-highest` | `#0A0C10` → `#161A1F` → `#1F242A` → `#252A30` → `#2B3138` |
| 기본·보조 전경 | `--color-on-surface`, `--color-on-surface-variant` | `#EEF5FB`, `#A4ABB4` |
| 조작 경계·구분선 | `--color-outline`, `--color-outline-variant` | `#707881`, `#363C43` |
| 반전 표면·전경·강조 | `--color-inverse-surface`, `--color-inverse-on-surface`, `--color-inverse-primary` | `#EEF5FB`, `#101216`, `#265AA3` |
| 팝업 뒤 가림막·그림자 | `--color-scrim`, `--color-shadow` | `#090B105C`, `#080A0D80` |

## 게임 화면의 색 적용

| 역할 | 토큰 | 색상 | 사용처 |
| --- | --- | --- | --- |
| 파란 강조 | `--color-brand-primary` | `#8DBDFF` | 주요 행동, 선택 상태 |
| 반짝이 | `--color-currency-sparkle` | `#8ECBFF` | 상단 잔액, 상점, 보상 |
| 밝은 회색 | `--color-accent-highlight` | `#C9D1D9` | 보조 강조와 이야기 출처 |
| 골드 | `--color-currency-gold` | `#F1D397` | 골드 잔액과 수령 |
| 화면 배경 | `--color-surface-page` | `#101216` | 화면 바탕과 성운 그라데이션 |
| 카드 | `--color-glass-card` | `#161A1FB0` | 별도 반투명 처리가 필요한 카드 |
| 팝업 | `--color-surface-raised` | `#1F242A` | 별 상세, 대화상자 |
| 설정 팝업 | `--color-glass-reading` | `#161A1FF5` | 안내문, 버튼, 펼치는 설정 |
| 내비게이션 | `--color-glass-surface` | `#1F242ABF` | 하단 메뉴, 토스트 |
| 정보 표면 | `--color-surface-raised` | `#1F242A` | 안내 표 본문과 골드 누적 안내 |
| 표 헤더 | `--color-surface-tag` | `#252A30` | 안내 표의 열 제목 |
| 기본 글자 | `--color-text-primary` | `#EEF5FB` | 제목과 핵심 정보 |
| 보조 글자 | `--color-text-secondary` | `#A4ABB4` | 설명과 수량 |

별 도감 카드와 상점의 요약·모아·설치물·재료에는 불투명한 차콜 면을 사용해요. 별 상세와 대화상자는 한 단계 밝은 불투명 표면을 사용해요. 그림 위의 플로팅 컨트롤에는 반투명 표면을 사용할 수 있어요. 하단 메뉴에는 `--glass-backdrop`으로 5px 흐리게 적용해요. 팝업 뒤는 약하게 어둡게 처리해 별과 궤도의 형태가 보여요. 배경 흐림을 지원하지 않는 브라우저에서는 반투명 색상만 적용해요. 투명도 줄이기를 선택하면 반투명 카드와 메뉴에 불투명한 `--color-surface-panel`을 사용해요. 주요 행동은 파란색, 선택 상태는 채도가 낮은 짙은 파란색, 비활성 버튼은 광택을 뺀 표면으로 표시해요.

별의 파스텔 그라데이션은 `star-art.mjs`의 `starLight`에서 관리해요. 일반 별은 종마다 다른 색이 라벤더빛과 섞이고, 희귀 별은 오팔빛이 더해져요. SVG 캐릭터와 탐사 지도에서 같은 색을 사용해요.

## 안내 표와 골드 상태

- 성장과 골드 안내의 표 본문과 골드 누적 안내 박스는 팝업 바탕보다 한 단계 밝은 정보 표면을 사용해요.
- 표의 열 제목은 한 단계 더 밝은 배경과 기본 글자색으로 구분해요. 행은 `--color-border-subtle`로 구분하고, 골드 누적 안내 제목에는 `--color-currency-gold`를 사용해요.
- 받을 수 있는 골드 아이콘은 3초마다 한 바퀴 돌아요. 약 0.66초 동안 돌고 다음 회전까지 멈춰 있어요. 움직임 감소나 화면 효과 끄기 상태에서는 정지 아이콘을 보여줘요.

## 화면의 시각 위계

| 역할 | 토큰 | 기준 크기 |
| --- | --- | --- |
| 화면·팝업 제목 | `--type-view-title` | 20–24px |
| 구역 제목·현재 목표 | `--type-section-title` | 18px |
| 별·설치물 이름, 기록·회차 제목 | `--type-item-title` | 16px |
| 이야기·관측 기록 본문 | `--type-reading` | 16px |
| 일반 안내·상단 재화 수량 | `--text-body` | 14px |
| 날짜·번호·진행 수량 | `--type-metadata` | 12px |

설치물과 모아는 이름, 지속 혜택, 조작 순으로 읽어요. 현재 진행할 행동에는 파랑, 새 소식과 지금 받을 보상에는 노랑, 지속 혜택에는 연보라를 써요. 생활 수첩은 기록 제목에 날짜와 본문이 뒤따르고, 월간 이야기에서는 최근 회차 읽기를 가장 강하게 표시해요. 구역은 제목과 여백으로 묶고, 키보드 포커스에는 윤곽선을 사용해요.

## 글자 굵기 (2026-12-18 테스트판)

굵기는 다섯 단계예요. 제목과 고른 탭은 모두 `--type-weight-bold`를 써요. 새 스타일은 같은 역할의 기존 컴포넌트를 먼저 확인하고, `web/color-tokens.css`의 토큰을 `font-weight: var(--type-weight-bold)`처럼 참조해요.

| 토큰 | 굵기 |
| --- | ---: |
| `--type-weight-regular` | 400 |
| `--type-weight-medium` | 500 |
| `--type-weight-semibold` | 600 |
| `--type-weight-bold` | 700 |
| `--type-weight-heavy` | 800 |

`npm run test:design`은 숫자 굵기를 직접 쓴 선언과 정의되지 않은 굵기 토큰을 검사해요. 분할 테마와 원본 `galaxy-theme.css`는 항상 함께 갱신해요.

## 줄 높이 (2026-12-18 테스트판)

줄 높이는 `color-tokens.css`의 `--line-height-*` 토큰으로 지정해요. 토큰 이름의 숫자는 배율×100이에요. 도입할 때 이미 쓰던 값을 그대로 옮겨서 화면은 바뀌지 않아요.

| 토큰 | 값 | 주로 쓰는 곳 |
| --- | ---: | --- |
| `--line-height-100` | 1 | 아이콘·숫자 배지처럼 한 줄로 고정하는 요소 |
| `--line-height-120` ~ `--line-height-140` | 1.2–1.4 | 제목, 버튼, 탭처럼 짧은 글자 |
| `--line-height-150` · `--line-height-160` | 1.5 · 1.6 | 메타·설명·일반 안내 |
| `--line-height-170` ~ `--line-height-190` | 1.7–1.9 | 이야기·기록 본문과 말풍선 |
| `--line-height-200` | 2 | 넓은 간격이 필요한 안내 |

중간 값(`--line-height-135`, `--line-height-145`, `--line-height-155`, `--line-height-165`, `--line-height-175`, `--line-height-185`)은 기존 화면을 유지하기 위한 전환용이에요. 새 화면에서는 10 단위 토큰을 먼저 써요. 토큰에 없는 값(1.25, 1.48, 2.1 이상, px 값)은 `tests/fixtures/design-baseline.txt`의 검토된 예외로만 남겨요. `tests/line-height-tokens.test.mjs`는 토큰과 같은 숫자를 직접 쓰면 실패해요.

## 명도와 간격

읽는 글자는 4.5:1, 큰 글자·아이콘·포커스·진행 막대는 3:1 이상이에요. 버튼은 올림과 누름 상태도 확인해요. 비활성 조작은 예외지만 읽어야 하는 조건은 보조 글자색으로 보여 줘요. 흐리게 할 때는 그림에만 불투명도를 쓰고 글자에는 색 토큰을 써요. 토큰 조합은 `tests/color-contrast.test.mjs`, 뒤 배경까지 합친 실제 화면은 `node scripts/check-contrast.mjs <주소>`로 검사해요.

모바일 상단 재화·수첩·설정과 은하계의 배치 버튼에는 `--size-primary-touch-target`(48px)을 적용해요.

이야기 본문은 `--color-text-reading`(#D0D8E0), 날짜와 분류는 `--color-text-secondary`(#A4ABB4)를 사용해요. #1F242A 위에서 각각 10.85:1, 6.74:1이에요. 나리의 성장·루미의 귀환 막대는 #636F7C 트랙에 #B4D4FF를 채우고 수량을 함께 표시해요. 주요 행동은 파랑, 수령은 노랑, 지속 혜택은 연보라예요.

같은 항목의 제목과 날짜는 4px(`--space-caption`), 제목과 첫 내용이나 버튼 사이는 8px(`--space-related`)로 묶어요. 본문 뒤 행동은 12px(`--space-action`), 카드 안쪽은 16px(`--space-panel`), 다른 구역까지는 24px(`--space-section`)을 둬요. 같은 경계에는 부모의 `gap`이나 자식의 여백 중 한 곳에서 간격을 정해요.

| 화면 여백 역할 | 700px 이하 | 701–1023px | 1024px 이상 |
| --- | ---: | ---: | ---: |
| 화면 좌우 여백 `--space-page` | 16px | 24px | 32px |
| 도감·보관함·상점 카드 사이 `--space-grid` | 12px | 16px | 16px |
| 팝업 제목과 본문의 좌우 여백 `--space-dialog` | 16px | 24px | 24px |

버튼은 높이 44px 이상, 모바일 상단 주요 조작은 48px를 확보해요. 달력의 7열 격자는 2px 간격을 쓰고, 직접 탐사 지도와 은하계 배치는 게임 좌표를 사용해요. 위 수치는 웹 게임의 기본 글자 크기 기준이에요. [Material 3 간격 가이드](https://m3.material.io/styles/spacing/overview)

## 별의 성장 윤곽

우주먼지는 납작하거나 둥글거나 비스듬한 작은 알갱이예요. 빛방울이 되면 봉우리·잎·결정처럼 어느 계열인지 처음 드러나요. 별싹과 아기별에서는 각 별의 최종 윤곽을 차례로 34%, 68% 반영해요. 마지막 별 단계에는 완성된 윤곽과 고유 무늬를 함께 표시해요. 예를 들어 시리온은 봉우리에서 다섯 꼭짓점으로 자라고, 해왕성은 기울어진 알갱이의 오른쪽이 파이면서 초승달이 돼요.

도감 상세는 다섯 단계를 같은 그림 칸에 나란히 놓아요. 미발견 별의 큰 초상에는 회색 윤곽색인 `--color-outline`을 사용해요. 은하계와 직접 탐사는 개체의 현재 레벨로 같은 몸 윤곽을 골라요. 5단계 이후에도 완성형을 사용해요. [Material Shapes 참고](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes)

## 행동 중요도별 면 버튼 (2026-12-10 테스트판)

| 역할 | 배경 / 글자 | 예 |
| --- | --- | --- |
| 주요 실행 | `--color-button-primary` (#265AA3) / `--color-button-on-primary` | 출발, 설치, 주요 확인 |
| 강조 보조 | `--color-button-accent` (#293F5E) / `--color-button-on-accent` (#A9D1FF) | 강화, 제작 가능, 부탁 진행 |
| 일반 보조 | `--color-button-neutral` (#303740) / `--color-button-on-neutral` (#D0D8E0) | 회수, 미리보기, 장식 변경 |
| 즉시 보상 | 기존 `--color-reward` / `--color-on-reward` | 실제 보상 받기 |
| 비활성 | `--color-button-disabled` (#2B3138) / `--color-button-on-disabled` (#A0AAB5) | 재화 부족, 잠김 |

비활성 보조 설명은 `--color-button-disabled-detail` (#929CA8), 버튼과 설명 모두 opacity 1. 카드보다 밝은 중립 면으로 경계를 인지시키고 활성 보조보다 낮은 위계를 유지한다.

공통 실행 버튼은 불투명 단색 면, 투명 경계, 그림자와 반사 없이 표시한다. 호버·누름은 역할별 명도 토큰, 키보드 포커스는 2px 공통 윤곽선을 사용한다. 기존 크기·간격·클릭 정책은 유지한다. 탭, 선택 입력, 아이콘 전용 탐색, 카드 하단 텍스트 링크와 카드 자체 외곽선은 별도 구성 규칙 유지. 이야기 다음 화살표 등 탐색 전용 버튼은 기존 방식 유지.

## 팝업, 숫자, 탭

- PC에서는 탐험 수첩을 기준으로 공통 팝업과 별 돌보기 패널에 `--dialog-desktop-width`(40rem)를 사용해요. 모바일은 화면 크기에 맞춰 기존 여백을 사용해요.
- 긴 팝업은 카드 내부에서 스크롤해요. 제목과 닫기 버튼은 상단에 고정하고, 뒤로 지나가는 내용은 글래스 블러와 `--modal-scroll-fade`로 서서히 가려요. 투명도 감소 설정에서는 불투명한 제목 영역을 사용해요.
- 이야기 순번과 단순 집계는 배경이나 테두리 없이 텍스트로 표시해요. 탭의 집계는 해당 탭 안에서 보조 텍스트로 보여줘요.
- 별의 다음 단서와 가구의 다음 레벨·장식 재료는 위에서 아래로 한 문장씩 강조해요. 본문 `#AFBDCE` 위로 중심 `#EFF6FF`, 양옆 `#D3E3F3`인 빛이 지나가요.
- 별 이야기, 은하계 성장 이야기, 작은 쉼터의 기억을 처음 읽을 때 본문에 파란빛이 일정한 속도로 한 번 지나가요. `--motion-story-shimmer`(표시 줄당 2초), `--color-story-shimmer`를 사용해요. 다시 읽을 때와 움직임 감소 또는 화면 효과 끄기 설정에서는 모션 없이 표시해요.
- 이야기의 이전·목차·다음 버튼과 관측 자료는 `--size-reading-target`(44px) 이상의 누름 영역을 사용해요. 다음 편을 읽을 수 있을 때는 파란색으로 강조하고, 잠긴 버튼은 빛 효과 없이 표시해요.
- 별과 기억의 목차는 세로선과 간결한 행으로 연결해요. 현재 읽는 기억에는 선택 표면을, 잠긴 이야기에는 해금 조건을 표시해요. 관측 노트는 펼쳤을 때 사실과 출처 링크가 나타나요.
- 행성 지평선은 선명한 윤곽을 따라 청록, 블루, 보라가 연속적으로 이어지고, 빛은 표면 안쪽으로 은은하게 번져요.

### 목록 필터

- 모은 별과 은하계 꾸미기의 필터는 기본·선택·호버 모두 투명한 표면을 사용해요. 네 항목을 같은 폭으로 배치하고 누름 영역은 `--size-reading-target`(44px) 이상으로 유지해요.
- 필터의 선택 상태는 파란 테두리와 굵은 글자로, 상단 탭의 선택 상태는 밑줄과 굵은 글자로 표시해요. 포커스나 마우스를 올린 상태에서도 선택 표시를 유지해요.
- 필터를 누르면 카드 목록만 바뀌어요. 선택한 항목은 한 개이며 `aria-pressed`와 `aria-controls`로 현재 선택과 바뀌는 목록을 연결해요. 도감 집계는 필터 이름 아래에 표시해요.

## 스위치와 선택 메뉴

- 효과음, 움직임 감소, 반짝이 장식처럼 켜고 끄는 설정에는 스위치를 사용해요. 켜진 상태는 파란 트랙과 오른쪽 손잡이, 꺼진 상태는 차콜 트랙과 왼쪽 손잡이로 표시해요. 이름이나 설명을 눌러도 바뀌고, 키보드 포커스는 테두리로 보여요.
- 조합 재료와 탐사에 함께 갈 별은 같은 Select 스타일을 사용해요. 조합 초기값은 ‘없음’이에요. 브라우저가 지원하면 열리는 목록에서 선택 항목을 파란 배경과 체크로 표시하고, 그 외에는 기기의 선택 메뉴가 열려요.
- 두 컴포넌트의 누름 영역은 `--size-reading-target`(44px)을 공통으로 사용해요. 폼 모서리는 `--radius-field`, 스위치 트랙 색은 `--color-switch-on`과 `--color-switch-off`로 관리해요.

## 스크롤, 단일 선택, 알림, 도움말

- 팝업은 얇은 스크롤바와 고정 제목을 사용해요. 스크롤바 자리를 확보해 내용이 좌우로 움직이지 않도록 하고, 팝업 영역에 키보드 포커스를 두면 직접 스크롤할 수 있어요.
- 루미의 목적지는 Radio Group으로 하나만 골라요. 선택한 경로는 파란 테두리와 라디오 표시가 함께 보이고, 잠긴 경로에는 필요한 레벨을 표시해요. 별을 탐험대에 넣고 빼는 조작은 여러 마리를 선택할 수 있어요.
- 토스트는 PC 오른쪽 아래와 모바일 하단 메뉴 위에 표시해요. 기본 4.5초 뒤 닫히며, 포인터나 키보드 포커스가 알림 위에 있으면 기다려요. 닫기 버튼으로 바로 지울 수 있어요.
- 설정과 하단 메뉴 아이콘의 툴팁은 마우스를 올리거나 키보드로 포커스하면 보여요. Esc로 닫을 수 있어요. 표면과 스크롤바의 색은 `--color-tooltip-surface`, `--color-toast-surface`, `--color-scroll-thumb` 토큰으로 관리해요.
