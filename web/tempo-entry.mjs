// Separate opt-in save. Public access never grants practice tools.
export function useTempoEdition(url,practiceAllowed,practiceActive,native=false){
 if(native||practiceActive||url.searchParams.get('tempo')!=='E')return false;
 return practiceAllowed||(url.origin==='https://crazyjamy.github.io'&&/^\/dustgame\/(index\.html)?$/.test(url.pathname));
}
