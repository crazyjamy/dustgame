import catalog from './constellation-catalog.mjs?v=galaxy-stories-100-20261213';

// J2000 right ascension (hours), declination (degrees), apparent magnitude.
const figures = catalog.map(({name, stars, edges}) => [name, stars, edges]);
const legacyNames = ['카시오페이아자리', '사자자리', '백조자리', '오리온자리'];
const rad = Math.PI / 180;
const latitude = 37.57 * rad;
export const today=(now=Date.now())=>new Date(now+9*3600000).toISOString().slice(0,10);

const dayMs = 86400000;
function altitudeAtNine(noon, lat = latitude, longitude = 126.98) {
 const days = (noon - Date.UTC(2000,0,1,12)) / dayMs;
 const angle = 280.46061837 + 360.98564736629 * days + longitude;
 return ([ra, dec]) => Math.asin(Math.sin(lat)*Math.sin(dec*rad)
   + Math.cos(lat)*Math.cos(dec*rad)*Math.cos((angle-ra*15)*rad)) / rad;
}

// Compare the three brightest outline stars. Unknown magnitudes rank last.
const landmarks = new Map(figures.map(figure => [figure, [...figure[1]]
 .sort((a,b) => (a[2] ?? 7) - (b[2] ?? 7)).slice(0,3)]));

function visibility(figure, altitude) {
 const stars = landmarks.get(figure);
 const meanAltitude = stars.reduce((sum,star) => sum + altitude(star), 0) / stars.length;
 const meanMagnitude = stars.reduce((sum,star) => sum + (star[2] ?? 7), 0) / stars.length;
 const above = figure[1].filter(star => altitude(star) >= 15).length;
 const eligible = above >= Math.ceil(figure[1].length / 2) && stars.every(star => altitude(star) >= 20);
 return {meanAltitude, score: eligible ? meanAltitude - 5 * meanMagnitude : -Infinity};
}

// Rebuild the public calendar in date order, including days the player skipped.
// Each annual edition starts a new rotation. Cache only the year being viewed.
const recentDays = 30;
let calendar;
function scheduledFigure(day) {
 const start = Date.parse(day.slice(0,4) + '-01-01T12:00:00Z');
 const offset = (Date.parse(day + 'T12:00:00Z') - start) / dayMs;
 if (calendar?.start !== start) calendar = {start, picks: [], counts: new Map()};
 const {picks, counts} = calendar;
 while (picks.length <= offset) {
  const index = picks.length;
  const altitude = altitudeAtNine(start + index * dayMs);
  let best, bestCount = Infinity, bestScore = -Infinity;
  for (const figure of figures) {
   const count = counts.get(figure) || 0;
   if (count > bestCount) continue;
   const {score} = visibility(figure, altitude);
   if (score === -Infinity) continue;
   if (count < bestCount || score > bestScore) {
    best = figure;
    bestCount = count;
    bestScore = score;
   }
  }
  picks.push(best);
  counts.set(best, bestCount + 1);
  if (index >= recentDays) {
   const expired = picks[index - recentDays];
   counts.set(expired, counts.get(expired) - 1);
  }
 }
 return picks[offset];
}

export function sky(day, entry) {
 if (entry) {
  const saved = constellationFigure(entry.figure);
  if (saved) return saved;
  // Original receipts stored only a count. Recover their original figure.
  const altitude = altitudeAtNine(Date.parse(day+'T12:00:00Z'));
  const legacy = legacyNames.map(constellationFigure);
  const lowest = figure => Math.min(...figure[1].map(altitude));
  return legacy.reduce((best,next) => lowest(next)>lowest(best) ? next : best);
 }
 return scheduledFigure(day);
}

