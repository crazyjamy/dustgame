// This is a save generation, not a build number. Keep it stable across updates.
export function tempoSaveSuffix(url,practiceAllowed,practiceActive,native=false){
 if(native||practiceActive)return '';
 if(url.origin==='https://crazyjamy.github.io'&&/^\/dustgame(?:\/(?:index\.html)?)?$/.test(url.pathname))return ':E:launch';
 return practiceAllowed&&url.searchParams.get('tempo')==='E'?':E':'';
}
