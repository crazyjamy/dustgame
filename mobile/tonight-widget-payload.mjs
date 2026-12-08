// iOS '오늘 밤' 위젯에 넘길 요약. 게임 기록 전체가 아니라 위젯이 그리는 값만 담는다.
import { sky } from '../web/constellation.mjs';
import { activeStory, status } from '../web/monthly-sky.mjs';
import skyA from '../web/en-sky-a.mjs';
import skyB from '../web/en-sky-b.mjs';
import skyC from '../web/en-sky-c.mjs';

const englishSky = new Map([...skyA, ...skyB, ...skyC]);
const DAY = 86400000;

export function koreanDay(time) {
  return new Date(time + 9 * 3600000).toISOString().slice(0, 10);
}

function monthlyEntry(state, day) {
  const story = activeStory(state, day);
  if (!story) return null;
  return {
    from: day,
    id: story.id,
    name: story.name,
    nameEn: englishSky.get(story.name) ?? story.id,
    releaseMonth: day.slice(0,7),
    credits: status(state, story, day).credits,
  };
}

/**
 * @param {object} state 게임 기록(tiny-dust-club-v1)
 * @param {object} prefs 플레이어 설정(tiny-dust-settings-v1)
 * @param {number} now 기준 시각(ms)
 */
export function tonightWidgetPayload(state, prefs, now = Date.now()) {
  const today = koreanDay(now);
  const counts = {};
  for (const [name, count] of Object.entries(state?.nightSky?.counts ?? {})) {
    if (Number.isInteger(count) && count > 0) counts[name] = count;
  }
  // 기존 위젯 스키마로 당일 및 다음 30일의 실제 관측 대상 전달.
  const monthly = Array.from({length:31},(_,i)=>new Date(Date.parse(today+"T12:00:00Z")+i*DAY).toISOString().slice(0,10))
    .map(day => monthlyEntry(state ?? {}, day))
    .filter(Boolean);
  return {
    v: 1,
    language: prefs?.language === 'en' ? 'en' : 'ko',
    updatedAt: Math.floor(now / DAY) * DAY,
    night: { counts, day: today, figure: sky(today, state?.nightSky?.days?.[today])[0] },
    monthly,
  };
}