export function skyReason(day, figure, english, legacy = false) {
 if (legacy) return english ? 'At 9 pm in Seoul, its lowest outline star was the highest of the four original candidates.'
   : '서울 밤 9시, 당시 네 후보 중 별무늬의 가장 낮은 별이 가장 높이 떴어요.';
 const altitude = Math.round(visibility(figure, altitudeAtNine(Date.parse(day+'T12:00:00Z'))).meanAltitude);
 const n = landmarks.get(figure).length;
 if (scheduledFigure(day) === figure) {
  const index = (Date.parse(day+'T12:00:00Z') - calendar.start) / dayMs;
  const span = Math.min(index, recentDays);
  if (span > 0) {
   const count = calendar.picks.slice(index-span,index).filter(pick => pick === figure).length;
   return english ? `At 9 pm in Seoul, its ${n} bright stars average ${altitude}° high. Calendar picks in the previous ${span} days: ${count}.`
     : `서울 밤 9시 밝은 별 ${n}개의 평균 고도는 ${altitude}°, 지난 ${span}일간 달력 등장은 ${count}회예요.`;
  }
 }
 return english ? `At 9 pm in Seoul, its ${n} brightest outline stars average ${altitude}° above the horizon.`
   : `서울 밤 9시, 별무늬에서 밝은 별 ${n}개가 지평선 위 평균 ${altitude}° 높이에 떠요.`;
}
// Even at upper culmination these figures cannot meet Seoul's outline thresholds.
const otherFigures = figures.filter(figure => visibility(figure,
 ([,dec]) => 90 - Math.abs(37.57 - dec)).score === -Infinity);

const seoulFigures = figures.filter(figure => !otherFigures.includes(figure));
export const isSeoulFigure=name=>seoulFigures.some(f=>f[0]===name);
export const validSkyDay=day=>typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day)&&Number.isFinite(Date.parse(day+'T12:00:00Z'))&&new Date(day+'T12:00:00Z').toISOString().slice(0,10)===day;
export const seoulHours=[19,20,21,22,23];
// The representative 21:00 calendar above is intentionally unchanged.
const seoulOptionCache=new Map();
function cacheDay(cache,day,make){
 if(cache.has(day))return cache.get(day);
 const value=make();cache.set(day,value);
 if(cache.size>400)cache.delete(cache.keys().next().value);
 return value;
}
export function seoulSkyOptions(day){
 if(!validSkyDay(day))return [];
 return cacheDay(seoulOptionCache,day,()=>{
  const noon=Date.parse(day+'T12:00:00Z');
  const slots=seoulHours.flatMap(hour=>{
   const instant=noon+(hour-21)*3600000, altitude=altitudeAtNine(instant);
   return altitude(sunPosition(instant))<=-12?[{hour,altitude}]:[];
  });
  return seoulFigures.flatMap(figure=>{
   const times=slots.flatMap(({hour,altitude})=>{
    const {score,meanAltitude}=visibility(figure,altitude);
    return Number.isFinite(score)?[{hour,score,meanAltitude}]:[];
   });
   if(!times.length)return [];
   const best=times.reduce((a,b)=>b.score>a.score?b:a);
   return [{name:figure[0],hour:best.hour,meanAltitude:best.meanAltitude,hours:times.map(t=>t.hour)}];
  });
 });
}
export function validSeoulObservation(obs){
 return Boolean(obs&&typeof obs.id==='string'&&obs.id.length>0&&validSkyDay(obs.day)&&
  Number.isInteger(obs.hour)&&seoulSkyOptions(obs.day).some(o=>o.name===obs.name&&o.hours.includes(obs.hour)));
}
export function seoulObservationEvents(state){
 return Array.isArray(state.nightSky?.events)?state.nightSky.events:[];
}
export function restoreSeoulObservations(state){
 if(state.nightSky?.events===undefined)return;
 const seen=new Set();
 state.nightSky.events=seoulObservationEvents(state).filter(e=>{
  if(!validSeoulObservation(e)||!validSkyDay(e.receivedDay)||e.receivedDay<e.day||!Number.isInteger(e.count)||e.count<1||e.count>constellationFigure(e.name)[1].length||typeof e.sender!=='string'||seen.has(e.id))return false;
  seen.add(e.id);return true;
 });
}
export function recordSeoulObservation(state,obs,sender,receivedDay){
 if(!validSeoulObservation(obs)||!validSkyDay(receivedDay)||receivedDay<obs.day||seoulObservationEvents(state).some(e=>e.id===obs.id))return null;
 const figure=constellationFigure(obs.name),book=state.nightSky??={counts:{},days:{}};
 const old=book.counts[obs.name]||0, count=Math.min(figure[1].length,old+1);
 book.counts[obs.name]=count;
 const event={id:obs.id,name:obs.name,day:obs.day,hour:obs.hour,receivedDay,sender,count,completed:old<figure[1].length&&count===figure[1].length};
 (book.events??=[]).push(event);
 return {event,finishedSky:old<figure[1].length&&count===figure[1].length?obs.name:null};
}
export function selectedSkyReason(obs,english){
 const option=seoulSkyOptions(obs.day).find(o=>o.name===obs.name),figure=constellationFigure(obs.name);
 if(!option||!figure||!option.hours.includes(obs.hour))return '';
 const altitude=altitudeAtNine(Date.parse(obs.day+'T12:00:00Z')+(obs.hour-21)*3600000);
 const height=Math.round(visibility(figure,altitude).meanAltitude);
 return english? `Seoul ${obs.day} ${obs.hour}:00 · Planned observation · Bright stars average ${height}° high.` :
  `서울 ${obs.day} ${obs.hour}시 · 예정 관측 · 밝은 별 평균 고도 ${height}°예요.`;
}

