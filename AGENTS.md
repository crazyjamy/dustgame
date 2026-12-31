# 게임 수정과 dev 배포

2026-12-08 확정, 2026-12-30 dev 배포 절차 갱신 · [프로젝트 위키 개발 절차](https://github.com/crazyjamy/lmmwiki/blob/main/wiki/save-release.md#development-workflow)

1. 작업 전 위키 목차·변경 기록과 최신 확정 정책, 게임 저장소의 공개판 및 `codex/vercel-preview` 최신 커밋을 확인한다. 기존 dev 변경과 저장 데이터는 보존하고 정책 변경의 영향 화면·문구·보상을 함께 점검한다.
2. 기능 수정은 공개판과 분리된 `codex/vercel-preview`에서 진행한다. 변경 정책에 대응하는 회귀 테스트를 추가하거나 갱신하고, 배포할 정확한 변경분에서 `npm test` 전체를 실행한다. 실행 명령, 통과/실패/건너뜀 수와 실패 원인을 기록한다. 실패 시 수정 후 재실행하고 통과 전에는 배포하지 않는다.
3. 검증을 통과한 원본을 기존 개발 브랜치에 커밋·푸시한다. [playground](https://github.com/crazyjamy/playground)에서 `bash scripts/update.sh`를 실행한다. 원격 최신 커밋을 가져오므로 생성된 `dustgame/VERSION.json`의 `sourceCommit`이 검증한 SHA와 일치하는지 확인한다. 다르면 변경 범위를 다시 검토하고 검증한다. 생성 파일을 검토한 뒤 playground의 main에 커밋·푸시한다. GitHub Pages 배포 성공과 [실제 버전](https://crazyjamy.github.io/playground/dustgame/VERSION.json)을 대조한다. dev 접근 보호 설정은 임의로 변경하지 않는다.
4. [dev](https://crazyjamy.github.io/playground/dustgame/)에서 실제 진입 버튼부터 플레이한다. 모바일 우선으로 확인하고 변경에 따라 PC·한영·공통 디자인 가이드도 검증한다. 개발판 명칭은 dev로 통일하고 결과 보고에는 위 게임 직행 링크를 쓴다. 장면 선택이 필요한 경우에만 [연습 모드](https://crazyjamy.github.io/playground/dustgame/?dev=1)를 함께 안내한다. 원고 미리보기와 실제 해금·보상 수령은 구분한다.
5. 저장·해금·보상 변경 시 기존 저장의 데이터 유지, 새로고침 후 진행도·재화·수령 여부, 중복 수령 방지, 연습 모드 종료 후 일반 기록 유지까지 관련 범위에서 확인한다. dev와 공개판은 같은 출처에서 저장 키로 구분한다. dev의 `playground:` 접두사와 공개판 기록 보존을 확인하고 실제 사용자 기록을 초기화하지 않는다.
6. 작업 결과는 위키와 사용자에게 변경 범위, 테스트 명령 및 수치, 커밋 SHA, 배포 상태와 링크, 실제 플레이 경로·기대/관측 결과, 미확인·실패 항목으로 나누어 보고한다. 인증 보호나 환경 제한으로 접속할 수 없으면 브라우저 검증을 미완료로 기록하고 성공으로 간주하지 않는다.
7. 공개 게임은 프로젝트 담당자의 별도 명시적 승인과 관련 검증 완료 후 승인 범위만 반영한다. 공개 배포 후 해당 커밋과 배포 상태, 변경 경로를 다시 확인하고 dev와 공개판 이력을 각각 기록한다. 문서만 수정하는 작업은 게임 플레이 변경·배포로 보고하지 않는다.
8. 공개 반영은 dev에서 검증된 커밋을 `git cherry-pick -x`로 `main`에 옮기고, 같은 기능을 공개판에서 다시 작성하지 않는다. 공개판 전용 배포 값(`web/VERSION.json`, 캐시 버전 문자열, 공개 전용 파일)은 별도 커밋으로 분리한다. 공개 반영 직후 `main`을 `codex/vercel-preview`에 일반 병합해 두 브랜치의 기준점을 맞춘다. 이때 공개판 전용 배포 값이 충돌하면 dev 값을 유지하고, 공개판에서 직접 고친 내용은 그대로 받는다. 미승인 기능이 섞이므로 `codex/vercel-preview` 전체를 `main`에 병합하지 않는다.
