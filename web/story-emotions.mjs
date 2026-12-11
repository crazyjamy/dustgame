// Curated chapter beats; not inferred from localization or player behavior.
const rows={
 crumb:'curious surprise love anticipation proud',soot:'calm disappointed confused relief happy',pink:'shy embarrassed confused relief love',puff:'curious anticipation confused focused delight',violet:'sleepy curious worried yawn calm',
 star:'proud shy embarrassed relief proud',milk:'curious anticipation surprise grateful proud',toast:'happy tired embarrassed relief calm',sprout:'curious disappointed doubtful relief proud',moss:'calm worried sad relief love',
 cloud:'love worried confused relief calm',peach:'love lonely worried relief grateful',mint:'curious confused embarrassed relief anticipation',coral:'amused anticipation confused focused love',clover:'anticipation disappointed fear amused happy',
 snow:'calm worried focused relief love',dew:'curious worried confused awe curious',tangerine:'happy worried embarrassed relief love',night:'lonely worried surprise anticipation relief',opal:'proud disappointed confused relief proud',
 linen:'calm worried fear relief calm',cookie:'curious worried annoyed relief grateful',puddle:'curious sad confused calm happy',breeze:'anticipation worried surprise grateful love',honey:'calm shy embarrassed relief grateful',
 ash:'focused doubtful tired relief proud',bubble:'awe disappointed amused curious happy',petal:'love worried sad awe calm',sesame:'curious shy disappointed relief proud',cocoa:'curious worried embarrassed relief calm',
 lemon:'focused tired worried grateful proud',lavender:'curious confused disappointed relief happy',seafoam:'curious confused disappointed relief happy',chestnut:'curious disappointed focused amused proud',lily:'curious shy worried relief love',
 butterfly:'surprise embarrassed disappointed relief proud',sugar:'calm shy embarrassed grateful love',mushroom:'curious confused doubt awe happy',aurora:'awe confused disappointed relief delight',comet:'anticipation disappointed sad curious proud',
 lullaby:'focused confused worried relief calm',ripple:'curious disappointed surprise relief calm',flame:'curious sad disappointed surprise proud',pearl:'curious anticipation confused relief calm',dandelion:'curious worried confused awe love',
 mist:'confused doubt disappointed relief anticipation',ribbon:'love worried annoyed relief love',acorn:'curious embarrassed disappointed relief proud',echo:'curious worried disappointed grateful anticipation',rainbow:'awe confused disappointed relief love'
};
export const chapterEmotions=Object.freeze(Object.fromEntries(Object.entries(rows).map(([id,beats])=>[id,Object.freeze(beats.replaceAll('doubtful','doubt').split(' '))])));
export function storyEmotion(id,kind,index,firstRead){
 if(!firstRead)return null;
 if(kind==='growth')return chapterEmotions[id]?.[index]??null;
 if(kind==='afterword')return {favorite:'calm',route:'relief',friend:'love',complete:'proud'}[index]??null;
 if(kind==='farewell')return 'grateful';
 return null;
}
export function socialEmotion(kind,seed=0){
 const choices={nap:['sleepy','calm'],play:['happy','amused','delight'],favorite:['calm','love','relief']}[kind];
 return choices?choices[Math.abs(Math.floor(seed))%choices.length]:null;
}