// Full outlines and their dated receipts already persist in every game save.
// Use the earliest full receipt so a later postcard cannot replace the observation.
export function observingNotebook(state) {
 const full = new Map();
 for (const figure of seoulFigures) {
  const [name,stars] = figure;
  if ((state.nightSky?.counts?.[name] ?? 0) >= stars.length)
   full.set(name,{name,source:'seoul',date:null});
 }
 if (full.size) for (const [date,entry] of Object.entries(state.nightSky?.days ?? {})) {
  if (!entry || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date+'T12:00:00Z'))) continue;
  const [name,stars] = sky(date,entry);
  const note = full.get(name);
  if (note && entry.count >= stars.length && (!note.date || date < note.date)) note.date = date;
 }
 for(const event of seoulObservationEvents(state)){
  const note=full.get(event.name),figure=constellationFigure(event.name);
  if(note&&figure&&event.completed&&event.count>=figure[1].length&&(!note.date||event.receivedDay<=note.date)){
   note.date=event.receivedDay;note.observation=event;
  }
 }
 const other = Object.entries(state.otherSkyNotes ?? {}).map(([date,name]) => ({date,name,source:'other'}));
 const notes = [...full.values(), ...other].sort((a,b) => (b.date ?? '').localeCompare(a.date ?? ''));
 const missingSeoul = seoulFigures.filter(([name]) => !full.has(name)).map(([name,stars]) => {
  const count = state.nightSky?.counts?.[name] ?? 0;
  const lit = Number.isInteger(count) && count > 0 ? count : 0;
  return {name, remaining:stars.length-lit};
 });
 const savedOther = new Set(other.map(note=>note.name));
 const missingOther = otherFigures.filter(([name])=>!savedOther.has(name)).map(([name])=>name);
 return {notes,missingSeoul,missingOther,total:figures.length,seoulCount:full.size,seoulTotal:seoulFigures.length,otherCount:other.length,otherTotal:otherFigures.length};
}

export function restoreOtherSkyNotes(state) {
 if (state.otherSkyNotes === undefined) return;
 const notes = {}, seen = new Set();
 for (const [day,name] of Object.entries(state.otherSkyNotes ?? {}).sort(([a],[b]) => a.localeCompare(b))) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || seen.has(name) || !otherFigures.some(([n]) => n === name)) continue;
  const noon = Date.parse(day+'T12:00:00Z');
  if (!Number.isFinite(noon) || new Date(noon).toISOString().slice(0,10) !== day) continue;
  notes[day] = name;
  seen.add(name);
 }
 state.otherSkyNotes = notes;
}

export function otherSkyCard(state, day) {
 const notes = state.otherSkyNotes ?? {};
 const dayNumber = Math.floor(Date.parse(day+'T12:00:00Z') / dayMs);
 const offset = ((dayNumber % otherFigures.length) + otherFigures.length) % otherFigures.length;
 const rotation = otherFigures.slice(offset).concat(otherFigures.slice(0,offset));
 const collected = new Set(Object.values(notes));
 const figure = constellationFigure(notes[day]) ?? rotation.find(([name]) => !collected.has(name)) ?? rotation[0];
 return {figure, saved: collected.has(figure[0]), total: otherFigures.length};
}

export function collectOtherSky(state, shownDay, name, currentDay = today()) {
 if (shownDay !== currentDay) return false;
 const {figure, saved} = otherSkyCard(state, shownDay);
 if (saved || figure[0] !== name) return false;
 (state.otherSkyNotes ??= {})[shownDay] = name;
 return true;
}

