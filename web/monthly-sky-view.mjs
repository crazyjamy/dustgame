import {uiIcon} from './ui-icons.mjs?v=touch';
import {art, constellationFigure} from './constellation.mjs?v=ae1f07f1';
import {storyParagraph,observationNote} from './story-text.mjs?v=journal-components';
import {postcardCard} from './journal-components.mjs?v=postcard-release';
import { monthlyStories } from './monthly-story-data.mjs';
import { editions, activeStory, releaseMonth, releaseDays, status } from './monthly-sky.mjs?v=postcard-release';

const stamps = Object.fromEntries(`And ✧ Ant ⚙ Aps 🪶 Aqr 🏺 Aql 🦅 Ara 🔥 Ari 🐏 Aur 🐐 Boo ✴ Cae ✒ Cam 🦒 Cnc 🐝 CVn 🌀 CMa ✦ CMi △ Cap 🐐 Car ⚓ Cas ✧ Cen ✉ Cep ♖ Cet 🐋 Cha 🍃 Cir ◯ Col 🕊 Com 🎀 CrA ♕ CrB ♛ Crv 🪶 Crt 🏺 Cru ✛ Cyg 🦢 Del 🐬 Dor 🐟 Dra 🐉 Equ ♘ Eri ≋ For 🪟 Gem ♊ Gru 🪶 Her ✧ Hor ◷ Hya 🐍 Hyi ✉ Ind 🗺 Lac 🦎 Leo ♌ LMi 🐾 Lep 🐇 Lib ⚖ Lup 🐾 Lyn 🐾 Lyr ♫ Men ⛰ Mic 🔬 Mon 🌹 Mus 🪽 Nor 📐 Oct ◎ Oph 🐍 Ori ✦ Pav 🦚 Peg 🪽 Per ✧ Phe 🪶 Pic 🎨 Psc 🐟 PsA ◯ Pup ⚓ Pyx 🧭 Ret ▦ Sge ➶ Sgr 🫖 Sco ♏ Scl ◒ Sct 🛡 Ser 🐍 Sex ◴ Tau ♉ Tel 🔭 Tri △ TrA △ Tuc ☁ UMa 🐻 UMi ✧ Vel ⛵ Vir 🌾 Vol 🐟 Vul 🦊`.split(' ').reduce((pairs, value, i, all) => i%2 ? pairs : [...pairs,[value,all[i+1]]],[]));

