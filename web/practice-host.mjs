// The public game and native builds never enter practice mode, even with old flags or deep links.
export function isPracticeHost(hostname) {
 return ['dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app','localhost','127.0.0.1'].includes(hostname);
}
