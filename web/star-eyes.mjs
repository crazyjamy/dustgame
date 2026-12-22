// Shared eye paths; never squash the whole face or a closed stroke.
export function starEyes(face,{sleepy=false,wink=false,young}={}){
 const {gap=9,rx=2.5,ry=3.6}=young||{};
 const eye=(x,side,closed)=>{
  const state=closed?'is-closed':'is-open';
  return `<g class="star-eye ${state} eye-${side}"><ellipse class="eye-open" cx="${x}" cy="48" rx="${rx}" ry="${ry}" opacity="${closed?0:1}"/><path class="eye-rest" d="M${x-3} 47.8 Q${x} 50.8 ${x+3} 47.8" fill="none" stroke="${face}" stroke-width="2.2" stroke-linecap="round" opacity="${closed?1:0}"/><path class="eye-smile" d="M${x-3} 49 Q${x} 44.5 ${x+3} 49" fill="none" stroke="${face}" stroke-width="2.2" stroke-linecap="round" opacity="0"/></g>`;
 };
 return eye(50-gap,'left',sleepy)+eye(50+gap,'right',sleepy||wink);
}