export function monthlyViews({esc}) {
  const openedEpisodes=new Set();
  const byId = id => monthlyStories.find(s => s.id === id);
  const fmt = id => releaseMonth(id).replace('-', '년 ') + '월';
  const cover = (s, showMotif) => '<div class="month-cover"><span aria-hidden="true">'+stamps[s.id]+'</span><b>'+esc(s.name)+'</b>'+(showMotif?'<p>'+esc(s.motif)+'</p>':'')+'</div>';
  function storyIcon(s) {
    const figure = constellationFigure(s.name);
    return figure ? art(figure, figure[1].length) : (stamps[s.id] || '✧');
  }
  function postcard(s, sender, portrait, color) {
    return postcardCard({title: s.name, body: s.letter, sender, portrait, color, stamp: storyIcon(s)});
  }
  function panel(state,day,id) {
    const released = editions.filter(s => releaseMonth(s.id) <= day.slice(0,7));
    const selected = byId(id);
    const s = released.includes(selected) ? selected : (activeStory(state,day) || released.at(-1));
    let page = '<p>아직 공개된 월간 이야기가 없어요.</p>';
    if (s) {
      const p = status(state,s,day), target = activeStory(state,day);
      const options = released.slice().reverse().map(t=>'<option value="'+t.id+'" '+(t===s?'selected':'')+'>'+fmt(t.id)+' · '+esc(t.name)+'</option>').join('');
      const last = p.opened ? s.episodes[p.opened-1] : null;
      let progress;
      if(p.cardReady)progress='마지막 이야기까지 열렸어요.';
      else if(!p.credits)progress='루미에게서 랜덤 탐험 보상을 받으면 첫 이야기가 열려요.';
      else if(p.opened===p.due){
        const dayNumber=releaseDays[p.opened];
        progress=p.credits>p.opened
          ? `별빛을 모아 뒀어요. ${dayNumber}일에 다음 이야기가 열려요.`
          : `다음 이야기는 ${dayNumber}일에 공개돼요. 그전에 귀환 보상을 받아 별빛을 모아 두세요.`;
      }else if(target?.id!==s.id)progress='이 별자리를 선택한 뒤 랜덤 탐험 보상을 받으면 다음 이야기가 열려요.';
      else progress='다음 탐험을 다녀와 루미에게 보상을 받으면 한 편 더 열려요.';
      const latest = last ? '<div class="month-latest"><small>최근에 열린 이야기</small><h4>'+esc(last[0])+'</h4><p>'+esc(last[1].split(/(?<=요\.|다\.|[!?])\s+/)[0])+'</p><button class="button primary full" data-month-read="'+s.id+'-'+(p.opened-1)+'">이야기 읽기</button></div>' : '';
      const actions = !p.credits
        ? '<button class="button primary full" data-month-trip="'+s.id+'">'+esc(s.name)+' 별빛을 모으러 탐험하기</button>'
        : p.credits < 5 && target?.id !== s.id
          ? '<button class="button secondary" data-month-target="'+s.id+'">이 별자리에 귀환 별빛 모으기</button>' : '';
      const rows = s.episodes.map(([title],i)=>{
        const open=i<p.opened;
        return '<button class="month-episode" '+(open?'data-month-read="'+s.id+'-'+i+'"':'disabled')+'><span>'+releaseDays[i]+'일</span><b>'+esc(title)+'</b><small>'+(open?'읽기':i>=p.due?'공개 예정':'별빛 대기')+'</small></button>';
      }).join('');
      page='<label for="monthlyArchive">읽을 달</label><div class="select-field"><select id="monthlyArchive">'+options+'</select></div><h3>'+esc(s.title)+'</h3><p class="month-count">'+p.opened+'/5편 열림 · 귀환 별빛 '+p.credits+'/5개</p>'+latest+'<p>'+progress+'</p>'+actions+'<div class="story-chapters month-chapters">'+rows+'</div>'+
        (p.cardReady?'<button class="month-card-link" data-month-card="'+s.id+'">'+cover(s,true)+'<b>완성 엽서 읽기</b></button>':'');
    }
    return '<section class="monthly-book" aria-label="월간 별자리 이야기">'+page+'</section>';
  }
  function reader(state,day,id,index,origin='calendar') {
    const s=byId(id);
    if(!s || !Number.isInteger(index) || index<0 || index>4) return null;
    const p=status(state,s,day), limit=p.opened;
    if(index>=limit)return null;
    const [title,body,note]=s.episodes[index];
    const key=id+'-'+index;
    const firstRead=!openedEpisodes.has(key);
    openedEpisodes.add(key);
    const attr='data-month-read';
    function navButton(icon, label, action) {
      return `<button type="button" class="button secondary" aria-label="${label}" title="${label}" ${action}>${uiIcon(icon)}</button>`;
    }
    const back = origin === 'collection' ? ['모은 이야기로','data-sky-collection'] : ['별자리 달력으로','data-month-back'];
    const steps = navButton('previous','이전 편',index>0 ? `${attr}="${id}-${index-1}"` : 'disabled')
      + navButton('menu4',back[0],back[1])
      + navButton('next','다음 편',index+1<limit ? `${attr}="${id}-${index+1}"` : 'disabled');
    const card=index===4?'<button class="button primary full" data-month-card="'+id+'">완성 엽서 읽기</button>':'';
    return {title,html:'<article class="month-reader"><span class="month-reader-icon" aria-hidden="true">'+storyIcon(s)+'</span><small>'+esc(s.name)+' · '+releaseDays[index]+'일'+'</small>'+storyParagraph(body,firstRead,'story-body')+observationNote(note,undefined,firstRead)+'<nav class="month-nav" aria-label="월간 이야기 탐색">'+steps+'</nav>'+card+'</article>'};
  }
  return {byId,panel,reader,postcard,storyIcon};
}
