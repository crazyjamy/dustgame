# 게임 수정과 테스트 배포

게임을 수정할 때마다 배포할 변경분으로 `npm test`를 실행한다. 통과하면 해당 작업의 변경분을 `codex/vercel-preview`에 커밋하고 푸시한다. 기존 미리보기 브랜치의 변경과 로컬 작업을 보존한다.

Vercel에서 해당 커밋의 배포가 `Ready`인지 확인하고 [프로젝트 테스트 사이트](https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app)에서 변경한 웹 기능을 확인한다. 테스트나 배포가 실패하면 원인을 확인하고 결과를 알린다. 정식 배포는 별도 요청에 따라 진행한다.