export function otherSkyReason(day, figure, english) {
 const noon = Date.parse(day+'T12:00:00Z');
 const heights = landmarks.get(figure).map(altitudeAtNine(noon));
 const lowest = Math.min(...heights);
 const degrees = Math.abs(lowest).toFixed(1);
 if (lowest < 0) return english
  ? `At 9 pm in Seoul, one of its bright outline stars is ${degrees}° below the horizon.`
  : `서울 밤 9시에는 별무늬를 이루는 밝은 별 중 하나가 지평선 아래 ${degrees}°에 있어요.`;
 if (lowest < 20) return english
  ? `At 9 pm in Seoul, one of its bright outline stars is only ${degrees}° above the horizon.`
  : `서울 밤 9시에는 별무늬를 이루는 밝은 별 중 하나가 지평선 위 ${degrees}°에 낮게 떠요.`;
 return english ? 'At 9 pm in Seoul, fewer than half its outline stars reach 15° above the horizon.'
  : '서울 밤 9시에는 별무늬의 절반도 지평선 위 15°까지 올라오지 못해요.';
}

// City centres (latitude, east longitude). Evaluate each at the same 12:00 UTC instant.
const comparisonCities = [
 ['호바트','Hobart',-42.88,147.33,'Australia/Hobart'], ['퍼스','Perth',-31.95,115.86,'Australia/Perth'],
 ['다윈','Darwin',-12.46,130.84,'Australia/Darwin'], ['시드니','Sydney',-33.87,151.21,'Australia/Sydney'],
 ['크라이스트처치','Christchurch',-43.53,172.63,'Pacific/Auckland'], ['인버카길','Invercargill',-46.41,168.35,'Pacific/Auckland'],
 ['누메아','Nouméa',-22.27,166.46,'Pacific/Noumea'], ['수바','Suva',-18.14,178.44,'Pacific/Fiji'],
 ['파페에테','Papeete',-17.54,-149.57,'Pacific/Tahiti'], ['항가로아','Hanga Roa',-27.15,-109.43,'Pacific/Easter'],
 ['호놀룰루','Honolulu',21.31,-157.86,'Pacific/Honolulu'], ['싱가포르','Singapore',1.35,103.82,'Asia/Singapore'],
 ['케이프타운','Cape Town',-33.92,18.42,'Africa/Johannesburg'], ['산티아고','Santiago',-33.45,-70.67,'America/Santiago']
];

// Low-precision apparent solar position: https://aa.usno.navy.mil/faq/sun_approx
function sunPosition(noon) {
 const days = (noon - Date.UTC(2000,0,1,12)) / dayMs;
 const anomaly = (357.528 + 0.9856003 * days) * rad;
 const longitude = (280.460 + 0.9856474 * days + 1.915 * Math.sin(anomaly)
   + 0.020 * Math.sin(2 * anomaly)) * rad;
 const tilt = (23.439 - 0.0000004 * days) * rad;
 return [Math.atan2(Math.cos(tilt)*Math.sin(longitude), Math.cos(longitude)) / (15*rad),
  Math.asin(Math.sin(tilt)*Math.sin(longitude)) / rad];
}

export function comparisonCity(day, figure) {
 const noon = Date.parse(day+'T12:00:00Z'), sun = sunPosition(noon);
 let best;
 for (const [name, english, lat, lon, timeZone] of comparisonCities) {
  const altitude = altitudeAtNine(noon,lat*rad,lon);
  const sunAltitude = altitude(sun);
  if (sunAltitude > -12) continue;
  const {meanAltitude, score} = visibility(figure, altitude);
  const suitable = Number.isFinite(score);
  if (!best || (suitable && !best.suitable)
      || (suitable === best.suitable && meanAltitude > best.meanAltitude)) {
   best = {name, english, timeZone, suitable, meanAltitude, sunAltitude};
  }
 }
 return best;
}

