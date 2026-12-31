import {storyStep,storyRow,recordGroup} from './story-timeline.mjs?v=galaxy-stories-100-20261213';
import {storyNavigation} from './story-navigation.mjs?v=galaxy-stories-100-20261213';
import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
import {art, postcardFigure, constellationFigure, isSeoulFigure} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {storyParagraph,observationNote} from './story-text.mjs?v=galaxy-stories-100-20261213';
import {postcardCard} from './journal-components.mjs?v=galaxy-stories-100-20261213';
import { monthlyStories } from './monthly-story-data.mjs?v=galaxy-stories-100-20261213';
import { observingNotebook } from './constellation.mjs?v=galaxy-stories-100-20261213';
import { availableStories, activeStory, status, seoulNeeds } from './monthly-sky.mjs?v=galaxy-stories-100-20261213';

const stamps = Object.fromEntries(`And ✧ Ant ⚙ Aps 🪶 Aqr 🏺 Aql 🦅 Ara 🔥 Ari 🐏 Aur 🐐 Boo ✴ Cae ✒ Cam 🦒 Cnc 🐝 CVn 🌀 CMa ✦ CMi △ Cap 🐐 Car ⚓ Cas ✧ Cen ✉ Cep ♖ Cet 🐋 Cha 🍃 Cir ◯ Col 🕊 Com 🎀 CrA ♕ CrB ♛ Crv 🪶 Crt 🏺 Cru ✛ Cyg 🦢 Del 🐬 Dor 🐟 Dra 🐉 Equ ♘ Eri ≋ For 🪟 Gem ♊ Gru 🪶 Her ✧ Hor ◷ Hya 🐍 Hyi ✉ Ind 🗺 Lac 🦎 Leo ♌ LMi 🐾 Lep 🐇 Lib ⚖ Lup 🐾 Lyn 🐾 Lyr ♫ Men ⛰ Mic 🔬 Mon 🌹 Mus 🪽 Nor 📐 Oct ◎ Oph 🐍 Ori ✦ Pav 🦚 Peg 🪽 Per ✧ Phe 🪶 Pic 🎨 Psc 🐟 PsA ◯ Pup ⚓ Pyx 🧭 Ret ▦ Sge ➶ Sgr 🫖 Sco ♏ Scl ◒ Sct 🛡 Ser 🐍 Sex ◴ Tau ♉ Tel 🔭 Tri △ TrA △ Tuc ☁ UMa 🐻 UMi ✧ Vel ⛵ Vir 🌾 Vol 🐟 Vul 🦊`.split(' ').reduce((pairs, value, i, all) => i%2 ? pairs : [...pairs,[value,all[i+1]]],[]));

