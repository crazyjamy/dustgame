// iOS '오늘 밤' 위젯에 넘길 요약. 게임 기록 전체가 아니라 위젯이 그리는 값만 담는다.
import { sky } from '../web/constellation.mjs';
import { activeStory, releaseMonth, status } from '../web/monthly-sky.mjs';
import skyA from '../web/en-sky-a.mjs';
import skyB from '../web/en-sky-b.mjs';
import skyC from '../web/en-sky-c.mjs';

const englishSky = new Map([...skyA, ...skyB, ...skyC]);
const DAY = 86400000;

export function koreanDay(time) {
  return new Date(time + 9 * 3600000).toISOString().slice(0, 10);
}

function firstOfNextMonth(day) {
  const [year, month] = day.split('-').map(Number);
  return month === 12 ? `${year + 1}-01-01` : `${year}-${String(month + 1).padStart(2, '0')}-01`;
}

function monthlyEntry(state, day) {
  const story = activeStory(state, day);
  if (!story) return null;
  return {
    from: day,
    id: story.id,
    name: story.name,
    nameEn: englishSky.get(story.name) ?? story.id,
    releaseMonth: releaseMonth(story.id),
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
  // 이번 달 별자리와, 앱을 다시 열지 않아도 다음 달 1일에 넘어갈 별자리를 함께 넘긴다.
  const monthly = [today, firstOfNextMonth(today)]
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