// Interpret the observation date in Seoul, including when replaying a saved note.
export function cityLocalTime(day, timeZone, english) {
 const instant = new Date(day+'T12:00:00Z');
 const locale = english ? 'en-US' : 'ko-KR';
 const localDay = new Intl.DateTimeFormat('sv-SE',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).format(instant);
 const time = new Intl.DateTimeFormat(locale,{timeZone,hour:'numeric',minute:'2-digit',hour12:true}).format(instant);
 if (localDay === day) return time;
 const date = new Intl.DateTimeFormat(locale,{timeZone,year:'numeric',month:'long',day:'numeric'}).format(instant);
 const relative = english ? (localDay > day ? 'next day' : 'previous day') : (localDay > day ? '다음 날' : '전날');
 return `${date} ${time} (${relative})`;
}

export function otherSkyView(day, figure, english) {
 const city = comparisonCity(day, figure);
 if (!city) return english ? 'None of the comparison cities has a dark sky at this time.'
  : '이 시각에는 비교 도시 중 하늘이 충분히 어두운 곳이 없어요.';
 const clock = cityLocalTime(day,city.timeZone,english);
 const location = english ? `${city.english} · ${clock} local time` : `${city.name} · 현지 ${clock}`;
 const degrees = Math.abs(city.meanAltitude).toFixed(1);
 const position = english ? `${degrees}° ${city.meanAltitude < 0 ? 'below' : 'above'} the horizon`
  : `지평선 ${city.meanAltitude < 0 ? '아래' : '위'} ${degrees}°`;
 if (english) return city.suitable
  ? `${location} · In the dark sky, its bright outline stars average ${position}.`
  : `${location} · No comparison city meets the viewing criteria. Its bright outline stars average ${position}.`;
 return city.suitable ? `${location} · 어두운 하늘에서 밝은 별들의 평균 고도는 ${degrees}°예요.`
  : `${location} · 이 시각에는 관측 조건을 충족하는 비교 도시가 없어요. 이곳에서 밝은 별들의 평균 위치는 ${position}입니다.`;
}
export function light(state,name,postcard,day=today()){
 const [figure,stars]=sky(day,state.nightSky?.days?.[day]),book=state.nightSky??={counts:{},days:{}};
 const count=book.counts[figure]||0;
 if(count>=stars.length&&!postcard)return;
 book.counts[figure]=Math.min(stars.length,count+1);
 const entry=book.days[day]??={names:[],letters:0,figure};
 if(!entry.names.includes(name))entry.names.push(name);
 entry.count=book.counts[figure];if(postcard)entry.letters++;
 if(count===stars.length-1) return figure;
}
export const constellationFigure=name=>figures.find(([label])=>label===name);
// Monthly postcards keep their original stamps and four illustrated covers.
export const postcardFigure = name => legacyNames.includes(name) ? constellationFigure(name) : undefined;
export function art(figure,count,centered=false){
 const [,stars,edges=stars.slice(1).map((_,i)=>[i,i+1])]=figure;
 const points=stars.map(([ra,dec])=>[-(((ra-stars[0][0]+36)%24)-12)*15*Math.cos(stars[0][1]*Math.PI/180),-dec]);
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const scale=Math.min(88/(Math.max(...xs)-Math.min(...xs)),52/(Math.max(...ys)-Math.min(...ys)));
 // 우표처럼 작은 칸에서는 별자리를 가운데에 둔다.
 const dx=centered?(88-(Math.max(...xs)-Math.min(...xs))*scale)/2:0,dy=centered?(52-(Math.max(...ys)-Math.min(...ys))*scale)/2:0;
 const p=points.map(([x,y])=>[6+dx+(x-Math.min(...xs))*scale,6+dy+(y-Math.min(...ys))*scale]);
 return '<svg viewBox="0 0 100 64" aria-hidden="true">'+edges.map(([a,b])=>'<line x1="'+p[a][0]+'" y1="'+p[a][1]+'" x2="'+p[b][0]+'" y2="'+p[b][1]+'" stroke="currentColor" opacity="'+(Math.max(a,b)<count?.9:.25)+'"/>').join('')+p.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i<count?3:2)+'" fill="currentColor" opacity="'+(i<count?1:.55)+'"/>').join('')+'</svg>';
}

// Distant excursions use the same geometric thresholds as the comparison calendar.
const distantOptionCache=new Map();
export function distantSkyOptions(day) {
 if(!validSkyDay(day))return [];
 return cacheDay(distantOptionCache,day,()=>otherFigures.flatMap(figure => {
  const city = comparisonCity(day,figure);
  return city?.suitable ? [{name:figure[0],city}] : [];
 }));
}
