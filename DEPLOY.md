# GitHub Pages에 올리기

배포 주소: https://crazyjamy.github.io/dustgame/
저장소: https://github.com/crazyjamy/dustgame

`main` 브랜치의 `web/` 폴더가 바뀌면 GitHub Actions(`.github/workflows/pages.yml`)가 자동으로 배포해요.

1. 게임 파일(`index.html`, `.mjs`, `.css`, `assets/`)은 저장소의 `web/` 폴더에서 수정하거나 교체해요. 루트에 올리면 배포되지 않아요.
2. `main` 브랜치에 커밋하면 Actions의 **Deploy web to Pages**가 실행돼요. 직접 다시 배포하려면 Actions에서 이 워크플로를 선택하고 **Run workflow**를 눌러요.
3. 처음 한 번은 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔야 해요. 이전 방식(Deploy from a branch → main → /(root))으로 두면 새 구조에서 게임이 열리지 않아요.
4. Actions에서 배포 완료를 확인한 뒤 게임 주소를 열어요. 이전 화면이 보이면 Mac은 Cmd+Shift+R, Windows는 Ctrl+Shift+R로 새로고침해요.

배포 파일에는 빌드·설치가 필요 없어요. 이미지·아이콘은 대부분 코드 안의 SVG이며 파일 경로는 `/dustgame/` 아래에서도 동작하도록 상대 경로를 사용해요. 글꼴을 내려받을 수 없는 환경에서는 기본 글꼴로 표시돼요.

## Vercel 테스트 사이트

게임 변경분은 `npm test` 통과 후 `codex/vercel-preview` 브랜치에 푸시해요. Vercel의 `dustgame-web` 프로젝트가 이 브랜치의 `web/` 폴더를 배포해요. [배포 목록](https://vercel.com/star-1fcf/dustgame-web/deployments)에서 해당 커밋이 `Ready`가 되면 [고정 미리보기 주소](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app)에서 테스트해요.

<a id="itch-html5"></a>

## itch.io 브라우저판 업데이트

itch.io용 게임 소스는 [`release/itch-html5` 브랜치](https://github.com/crazyjamy/dustgame/tree/release/itch-html5/web)에 보관해요. ZIP 이름은 `where-stars-stay-itch.zip`이고 압축을 열면 첫 단계에 `index.html`이 있어야 해요. 영어 안내와 공통 은하계 아이콘을 적용한 빌드는 `1.13.81-7856ff17-itch.3`예요. [이 빌드의 소스](https://github.com/crazyjamy/dustgame/tree/release/itch-html5/web)

| 배포처 | 저장된 언어가 없을 때 | 접속 확인 |
| --- | --- | --- |
| GitHub Pages 공개판 | 한국어 | 기존 웹 방문·첫 플레이 이벤트 |
| itch.io 업로드용 ZIP | 영어 | 같은 GA4 속성의 `itch_game_open` |

이미 선택한 한국어·영어는 재접속 후에도 유지돼요. `itch_game_open`은 게임 화면이 열릴 때 한 번 발생하며, 새로고침도 한 번으로 집계해요.

게임 저장소에서 다음 명령으로 이번 빌드의 파일을 다시 묶을 수 있어요.

```sh
git fetch origin release/itch-html5
git archive --format=zip --output=where-stars-stay-itch.zip FETCH_HEAD:web . ':(exclude).nojekyll'
```

기존 itch.io 게임의 **Edit game → Upload files**에서 같은 이름의 ZIP을 올리고 브라우저 실행 옵션을 확인해요. 게임을 열어 첫 안내 언어를 확인한 후, GA4 **보고서 → 실시간 → 이벤트 이름별 이벤트 수**에서 `itch_game_open`을 확인해요. [검증 결과와 배포 상태](https://crazyjamy.github.io/lmmwiki/wiki/save-release.html#itch-launch)

## 개인정보 처리방침 버전 관리

웹과 모바일 스토어에는 [개인정보 처리방침 주소](https://crazyjamy.github.io/dustgame/privacy.html)를 공통으로 사용해요. 개정 시 `web/privacy.html`에서 기존 본문을 보관하고, 새 버전의 한국어·영어 섹션을 기존 섹션 앞에 추가해요. 두 섹션에 같은 `data-version` 값과 시행일을 넣고, 섹션과 제목에는 고유한 ID를 사용해요. 첫 번째 버전이 기본으로 표시되고, 드롭다운에서 언어와 버전을 고를 수 있어요. 특정 개정본은 `?version=1.0&lang=en`처럼 링크할 수 있어요.

## 기록을 유지하려면

- 업데이트 전 게임의 작은 기록에서 JSON을 한 번 내보내 보관하는 것을 권해요.
- 같은 브라우저에서 같은 `https://crazyjamy.github.io/dustgame/` 주소를 쓰면 기존 자동 저장 기록을 이어가요.
- 테스트 사이트의 기록은 GitHub 주소로 자동 이동하지 않아요. 테스트 사이트에서 내보낸 뒤 GitHub 게임에서 불러와주세요.
- 다른 브라우저·기기나 다른 저장소 주소로 옮길 때도 내보내기와 불러오기를 사용해요.
- 저장 파일 불러오기는 미리보기 후 확인해야 적용돼요. 잘못된 파일이나 지원하지 않는 형식은 현재 기록을 바꾸지 않아요.

`web/.nojekyll`은 빈 파일이에요. iOS·Android 앱 반영은 [모바일 앱 개발](mobile/README.md)을 참고해요.
