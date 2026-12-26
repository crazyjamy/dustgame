import {roomResidents} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {currentZone,starZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {personality} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {dustName} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {escapeText as esc} from './story-text.mjs?v=galaxy-stories-100-20261213';
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';

// The newborn may already be selected. Only show other residents of this zone.
export function welcomeGuests(state, newborn) {
  const residents = roomResidents(state).filter(d => d.uid !== newborn.uid && starZone(d) === currentZone(state));
  return residents.sort((a,b) => Number(b.id === newborn.id) - Number(a.id === newborn.id) ||
    Number(b.uid === state.selectedUid) - Number(a.uid === state.selectedUid)).slice(0,2);
}

const moves = {
  spin: ['빙글','Spin','rotate(180deg)','rotate(360deg)'],
  hop: ['폴짝','Hop','translateY(-15%)','none'],
  sway: ['살랑','Sway','rotate(-18deg) translateX(-8%)','none']
};
export function welcomeMove(star) {
  const place = personality(star.id).favorite.id;
  if (['rug','musicbox','windchime'].includes(place)) return 'spin';
  return ['lamp','basket','hourglass'].includes(place) ? 'hop' : 'sway';
}

export function welcomeScene({state,dust,mode,first,portrait,t,display}) {
  const cast = [dust,...welcomeGuests(state,dust)];
  const count = state.dusts.filter(d => d.id === dust.id).length;
  const found = state.collectionBook.discovered.length;
  const progress = first ? t('첫 발견','First discovery') : count > 1 ?
    t('같은 종 '+count+'마리',count+' of this kind') : t('다시 만난 별','Met again');
  const source = mode === 'random' ? t('우연한 만남','Random') : t('재료 조합','Recipe');
  const badge = source+' · '+progress+' · '+t('도감 ','Collection ')+found+'/50';
  const hint = cast.length > 1 ? t('먼저 온 친구를 눌러 인사해 보세요.','Tap a familiar star to say hello.') :
    t('별을 눌러 인사해 보세요.','Tap the star to say hello.');
  const name = d => '#'+d.uid+' '+(d.nickname || display(dustName(d)));
  const actors = cast.map((d,i) => {
    const label = name(d)+(d.stored?t(' · 보관함',' · Storage'):'');
    return `<button type="button" class="welcome-star" data-guest="${i}" aria-label="${esc(t(label+' 인사','Greet '+label))}">
      <span class="welcome-pose">${portrait(d)}</span><span class="welcome-name">${esc(label)}</span>
    </button>`;
  }).join('');
  const location = dust.stored ? `<p class="welcome-storage">${t('보관함에서 쉬고 있어요. 쉬는 동안 골드 생산은 멈춰요.','Resting in storage. Gold production is paused.')}</p>` : '';
  const stage = `<div class="welcome-sky">${actors}</div>`;
  const summary = `<div class="welcome-summary"><p>${badge}</p><p role="status">${hint}</p>${location}</div>`;

  function attach(root,quiet) {
    const buttons = [...root.querySelectorAll('.welcome-star')];
    const status = root.querySelector('.welcome-summary [role="status"]');
    const duration = motionMs(getComputedStyle(root),'duration-long3');
    function greet(i,automatic) {
      const move = moves[welcomeMove(cast[i])];
      const reply = i === 0 ? 1 : 0;
      for (const button of buttons) {
        const pose = button.querySelector('.welcome-pose');
        pose.getAnimations().forEach(animation => animation.cancel());
        button.classList.remove('greeting-smile');
      }
      function act(index,delay) {
        const button = buttons[index];
        button.classList.add('greeting-smile');
        if (!quiet()) button.querySelector('.welcome-pose').animate(
          [{transform:'none'},{transform:move[2]},{transform:move[3]}],
          {delay,duration,easing:'ease-in-out'});
      }
      act(i,automatic ? duration/2 : 0);
      if (cast[reply]) act(reply,automatic ? duration*1.5 : duration);
      if (!automatic) {
        const text = t(move[0],move[1]);
        status.textContent = name(cast[i])+' '+text+(cast[reply]?' → '+name(cast[reply])+' '+text:'');
      }
    }
    buttons.forEach((button,i) => button.onclick = () => greet(i,false));
    greet(cast.length>1?1:0,true);
  }
  return {stage,summary,attach};
}
