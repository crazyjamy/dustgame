// This is a save generation, not a build number. Keep it stable across updates.
export function tempoSaveSuffix(url,practiceAllowed,practiceActive,native=false){
 if(native||practiceActive)return '';
 if(url.origin==='https://crazyjamy.github.io'&&/^\/dustgame(?:\/(?:index\.html)?)?$/.test(url.pathname))return ':E:launch';
 return '';
}

// Retire the old bookmarks without reloading or dropping unrelated parameters.
export function canonicalGameUrl(url,suffix,dev=false){
 if((!dev&&suffix!==':E:launch')||!url.searchParams.has('tempo'))return null;
 const clean=new URL(url);
 clean.searchParams.delete('tempo');
 return clean;
}
