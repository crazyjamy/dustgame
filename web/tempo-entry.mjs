// This is a save generation, not a build number. Keep it stable across updates.
export function tempoSaveSuffix(url,practiceAllowed,practiceActive,native=false){
 if(native||practiceActive)return '';
 if(url.origin==='https://crazyjamy.github.io'&&/^\/dustgame(?:\/(?:index\.html)?)?$/.test(url.pathname))return ':E:launch';
 return practiceAllowed&&url.searchParams.get('tempo')==='E'?':E':'';
}

// Retire the old public bookmark without reloading or dropping unrelated parameters.
export function canonicalGameUrl(url,suffix){
 if(suffix!==':E:launch'||!url.searchParams.has('tempo'))return null;
 const clean=new URL(url);
 clean.searchParams.delete('tempo');
 return clean;
}