export function monthlyViews({esc,copy=(ko)=>ko}) {
  const openedEpisodes=new Set();
  const byId = id => monthlyStories.find(s => s.id === id);
  const cover = (s, showMotif) => '<div class="month-cover"><span aria-hidden="true">'+stamps[s.id]+'</span><b>'+esc(s.name)+'</b>'+(showMotif?'<p>'+esc(s.motif)+'</p>':'')+'</div>';
  function storyIcon(s) {
    const figure = postcardFigure(s.name);
    return figure ? art(figure, figure[1].length, true) : (stamps[s.id] || '✧');
  }
  function postcard(s, sender, portrait, color) {
    return postcardCard({title: s.name, body: s.letter, sender, portrait, color, stamp: storyIcon(s)});
  }
function episodeCard(story,index,label,buttonLabel){
 const [title,body]=story.episodes[index];
 const opening=body.split(/(?<=요\.|다\.|[!?])\s+/)[0];
 return `<article class="month-latest story-lead" data-card-surface="surface"><small data-card-part="meta">${esc(label)}</small><h3 data-card-part="title">${esc(title)}</h3><p data-card-part="description">${esc(opening)}</p><button class="text-button detail-link" data-card-part="footer" data-month-read="${story.id}-${index}">${esc(buttonLabel)}</button></article>`;
}
  function panel(state,day,id) {
    const released = availableStories(state,day);
    const selected = byId(id);
    const target = activeStory(state,day);
    const s = released.includes(selected) ? selected : target;
    let page = '<p>아직 관측한 별자리가 없어요.</p>';
    if (s) {
      const p = status(state,s,day);
      const options = released.map(t=>'<option value="'+t.id+'" '+(t===s?'selected':'')+'>'+esc(t.name)+'</option>').join('');
      const progress = p.cardReady ? copy('마지막 이야기까지 열렸어요.','All chapters unlocked.')
        : target?.id===s.id ? copy('오늘의 랜덤 탐험 귀환마다 한 편이 열려요.','Each random expedition return today unlocks one chapter.')
        : copy('다시 관측할 수 있는 날이나 먼 하늘 탐험에서 이어서 모아요.','Continue when this constellation returns or is available for distant expeditions.');
      const actions = !p.cardReady && target?.id===s.id
        ? '<button class="button primary full" data-month-trip="'+s.id+'">'+esc(copy('별빛을 모으러 탐험하기','Explore for starlight'))+'</button>' : '';
      const rows = s.episodes.map(([title],i)=>{
        const open=i<p.opened;
        return storyStep(open,{title,label:copy((i+1)+'화 · '+(open?'읽기':'별빛 대기'),'Episode '+(i+1)+' · '+(open?'Read':'Awaiting starlight')),available:open,action:`data-month-read="${s.id}-${i}"`});
      }).join('');
      page='<label for="monthlyArchive">'+copy('관측한 별자리 이야기','Observed constellation stories')+'</label><div class="select-field"><select id="monthlyArchive">'+options+'</select></div><h3>'+esc(s.title)+'</h3><p class="month-count">'+p.opened+'/5편 열림 · 귀환 별빛 '+p.credits+'/5개</p><p>'+progress+'</p>'+actions+'<ol class="growth-timeline" role="list">'+rows+'</ol>'+
        (p.cardReady?'<button class="month-card-link" data-month-card="'+s.id+'">'+cover(s,true)+'<b>완성 엽서 읽기</b></button>':'');
    }
    return '<section id="skyMonthly" class="monthly-book" aria-label="관측한 별자리 이야기">'+page+'</section>';
  }
  function archive(state,day,page=(_,items,render)=>render(items)) {
    const notes=new Set(observingNotebook(state).notes.map(n=>n.name));
    const all=availableStories(state,day).filter(s=>status(state,s,day).credits>0||notes.has(s.name)).sort((a,b)=>status(state,b,day).opened-status(state,a,day).opened);
    const row=s=>{
      const needs=seoulNeeds(state,s,day),{opened}=status(state,s,day);
      const read=state.monthlySky?.entries?.[s.id]?.read||[];
      const fresh=s.episodes.slice(0,opened).filter((_,i)=>!read.includes(i)).length;
      const progress=copy('이야기','Stories')+' '+opened+'/5';
      const label=[progress,fresh?copy('새 이야기 '+fresh+'편',fresh+' new'):opened?copy('읽음','Read'):'',needs&&copy('별점','Points')+' '+needs.points+'/'+needs.total].filter(Boolean).join(' · ');
      return storyRow({title:s.name,label,unread:fresh>0,action:'data-sky-detail="'+s.id+'"',icon:'next'});
    };
    const done=s=>status(state,s,day).cardReady&&!(seoulNeeds(state,s,day)?.remaining);
    const collecting=all.filter(s=>!done(s)), completed=all.filter(done);
    const section=(key,title,items)=>items.length?'<section><h2 data-section-title>'+title+' <small data-card-part="meta">'+items.length+'</small></h2>'+page(key,items,items=>recordGroup(items.map(row),'sky-archive-list','spaced','group'))+'</section>':'';
    if(!all.length)return '';
    return '<section id="skyMonthly" class="sky-archive">'+section('collecting',copy('수집 중','Collecting'),collecting)+section('completed',copy('수집 완료','Completed'),completed)+'</section>';
  }
  function storyFigure(s) {
    const figure=constellationFigure(s.name);
    return figure?art(figure,figure[1].length):'';
  }
  function detail(state,day,id,origin='calendar',planning='',allowUncollected=false) {
    const s=byId(id);
    if(!s||(!allowUncollected&&!availableStories(state,day).includes(s)))return null;
    const p=status(state,s,day),needs=seoulNeeds(state,s,day);
    const rows=s.episodes.map(([title],i)=>{
      const open=i<p.opened,read=state.monthlySky?.entries?.[id]?.read?.includes(i);
      return storyStep(open,{title:open?title:copy((i+1)+'화 · 별빛 '+(i+1)+'개에서 열려요','Episode '+(i+1)+' · Unlocks at '+(i+1)+' starlight'),label:open?(read?copy('읽음','Read'):copy('새 이야기','New story')):null,available:open,unread:open&&!read,action:'data-month-origin="'+origin+'" data-card-part="footer" data-month-read="'+id+'-'+i+'"'});
    }).join('');
    return '<section class="monthly-book sky-story-detail"><div class="sky-story-figure">'+storyFigure(s)+'</div><h3>'+esc(s.title)+'</h3><p class="sky-story-progress">'+copy('열린 이야기','Unlocked stories')+' '+p.opened+' / 5'+(needs?' · '+copy('관측 별점','Observation points')+' '+needs.points+' / '+needs.total:'')+'</p>'+planning+'<ol class="growth-timeline" role="list">'+rows+'</ol>'+(p.cardReady?'<button class="button secondary full" data-month-origin="'+origin+'" data-month-card="'+id+'">'+copy('완성 엽서 읽기','Read completed postcard')+'</button>':'')+'</section>';
  }
  function reader(state,day,id,index,origin='calendar') {
    const s=byId(id);
    if(!s || !Number.isInteger(index) || index<0 || index>4) return null;
    const p=status(state,s,day), limit=p.opened;
    if(index>=limit)return null;
    const [title,body,note]=s.episodes[index];
    const key=id+'-'+index;
    const firstRead=!state.monthlySky?.entries?.[id]?.read?.includes(index)&&!openedEpisodes.has(key);
    openedEpisodes.add(key);
    const attr='data-month-read';
    const steps=storyNavigation(copy,index>0 && `${attr}="${id}-${index-1}"`,index+1<limit && `${attr}="${id}-${index+1}"`,copy('별자리 이야기','Constellation stories'),index+1,limit);
    const card=index===4?'<button class="button primary full" data-month-card="'+id+'">완성 엽서 읽기</button>':'';
    return {title,html:'<article class="month-reader"><span class="month-reader-icon" aria-hidden="true">'+storyFigure(s)+'</span><small>'+esc(s.name)+' · '+copy((index+1)+'화','Episode '+(index+1))+'</small>'+storyParagraph(body,firstRead,'story-body')+observationNote(note)+steps+card+'</article>'};
  }
  return {byId,episodeCard,panel,archive,detail,reader,postcard,storyIcon};
}
