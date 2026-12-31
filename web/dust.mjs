import {booksFor,shelfSlots,findBooks,rememberPage} from './bookshelf.mjs?v=galaxy-stories-100-20261213';
import {paymentLabel,priceLabel} from './price-label.mjs?v=galaxy-stories-100-20261213';
import {speechMemory,greetingLine} from './room-speech.mjs?v=galaxy-stories-100-20261213';
import {skyPage,convertSky,backupSky,shownStars,skyCamera,propPage,worldPoint} from './one-sky.mjs?v=galaxy-stories-100-20261213';
import {stagePair,playMerge} from './sky-merge.mjs?v=galaxy-stories-100-20261213';
import {lightPairs,exchange,exchanging,cancelExchange} from './light-exchange.mjs?v=galaxy-stories-100-20261213';
import {returnFriend,greetReturn} from './return-friend.mjs?v=galaxy-stories-100-20261213';
import {reunionPairs,reunionTurns,reunite,reuniting,cancelReunion} from './star-reunion.mjs?v=galaxy-stories-100-20261213';
import {playDirector,playOptions,playCopy,separatePlays} from './furniture-play.mjs?v=galaxy-stories-100-20261213';
import {playAtFurniture,cancelRide,riding} from './ring-ride.mjs?v=galaxy-stories-100-20261213';
import {storageSearchField,bindStorageSearch} from './storage-search.mjs?v=galaxy-stories-100-20261213';
import {rememberFairyVisit,familiarFairy} from './fairy-visits.mjs?v=galaxy-stories-100-20261213';
import {growthView} from './nari-progress.mjs?v=galaxy-stories-100-20261213';
import {growthGoals} from './nari-growth.mjs?v=galaxy-stories-100-20261213';
import {firstJourney,journeyCard,celebrateQuest,timeLeft} from './nari-journey.mjs?v=galaxy-stories-100-20261213';
import {updateMoa} from './moa-gestures.mjs?v=galaxy-stories-100-20261213';
import {fairyDirector,updateFairies,resumeCompanion,startFairyGaze,panelFairy,showMood,shopMoaMood} from './fairy-moods.mjs?v=galaxy-stories-100-20261213';
import {showHorizon} from './level-horizon.mjs?v=galaxy-stories-100-20261213';
import {nextRoomReward,pickupSpot,localPickupPlan,dockSeat,rewardSeat,createPickupGuard} from './star-directory.mjs?v=galaxy-stories-100-20261213';
import {birthSlotNudge} from './birth-slot-room.mjs?v=galaxy-stories-100-20261213';
import {clearSpot,decorCore} from './room-clear.mjs?v=galaxy-stories-100-20261213';
import {bundleQuote,buyBundle,giftFirst,distantSeconds} from './economy-support.mjs?v=galaxy-stories-100-20261213';
import {storagePair,pairChange,pairKey} from './storage-pair.mjs?v=galaxy-stories-100-20261213';
import {relatedZonePlan,applyRelatedZonePlan} from './related-zones.mjs?v=galaxy-stories-100-20261213';
import {zoneCount,currentZone,starZone,propZone,zoneLabel,zoneTitle,renameZone,placedProps,viewZone,transferZone,distributeZones,visibleDrops,setStarZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {visitors,guestLevel,craftedStops,visitStory} from './guest-memories.mjs?v=galaxy-stories-100-20261213';
import {memoryAlbum} from './memory-album.mjs?v=galaxy-stories-100-20261213';
import {wardrobe,looks,styleLevel,changeLook,skyArt,studioView,roadmap,chapterGoals} from './galaxy-looks.mjs?v=galaxy-stories-100-20261213';
import {hasFurnitureSpace,placedCount,furnitureLimit} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import {storyEmotion,socialEmotion} from './story-emotions.mjs?v=galaxy-stories-100-20261213';
import {createIdleRotation,quietInteraction} from './star-emotion-policy.mjs?v=galaxy-stories-100-20261213';
import {emotionFor,eligibleEmotion} from './star-emotion-policy.mjs?v=galaxy-stories-100-20261213';
import {touchRoomStar,cancelRoomTouch,cancelNeighbor} from './room-touch.mjs?v=galaxy-stories-100-20261213';
import {pickupMotion,playDropThanks,playLiveMotion,stopLiveMotion,liveMotionKind} from './live-star-motion.mjs?v=galaxy-stories-100-20261213';
import {giftStatus,giveStarGift,preferredMaterial,reserveWarning} from './star-gifts.mjs?v=galaxy-stories-100-20261213';
import {giftVoices,giftVoicesEn} from './star-gift-voices.mjs?v=galaxy-stories-100-20261213';
import {variants,variantLayer,selectedVariant,applyVariant} from './ornament-variants.mjs?v=galaxy-stories-100-20261213';
import {roomBud} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
import {starEyes} from './star-eyes.mjs?v=galaxy-stories-100-20261213';
import {expeditionHistory,unreadStories,EXPEDITION_PAGE_SIZE} from './expedition-history.mjs?v=galaxy-stories-100-20261213';
import {isPracticeHost} from './practice-host.mjs?v=galaxy-stories-100-20261213';
import {observingStories} from './observing-stories.mjs?v=galaxy-stories-100-20261213';
import {storyStep,storyRow,recordGroup,disclosureSummary,notificationRow} from './story-timeline.mjs?v=galaxy-stories-100-20261213';
import {remainingCompanion, petsPerXp, completeCompanionFarewell, farewellStatus, farewellMemory, completeObservation, completedSpecies, remainingSpecies, finalStar, inviteStar, departedOf} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import finalLetters from './final-postcard-text.mjs?v=galaxy-stories-100-20261213';
import {LUMI_LINES} from './lumi-lines.mjs?v=galaxy-stories-100-20261213';
import {mountFinalPostcard} from './final-postcards.mjs?v=galaxy-stories-100-20261213';
import {chapterLevels,travelChapters,discoveryScenes} from './travel-chapters.mjs?v=galaxy-stories-100-20261213';
import {storyNavigation,mountStoryNavigation} from './story-navigation.mjs?v=galaxy-stories-100-20261213';
import {GREETINGS,greetingOf,greetingFrames,rememberWelcome,firstVisitor,visitorName,greetingMemory} from './star-greetings.mjs?v=galaxy-stories-100-20261213';
import {startWelcome} from './star-welcome.mjs?v=galaxy-stories-100-20261213';
import {nameIdeas} from './name-ideas.mjs?v=galaxy-stories-100-20261213';
import {cancelScoot,shownSpot,tickScoot,speechBelow} from './room-scoot.mjs?v=galaxy-stories-100-20261213';
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {bindSelectionMotion, enterSections, enterSurface, exitSurface} from './interaction-motion.mjs?v=galaxy-stories-100-20261213';
import {bindPostcardFoil} from './postcard-foil.mjs?v=galaxy-stories-100-20261213';
import {postcardSignature,sentBy} from './postcard-sender.mjs?v=galaxy-stories-100-20261213';
import {postcardPassages} from './postcard-voices.mjs?v=galaxy-stories-100-20261213';
import {postcardCard, clueNote, blueprintCard, collectionProgress, choiceFilters} from './journal-components.mjs?v=galaxy-stories-100-20261213';
import { trackFirstPlay } from './first-play-analytics.mjs?v=galaxy-stories-100-20261213';
import { applyLanguage, displayCopy, protectPlayerNames } from './language.mjs?v=galaxy-stories-100-20261213';
import {dailyBond,bondDayPhase,dailyStoryBond} from './daily-bond.mjs?v=galaxy-stories-100-20261213';
import {growthBond,growthPortraitReaction,growthRoomCue,matureRestVoice} from './growth-bond.mjs?v=galaxy-stories-100-20261213';
import {bindPortraitPet} from './petting.mjs?v=galaxy-stories-100-20261213';
import {today,sky,skyReason,art,light,observingNotebook,constellationFigure,otherSkyCard,collectOtherSky,otherSkyReason,otherSkyView,seoulSkyOptions,distantSkyOptions,comparisonCity,isSeoulFigure,seoulObservationEvents,selectedSkyReason} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {completedPostcards, seoulNeeds, creditReturn, selectStory, activeStory, collectedChapters, markChapterRead, status as monthStatus} from './monthly-sky.mjs?v=galaxy-stories-100-20261213';
import {monthlyStories as practiceStories} from './monthly-story-data.mjs?v=galaxy-stories-100-20261213';
import {skyPlan,completedSkyCount,firstSkyCandidate,clearFinishedGoal} from './sky-planning.mjs?v=galaxy-stories-100-20261213';
import {monthlyViews} from './monthly-sky-view.mjs?v=galaxy-stories-100-20261213';
import {designs,designCost,designLayer,ornamentGoldCost} from './furniture-designs.mjs?v=galaxy-stories-100-20261213';
import{designLevel,applyFurnitureDesign,destinations,canVisit,recipeQuantity,journal,depart,departSeoul,tripSeconds,collectTrip,tripGold,tripUpgradePrice,workshop,pendingReturns}from'./star-trips.mjs?v=galaxy-stories-100-20261213';
import {tripDuration,longMinutes,longMaterials,canPlanLong,tripMaterials} from './trip-duration.mjs?v=galaxy-stories-100-20261213';
import{journeyFor,hasJourney,journeyComplete,journeyHint}from'./story-journey.mjs?v=galaxy-stories-100-20261213';
import{AFTERWORD_KINDS,AFTERWORD_LABELS,STORY_ROUTES,aftermathFor,afterwordRecord,afterwordScene,readAfterword,roomStoryReaction}from'./story-aftermath.mjs?v=galaxy-stories-100-20261213';
import{escapeText as esc,storyParagraph,setStoryFormatter,storyNote,observationNote}from'./story-text.mjs?v=galaxy-stories-100-20261213';
import{connectStoryEffects}from'./story-effects.mjs?v=galaxy-stories-100-20261213';
import{sharedRecords,readableRecords,nextStoryClue}from'./star-records.mjs?v=galaxy-stories-100-20261213';
import{roomPage,memoryPage}from'./field-book.mjs?v=galaxy-stories-100-20261213';
import { starLight, starFace, starAppearance, starLevelScale, crescentFaceInset } from './star-art.mjs?v=galaxy-stories-100-20261213';
import{dropDailySparkles,collectDailySparkle,autoCollectDailySparkles}from'./daily-sparkles.mjs?v=galaxy-stories-100-20261213';
import{pickMergeDropTarget}from'./merge-drop.mjs?v=galaxy-stories-100-20261213';
import{startDesk,finishDesk,DESK_ITEMS,deskProgress}from'./desk-exploration.mjs?v=galaxy-stories-100-20261213';
import{mountDeskScene}from'./desk-scene.mjs?v=galaxy-stories-100-20261213';
import{APP_VERSION,PREFS_KEY,BACKUP_KEY,loadPreferences}from'./player-settings.mjs?v=galaxy-stories-100-20261213';
import{encodeSave,decodeSave,saveSummary,commitImport,MAX_SAVE_BYTES,preserveFarewellMigration,MIGRATION_BACKUP_KEY,snapshotChanged}from'./save-files.mjs?v=galaxy-stories-100-20261213';
import{createSound}from'./sound.mjs?v=galaxy-stories-100-20261213';
import { showLicenses } from './licenses.mjs?v=galaxy-stories-100-20261213';
import{THEMES,knownDust,syncCollection,themeProgress,setCollectionTarget,nextGoalStar,materialNeeds,claimTheme,toggleThemeDecor}from'./collection-book.mjs?v=galaxy-stories-100-20261213';
import{characterProfile,dustName,firstGreeting,renameDust,rememberPetReaction}from'./dust-character.mjs?v=galaxy-stories-100-20261213';
import{ROOM_MEMORY,syncRoomMemory,memoryProgress,readRoomMemory,toggleMemoryDecor,keepHomecomingLetter}from'./room-memory.mjs?v=galaxy-stories-100-20261213';
import{firstSteps,nextGoal,goldOverview}from'./progression.mjs?v=galaxy-stories-100-20261213';
import{unlockGalaxy,furnitureQuest,claimFurnitureQuest}from'./furniture-quests.mjs?v=galaxy-stories-100-20261213';
import{HOLD_MS,beginGesture,advanceGesture,armGesture,shouldPlace,insideAdventureGate}from'./room-gestures.mjs?v=galaxy-stories-100-20261213';
import{keepPostcard,personality,roomSpot,nearFavorite,companionship,storyCompanion,lifeScene,personalCareMoment,recipeHint,observeLife,smallWish,planWishes,finishWishPlay,claimWish,resumeLife,readLife,journalCards,groupJournalHistory}from'./dust-life.mjs?v=galaxy-stories-100-20261213';
import {galaxyStory,galaxyStoryRead,readGalaxyStory,galaxyStoryProgress,galaxyStoryGroups} from './galaxy-stories.mjs?v=galaxy-stories-100-20261213';
import{roomCapacity,storageCapacity,homeCount,hasHomeSpace,hasStorageSpace,storedCount,currentRoom,ROOM_CHAPTERS,claimRoomChapter,equipRoomDecor,roomGuest,claimRoomGuest,routeUnlocked,routeUnlockLevel}from'./rooms.mjs?v=galaxy-stories-100-20261213';
import{FURNITURE_STORIES,MAX_FURNITURE_LEVEL,upgradeGalaxy,canUpgrade,hasUpgradeableFurniture,third,furnitureCategory,activeLevel,furnitureLevel,furnitureEffect,upgradeCost,firstExpeditionBonus,basketEssenceBonus}from'./furniture.mjs?v=galaxy-stories-100-20261213';
import{DEFAULT_DECOR,placeBeside,moveRoomItem,insideKeeper,toPlanetScreen,fromPlanetScreen}from'./room-layout.mjs?v=galaxy-stories-100-20261213';
import{QUESTS,isAway,adventureRewards,claimAdventure,selectDust,roomResidents}from'./adventures.mjs?v=galaxy-stories-100-20261213';
import{icon,collectibleGoldArt,furnitureArt as baseFurnitureArt}from'./icons.mjs?v=galaxy-stories-100-20261213';
import{uiIcon,checkControl,bindIconFeedback}from'./ui-icons.mjs?v=galaxy-stories-100-20261213';

bindIconFeedback();
for (const placeholder of document.querySelectorAll('[data-ui-icon]')) {
 placeholder.outerHTML = uiIcon(placeholder.dataset.uiIcon, placeholder.className);
}
import{ROOMS,FURNITURE,FAIRY_PRICE,GOLD_PRODUCTION_DIVISOR,buyFairy,materialPrice,installed,GOLD_CAP_MS,baseGoldInterval,goldInterval,goldAmount,goldProduction,collectGold,collectAllGold,buyMaterial,upgradeRoom,toggleFurniture,upgradeFurniture}from'./economy.mjs?v=galaxy-stories-100-20261213';
import{DUSTS,GROUPS,RARITIES,ESSENCES,STAGES,STORIES}from'./dust-data.mjs?v=galaxy-stories-100-20261213';
import{mixPool,createState,restore,migrateCats,getDust,stage,recipe,checkMix,mix,finishMix,mergeDust,mergeCandidates,firstSola,firstSolaPair,mergeResultLevel,pet,petSparkles,level,unlockedStories,inRoom,storeDust,takeOutDust,swapStoredDust,readStory}from'./dust-engine.mjs?v=galaxy-stories-100-20261213';
import {createTempoState,birthTiming} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
const $=s=>document.querySelector(s);
const practiceFlag='dustgame-practice-mode';
const practiceAllowed=isPracticeHost(location.hostname) && !globalThis.Capacitor?.isNativePlatform?.();
function isPracticeMode(){if(!practiceAllowed)return false;try{
 const url=new URL(location.href);
 if(url.searchParams.get('dev')==='1'){sessionStorage.setItem(practiceFlag,'on');url.searchParams.delete('dev');history.replaceState(null,'',url);}
 return sessionStorage.getItem(practiceFlag)==='on';
}catch{return false;}}
const previewEnabled=isPracticeMode();
import {upgradeDevSave,unifyDevStorage} from './dev-save.mjs?v=galaxy-stories-100-20261213';
import {tempoSaveSuffix,canonicalGameUrl} from './tempo-entry.mjs?v=galaxy-stories-100-20261213';
const entryUrl=new URL(location.href);
const tempoSuffix=tempoSaveSuffix(entryUrl,practiceAllowed,previewEnabled,globalThis.Capacitor?.isNativePlatform?.());
const cleanUrl=canonicalGameUrl(entryUrl,tempoSuffix,practiceAllowed);
if(cleanUrl)history.replaceState(history.state,'',cleanUrl);
const unifiedDev=practiceAllowed&&!previewEnabled;
const tempoEnabled=unifiedDev||!!tempoSuffix;
const KEY='tiny-dust-club-v1'+tempoSuffix;
const freshGame=tempoEnabled?createTempoState:createState;
function checkEdition(s){
 if(!!s.tempo!==tempoEnabled)throw Error(tripCopy('같은 버전에서 기록을 열어 주세요.','Open this record in the same edition.'));
}
const dev=previewEnabled?await import('./dev-trip-scenes.mjs?v=galaxy-stories-100-20261213'):null;
function gameStorage(){
 if(!tempoSuffix)return previewEnabled?sessionStorage:localStorage;
 const scoped=k=>k.startsWith(KEY)?k:k+tempoSuffix;
 return {getItem:k=>localStorage.getItem(scoped(k)),setItem:(k,v)=>localStorage.setItem(scoped(k),v),removeItem:k=>localStorage.removeItem(scoped(k))};
}
import {withSaveLock} from './save-lock.mjs?v=galaxy-stories-100-20261213';
let lastGameSnapshot=null,saveConflict=false,committing=false;

const pickupLayouts=new WeakMap(),rewardSpeech=new WeakMap();
const claimRoomPickup=createPickupGuard();
const dropAnimations=new WeakMap(),roomFlights=new Map();
let state,activeScene=null,saveBlocked=false,damagedRaw=null,migrationBackupFailed=false;
try {
 if(unifiedDev){
  try{await withSaveLock(KEY,()=>unifyDevStorage(localStorage,KEY));}
  catch{saveBlocked=true;damagedRaw=readLocal(KEY)??readLocal(KEY+':E');migrationBackupFailed=true;}
 }
 const raw=gameStorage().getItem(KEY);
 lastGameSnapshot=raw;
 if(raw){
  try {
   state=restore(raw,Date.now(),{allowEmpty:previewEnabled});
   checkEdition(state);
   clearFinishedGoal(state,today());
   if(previewEnabled)activeScene=dev.normalizeScene(state.practiceScene);
   delete state.practiceScene;
   if(!previewEnabled){try{preserveFarewellMigration(gameStorage(),raw);}catch{saveBlocked=true;damagedRaw=raw;migrationBackupFailed=true;}}
  } catch {
   if(!previewEnabled){saveBlocked=true;damagedRaw=raw;}
   state=freshGame();
  }
 }else if(previewEnabled||tempoEnabled)state=freshGame();
 else {try{state=migrateCats(gameStorage().getItem('meow-mix-v2'));}catch{state=freshGame();}}
}catch{state=freshGame();}
const camera=skyCamera();
function migrateSky(record,existing){
 if(record.oneSky)return record;
 const result=convertSky(record,existing?currentRoom(record):null);
 // Verify the serialized copy with the same reader as import before saving.
 if(existing)restore(JSON.stringify(result),Date.now(),{allowEmpty:previewEnabled});
 return result;
}
if(!saveBlocked){
 try{
  const existing=!!lastGameSnapshot||!!state.importedCats;
  const next=migrateSky(state,existing);
  if(next!==state&&!previewEnabled)backupSky(gameStorage(),KEY,lastGameSnapshot);
  state=next;
 }catch{
  saveBlocked=true;damagedRaw=lastGameSnapshot;migrationBackupFailed=true;
 }
}
let userPrefs=loadPreferences(readLocal(PREFS_KEY),previewEnabled||!!readLocal(KEY)),introOpen=false,trackIntroClose=false;
const playerNames=()=>[...state.dusts,...Object.values(state.finalObservations||{}).flatMap(a=>[a,...(a.companions||[])]),...state.dusts.map(d=>d.metBy||d)].map(d => d.nickname).filter(Boolean);
protectPlayerNames(playerNames);
setStoryFormatter(displayCopy);
const isNativeApp = globalThis.Capacitor?.isNativePlatform();
const isIOSApp = globalThis.Capacitor?.getPlatform() === 'ios';
const saveLocation = isNativeApp ? '이 앱' : '이 브라우저';
const sounds=createSound(()=>userPrefs,window.AudioContext||window.webkitAudioContext);

let offlineReturn=Date.now()-state.life.lastSeen>=60000,goalHTML='',lastShownReturn=null;
resumeLife(state);

let roomDialogOpen=false,lifeLastTick=0,hidePlacementStars=false,placementMode=false;
const guides=fairyDirector(performance.now(),()=>new Date().getHours(),id=>familiarFairy(state,id));
if(offlineReturn)guides.signal('welcome',performance.now());
for(const event of ['pointerdown','keydown'])document.addEventListener(event,()=>{
 const now=performance.now();
 if(guides.touch(now))updateFairies(document,guides,now,false);
},{capture:true,passive:true});
// Do not queue missed idle poses while the room is in the background.
document.addEventListener('visibilitychange',()=>guides.touch(performance.now()));
const playSchedule=playDirector();
const reunions=reunionTurns();
let nextIdleEmotion=Date.now()+12000,pendingEmotionReturn=null,idleSerial=0;
const idleRotation=createIdleRotation();
let collectionTab='dust',shopTab='furniture',storageTab='stars',adventureDialogOpen=false;

let deskScene=null;
let furnitureFilter='all';
function syncShopTabs(){
 if(page!=='shop')return;
 const tabs=$('#main .shop-tabs');
 if(tabs)tabs.classList.toggle('is-pinned',tabs.getBoundingClientRect().top<=(parseFloat(getComputedStyle(tabs).top)||0)+0.5);
}
window.addEventListener('scroll',syncShopTabs,{passive:true});
window.addEventListener('resize',syncShopTabs);
let shopGalaxyOpen=false;
let finishVisit=null;
const spoken=speechMemory(()=>sessionStorage,KEY+':speech:'+(previewEnabled?'practice':'game'));
let currentSpeech=null;
function setSpeechText(bubble,label){
 if(bubble&&bubble.textContent!==label){
  const el=bubble.closest('.room-dust');
  bubble.textContent=label;if(el.classList.contains('selected'))hugRoomSpeech();
  else if(label)hugRoomSpeech(bubble);
 }
}
function quietSpeech(){
 if(!currentSpeech)return;
 const {el,timer}=currentSpeech;
 currentSpeech=null;
 clearTimeout(timer);
 setSpeechText(el,'');
 delete el.dataset.speaking;
}
function sayInSky(d,line,entry=false){
 const host=document.querySelector('.care-mode .room-dust[data-dust="'+d.uid+'"]:not([data-beyond])');
 const el=host?.querySelector('.life-bubble');
 if(!el||document.hidden||!$('#modal.hidden,#modal[data-motion-phase=exit]')||finishVisit||skyMerge||!line)return;
 if(entry&&!spoken.enter())return;
 if(!spoken.line(d,line))return;
 quietSpeech();
 el.dataset.speaking=entry?'entry':'moment';
 setSpeechText(el,line);
 const duration=motionMs(getComputedStyle(el),entry?'sky-greeting':'toast-read-time');
 const timer=setTimeout(()=>{
  if(currentSpeech?.el!==el)return;
  quietSpeech();
  if(host.isConnected)placeRoomPickups();
 },duration);
 currentSpeech={el,timer};
 if(host.classList.contains('selected'))placeRoomPickups()
}
function welcomeSpeech(){
 const d=selected();
 if(!saveBlocked&&page==='room'&&d&&!placementMode)sayInSky(d,greetingLine(greetingOf(d),tripCopy),true)
}
function touchLine(d,reply){
 if(!d)return '';
 const line=reply?tripCopy('한 번 더, 좋아!','I liked that!'):lifePresentation(d,lifeScene(state).get(d.uid)).label||bondCopy(currentDailyBond(d));
 return spoken.line(d,line)
}
let page='room',selection={group:'',rarity:'',essence:''},mixDialogOpen=false,toastTimer,happyUid=null,happyTimer,lastFocus;
const selected=()=>state.dusts.find(d=>d.uid===state.selectedUid&&!d.stored&&!isAway(state,d.uid))||inRoom(state)[0]||null,copies=id=>state.dusts.filter(d=>d.id===id),find=(list,id)=>list.find(x=>x.id===id),systemReduced=window.matchMedia('(prefers-reduced-motion: reduce)'),reduced={get matches(){return userPrefs.motionReduced||systemReduced.matches;}};
let dustArtSequence=0;
const growthName = rank => STAGES[Math.min(rank,STAGES.length)-1];
function dustArt(id, s=0, extra='', rank=[1,2,5][s]){
 const d=getDust(id);
 const hidden=extra.includes('silhouette'),mature=s===2,calm=mature&&extra.includes('story-finished');
 const glowing=d.rarity==='legend'&&!hidden;
 const {path,pattern}=starAppearance(d.shape,s,rank);
 // A flat SVG avoids filter-compositing artifacts while scrolling on mobile.
 if(hidden)return `<span class="dust-art ${extra}" role="img" aria-label="아직 만나지 못한 별"><svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 50) scale(${starLevelScale(rank)}) translate(-50 -50)"><path d="${path}" fill="var(--color-outline)"/></g></svg></span>`;

 const showPattern=!hidden&&!!pattern;
 const artId=hidden?0:++dustArtSequence;
 const gradientId='dust-glow-'+artId;
 const reflectionId='dust-reflection-'+artId;
 const face=starFace;
 const clipId='dust-pattern-'+artId;
 const mouth=s===1?'M47 58Q50 61 53 58':!calm&&d.shape==='square'?'M46 59Q50 54 54 59':'M45 57Q50 63 55 57';
 const faceInset=crescentFaceInset(d.shape,rank);
 const bud=roomBud(id,rank,extra,gradientId);
 const eyes=starEyes(face,{young:bud?.young,sleepy:calm||mature&&d.expression==='sleepy',wink:mature&&d.expression==='wink'});
 const expression=s===0?'':mature&&!calm&&d.expression==='surprised'?`<ellipse cx="50" cy="59" rx="2.5" ry="3.2" fill="${face}"/>`:`<path class="dust-mouth" d="${mouth}" stroke="${face}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 return `<span class="dust-art ${extra} ${hidden?'':'pastel-star'} ${glowing?'rare-glow':''}" role="img" aria-label="${hidden?'아직 만나지 못한 별':d.name+' '+growthName(rank)}" style="--dust-color:${d.color};--dust-face:${face}"><svg viewBox="0 0 100 100" aria-hidden="true">
 ${!hidden?`<defs>
 <linearGradient id="${gradientId}" x1="14%" y1="5%" x2="82%" y2="100%">${starLight(d.color,d.rarity).map(([offset,color])=>`<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>
 <radialGradient id="${reflectionId}" cx="24%" cy="17%" r="58%">
 <stop offset="0" stop-color="#fff" stop-opacity=".72"/><stop offset=".38" stop-color="#f6fcff" stop-opacity=".27"/><stop offset="1" stop-color="#f6fcff" stop-opacity="0"/>
 </radialGradient>
 </defs>`:''}
 ${extra.includes('inherited-light')?'<circle cx="50" cy="50" r="42" fill="none" stroke="#F5DFB1" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 6"/>':''}
 ${showPattern?`<defs><clipPath id="${clipId}"><path d="${path}"/></clipPath></defs>`: ''}
 <g transform="translate(50 50) scale(${starLevelScale(rank)}) translate(-50 -50)"><g class="dust-body"><path d="${path}" fill="${hidden?d.color:'url(#'+gradientId+')'}"/>
 ${hidden?'':`<path d="${path}" fill="url(#${reflectionId})" stroke="${glowing?'#fff8':'#fff4'}" stroke-width="${glowing?'1.3':'.75'}" stroke-linejoin="round"/>`}
 ${bud?.glow||''}
 ${hidden?'':`${showPattern?`<g class="star-pattern" clip-path="url(#${clipId})" fill="currentColor" color="${face}" opacity=".24">${pattern}</g>`: ''}
 ${mature&&!calm&&d.expression==='shy'?`<g fill="${face}" opacity=".18"><ellipse cx="35" cy="55" rx="4" ry="2"/><ellipse cx="65" cy="55" rx="4" ry="2"/></g>`:''}
 <g transform="translate(${-faceInset} ${faceInset})"><g class="pet-gaze"><g class="dust-eyes" fill="${face}">${eyes}</g><g class="base-mouth">${expression}</g>${s===0?'':'<path class="reaction-mouth" d="M45 57Q50 63 55 57" fill="none" stroke="'+face+'" stroke-width="2.6" stroke-linecap="round" opacity="0"/>'}</g></g>`}</g></g></svg></span>`;
}
function dustPortrait(d,settled=false,room=false){return dustArt(d.id,stage(d.xp),[room&&d.xp<4?'room-young':'',settled?'story-finished':'',Number.isSafeInteger(d.uid)&&finalStar(state,d)?'inherited-light':''].join(' '),level(d.xp));}
function speciesPortrait(id, known=true){
 if(!known)return dustArt(id,2,'silhouette');
 const xp=Math.max(completedSpecies(state,id)?10:0,...copies(id).map(star=>star.xp));
 return dustArt(id,stage(xp),'star-rank-'+level(xp),level(xp));
}
// Keep a stale tab paused until the player explicitly loads the saved game.
// Do not let visibilitychange or an interval write the old state on reload.
function checkSnapshot(){
 if(previewEnabled)return true;
 if(saveConflict)return false;
 const raw=gameStorage().getItem(KEY);
 if(!snapshotChanged(raw,lastGameSnapshot))return true;
 saveConflict=true;
 queueMicrotask(()=>{
  const dialog=document.createElement('dialog');
  dialog.className='save-conflict';
  dialog.setAttribute('aria-labelledby','saveConflictTitle');
  dialog.innerHTML=`<h2 id="saveConflictTitle">${tripCopy('다른 탭에서 기록이 바뀌었어요','Another tab updated your game')}</h2>
   <p>${tripCopy('기록을 보호하기 위해 이 탭의 저장을 멈췄어요. 최신 기록을 불러온 뒤 방금 하려던 일을 다시 확인해 주세요.','Saving is paused in this tab. Load the latest game and check your last action before trying again.')}</p>
   <button type="button" class="button primary full" data-load-latest>${tripCopy('최신 기록 불러오기','Load latest game')}</button>`;
  dialog.oncancel=e=>e.preventDefault();
  dialog.querySelector('button').onclick=()=>location.reload();
  document.body.append(dialog);dialog.showModal();
 });
 return false;
}
function guardProgress(e){
 if(e.target.closest?.('[data-load-latest]'))return;
 if(!committing){try{if(checkSnapshot())return;}catch{return;}}
 e.preventDefault();e.stopImmediatePropagation();
}
for(const event of ['click','submit'])document.addEventListener(event,guardProgress,true);
// A pending reward must never be serialized by a timer before it can roll back.
async function writeProgress(commit,critical){
 if(committing||saveConflict)return false;
 if(critical)committing=true;
 try{
  const write=()=>checkSnapshot()&&commit();
  return previewEnabled?write():await withSaveLock(KEY,write);
 }finally{if(critical)committing=false;}
}
function replaceProgress(next,prefs){
 const backup=damagedRaw||encodeSave(state,userPrefs);
 return writeProgress(()=>{
  commitImport(gameStorage(),KEY,next,prefs,backup);
  lastGameSnapshot=JSON.stringify(next);
  return true;
 },true);
}
async function save(critical=false){
 if(committing||saveConflict)return false;
 const status=$('#saveStatus');
 if(saveBlocked){status.textContent=tripCopy('기존 기록 보호 중 · 작은 기록을 열어 주세요','Save protected · Open settings');return false;}
 try{
  syncCollection(state);syncRoomMemory(state);state.life.lastSeen=Date.now();
  const serialized=JSON.stringify(previewEnabled?{...state,practiceScene:activeScene}:state);
  return await writeProgress(()=>{
   gameStorage().setItem(KEY,serialized);
   lastGameSnapshot=serialized;
   status.textContent=previewEnabled?tripCopy('DEV · 이 탭에 저장했어요','DEV · Saved in this tab'):`● ${saveLocation}에 저장했어요`;
   return true;
  },critical===true);
 }catch{
  status.textContent=tripCopy('저장 공간을 확인해 주세요','Check your storage space.');
  return false;
 }
}
function wishClaims(){return [...document.querySelectorAll('#goalPanel [data-claim-wish]')];}
// 고마움을 받으면 다음 별의 버튼이 그 자리로 올라온다. 알림에 가려질 때만 목록을 조금 옮긴다.
function uncoverClaim(place){
 const claims=wishClaims(),next=claims[Math.min(place,claims.length-1)],body=next?.closest('.modal-body');
 if(!body)return;
 const button=next.getBoundingClientRect(),note=toastCard.getBoundingClientRect(),gap=16;
 if(!button.height||button.bottom<=note.top||button.top>=note.bottom||button.right<=note.left||button.left>=note.right)return;
 const up=button.bottom-note.top+gap,down=note.bottom-button.top+gap;
 if(body.scrollTop+up<=body.scrollHeight-body.clientHeight)body.scrollTop+=up;
 else if(button.bottom+down<=innerHeight)body.scrollTop-=down;
}
async function saveReward(before,guide){
 if(guide)rememberFairyVisit(state,guide);
 if(await save(true))return true;
 state=before;
 if(!saveConflict)toast(tripCopy('저장하지 못했어요. 저장 공간을 확인한 뒤 다시 시도해 주세요.','Could not save. Check your storage and try again.'));
 return false;
}
const toastCard=$('#toast'),toastClose=$('#toastDismiss');
let toastReturnFocus=null,toastRevision=0,welcomeToastRevision=null;
function dismissToast(){
 clearTimeout(toastTimer);
 toastCard.classList.remove('show');
 holdSpeech();
 toastClose.tabIndex=-1;
 const revision=toastRevision;
 const clearMessage=()=>{
  if(revision===toastRevision&&!toastCard.classList.contains('show'))$('#toastMessage').textContent='';
 };
 const fade=toastCard.getAnimations?.().find(effect=>effect.transitionProperty==='opacity');
 if(fade)fade.finished.then(clearMessage,clearMessage);
 else clearMessage();
 if(document.activeElement===toastClose){
  const fallback=$('#modal .close')||$('#settings');
  if(toastReturnFocus?.isConnected&&!toastReturnFocus.closest('[inert]'))toastReturnFocus.focus();
  else fallback?.focus();
 }
 toastClose.inert=true;
}
function resumeToast(){
 clearTimeout(toastTimer);
 if(toastCard.classList.contains('show')&&!toastCard.matches(':hover, :focus-within')){
  toastTimer=setTimeout(dismissToast,motionMs(getComputedStyle(toastCard),'toast-read-time'));
 }
}
// The star's words wait while a toast covers them, then come back when it closes.
function holdSpeech(){
 const el=toastCard.classList.contains('show')&&$('.care-mode .room-dust.selected .life-bubble');
 // Covers the toast's 8px entrance and the star's 8px sway.
 const reach=12,a=el&&toastCard.getBoundingClientRect(),b=el&&el.getBoundingClientRect();
 document.body.classList.toggle('toast-over-speech',!!el&&b.width>0&&a.left<b.right&&a.right>b.left&&a.top-reach<b.bottom&&a.bottom+reach>b.top);
}
// Wide screens fit the toast to its longest line. Phones keep the full width set in CSS.
function fitToast(){
 const text=$('#toastMessage'),range=document.createRange();
 toastCard.style.inlineSize='';
 if(matchMedia('(max-width: 700px)').matches)return;
 range.selectNodeContents(text);
 const spare=Math.floor(text.offsetWidth-range.getBoundingClientRect().width)-1;
 if(spare>0)toastCard.style.inlineSize=(toastCard.offsetWidth-spare)+'px';
}
function toast(message,kind='notice'){
 toastRevision++;
 toastCard.dataset.kind=kind;
 toastCard.querySelector('.toast-mark').innerHTML=uiIcon(kind);
 if(!toastCard.contains(document.activeElement))toastReturnFocus=document.activeElement;
 $('#toastMessage').textContent=message;
 fitToast();
 toastCard.classList.add('show');
 holdSpeech();
 toastClose.inert=false;
 toastClose.tabIndex=0;
 resumeToast();
}
toastClose.onclick=dismissToast;
toastCard.addEventListener('pointerenter',()=>clearTimeout(toastTimer));
toastCard.addEventListener('pointerleave',resumeToast);
toastCard.addEventListener('focusin',()=>clearTimeout(toastTimer));
toastCard.addEventListener('focusout',()=>queueMicrotask(resumeToast));

bindSelectionMotion();
const tooltip=$('#uiTooltip');
let tooltipTarget=null,tooltipTimer;
function hideTooltip(){
 if(!tooltipTarget&&tooltip.hidden)return;
 clearTimeout(tooltipTimer);
 if(tooltipTarget?.getAttribute('aria-describedby')===tooltip.id)tooltipTarget.removeAttribute('aria-describedby');
 tooltipTarget=null;
 tooltip.hidden=true;
}
function showTooltip(target,delay=0){
 if(tooltipTarget===target&&(!tooltip.hidden||delay))return;
 hideTooltip();
 tooltipTarget=target;
 tooltipTimer=setTimeout(()=>{
  if(!target.isConnected)return hideTooltip();
  tooltip.textContent=target.dataset.tooltip;
  tooltip.hidden=false;
  if(!target.hasAttribute('aria-describedby'))target.setAttribute('aria-describedby',tooltip.id);
  const anchor=target.getBoundingClientRect(),size=tooltip.getBoundingClientRect(),gap=8;
  const left=Math.max(gap,Math.min(anchor.left+(anchor.width-size.width)/2,document.documentElement.clientWidth-size.width-gap));
  const top=anchor.top>=size.height+2*gap?anchor.top-size.height-gap:anchor.bottom+gap;
  tooltip.style.left=left+'px';
  tooltip.style.top=top+'px';
 },delay);
}
// 창이 닫혀 커서 아래로 버튼이 나타난 경우가 아니라 실제로 커서를 움직였을 때만 안내를 띄운다(QA-023).
document.addEventListener('pointermove',e=>{
 const target=e.target.closest?.('[data-tooltip]');
 if(target&&e.pointerType!=='touch')showTooltip(target,motionMs(getComputedStyle(target),'tooltip-hover-wait'));
});
document.addEventListener('pointerout',e=>{
 if(tooltipTarget?.contains(e.target)&&!tooltipTarget.contains(e.relatedTarget)&&!tooltipTarget.matches(':focus-visible')){
  clearTimeout(tooltipTimer);
  tooltipTimer=setTimeout(hideTooltip,motionMs(getComputedStyle(tooltip),'tooltip-leave-grace'));
 }
});
tooltip.addEventListener('pointerenter',()=>clearTimeout(tooltipTimer));
tooltip.addEventListener('pointerleave',e=>{
 if(!tooltipTarget?.contains(e.relatedTarget)&&!tooltipTarget?.matches(':focus-visible'))hideTooltip();
});
document.addEventListener('focusin',e=>{
 if(e.target.matches('[data-tooltip]:focus-visible'))showTooltip(e.target);
});
document.addEventListener('focusout',e=>{if(e.target===tooltipTarget)hideTooltip();});
let keyboardInput = false;
document.addEventListener('pointerdown', () => {
 keyboardInput = false;
 hideTooltip();
}, true);
document.addEventListener('keydown', () => { keyboardInput = true; }, true);
document.addEventListener('scroll',hideTooltip,true);
window.addEventListener('resize',hideTooltip);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!tooltip.hidden){
  hideTooltip();
  e.preventDefault();
  e.stopImmediatePropagation();
 }
},true);
// Lumi's notebook tabs are pressed buttons (.trip-tab), so they share the tab keys here.
document.addEventListener('keydown',event=>{
 const current=event.target.closest?.('[role="tab"], .trip-tab');
 if(!current||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 const list=current.closest('[role="tablist"], nav');
 const tabs=Array.from(list.querySelectorAll('[role="tab"]:not(:disabled), .trip-tab:not(:disabled)'));
 const index=tabs.indexOf(current);
 const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
 event.preventDefault();const target=tabs[next],id=target.id,trip=target.dataset.tripTab;target.click();
 (id?document.getElementById(id):document.querySelector(`#modal .trip-book .trip-tab[data-trip-tab="${trip}"]`))?.focus({preventScroll:true});
});
function counts(){return{types:state.collectionBook.discovered.length,total:state.dusts.length,grown:state.dusts.filter(d=>stage(d.xp)===2).length,active:inRoom(state).length,stored:state.dusts.filter(d=>d.stored).length,away:Number(!!state.starTrips?.trip)+state.adventures.length+(state.deskRun?1:0)}}
function heading(tag,title,sub){return `<section class="heading"><div><span class="kicker">${tag}</span><h1>${title}</h1><p>${sub}</p></div></section>`}
let dustPopupUid=null;
function roomSelectionRisk(visible,scene){
 const spots=visible.map(d=>toPlanetScreen(scene.get(d.uid).spot));
 return spots.some((a,i)=>spots.slice(i+1).some(b=>Math.abs(a.x-b.x)<14&&Math.abs(a.y-b.y)<7));
}
// How far a star steps out from under a fixed room button, in region units.
const clearSteps=new Map();
function screenStar(d,entry,i){
 const p=toPlanetScreen(entry?.spot||roomSpot(state,d,i)),step=!state.roomPositions.dust[d.uid]&&clearSteps.get(d.uid);
 if(step){p.x+=step.x;p.y+=step.y}
 return state.oneSky?camera.screen(p,entry?.page):p
}
// Measured with each region at rest, so stars do not shift while the sky is panned.
function clearRoomButtons(field){
 if(!field?.closest('.care-mode'))return;
 const box=field.getBoundingClientRect(),{width,height}=box;
 if(!width||!height)return;
 const scene=lifeScene(state),scale=state.oneSky?camera.scale:1,range=Math.max(0,(3-1/scale)/2);
 const measure=(selector,core=false,dx=0)=>[...field.querySelectorAll(selector)].map(e=>e.getBoundingClientRect())
  .filter(r=>r.width&&r.height).map(r=>({core,left:r.left-box.left-dx,right:r.right-box.left-dx,top:r.top-box.top,bottom:r.bottom-box.top}));
 placeBirthSlots();
 const buttons=measure('#roomQuestGuide,#togglePlacement,#adventureDoor,#fairyCollect');
 // The birth site travels with the middle region.
 const birth=measure('.birth-glow,.birth-glow small,.birth-slot',true,state.oneSky?(1-camera.offset)*scale*width:0);
 // QA-051: decorations as seen from each region at rest (the sky may be panned while measuring).
 const decors=measure('button.decor').map(decorCore);
 const decorsAt=rest=>{const dx=state.oneSky?(rest-camera.offset)*scale*width:0;return decors.map(r=>({...r,left:r.left-dx,right:r.right-dx}));};
 const stars=[...field.querySelectorAll('.room-dust[data-dust]')].map(el=>{
  const uid=Number(el.dataset.dust),entry=scene.get(uid);
  if(!entry)return null;
  const page=state.oneSky?entry.page??1:1,rest=Math.max(1-range,Math.min(1+range,page)),p=toPlanetScreen(entry.spot);
  return {el,uid,entry,rest,x:(50+(p.x-50+100*(page-rest))*scale)*width/100,y:p.y*height/100,fixed:!!state.roomPositions.dust[uid]};
 }).filter(Boolean);
 const before=new Map(clearSteps);clearSteps.clear();
 for(const star of stars){
  if(star.fixed)continue;
  const to=clearSpot(star,{half:star.el.offsetWidth/2,blockers:star.rest===1?[...buttons,...birth]:buttons,avoid:decorsAt(star.rest),width,height,others:stars.filter(o=>o!==star&&o.rest===star.rest)});
  const x=(to.x-star.x)*100/width/scale,y=(to.y-star.y)*100/height;
  star.x=to.x;star.y=to.y;
  if(x||y)clearSteps.set(star.uid,{x,y});
  const old=before.get(star.uid);
  if((old?.x||0)===x&&(old?.y||0)===y)continue;
  const at=screenStar(star.entry.d,star.entry);
  for(const el of [star.el,field.querySelector(`[data-gold-slot="${star.uid}"]`)])if(el){el.style.left=at.x+'%';el.style.top=at.y+'%';el.style.setProperty('--room-x',at.x+'cqw');}
  setSpeechAnchor(star.el,at.x,at.y);
 }
}
function screenProp(id,p){
 return state.oneSky?camera.screen(p,propPage(state,id)):p
}
function renderRoom(){if(!selected())return renderEmptyRoom();const active=selected(),visible=shownStars(state,roomResidents(state).filter(d=>starZone(d)===currentZone(state))),density=state.oneSky?Math.max(1,...[0,1,2].map(n=>visible.filter((d,i)=>skyPage(state,d,i)===n).length)):visible.length,scene=lifeScene(state),glowSlots=!placementMode&&(state.pending||hasHomeSpace(state))&&remainingSpecies(state).length>0,clustered=visible.length<=9&&roomSelectionRisk(visible,scene);return `<section class="dust-room ${clustered?'clustered-life':''} ${visible.length>9?'dense-life':''} ${density>12?'crowded-page':''} ${placementMode?(hidePlacementStars?'placement-mode stars-hidden':'placement-mode'):'care-mode'} room-level-${state.roomLevel} room-theme-${currentRoom(state).theme}" style="--room-color:${currentRoom(state).color};--tier-accent:${currentRoom(state).accent};--room-growth:${currentRoom(state).detail};--room-floor:${2+currentRoom(state).detail}px;--dense-cols:${Math.ceil(Math.sqrt(density*1.25))};--dense-rows:${Math.ceil(density/Math.max(1,Math.ceil(Math.sqrt(density*1.25))))}" aria-label="별이 머무는 곳 · 나의 은하계"><div class="planet-landscape" aria-hidden="true"></div><div class="room-playfield">${placementMode?'':skyButton()}${roomDecor()}${roomOrnament()}${guestButton()}${memoryDecor()}${themeDecorations()}${questGuide(scene)}${roomGestureTools()}${adventureDoor()}${roomFairy()}${windowSpot()}${glowButton()}<div id="dailySparkleDrops" class="daily-sparkle-drops" aria-label="${tripCopy('골드와 반짝이','Gold and sparkles')}">${dailySparkleButtons(!placementMode)}</div><div class="merge-drop-status" id="mergeDropStatus" role="status" aria-live="polite"></div><span class="room-speck s1">✦</span><span class="room-speck s2">·</span><span class="room-speck s3">✧</span><span class="room-speck s4">·</span>${visible.map((v,i)=>{const saved=state.roomPositions.dust[v.uid],home=screenStar(v,scene.get(v.uid),i),spot=placementMode?home:shownSpot(v.uid,home),p=[spot.x,spot.y],life=lifePresentation(v,scene.get(v.uid));return `<button class="room-dust ${life.classes.join(' ')} ${saved?'positioned':''} ${v.uid===active.uid?'selected':''}  ${v.uid===happyUid?'happy':''}" data-dust="${v.uid}" data-room-item="dust" data-room-id="${v.uid}" aria-pressed="${v.uid===active.uid}" aria-expanded="${v.uid===dustPopupUid&&!placementMode}" aria-controls="dustPopup" aria-label="${esc(dustName(v))} ${growthName(level(v.xp))} 선택" data-speech-below="${speechBelow(p[1],glowSlots)}" style="left:${p[0]}%;top:${p[1]}%;--room-x:${p[0]}cqw;--delay:calc(var(--motion-room-phase-step) * ${i});--duration:calc(var(--motion-room-drift-base) + var(--motion-room-drift-step) * ${i});--drift:${i%2?-22:22}px;--color:${getDust(v.id).color}"><span class="dust-hit-area" aria-hidden="true"></span><span class="selection-aura" aria-hidden="true"></span><span class="dust-lift"${level(v.xp)>=6?' style="scale:.75"':''}>${characterArt(v,journeyComplete(v))}</span>${lifeBubble(v)}<span class="dust-shadow"></span><span class="dust-name">${esc(dustName(v))}</span><span class="hearts" aria-hidden="true">${uiIcon('heart')}</span></button><span class="gold-slot ${saved?'positioned':''}" data-gold-slot="${v.uid}" data-speech-below="${speechBelow(p[1],glowSlots)}" style="left:${p[0]}%;top:${p[1]}%;--room-x:${p[0]}cqw;--delay:calc(var(--motion-room-phase-step) * ${i});--duration:calc(var(--motion-room-drift-base) + var(--motion-room-drift-step) * ${i});--drift:${i%2?-22:22}px"></span>`}).join('')}<div id="dustPopup">${!placementMode&&dustPopupUid===active.uid?careDock(active):''}</div></div></section>`}
const MIX_PARTS=[['group',GROUPS,()=>tripCopy('그룹','Group')],['rarity',RARITIES,()=>tripCopy('희귀도','Rarity')],['essence',ESSENCES,()=>tripCopy('정수','Essence')]];
const emptyMix=()=>({group:'',rarity:'',essence:''});
const mixCount=()=>MIX_PARTS.filter(([key])=>selection[key]).length;
const mixFull=()=>!state.pending&&!hasHomeSpace(state)&&!hasStorageSpace(state);
const recipeOf=d=>({group:d.group,rarity:d.rarity,essence:d.essence});
const sameRecipe=(d,v)=>v.group===d.group&&v.rarity===d.rarity&&v.essence===d.essence;
// 고른 재료로 만날 별. 아직 못 만난 별은 직접 목표로 정했을 때만 이름을 알려 준다.
function mixStar(){
 const d=mixCount()===3?recipe(selection):null;
 if(!d)return null;
 const known=knownDust(state,d.id),goal=state.collectionBook.target===d.id;
 return {d,known,goal,name:known||goal?displayCopy(d.name):tripCopy('아직 모르는 별','Undiscovered star')};
}
// 새 별을 한 번도 만나지 않았을 때. 첫 만남이 끝나면 다시 나오지 않는다.
function firstMeeting(){return !firstSteps(state)[0].done;}
function birthTime(){
 const left=Math.max(0,Math.ceil((state.pending.end-Date.now())/1000));
 if(!left)return hasHomeSpace(state)||hasStorageSpace(state)?tripCopy('도착','Ready'):tripCopy('자리 필요','Make space');
 return [Math.floor(left/3600),Math.floor(left/60)%60,left%60].slice(left>=3600?0:1).map(n=>String(n).padStart(2,'0')).join(':');
}
function predictedTime(){
 if(!state.tempo||state.pending)return '';
 const check=checkMix(state,selection);
 if(!check.ok)return '';
 const ids=check.dust?[check.dust]:mixPool(state,selection);
 const seconds=ids.map(d=>birthTiming(state,d.id,check.mode).ms/1000);
 const format=n=>n%3600===0?tripCopy(n/3600+'시간',n/3600+'h'):
  n%60===0?tripCopy(n/60+'분',n/60+'m'):tripCopy(n+'초',n+'s');
 const min=Math.min(...seconds),max=Math.max(...seconds);
 return min===max?format(min):format(min)+'–'+format(max);
}
function glowLabel(){
 if(state.tempo&&state.pending)return birthTime();
 if(state.pending)return tripCopy('별이 태어나는 중','A star is forming');
 if(mixFull())return tripCopy('자리 필요','Make space');
 const count=mixCount(),check=checkMix(state,selection),star=mixStar();
 if(!count)return firstMeeting()?tripCopy('빛을 눌러 새 별 만나기','Tap the light to meet a star'):tripCopy('랜덤으로 만나기','Meet a surprise star');
 if(check.ok&&count<3)return tripCopy('고른 재료로 만나기','Meet a matching star');
 if(check.ok)return star.known||star.goal?tripCopy(star.name+' 만나기','Meet '+star.name):tripCopy('모르는 별 만나기','Meet an unknown star');
 if(check.reason==='essence')return tripCopy('정수도 고르기','Add an essence');
 return tripCopy('재료 다시 보기','Check materials');
}
function glowButton(){
 if(!remainingSpecies(state).length)return `<button class="birth-glow" data-page="collection">${uiIcon("collection")}<small>${tripCopy("별 도감","Star catalog")}</small></button>`;
 const hasSpace=!mixFull(),toStorage=hasSpace&&!state.pending&&!hasHomeSpace(state);
 // 보관함에 자리가 있으면 재료를 놓을 수 있지만 은하계의 빈자리를 알리는 빛은 끈다.
 const needsStar=hasSpace && !state.pending;
 const time=predictedTime();
 const label=esc(glowLabel()+(toStorage?tripCopy(' · 보관함',' · Storage'):'')+(time?' · '+time:'')),star=needsStar&&checkMix(state,selection).ok?mixStar():null;
 const first=needsStar&&!toStorage&&!mixCount()&&firstMeeting();
 const hint=hasSpace ? label : label+tripCopy(' · 은하계 자리가 가득 찼어요. 모험 중인 별의 귀환 자리도 포함돼요.',' · Your galaxy is full, including places saved for stars on expeditions.');
 // 재료를 고르기 전에는 빛만 둔다. 이름은 aria-label과 도움말로 읽는다(2026-12-29 담당자 결정).
 // 처음 하는 사람에게만 빛을 밝히고 누르는 곳이라고 적는다.
 const face=star?.known?dustArt(star.d.id,0):star?.goal?speciesPortrait(star.d.id,false):uiIcon(state.pending?'infinity':'sparkle');
 return `${placementMode||!hasSpace&&!state.pending?'':birthSlots()}<button class="birth-glow${needsStar&&!toStorage?' needs-star':''}${first?' is-first':''}${star?' is-ready':''}${toStorage||!hasSpace?' room-full':''}${state.pending?' busy':''}" id="glowTrigger" aria-label="${hint}" title="${hint}"><span class="glow-aura"></span><span class="glow-orbit"></span><span class="glow-glyph">${face}</span>${needsStar&&!mixCount()&&!first?'':`<small>${label}</small>`}</button>`;
}
// 작은 빛 셋이 가운데 빛으로 모인다. 고른 재료는 그 빛 위에 보이고, 태어날 때 함께 합쳐진다.
let mergingMix=null;
function birthSlots(){
 const merging=!!state.pending,from=merging?mergingMix||emptyMix():selection;
 return MIX_PARTS.map(([key,items,part])=>{
  const id=from[key],label=id?displayCopy(find(items,id).name):'';
  const light=`<i class="birth-spark"></i>${id?icon(id)+`<small>${esc(label)}</small>`:''}`,look=`birth-slot is-${key}${id?' is-set':''}`;
  if(merging)return `<span class="${look} is-merging" aria-hidden="true">${light}</span>`;
  return `<button type="button" class="${look}" id="birth-${key}" data-birth-slot="${key}" aria-label="${esc(id?part()+' · '+label:tripCopy(part()+' 재료 고르기','Choose '+part()))}">${light}</button>`;
 }).join('');
}
// 은하계로 돌아가 빛을 가리킨다. 태어나는 것은 빛을 눌렀을 때뿐이다.
function showGlow(){
 go('room');
 const glow=$('#glowTrigger');
 if(glow&&state.oneSky){camera.move(glow.closest('.one-sky'),1);placeRoomPickups()}
 glow?.classList.add('is-calling');
 // 창이 닫히는 중이면 닫힌 뒤에 초점이 빛으로 온다.
 lastFocus=glow;
 glow?.focus({preventScroll:true});
}
function birthHere(){
 if(state.pending)return;
 if(!checkMix(state,selection).ok)return openMix(selection);
 return startBirth();
}
async function startBirth(){
 const before=structuredClone(state),r=mix(state,selection);
 if(!r.ok)return toast(r.message);
 if(!await saveReward(before))return;
 mergingMix=selection;selection=emptyMix();render();refreshMix();
}
// 재료가 모두 있으면 바로 자리에 놓고, 모자라면 재료 창에서 채운다.
function prepareRecipe(d){
 if(state.pending)return toast(checkMix(state,{}).message);
 selection=recipeOf(d);
 return checkMix(state,selection).ok?showGlow():openMix(selection);
}
// 재료 창의 큰 버튼은 언제나 하나다. 모자라면 구매, 살 수 없으면 반짝이 모으기로 바뀐다.
function mixAction(check,quote,count){
 const main=(attr,label)=>`<button type="button" data-card-part="action" class="button primary full action-large" ${attr}>${label}</button>`;
 // 만날 수 없는 상태에서는 눌리지 않는 버튼 대신 갈 곳을 알려 준다.
 if(mixFull()&&state.oneSky){
  const d=inSkyPair();
  if(d)return main('data-sky-pair="'+d.uid+'"',tripCopy('합칠 별 고르기','Choose a merge pair'))+`<button type="button" class="text-button detail-link" data-open-storage>${tripCopy('보관함 보기','View storage')}</button>`;
  if(!canExpandSky())return main('data-open-storage',tripCopy('보관함 보기','View storage'));
 }
 if(mixFull())return state.roomLevel<ROOMS.length?main('data-open-rooms',tripCopy('성장 지도 보기','View growth map')):main('data-open-storage',tripCopy('보관함 보기','View storage'));
 if(quote){
  const missing=quote.needs.reduce((n,item)=>n+item.missing,0),lack=quote.total-state.sparkles;
  return lack>0?main('data-guide-pet',sparkleTask().cta):main(`data-bundle="${esc(JSON.stringify(quote))}"`,paymentLabel('sparkle',quote.total,state.sparkles,tripCopy('부족한 재료 '+missing+'개 구매','Buy '+missing+' missing items'),tripCopy));
 }
 if(!count&&check.ok)return main('id="placeMix"',tripCopy('빛으로 돌아가기','Back to the light'));
 return main(`id="placeMix" ${check.ok?'':'disabled'}`,tripCopy('재료 놓기','Place materials'));
}
let mixJournal=false;
// 재료 12가지를 접지 않고 한 화면에 모두 보여 준다. 다시 누르면 고르지 않은 상태로 돌아간다.
function mixPart([key,items,label]){
 const target=state.collectionBook.target,goal=target&&!knownDust(state,target)?getDust(target)[key]:'',cost=(find(RARITIES,selection.rarity)||RARITIES[0]).cost;
 return `<section class="mix-part"><h3>${label()}</h3><div class="mix-choices" role="group" aria-label="${label()}">${items.map(x=>{
  const have=state.materials[key][x.id],picked=selection[key]===x.id,need=key==='essence'?cost:1,short=picked&&!!need&&have<need;
  const name=esc(displayCopy(x.name)),amount=picked&&need?have+'\u00a0/\u00a0'+need:have;
  return `<button type="button" id="pick-${x.id}" class="mix-choice${short?' is-short':''}${have?'':' is-empty'}" data-pick="${key}" data-value="${x.id}" aria-pressed="${picked}" ${state.pending?'disabled':''}>${goal===x.id?`<span class="mix-goal">${uiIcon('pin')}</span>`:''}${icon(x.id)}<span>${name}</span><small>${amount}</small></button>`;
 }).join('')}</div></section>`;
}
function inSkyPair(){
 return roomResidents(state).find(d=>mergeCandidates(state,d.uid).length)
}
function canExpandSky(){
 const last=currentRoom({...state,roomLevel:ROOMS.length});
 return roomCapacity(state)<last.capacity||storageCapacity(state)<last.storage;
}
function mixStatus(check,quote,count,star){
 if(mixFull()&&state.oneSky)return [tripCopy('은하계와 보관함이 가득 찼어요.','Your galaxy and storage are full.'),inSkyPair()?tripCopy('같은 별을 합치면 자리가 생겨요.','Merge matching stars to make room.'):canExpandSky()?tripCopy('성장 지도에서 다음 자리를 확인해요.','Check the growth map for more space.'):tripCopy('지금은 합칠 수 있는 짝이 없어요.','There are no eligible pairs right now.')];
 if(state.pending)return [tripCopy('별이 태어나는 중','A star is forming'),state.tempo?birthTime():tripCopy('잠시만 기다려 주세요.','Please wait a moment.')];
 if(mixFull())return [tripCopy('은하계와 보관함이 가득 찼어요.','Your galaxy and storage are full.'),state.roomLevel<ROOMS.length?tripCopy('은하계를 넓히면 자리가 생겨요.','Expand your galaxy to make room.'):tripCopy('같은 별을 합치면 자리가 생겨요.','Merge matching stars to make room.')];
 const storage=hasHomeSpace(state)?'':tripCopy('새 별은 보관함에서 지내요.','Your new star will stay in storage.');
 if(!count)return [tripCopy('어떤 별이 올지 몰라요.','Any star could arrive.'),storage||tripCopy('재료 없이 빛을 누르면 랜덤으로 태어나요.','Tap the light without materials for a random star.')];
 // 재료를 덜 놓으면 이름 대신 고른 재료와 후보 수를 보여 준다.
 const picked=MIX_PARTS.filter(([key])=>selection[key]).map(([key,items])=>displayCopy(find(items,selection[key]).name)).join(' · ');
 const name=star?.name||(count<3?tripCopy(picked+' 별',picked+' star'):picked);
 if(quote){
  const missing=quote.needs.reduce((n,item)=>n+item.missing,0),lack=quote.total-state.sparkles;
  if(lack>0)return [name,tripCopy('재료 '+missing+'개를 사려면 반짝이 '+lack+'개가 더 필요해요.',lack+' more sparkles needed to buy '+missing+' materials.')];
  return [name,(quote.discount?tripCopy('정가 '+quote.gross+' − 모아 할인 '+quote.discount+' · ','Price '+quote.gross+' − Moa '+quote.discount+' · '):'')+tripCopy('보유 반짝이 '+state.sparkles,'Sparkles owned '+state.sparkles)];
 }
 if(!check.ok)return [name,check.reason==='complete'&&star?completionLabel():displayCopy(check.message)];
 if(count<3){const n=mixPool(state,selection).length;return [name,tripCopy('맞는 별 '+n+'종 중에서 랜덤으로 태어나요.','A random star from '+n+' matching kinds.')+(storage?' '+storage:'')];}
 return [name,storage||tripCopy('재료가 모두 있어요.','All materials are ready.')];
}
// 직접 정한 수집 목표. 누르면 필요한 재료가 골라지고, 다시 누르면 비워진다.
function mixGoal(){
 const next=nextGoalStar(state);
 if(!next?.pinned)return '<span></span>';
 const d=next.dust,short=materialNeeds(state,d.id).reduce((n,item)=>n+item.missing,0);
 return `<button type="button" id="mixGoal" class="mix-target" data-mix-goal="${d.id}" aria-pressed="${sameRecipe(d,selection)}">${speciesPortrait(d.id,false)}<span><b>${esc(displayCopy(d.name))}</b><small>${uiIcon('pin')}${short?tripCopy('재료 '+short+'개 부족',short+' short'):tripCopy('재료 준비됨','Materials ready')}</small></span></button>`;
}
function mixContent(){
 const count=mixCount(),check=checkMix(state,selection),star=mixStar(),quote=check.reason==='short'?bundleQuote(state,selection):null;
 const [title,note]=mixStatus(check,quote,count,star),known=DUSTS.filter(d=>knownDust(state,d.id));
 const face=state.pending||!star?.known&&!star?.goal?`<span class="mix-unknown">${uiIcon(state.pending?'infinity':'sparkle')}</span>`:star.known?dustArt(star.d.id,0):speciesPortrait(star.d.id,false);
 const tools=`<div class="mix-tools">${mixJournal||state.pending?'<span></span>':mixGoal()}${known.length?`<button type="button" class="text-button" id="recipeToggle" aria-pressed="${mixJournal}">${uiIcon(mixJournal?'recipe':'story')}${mixJournal?tripCopy('재료 고르기','Choose materials'):tripCopy('조합 수첩','Recipe journal')}</button>`:''}</div>`;
 if(mixJournal)return tools+`<section id="mixRecipes" class="recipe-drawer"><div class="recipes">${known.map(d=>recipeRow(d)).join('')}</div></section>`;
 return `<div class="mix-picker">${tools}<div class="mix-parts">${MIX_PARTS.map(mixPart).join('')}</div></div><footer class="mix-action"><div class="mix-result">${face}<p id="mixStatus" role="status"><b>${star?.goal?uiIcon('pin'):''}${esc(title)}</b><span>${esc([note,predictedTime()].filter(Boolean).join(" · "))}</span></p>${count&&!state.pending?`<button type="button" class="text-button" id="clearMix" aria-label="${tripCopy('재료 비우기','Clear materials')}">${tripCopy('비우기','Clear')}</button>`:''}</div>${state.pending?'':mixAction(check,quote,count)}</footer>`;
}
function openMix(preset=null){if(!remainingSpecies(state).length){close();collectionTab="dust";go("collection");return;}if(!state.pending&&preset)selection={...preset};mixJournal=false;storyModal('mix',()=>openMix(selection),tripCopy('조합 재료','Materials'),`<div id="mixContent">${mixContent()}</div>`);mixDialogOpen=true;$('.modal-card').classList.add('mix-dialog');}
function refreshMix(focusId=null){if(!mixDialogOpen||!$('#mixContent'))return;
 const top=$('#mixContent .mix-picker')?.scrollTop||0;
 $('#mixContent').innerHTML=mixContent();
 const picker=$('#mixContent .mix-picker');
 if(picker)picker.scrollTop=focusId==='pick-daily'&&!mixCount()?0:top;
 $('#modalTitle').textContent=mixJournal?tripCopy('조합 수첩','Recipe journal'):tripCopy('조합 재료','Materials');if(focusId)$('#'+focusId)?.focus({preventScroll:true});}
function renderMix(){return renderRoom();}
function renderCollection(){
 const active=collectionTab==='sky'?'stories':collectionTab;
 const tabs=[['dust',tripCopy('별 도감','Stars')],['stories',tripCopy('책장','Bookshelf')],['postcards',tripCopy('엽서','Postcards')],['themes',tripCopy('수집','Sets')]];
 return `<div class="page-tabs collection-switch collection-record-tabs" role="tablist" aria-label="모은 기록">${tabs.map(([id,label])=>`<button id="collection-tab-${id}" role="tab" data-collection-tab="${id}" aria-selected="${active===id}" aria-controls="collectionPanel" tabindex="${active===id?0:-1}" class="${active===id?'active':''}">${label}</button>`).join('')}</div><section id="collectionPanel" role="tabpanel" tabindex="0" aria-labelledby="collection-tab-${active}">${collectionTab==='dust'?renderDustCollection():collectionTab==='themes'?renderThemes():collectionTab==='sky'?skyCollection():collectionTab==='stories'?bookshelf():renderPostcards()}</section>`;
}

let galaxyMapStart=null;
let shelfQuery='',shelfSearching=false;
function libraryBooks(){
 const books=booksFor(state,tripCopy,displayCopy,today());
 for(const kind of ['friends','visits']){
  const entries=albumEntries(kind);
  if(!entries.length)continue;
  const key='journal-'+kind;
  const rows=entries.map(e=>({key:e.visit?.day??e.ids.join(':'),title:e.title,detail:e.visit?e.label:'',open:true,read:true}));
  const saved=rows.findIndex(r=>r.key===state.readingDesk?.marks?.[key]?.chapter);
  books.push({kind:'journal',key,id:kind,entries,rows,count:rows.length,start:Math.max(0,saved),marked:saved>=0,
   title:kind==='friends'?tripCopy('함께한 첫 순간','First meetings'):tripCopy('손님이 다녀간 날','Guest visits')});
 }
 return books.sort((a,b)=>a.title.localeCompare(b.title,userPrefs.language));
}
function bookImage(b){
 if(b.kind==='star')return dustArt(b.id,2,'',5);
 if(b.kind==='sky'){
  const figure=constellationFigure(b.sky);
  return art(figure,figure[1].length,true);
 }
 if(b.kind==='journal')return uiIcon(b.id==='friends'?'heart':'moon');
 if(b.kind==='home')return b.id==='memory'?homecomingMobileArt():uiIcon('planet');
 return furnitureArt(b.id);
}
function bookCover(b,small=false,count=''){
 const tone=[...b.key].reduce((n,c)=>n+c.charCodeAt(0),0)%7;
 return `<span class="volume tone-${tone}${small?' volume-small':count?' volume-titled':''}" aria-hidden="true"><span class="volume-art">${bookImage(b)}</span>${count?`<b>${esc(b.title)}</b><small>${count}</small>`:''}${!small&&b.fresh?albumDot:''}</span>`;
}
const bookPart=i=>tripCopy((i+1)+'편','Ch. '+(i+1));
function shelfResults(books,slots=shelfSlots(books,tripCopy)){
 const found=findBooks(books,shelfQuery,displayCopy);
 if(!found.length)return `<p class="help-text" role="status">${tripCopy('열린 이야기 중에 일치하는 제목이 없어요.','No matching titles in unlocked stories.')}</p>`;
 const results=found.map(b=>{
  const hits=b.hits||[],index=hits[0];
  const match=hits.length===1?bookPart(index)+' · '+displayCopy(b.rows[index].title):hits.length>1?tripCopy(hits.length+'편 일치',hits.length+' matches'):'';
  const count=b.kind==='journal'?tripCopy(b.count+'편',String(b.count)):b.count+' / '+b.rows.length;
  const label=[b.title,count,b.fresh&&tripCopy('새 이야기','New story'),match].filter(Boolean).join(' · ');
  return `<button type="button" class="shelf-book" id="volume-${b.key}" data-volume="${b.key}" data-start="${hits.length===1?index:b.start}" aria-label="${esc(label)}">${bookCover(b,false,count)}${match?`<span class="book-match">${esc(match)}</span>`:''}</button>`;
 }).join('');
 const missing=shelfQuery.trim()?'':slots.missing.map(b=>{
  const label=tripCopy('책 수집 힌트','Book hint')+' · '+bookHintTitle(b);
  return `<button type="button" class="shelf-book is-missing" data-book-hint="${b.key}" aria-haspopup="dialog" aria-label="${esc(label)}">${bookCover(b)}${uiIcon('lock')}</button>`;
 }).join('');
 return `<div class="volume-grid">${results}${missing}</div>`;
}
function bookHintTitle(b){
 if(b.kind==='star'){
  const d=getDust(b.id);
  return '#'+d.dexNo+' · '+(knownDust(state,d.id)?displayCopy(d.name):tripCopy('미발견 별','Undiscovered star'));
 }
 if(b.kind==='sky')return displayCopy(b.sky);
 if(b.kind==='item')return displayCopy(FURNITURE.find(f=>f.id===b.id).name);
 return displayCopy(destinations.find(d=>d.art===b.id).name);
}
function bookHint(b){
 const t=tripCopy;
 if(b.kind==='star'){
  const known=knownDust(state,b.id);
  const clue=known?t('별 도감 · 성장','Star catalog · Growth'):displayCopy(recipeHint(b.id));
  return [clue,t('같은 종류의 별 두 마리를 합쳐 Lv.2로 키우면 첫 이야기가 열려요.',
   'Merge two stars of this kind to reach Lv.2 and unlock the first chapter.')];
 }
 if(b.kind==='sky'){
  const seoul=isSeoulFigure(b.sky);
  const route=seoul?t('서울 관측 원정','Seoul observing expedition'):t('먼 하늘 원정 · 은하계 Lv.10','Distant sky expedition · Galaxy Lv.10');
  return [route,t('루미의 별자리 관측에서 이 별자리가 보이는 날 원정을 보내세요. 귀환 보상으로 이야기 별빛을 하나 받으면 첫 이야기가 열려요.',
   'When this constellation is visible, choose it under Observe in Lumi’s expeditions. Claim the return reward to get your first story light.')];
 }
 if(b.kind==='item'){
  const quest=furnitureQuest(state,b.id);
  return [quest.ready?t('획득 조건 달성','Ready to claim'):displayCopy(quest.condition),
   t('상점의 은하계 꾸미기에서 이 설치물을 받으면 첫 이야기가 열려요.',
    'Claim this item in the shop’s Decor tab to unlock the first chapter.')];
 }
 const place=destinations.find(d=>d.art===b.id);
 return [t('탐험할 별 · ','Exploring star · ')+destinationCondition(place),
  t('루미의 지정 탐험에서 이 장소로 별을 보내고 귀환 보상을 받으세요.',
   'Choose this destination in Lumi’s expeditions, send a star and claim the return reward.')];
}
function showBookHint(key,profile=null){
 const b=profile||shelfSlots(libraryBooks(),tripCopy).missing.find(book=>book.key===key);
 if(!b)return;
 const [clue,how]=bookHint(b);
 storyModal('book-hint',null,tripCopy('책 수집 힌트','Book hint'),
  `<section class="book-hint"><div class="book-front">${bookCover(b,true)}<div><h3>${esc(bookHintTitle(b))}</h3><small>${esc(clue)}</small></div></div><p>${esc(how)}</p></section>`,
  null,null,{compact:true});
}
function bookshelf(books=libraryBooks()){
 const t=tripCopy,slots=shelfSlots(books,t);
 const search=t('책 또는 회차 제목','Book or chapter title');
 const header=shelfSearching?`<div class="book-search" role="search"><input type="search" id="bookQuery" autocomplete="off" enterkeyhint="search" aria-label="${search}" placeholder="${search}" aria-controls="shelfResults" value="${esc(shelfQuery)}"><button class="text-button" data-book-search="close">${t('취소','Cancel')}</button></div>`:
  `<div class="shelf-tools"><small>${slots.collected} / ${slots.total}${t('권',' books')}</small>
  ${books.length>=20?`<button class="text-button" data-book-search="open" aria-label="${t('책 찾기','Search books')}">${uiIcon('search')}</button>`:''}</div>`;
 return `<section class="bookshelf">${header}<div id="shelfResults">${shelfResults(books,slots)}</div></section>`;
}
function bookExtras(b){
 const t=tripCopy;
 if(b.kind==='star')return profileArchiveRow(b.id);
 if(b.kind==='sky'&&observingNotebook(state).notes.some(note=>note.name===b.sky))
  return `<button class="text-button detail-link" data-sky-collection="${esc(b.sky)}">${t('관측 기록 보기','Observation record')}</button>`;
 return '';
}
function bookProgress(book){
 const count=book.count+' / '+book.rows.length;
 return tripCopy(count+'편 열림',count+' unlocked');
}
function openVolume(key,compact=false,profile=null){
 const b=profile||libraryBooks().find(b=>b.key===key);
 if(!b)return;
 const hits=profile?[]:findBooks([b],shelfQuery,displayCopy)[0]?.hits||[];
 const rows=b.rows.map((r,i)=>{
  const current=b.marked&&i===b.start;
  const action=`data-book-page="${i}" ${current?'aria-current="page"':''} ${hits.includes(i)?'data-book-match':''} ${r.reward&&r.read?'data-story-reward-ready':''}`;
  return storyStep(r.open,{
   title:r.open?displayCopy(r.title):tripCopy('잠긴 이야기','Locked chapter'),
   label:!r.open?null:r.reward?tripCopy('보상 있음','Reward available'):r.detail||null,
   unread:r.read===false,action,icon:current?'journal':r.reward?'gift':r.read?'check':'story'
  });
 }).join('');
 const cover=`<div class="book-front">${bookCover(b,true)}<div>${b.subtitle?`<p>${esc(b.subtitle)}</p>`:''}<small>${bookProgress(b)}</small></div></div>`;
 const contents=`<section class="book-contents" data-book-key="${b.key}">
  ${compact?'':cover}<ol class="growth-timeline book-pages" role="list">${rows}</ol>${bookExtras(b)}</section>`;
 if(compact)return showBookList(b,contents);
 storyModal('volume',()=>openVolume(key),esc(b.title),contents,()=>{
   if(!restoringStory)$('#modal .book-pages [aria-current="page"]')?.scrollIntoView({block:'nearest'});
 });
}
// Keep the original reader mounted so dismissing the list never replays a chapter.
function dismissBookList(){
 const list=$('#bookList');
 if(!list)return false;
 list.close();
 list.remove();
 return true;
}
function showBookList(book,contents){
 if($('#bookList'))return;
 const list=document.createElement('dialog');
 list.id='bookList';
 list.setAttribute('aria-labelledby','bookListTitle');
 list.innerHTML=`<div class="modal-card"><header class="modal-heading">
  <h2 id="bookListTitle">${esc(book.title)} <small>${bookProgress(book)}</small></h2>
  <button type="button" class="close-icon-only" data-dismiss-list aria-label="${tripCopy('목록 닫기','Close list')}">${uiIcon('close')}</button>
 </header><div class="book-list-scroll">${contents}</div></div>`;
 list.oncancel=event=>{event.preventDefault();dismissBookList();};
 list.onclick=event=>{
  const button=event.target.closest('button');
  if(!button&&event.target!==list)return;
  dismissBookList();
  if(!button||button.hasAttribute('data-dismiss-list')||button.hasAttribute('data-book-page')){
   event.stopPropagation();
   if(button?.hasAttribute('data-book-page')&&!button.hasAttribute('aria-current')){
    if(book.uid)sharedStoryEntry(book.uid,'growth:'+button.dataset.bookPage);
    else readBookPage(book.key,Number(button.dataset.bookPage));
   }
  }
 };
 $('#modal').append(list);
 list.showModal();
 list.querySelector('[aria-current="page"]')?.focus();
}
function readBookPage(key,i){
 const b=libraryBooks().find(b=>b.key===key),r=b?.rows[i];
 if(!r?.open)return;
 switch(b.kind){
  case 'home':return b.id==='memory'?openRoomMemory(i):openGalaxyStory(i+1);
  case 'item':return readFurnitureChapter(b.id,i);
  case 'sky':return openMonthlyEpisode(b.id,i,'collection');
  case 'travel':return travelEntry(b.destination,r.key);
  case 'journal':return readAlbum(b.entries,i,b.key);
  case 'star':{
   if(!r.read)return storyBook(r.uid,i,false,b.count);
   // Rereading a species must never award a different individual its first-read bonus.
   const chapter=STORIES[b.id][i],entries=b.rows.slice(0,b.count);
   const nav=storyNavigation(tripCopy,i&&`data-book-page="${i-1}"`,i+1<entries.length&&`data-book-page="${i+1}"`,b.title,i+1,entries.length);
   const owner=state.dusts.find(d=>d.uid===r.uid);
   const content=owner?.readStories.includes(i)&&!r.record
    ?growthReaderContent(owner,chapter,i,false,false,nav,true)
    :`<div class="album-portrait" aria-hidden="true">${speciesPortrait(b.id)}</div>${storyParagraph(r.record?.body||chapter.body,false,'story-body')}${growthReaderNote(chapter)}${nav}`;
   storyModal('growth',()=>readBookPage(key,i),esc(chapter.title),content);
   rememberReading(key,i);
  }
 }
}
function rememberReading(key,chapter){
 const body=$('#modal .modal-body');
 body.dataset.readingKey=key;
 const mark=restoringStory?state.readingDesk?.marks?.[key]:rememberPage(state,key,chapter);
 // Page numbers refer to the full book. Native readers still control which chapters can open.
 const shelf=page==='collection'&&collectionTab==='stories'&&$('.bookshelf');
 const books=shelf?libraryBooks():null;
 const book=books?.find(b=>b.key===key);
 const nav=body.parentElement.querySelector('[data-reader-controls]');
 if(book&&nav&&book.marked){
  const number=book.start+1,total=book.rows.length;
  const counter=number+' / '+total;
  nav.querySelector('.reader-count').textContent=counter;
  nav.querySelector('[data-reader-list]').setAttribute('aria-label',tripCopy('이야기 목록','Story list')+' · '+counter);
  nav.setAttribute('aria-label',book.title+' · '+tripCopy('전체 '+total+'편 중 '+number+'번째','Page '+number+' of '+total));
 }
 if(!mark||mark.chapter!==chapter)return;
 if(!restoringStory)save();
 if(Number.isFinite(mark.offset))body.scrollTop=mark.offset;
 body.addEventListener('scroll',()=>{
  if(!body.isConnected||state.readingDesk?.marks?.[key]!==mark)return;
  mark.offset=Math.round(body.scrollTop);

 },{passive:true});
 body.addEventListener('scrollend',()=>{if(body.isConnected&&state.readingDesk?.marks?.[key]===mark)save();});
 if(!restoringStory&&shelf){
  const y=window.scrollY;
  $('#collectionPanel').innerHTML=bookshelf(books);
  window.scrollTo({top:y,behavior:'instant'});
 }
}
document.addEventListener('input',event=>{
 if(event.target.id!=='bookQuery')return;
 shelfQuery=event.target.value;
 $('#shelfResults').innerHTML=shelfResults(libraryBooks());
});
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button||button.disabled)return;
 const a=button.dataset;
 if(a.starLetters)return starPostcards(Number(a.starLetters));
 if(a.starBookHint){
  const star=state.dusts.find(d=>d.uid===Number(a.starBookHint));
  if(star)return showBookHint('star-'+star.id,profileBook(star));
 }
 if(a.bookHint)return showBookHint(a.bookHint);
 if(a.bookSearch){
  shelfSearching=a.bookSearch==='open';shelfQuery='';
  $('#collectionPanel').innerHTML=bookshelf();
  $(shelfSearching?'#bookQuery':'[data-book-search="open"]')?.focus({preventScroll:true});
 }else if(a.volume){
  if(a.start!==undefined)readBookPage(a.volume,Number(a.start));
  else openVolume(a.volume);
 }else if(a.bookPage!==undefined){
  const key=$('.book-contents')?.dataset.bookKey||$('#modal [data-reading-key]')?.dataset.readingKey;
  if(key)readBookPage(key,Number(a.bookPage));
 }
});

function albumEntries(kind){
 if(kind==='visits')return state.roomLevel>=guestLevel?(state.roomGrowth.visits||[]).map(guestEntry):[];
 const entries=memoryAlbum(state,tripCopy,displayCopy)[kind];
 return kind==='friends'?entries.reverse():entries;
}

function albumArtwork(entry){
 if(entry.visit)return guestArt(entry);
 return (entry.starIds||[entry.id]).filter(Boolean).map(id=>speciesPortrait(id)).join('');
}

function readAlbum(entries,i,key){
 const entry=entries[i];
 if(!entry)return;
 const chapter=Number.isInteger(entry.index)?STORIES[entry.id]?.[entry.index]:null;
 const action=n=>entries[n]&&`data-album-read="${n}"`;
 const content=`<div class="shared-reader-context"><span ${entry.visit?'translate="no"':''}>${esc(entry.label)}</span></div>
  <div class="album-portrait" aria-hidden="true">${albumArtwork(entry)}</div>
  ${storyParagraph(entry.body,false,'story-body')}
  ${chapter?.observation?growthReaderNote(chapter):''}
  ${storyNavigation(tripCopy,action(i-1),action(i+1),tripCopy('이야기','Stories'),i+1,entries.length)}`;
 storyModal('album-reader',()=>readAlbum(entries,i,key),esc(entry.title),content,()=>{
  const card=$('#modal .modal-card');
  card.classList.add('shared-record-reader');
  card.querySelectorAll('[data-album-read]').forEach(b=>b.onclick=()=>readAlbum(entries,Number(b.dataset.albumRead),key));
 });
 rememberReading(key,entry.visit?.day??entry.ids.join(':'));
}

function departedSpecies(){
 return new Set(Object.values(state.departedStars||{}).map(entry=>entry.star.id));
}
function renderDustCollection(){
 const found=counts().types,grown=DUSTS.filter(d=>completedSpecies(state,d.id)).length;
 const progress=tripCopy('발견','Found')+' '+found+'/'+DUSTS.length;
 const complete=grown?' · '+tripCopy('성장 완료','Grown')+' '+grown:'';
 return `<p class="catalog-progress">${progress}${complete}</p><div id="dustFilterResults">${renderDustGrid()}</div>`;
}
// Transient highlights only. Do not flag old saves or reorder numbered entries.
const freshSpecies=new Set();
function revealLatestSpecies(){
 const id=Array.from(freshSpecies).at(-1);
 if(!id)return;
 const tile=$('#dustFilterResults [data-species="'+id+'"]');
 if(!tile)return;
 requestAnimationFrame(()=>{
  if(!tile.isConnected||dialogOpen())return;
  const bounds=tile.getBoundingClientRect();
  if(bounds.bottom>$('.navigation').getBoundingClientRect().top||bounds.top<$('.topbar').getBoundingClientRect().bottom)
   tile.scrollIntoView({block:'center',behavior:'instant'});
 });
}
function renderDustGrid(){
 const departed=departedSpecies();
 // Only counts and peak XP are needed here. Detail views still use full records.
 const stats=new Map();
 for(const {id,xp} of state.dusts){
  const row=stats.get(id)??{count:0,xp:0};
  row.count++;
  row.xp=Math.max(row.xp,xp);
  stats.set(id,row);
 }
 const num=d=>d.dexNo;
 // T-23: 만난 별과 미발견 별을 같은 크기의 칸에 번호순으로 섞는다. 단서·마릿수·조합은 칸을 누르면 여는 상세에서 본다.
 const tile=d=>{
  const target=state.collectionBook.target===d.id;
  if(!knownDust(state,d.id))return `<button class="dust-card undiscovered dust-tile${target?' is-goal':''}" data-card-surface="muted" data-detail="${d.id}" aria-label="${num(d)} · ${target?tripCopy('다음 수집 목표 · ','Next goal · '):''}${tripCopy('아직 만나지 못한 별 · 단서 보기','Not yet met · View clue')}"><span class="card-num" data-card-part="meta">${num(d)}${target?uiIcon('pin'):''}</span>${dustArt(d.id,2,'silhouette',5)}</button>`;
  const row=stats.get(d.id),complete=completedSpecies(state,d.id),xp=Math.max(complete?10:0,row?.xp??0),name=displayCopy(d.name);
  const fresh=freshSpecies.has(d.id);
  const label=[num(d),name,fresh?tripCopy('새로 발견','New discovery'):'',displayCopy((row?.count??0)+'마리'),complete?completionLabel():'',departed.has(d.id)?tripCopy('배웅','Farewell'):''].filter(Boolean).join(' · ');
  return `<button class="dust-card dust-tile${fresh?' is-fresh':''}" data-card-surface="card" data-species="${d.id}" aria-label="${label}"><span class="card-num" data-card-part="meta">${num(d)}${fresh?uiIcon('sparkle'):departed.has(d.id)?uiIcon('story'):complete?uiIcon('check'):''}</span>${dustArt(d.id,stage(xp),'',level(xp))}<span class="card-name">${name}</span></button>`;
 };
 return `<div class="dust-grid">${DUSTS.map(tile).join('')}</div>`;
}

function renderStorage(){
 const tabs=[['stars','쉬고 있는 별'],['furniture','보유 설치물']].map(([id,label])=>{
  const active=id===storageTab;
  return `<button id="storage-tab-${id}" role="tab" data-storage-tab="${id}" aria-selected="${active}" aria-controls="storagePanel" tabindex="${active?0:-1}" class="${active?'active':''}">${label}</button>`;
 }).join('');
 return `<div class="page-tabs collection-tabs" role="tablist" aria-label="보관함 분류">${tabs}</div><section id="storagePanel" role="tabpanel" aria-labelledby="storage-tab-${storageTab}">${storageTab==='stars'?storedStars():ownedFurnitureShelf()}</section>`;
}
let storageSearchView=null;
function storedCard(d,numbered){const info=getDust(d.id),num=d.uid;return `<article class="storage-card" data-card-surface="row">${dustPortrait(d,journeyComplete(d))}<div><h2 data-card-part="title">${esc(dustName(d))}${numbered||copies(d.id).length>1?' #'+num:''}</h2><p data-card-part="description">${finalStar(state,d)?completionLabel()+' · '+inheritedLabel():'Lv.'+level(d.xp)+' · '+displayCopy(growthName(level(d.xp)))}</p><span class="storage-story-count" data-card-part="meta">이야기 ${unlockedStories(d)} / 5</span></div><div class="storage-actions" data-card-part="actions">${level(d.xp)>=5?`<button class="text-button" data-rename="${d.uid}" aria-label="${esc(dustName(d))} · 별명 짓기" title="별명 짓기">${uiIcon('edit')}</button>`:''}<button class="text-button" data-detail="${d.id}" data-detail-uid="${d.uid}" aria-label="${esc(dustName(d))} · 별 상세" title="별 상세">${uiIcon('story')}</button><button class="button primary action-compact" data-take-out="${d.uid}" aria-label="${esc(dustName(d))} · 꺼내서 키우기" title="꺼내서 키우기">${uiIcon('home')}</button></div></article>`}
// 도감의 ‘내 별 보기’로 들어오면 그 종만, 은하계에 있는 별과 쉬고 있는 별을 나눠 보여 준다.
let storageSpecies=null;
function homeCard(d){
 const away=isAway(state,d.uid),name=esc(dustName(d));
 const place=away?tripCopy('탐험 중','Exploring'):!state.oneSky&&zoneCount(state.roomLevel)>1?zoneLabel(starZone(d),tripCopy):tripCopy('은하계','Galaxy');
 const move=away?copyAction(d,'copy','survey',tripCopy('탐험 확인','View expedition')):`<button class="button secondary action-compact" data-visit-star="${d.uid}" aria-label="${name} · ${tripCopy('은하계에서 보기','See in the galaxy')}">${tripCopy('보러 가기','Visit')}</button>`;
 return `<article class="storage-card" data-card-surface="row">${dustPortrait(d,journeyComplete(d))}<div><h2 data-card-part="title">${name}${copies(d.id).length>1?' #'+d.uid:''}</h2><p data-card-part="description">${finalStar(state,d)?completionLabel()+' · '+inheritedLabel():'Lv.'+level(d.xp)+' · '+displayCopy(growthName(level(d.xp)))}</p><span class="storage-story-count" data-card-part="meta">${place}</span></div><div class="storage-actions" data-card-part="actions"><button class="text-button" data-detail="${d.id}" data-detail-uid="${d.uid}" aria-label="${name} · 별 상세" title="별 상세">${uiIcon('story')}</button>${move}</div></article>`;
}
function speciesStars(id){
 const all=copies(id),home=all.filter(d=>!d.stored),stored=all.filter(d=>d.stored),name=esc(displayCopy(getDust(id).name));
 const group=(title,list,card)=>list.length?`<h3 data-section-title>${title} <small data-card-part="meta">${list.length}</small></h3>${recordGroup(list.map(card),'storage-grid storage-row-group','spaced','group')}`:'';
 return `<section class="inventory-shelf species-shelf"><div class="shelf-head species-shelf-head"><h2 data-section-title tabindex="-1">${tripCopy('내 '+name,'My '+name)} <small data-card-part="meta">${displayCopy(all.length+'마리')}</small></h2><button class="text-button detail-link" data-storage-all>${tripCopy('보관함 전체','All storage')}</button></div>
  ${group(tripCopy('은하계에서 지내는 별','Living in the galaxy'),home,homeCard)}${group(tripCopy('쉬고 있는 별','Resting'),stored,d=>storedCard(d,false))}
  ${all.length?'':`<p class="help-text">${tripCopy('지금 함께 지내는 '+name+' 별이 없어요.','No '+name+' is with you right now.')}</p>`}
  <button class="button secondary full action-large" data-species-return="${id}">${uiIcon('collection')}${tripCopy('도감으로 돌아가기','Back to the catalog')}</button></section>`;
}
function openSpeciesStorage(id){
 storageTab='stars';go('storage',false,id);
 $('#storagePanel .species-shelf-head h2')?.focus({preventScroll:true});
}
function returnToSpecies(id){
 collectionTab='dust';go('collection');
 const tile=$('#dustFilterResults [data-species="'+id+'"]');
 if(!tile)return;
 tile.scrollIntoView({block:'center',behavior:'instant'});
 tile.focus({preventScroll:true});
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');
 if(!b||b.disabled)return;
 if(b.dataset.species)speciesPage(b.dataset.species);
 else if(b.dataset.speciesStars)openSpeciesStorage(b.dataset.speciesStars);
 else if(b.dataset.speciesReturn)returnToSpecies(b.dataset.speciesReturn);
 else if(b.hasAttribute('data-storage-all'))openStorage();
 else if(b.dataset.visitStar){go('room');focusRoomDust(Number(b.dataset.visitStar),true);}
});
function storedStars(){if(storageSpecies)return speciesStars(storageSpecies);const all=state.dusts.filter(d=>d.stored);return `<section class="inventory-shelf"><div class="shelf-head"><p class="help-text shelf-count"><span>${tripCopy(`${all.length} / ${storageCapacity(state)}마리`,`${all.length} / ${storageCapacity(state)}`)}</span> · <span>${tripCopy('은하계 빈자리','Free galaxy spaces')} ${Math.max(0,roomCapacity(state)-homeCount(state))}</span></p>${roomResidents(state).length?`<button type="button" id="denseDirectory" class="text-button detail-link">${tripCopy('은하계 별 찾기','Find a galaxy star')}</button>`:''}</div>${pairShelf()}${storageSearchField(all.length,tripCopy,uiIcon)}${all.length?recordGroup(all.map(d=>storedCard(d,all.length>=5)),'storage-grid storage-row-group','spaced','group'):`<div class="empty-storage" data-card-surface="card"><span>${uiIcon('storage')}</span><h2 data-card-part="title">아직 쉬고 있는 별이 없어요.</h2><p data-card-part="description">별 상세에서 ‘보관하기’를 눌러보세요.<br>모든 성장 기록은 그대로 남아요.</p><button class="button secondary" data-card-part="action" data-page="room">별의 은하계로</button></div>`}</section>`;}
function renderEmptyRoom(){
 const c=counts();
 const goal=c.total===0&&Object.keys(state.departedStars||{}).length?nextGoal(state):null;
 const action=c.away?'':c.stored?`<button class="button primary action-large" data-open-storage>${uiIcon('storage')}보관함에서 꺼내기</button>`:goal?`<button class="button primary" data-next-goal ${goal.action==='birth'&&state.pending?'disabled':''}>${esc(goal.cta)}</button>`:'';
 return `<section style="--room-color:${currentRoom(state).color}" class="dust-room empty-room ${placementMode?(hidePlacementStars?'placement-mode stars-hidden':'placement-mode'):'care-mode'} room-level-${state.roomLevel} room-theme-${currentRoom(state).theme}" aria-label="${c.stored?'별들이 보관함에서 쉬는 빈 은하계':'빈 은하계'}"><div class="planet-landscape" aria-hidden="true"></div><div class="room-playfield">${placementMode?'':skyButton()}${roomDecor()}${roomOrnament()}${guestButton()}${memoryDecor()}${themeDecorations()}${questGuide()}${roomGestureTools()}${adventureDoor()}${roomFairy()}${windowSpot()}${glowButton()}<div id="dailySparkleDrops" class="daily-sparkle-drops" aria-label="별들이 흘린 반짝이">${dailySparkleButtons()}</div>${action?`<div class="empty-room-message">${action}</div>`:''}<div id="dustPopup"></div></div></section>`;}
function archiveDust(uid){const r=storeDust(state,uid);if(!r.ok)return toast(r.message);save();close();render();toast('보관함에서 쉬는 별 · '+dustName(r.dust)+' · 레벨과 이야기는 그대로예요.','storage');}
// A direct return from the galaxy should keep the next stored star in reach.
// A Nari link always opens at the recommendation, never at this bookmark.
let storageReturn=null;
function storageNeighbor(uid){
 if(page!=='storage'||storageTab!=='stars'||window.scrollY<=0)return null;
 const button=document.querySelector('#storagePanel [data-take-out="'+uid+'"]');
 const row=button?.closest('.storage-card');
 if(!row)return null;
 const buttons=Array.from(document.querySelectorAll('#storagePanel [data-take-out]'));
 const index=buttons.indexOf(button),neighbor=buttons[index+1]||buttons[index-1];
 if(!neighbor)return null;
 return {uid:neighbor.dataset.takeOut,top:row.getBoundingClientRect().top};
}
function bringBack(uid){
 const bookmark=storageNeighbor(uid);
 const r=takeOutDust(state,uid);if(!r.ok)return toast(r.message);
 save();close();go('room');storageReturn=bookmark;
 toast('다시 만난 별 · '+dustName(r.dust)+' · Lv.'+level(r.dust.xp)+'부터 이어서 키워 주세요.');}
function openStorage(){storageTab='stars';go('storage');}
function showStoredNewborn(uid){
 openStorage();
 // The same species can have several rows. Focus the card without triggering an action.
 const row=$('#storagePanel [data-detail-uid="'+uid+'"]')?.closest('.storage-card');
 if(!row)return;
 row.classList.add('just-met');
 row.tabIndex=-1;
 row.focus({preventScroll:true});
 row.scrollIntoView({block:'center',behavior:'instant'});
}
function openInviteCatalog(){
 collectionTab='dust';
 go('collection');
 const first=DUSTS.find(d=>completedSpecies(state,d.id));
 if(first)$('#dustFilterResults [data-species="'+first.id+'"]')?.focus();
}
function storyList(uid){
 const d=state.dusts.find(x=>x.uid===uid);
 if(!d)return;
 const info=getDust(d.id),count=unlockedStories(d),chapters=STORIES[d.id];
 const steps=chapters.map((story,i)=>growthStep(i,i<count,d.readStories.includes(i),story.title,`data-chapter="${uid}:${i}"`));
 storyModal('growth-list',()=>storyList(uid),info.name+'의 우주 이야기',`${dustPortrait(d,journeyComplete(d))}
  ${hasJourney(d)?`<p class="journey-question">${esc(journeyFor(d).question)}</p>`:''}
  <p class="growth-topic">${esc(chapters[0].topic)} · ${tripCopy(count+' / '+chapters.length+'편 열림',count+' / '+chapters.length+' unlocked')}</p>
  <ol class="growth-timeline" role="list">${steps.join('')}</ol>${journeyExtra(d)}`);
}
function unreadAfterwords(d){return (state.life.afterwords||[]).filter(e=>e.uid===d.uid&&!e.read).length;}
function journeyCue(d){
 const clue=nextStoryClue(state,d);
 if(clue.action!=='book')return clueNote(clue.label);
 const open=unlockedStories(d);
 if(remainingCompanion(state,d)&&d.readStories.length>=open)return clueNote(companionHint(d));
 if(!open)return clueNote('같은 종류의 별을 합쳐 첫 이야기를 열어보세요.');
 if(d.readStories.length<open)return clueNote('별 상세에서 열린 이야기를 읽어보세요.');
 if(open<STORIES[d.id].length)return clueNote('같은 종류의 별 두 마리를 합쳐 키워 주세요.');
 return clueNote(clue.label);
}
function walletCount(n){return Number(n).toLocaleString(userPrefs.language);}
// Keep the selected individual's chapters and memories separate from species-wide mail.
function personalRecords(sections){
 return sections.map(section=>({...section,entries:section.entries.filter(e=>e.available&&e.kind!=='growth'&&!e.postcard)}));
}
function profileBook(d){
 const count=unlockedStories(d),key='star-'+d.id;
 const rows=STORIES[d.id].map(({title},i)=>({title,open:i<count,read:d.readStories.includes(i)}));
 const unread=rows.findIndex(r=>r.open&&!r.read);
 const saved=state.readingDesk?.marks?.[key]?.chapter;
 const start=unread>=0?unread:rows[saved]?.open?saved:Math.max(0,count-1);
 return {kind:'star',id:d.id,key,title:dustName(d),uid:d.uid,rows,count,start,marked:true,fresh:unread>=0};
}
function starLetters(star){
 return state.life.postcards.filter(p=>p.dustId===star.id).sort((a,b)=>b.at-a.at);
}
const completionLabel=()=>tripCopy('성장 완료','Growth complete');
const inheritedLabel=()=>tripCopy('성장 완료한 별','Fully grown star');
const finalTitle=()=>tripCopy('마지막 관측','Final observation');
const letterFor=id=>finalLetters[id][userPrefs.language==='en'?'en':'ko'];
function archiveName(id,a){return a.nickname || letterFor(id).name;}
function archiveDate(a){return new Intl.DateTimeFormat(userPrefs.language==='en'?'en':'ko',{dateStyle:'medium',timeZone:'Asia/Seoul'}).format(a.at);}
function archiveButton(id){
 const a=state.finalObservations?.[id];
 return a?`<button class="button secondary full" data-final-archive="${id}">${esc(archiveName(id,a))} · ${finalTitle()}<small>${esc(archiveDate(a))}</small></button>`:'';
}
const companionTitle=()=>tripCopy('함께한 별의 추억','Memories of a companion');
function companionHint(d){
 if(d.xp===10)return d.readStories.length===5
  ?tripCopy('계속 함께 지내거나, 준비되면 배웅할 수 있어요.','Stay together, or say farewell when you’re ready.')
  :tripCopy('성장 이야기 다섯 편을 읽으면 배웅할 수 있어요.','Read all five growth stories to unlock a farewell.');
 const points=(d.xp%2)*petsPerXp+(d.carePoints||0);
 return tripCopy(`다음 레벨까지 ${points}/6 · 쓰다듬기 +1, 탐험 귀환 +3`,`Next level ${points}/6 · Pet +1, expedition return +3`);
}
function companionArchiveButton(id,item){
 return `<button class="button secondary full" data-companion-memory="${id}:${item.oldUid}">${esc(archiveName(id,item))} · ${esc(archiveDate(item))}</button>`;
}
function farewellMemoryIdentity(name,portrait,meta=''){
 return `<header class="shared-book-profile farewell-memory-identity">${portrait}<div><h3 data-card-part="title">${esc(name)}</h3>${meta?`<small data-card-part="meta">${esc(meta)}</small>`:''}</div></header>`;
}
function openCompanionArchive(id,uid,afterFarewell=false,departed=null){
 const item=state.finalObservations[id]?.companions?.find(a=>a.oldUid===uid);
 if(!item)return;
 const remembered=departed||state.departedStars?.[uid]?.star||state.dusts.find(d=>d.uid===uid&&d.id===id);
 const portrait=remembered?dustPortrait(remembered,true):dustArt(id,2,'story-finished inherited-light',6);
 const html=`<section class="final-letters farewell-memory-view">${farewellMemoryIdentity(archiveName(id,item),portrait,archiveDate(item))}<section class="farewell-record-section"><h3 data-section-title>${tripCopy('함께한 기록','Memories together')}</h3>${archiveRecordsMarkup(item)}</section>${departedButtons(id)}</section>`;
 if(afterFarewell){modal(companionTitle(),html);if(departed)playStoryEmotion(departed,'farewell',null,true,'.farewell-memory-identity');}
 else storyModal('companion-memory',()=>openCompanionArchive(id,uid),companionTitle(),html);
}
function profileArchiveRow(id){
 const a=state.finalObservations?.[id];
 return a?profileRow('journal',archiveDate(a),archiveName(id,a)+' · '+finalTitle(),`data-final-archive="${id}"`):'';
}
function observationEntry(d){
 const locked=farewellStatus(state,d)==='locked';
 if(finalStar(state,d))return `<div class="star-farewell-actions" data-card-layout="related">${profileArchiveRow(d.id)}<button class="button secondary full" data-card-part="action" data-final-observation="${d.uid}">${tripCopy('이 별 배웅하기','Say farewell to this star')}</button></div>`;
 if(locked&&!remainingCompanion(state,d))return '';
 return `<button type="button" class="button secondary full" data-card-part="action" data-final-observation="${d.uid}" ${locked?'disabled':''}>${finalTitle()}</button>`;
}
function memoryLine(memory){
 if(!memory)return '';
 const label=memory.shared?tripCopy('같은 종류가 함께 모은 기록','Shared species record'):tripCopy('함께한 기록','A memory together');
 return `${label} · ${displayCopy(memory.title)}`;
}
function openFinalObservation(uid){
 const d=state.dusts.find(d=>d.uid===uid);
 if(!d)return;
 const status=farewellStatus(state,d);
 if(status==='locked')return;
 const name=d.nickname||letterFor(d.id).name,letter=letterFor(d.id);
 const memory=farewellMemory(readableRecords(state,d));
 const reason=status==='away'?tripCopy('탐험에서 돌아와 보상을 받은 뒤 선택할 수 있어요.','Return from the expedition and collect its rewards first.'):status==='pending'?tripCopy('모이고 있는 같은 종류의 별을 먼저 만나 주세요.','Welcome the waiting star of this species first.'):'';
 const completed=finalStar(state,d);
 const title=completed?tripCopy('이 별 배웅하기','Say farewell to this star'):finalTitle();
 const warning=completed?tripCopy('별이 되어 떠나면 한 자리가 비고, 추억은 도감에 남아요. 원할 때 같은 별을 다시 초대할 수 있어요.','This frees a space and keeps your memories in the catalog. You can invite the same star back whenever you wish.'):tripCopy('성장의 여정을 마무리해요. 이 별은 그대로 남고, 엽서는 종류마다 한 번 받을 수 있어요. 이후 같은 종류의 새 별은 태어나지 않아요.','Complete the growth journey. This star stays with you, and each species earns one postcard. New births of that species then end.');
 storyModal(completed?'companion-farewell':'farewell',()=>openFinalObservation(uid),title,`<section class="final-letters"><div class="farewell-memory-card" data-card-surface="card" data-card-layout="related">${farewellMemoryIdentity(name,dustPortrait(d,true))}<p data-card-part="description">${esc(memoryLine(memory))}</p></div>
 ${!completed?`<details class="ui-disclosure">${disclosureSummary(tripCopy('루미의 관측 노트','Lumi’s observing note'))}<p>${esc(letter.note)}</p>${finalSources(d.id)}</details>`:''}
 <p>${esc(warning)}</p>${reason?`<p role="status">${reason}</p>`:''}
 <button class="button secondary full" data-detail="${d.id}" data-detail-uid="${uid}">${tripCopy('지금처럼 함께 지내기','Stay together for now')}</button>
 <button class="button primary full action-large" ${completed?'data-farewell-confirm':'data-final-confirm'}="${uid}" ${reason?'disabled':''}>${completed?tripCopy('추억을 간직하고 배웅하기','Keep these memories and say farewell'):tripCopy('마지막 관측 완료하기','Complete the final observation')}</button></section>`);
}
function finalSources(id){return finalLetters[id].sources.map(s=>`<a class="story-source" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ${uiIcon('arrow')}</a>`).join(' ');}
async function lifecycleAction(change){
 if(saveBlocked)return null;
 try{if(!checkSnapshot())return null;}catch{return null;}
 const before=state,next=structuredClone(state),result=change(next);
 if(!result)return null;
 state=next;
 if(!await save(true)){state=before;return toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.')),null;}
 render();return result;
}
async function confirmObservation(uid){
 const old=state.dusts.find(d=>d.uid===uid);
 if(!old)return;
 const archive=await lifecycleAction(next=>completeObservation(next,uid,readableRecords(state,old)));
 if(!archive)return;
 const d=state.dusts.find(x=>x.uid===uid);
 modal(tripCopy('성장의 여정이 완성되었어요','Your growth journey is complete'),`<section class="final-letters"><div class="farewell-memory-card" data-card-surface="card" data-card-layout="related">${farewellMemoryIdentity(dustName(d),dustPortrait(d,true),completionLabel())}</div><p>${tripCopy('함께한 시간은 엽서에 남았어요. 이제 어디에 머물지 선택할 수 있어요.','Your time together is kept in a postcard. Choose where this star will stay.')}</p>${archiveButton(d.id)}
 <button class="button primary full" data-detail="${d.id}" data-detail-uid="${uid}">${tripCopy('지금처럼 함께 지내기','Stay together')}</button>
 ${!d.stored?`<button class="button secondary full" data-choice-store="${uid}" ${hasStorageSpace(state)?'':'disabled'}>${tripCopy('보관함에서 쉬기','Rest in storage')}</button>`:''}
 ${!d.stored&&!hasStorageSpace(state)?`<p class="help-text">${tripCopy('보관함 자리가 가득 찼어요.','Storage is full.')}</p>`:''}
 <button class="button secondary full" data-final-observation="${uid}">${tripCopy('별이 되어 떠나보내기','Say farewell')}</button></section>`);
}
async function confirmFarewell(uid){
 const old=state.dusts.find(d=>d.uid===uid);
 if(!old)return;
 const item=await lifecycleAction(next=>completeCompanionFarewell(next,uid,readableRecords(state,old)));
 if(item)openCompanionArchive(old.id,uid,true,old);
}
async function choiceStore(uid){
 const result=await lifecycleAction(next=>{const r=storeDust(next,uid);return r.ok?r:null;});
 if(result){close();go('storage');toast(tripCopy('보관함에서 쉬고 있어요.','Resting in storage.'));}
}
function departedButtons(id){
 const list=departedOf(state,id);
 if(!list.length)return '';
 return `<section class="final-letters farewell-departed-section"><h3 data-section-title>${tripCopy('별자리에서 지내는 별','Stars among the constellations')}</h3>${list.map(({star,at})=>`<div class="farewell-memory-card" data-card-surface="card" data-card-layout="related">${farewellMemoryIdentity(dustName(star),dustPortrait(star,true),tripCopy('별 #','Star #')+star.uid+' · '+archiveDate({at})+' · '+completionLabel())}<p data-card-part="description">${tripCopy('추억과 이름은 그대로 간직하고 있어요.','Their name and memories are kept.')}</p><button class="button secondary full" data-card-part="action" data-invite-star="${star.uid}" ${hasHomeSpace(state)?'':'disabled'}>${tripCopy('다시 은하계로 초대하기','Invite back to your galaxy')}</button>${!hasHomeSpace(state)?`<p class="help-text">${tripCopy('은하계에 빈 자리가 필요해요.','Make space in your galaxy first.')}</p>`:''}</div>`).join('')}</section>`;
}
async function confirmInvite(uid){
 if(!hasHomeSpace(state)||(state.pending&&!hasStorageSpace(state)&&homeCount(state)+1>=roomCapacity(state)))return toast(tripCopy('은하계에 빈 자리가 필요해요.','Make space in your galaxy first.'));
 const result=await lifecycleAction(next=>{const r=inviteStar(next,uid);return r.ok?r:null;});
 if(result){close();go('room');detail(result.star.id,uid);toast(tripCopy('다시 만나 반가워요!','Welcome back!'));}
}
function archiveRecordsMarkup(a){
 const rows=a.records.map(e=>`<details class="archive-record" data-story-section="${esc('archive-record:'+e.key)}">${storyRow({title:displayCopy(e.title),label:e.shared?tripCopy('같은 종류가 함께 모은 기록','Shared species record'):undefined,disclosure:true,icon:'next',surface:'row'})}<div class="record-list-content archive-record-copy">${storyParagraph(e.body,false,'story-body')}${e.observation?`<section class="archive-observation"><h4 data-card-part="title">${tripCopy('루미의 관측 노트','Lumi’s observing note')}</h4>${storyParagraph(e.observation,false,'story-body')}</section>`:''}</div></details>`);
 return recordGroup(rows,'archive-record-list','divided','group');
}
function openFinalArchive(id){
 const a=state.finalObservations?.[id];if(!a)return;
 const memory=a.records.find(e=>e.key===a.memoryKey);
 const oldName=archiveName(id,a),next=state.dusts.find(d=>d.uid===a.newUid);
 const records=archiveRecordsMarkup(a);
 storyModal('final-postcard',()=>openFinalArchive(id),finalTitle(),`<section class="final-letters" translate="no"><div data-final-sheet></div>
 <details class="ui-disclosure" data-story-section="archive-records">${disclosureSummary(oldName+' · '+tripCopy('함께한 기록','Memories together'))}${records}</details>
 ${next?`<button class="button secondary full" data-detail="${id}" data-detail-uid="${next.uid}">${tripCopy('별의 기록','Star profile')}</button>`: ''}${departedButtons(id)}</section>`,()=>{
 mountFinalPostcard($('#modal [data-final-sheet]'),{star:getDust(id),art:dustArt,esc,language:userPrefs.language,oldName,newName:next?.nickname||letterFor(id).name,date:archiveDate(a),memory:memoryLine(memory),choice:a.kind==='observation'});
 });
}
const prologueText=[
 ['어제의 별빛','Yesterday’s Starlight','나리가 작은 망원경을 내밀었어요. 아주 오래전에 여행을 마친 별의 빛이 오늘에야 우리 창에 닿았어요. 나리는 그 자리의 빛을 엽서에 담았어요.','Nari hands you a little telescope. Light from a star whose journey ended long ago reaches your window today. Nari marks its light on a postcard.'],
 ['나보다 오래된 나','Older Than Me','루미가 운석 속 먼지를 가리켰어요. “어떤 먼지는 태양보다도 오래됐대.” 긴 세월이 지나 흩어진 먼지는 가스 구름에 섞이고, 훗날 그 구름 한쪽에서 새 별이 눈을 떠요.','Lumi points to dust inside a meteorite. “Some grains are older than the Sun.” Across many ages, scattered dust joins a cloud of gas. Much later a new star opens its eyes in that cloud.']
];
const nariNumber=step=>'#'+(150+step);
function openPrologue(step){
 if(![1,2].includes(step)||step>state.nariObservation+1)return;
 const [ko,en,body,english]=prologueText[step-1],title=tripCopy(ko,en);
 const card=postcardCard({
  title,body:tripCopy(body,english),sender:tripCopy('나리','Nari'),portrait:missionFairyArt(),
  date:nariNumber(step),context:tripCopy('나리의 관측 엽서','Nari’s observing postcard'),isNew:state.nariObservation<step
 });
 storyModal('nari-observation-'+step,()=>openPrologue(step),title,`<section class="final-letters">${card}
 ${step===2?'<a class="story-source" href="https://meteorites.fieldmuseum.org/research/presolar-ages" target="_blank" rel="noopener noreferrer">Field Museum ' +uiIcon('arrow')+'</a>':''}
 ${state.nariObservation<step?`<button class="button primary full" data-nari-observed="${step}">${step===1?tripCopy('관측 엽서 간직하기','Keep the postcard'):tripCopy('이야기 간직하기','Keep the story')}</button>`:step===1?`<button class="button secondary full" data-nari-observe="2">${tripCopy(prologueText[1][0],prologueText[1][1])}</button>`:''}</section>`);
}
async function collectPrologue(step){
 if(step!==state.nariObservation+1||step>2)return;
 const prior=state.nariObservation;state.nariObservation=step;
 if(!await save(true)){state.nariObservation=prior;return;}
 render();openPrologue(step);
}
function postcardEmptyNote(message){
 return `<p class="collection-intro">${esc(message)}</p>`;
}
function archivedPostcards(completed){
 const companions=completed.flatMap(([id,a])=>(a.companions||[]).map(item=>({id,item}))).sort((a,b)=>b.item.at-a.item.at);
 const memories=companions.length?`<h3>${companionTitle()}</h3>${companions.map(({id,item})=>companionArchiveButton(id,item)).join('')}`:'';
 return `<div class="final-letters">${completed.map(([id])=>archiveButton(id)).join('')}${memories}</div>`;
}

function friendshipHint(d,entries,actionOnly=false){
 const pair=companionship(state,d);
 if(actionOnly&&(pair||d.stored||isAway(state,d.uid)))return '';
 if(pair){
  const name=esc(pair.other.nickname||displayCopy(getDust(pair.other.id).name));
  return name+' · '+(pair.kind==='nap'?tripCopy('나란히 낮잠 중','Napping together'):tripCopy('그림자 놀이 중','Playing with shadows'));
 }
 if(d.stored)return tripCopy('보관함에서 쉬고 있어요.','Resting in storage.');
 if(isAway(state,d.uid))return tripCopy('탐험에서 돌아오면 친구를 만날 수 있어요.','Friends can meet after the expedition.');
 const others=roomResidents(state).filter(other=>other.uid!==d.uid);
 if(others.length&&!others.some(x=>starZone(x)===starZone(d))){
  const other=others[0];
  const dest=esc(zoneTitle(state,starZone(other),tripCopy));
  return tripCopy('같은 공간에 가까이 놓으면 친구가 돼요.','Stars become friends when placed close together in the same zone.')+
   `<br><button class="text-button detail-link" data-join-friend="${d.uid}" translate="no">${tripCopy(dest+'의 '+esc(dustName(other))+' 곁에 놓기','Move next to '+esc(displayCopy(dustName(other)))+' in '+dest)}</button>`;
 }
 if(actionOnly)return '';
 if(!others.length)
  return tripCopy('은하계에 다른 별이 오면 가까이 놓아 보세요.','When another star arrives, place them close together.');
 return entries.some(e=>e.kind==='friend')?tripCopy('떨어져 있어도 첫 만남은 기억해요.','They remember their first meeting even when apart.'):tripCopy('같은 공간에 별 두 마리를 가까이 놓으면 첫 만남이 기록돼요.','Place two stars close together in the same zone to record their first meeting.');
}
function storyBookSection(section,uid){
 const {entries}=section;
 if(!entries.length)return '';
 const id=section.id==='growth'?'ending':section.id;
 const title=personalSectionTitle(id,section.title);
 const rows=entries.map(e=>storyRow({icon:'story',title:e.title,label:e.label,available:true,unread:!e.read,action:`data-shared-entry="${uid}|${e.key}"`}));
 return `<section class="shared-record-section" aria-labelledby="record-heading-${id}"><header><h3 data-section-title id="record-heading-${id}">${title}</h3></header>${recordGroup(rows,'','divided','group')}</section>`;
}

function personalSectionTitle(id,title){
 if(id==='postcards')return tripCopy('여행의 추억','Travel memories');
 if(id==='ending')return tripCopy('완결 후일담','Epilogue');
 if(id==='place')return tripCopy('함께한 추억','Shared memories');
 return title;
}

function growthStep(index,open,read,title,action){
 const level=index+2;
 return storyStep(open,{
  title:open?title:tripCopy((index+1)+'화 · Lv.'+level+'에 열려요','Chapter '+(index+1)+' · Unlocks at Lv.'+level),
  label:open?read?tripCopy('읽음','Read'):tripCopy('새 이야기','New story'):null,
  unread:open&&!read,action
 });
}
function sharedStoryBook(uid){
 const d=state.dusts.find(x=>x.uid===uid);if(!d)return;
 const star=getDust(d.id),sections=personalRecords(sharedRecords(state,d)),clue=nextStoryClue(state,d);
 const records=sections.map(section=>storyBookSection(section,uid)).join('');
 const friends=sections.find(section=>section.id==='friends');
 const hint=!friends.entries.length?friendshipHint(d,friends.entries,true):'';
 const action=hint?`<p class="help-text">${hint}</p>`:
  ['friend','favorite','route'].includes(clue.action)?`<button class="text-button detail-link" data-record-clue="${uid}">${esc(clue.label)}</button>`:'';
 const intro=`<header class="shared-book-profile">${dustPortrait(d,journeyComplete(d))}<div><h3>${esc(dustName(d))}</h3><p>${esc(displayCopy(star.story))}</p></div></header>`;
 const fromProfile=storyPanel==='star-detail:'+d.id||storyParents.at(-1)?.key==='star-detail:'+d.id;
 const back=fromProfile?'':`<button class="text-button detail-link shared-detail-return" data-detail="${d.id}" data-detail-uid="${uid}">별 상세보기</button>`;
 storyModal('records',()=>sharedStoryBook(uid),'함께 쓴 이야기',`${intro}${greetingRow(d)}${records?`<div class="shared-record-sections">${records}</div>`:''}${action}${back}`,()=>{
  $('.modal-card').classList.add('shared-story-dialog');
  $('#modal [data-star-greet]')?.addEventListener('click',()=>replayGreeting(d));
 });
}
function starPostcards(uid){
 const d=state.dusts.find(star=>star.uid===uid);if(!d)return;
 const letters=new Map(starLetters(d).map(p=>[p.id,p]));
 const hint=letters.size?'':`<p class="help-text">${tripCopy('이 별을 탐험에 보내 엽서를 모아 보세요.','Send this star on expeditions to collect postcards.')}</p>`;
 storyModal('star-postcards',()=>starPostcards(uid),esc(dustName(d))+' · '+tripCopy('엽서','Postcards'),
  `<div class="postcard-book">${adventurePostcardList(letters,[getDust(d.id)],uid)}</div>${hint}`);
 $('.modal-card').classList.add('shared-story-dialog');
}
function markLetterRead(p){
 if(!p?.unread)return;
 delete p.unread;
 const tile=document.querySelector('#postcardResults [data-postcard="'+CSS.escape(p.id)+'"]');
 if(tile){
  tile.classList.remove('is-new');
  tile.querySelector('.unread-dot')?.remove();
  tile.setAttribute('aria-label',tile.getAttribute('aria-label').replace(tripCopy('새 엽서','New postcard')+' · ',''));
 }
 save();
}
function readGrowthStory(dust,index){
 const firstChapter=!state.importedCats&&index===0&&!dust.readStories.includes(0);
 const result=readStory(state,dust.uid,index);
 if(!previewEnabled&&result.ok&&firstChapter)trackFirstPlay('complete');
 return result;
}
function playStoryEmotion(d,kind,index,firstRead,selector='.story-cover'){
 const emotion=storyEmotion(d.id,kind,index,firstRead);
 if(!emotion||d.xp<4||document.hidden)return;
 const host=$('#modal '+selector);
 if(host)playLiveMotion(host,d,'story',emotion,reduced.matches||!userPrefs.visualEffects);
}
function friendProfileLink(entry){
 const other=entry.kind==='friend'&&state.dusts.find(star=>star.uid===entry.otherUid);
 if(!other)return '';
 const name=esc(other.nickname||displayCopy(getDust(other.id).name));
 return `<button type="button" class="text-button detail-link shared-detail-return" data-detail="${other.id}" data-detail-uid="${other.uid}">${tripCopy(name+' 상세보기','View '+name)}</button>`;
}
function sharedStoryEntry(uid,key){
 const d=state.dusts.find(x=>x.uid===uid);if(!d)return;
 const entry=readableRecords(state,d).find(e=>e.key===key);if(!entry)return;
 markLetterRead(entry.postcard);
 let firstRead=false;
 if(entry.kind==='growth'){firstRead=!entry.read;const result=readGrowthStory(d,entry.index);if(!result.ok)return toast(result.message);observeLife(state);save();render();}
 else if(entry.kind==='afterword'){const result=readAfterword(state,uid,entry.afterwordKind);if(!result.ok)return;firstRead=result.firstRead;save();render();}
 const section=sharedRecords(state,d).find(group=>group.id===entry.section);
 const sectionTitle=entry.postcard?tripCopy('엽서','Postcards'):displayCopy(personalSectionTitle(entry.afterwordKind==='complete'?'ending':section.id,section.title));
 // Mail and travel epilogues share a storage section, but have separate readers.
 const group=e=>e.postcard?'mail':e.kind==='growth'?'growth':'memory';
 const sequence=section.entries.filter(e=>e.available&&group(e)===group(entry));
 const index=sequence.findIndex(e=>e.key===key),prev=sequence[index-1],next=sequence[index+1];
 const listTarget=entry.kind==='growth'
  ?{key:'growth-list',open:()=>openVolume('star-'+d.id,true,{...profileBook(d),start:entry.index})}
  :entry.postcard?{key:'star-postcards',open:()=>starPostcards(uid)}:{key:'records',open:()=>sharedStoryBook(uid)};
 const cover=['growth','afterword'].includes(entry.kind)?`<div class="story-cover field-cover star-record-card" style="--record-color:${getDust(d.id).color}">${dustPortrait(d,journeyComplete(d))}</div>`:'';
 const body=entry.postcard?postcardPaper(entry.postcard):cover+storyParagraph(entry.body,firstRead,'story-body');
 storyModal('record',()=>sharedStoryEntry(uid,key),entry.postcard?'모험 엽서':esc(entry.title),`<div class="shared-reader-context"><span>${esc(dustName(d))} · ${sectionTitle}</span></div>${body}${friendProfileLink(entry)}${entry.kind==='growth'?finalGrowthLine(d.id,entry.index):''}<div class="story-reader-footer">${entry.observation?growthReaderNote(entry):''}${entry.change?`<aside class="afterword-change"><b>은하계에 남은 변화</b><p>${esc(entry.change)}</p></aside>`:''}${storyNavigation(tripCopy,prev && `data-shared-entry="${uid}|${prev.key}"`,next && `data-shared-entry="${uid}|${next.key}"`,sectionTitle,index+1,entry.kind==='growth'?STORIES[d.id].length:sequence.length)}${entry.kind==='friend'||entry.kind==='growth'?'':`<small class="shared-reader-label">${entry.postcard?sentBy(entry.postcard,d)?'이 별이 보낸 엽서예요.':'같은 종류의 별이 함께 모은 엽서예요.':esc(entry.label)}</small>`}</div>`,null,listTarget);
 $('.modal-card').classList.add('shared-record-reader');
 if(entry.kind==='growth')rememberReading('star-'+d.id,entry.index);
 playStoryEmotion(d,entry.kind,entry.kind==='growth'?entry.index:entry.afterwordKind,firstRead);
}
function followRecordClue(uid){const d=state.dusts.find(x=>x.uid===uid);if(!d)return;const clue=nextStoryClue(state,d);if(clue.action==='read')sharedStoryEntry(uid,clue.key);else if(clue.action==='friend')placeStoryFriend(uid);else if(clue.action==='favorite'){close();placeFavorite(uid);}else if(clue.action==='route')openStoryRoute(uid);else sharedStoryBook(uid);}
function journeyExtra(d,compact=false){
 if(!hasJourney(d))return '';
 const p=personality(d.id),profile=aftermathFor(d),started=d.readStories.includes(0),entries=state.life.afterwords.filter(e=>e.uid===d.uid);
 const hints={favorite:`${p.favorite.name} 가까이에 놓기 · 설치물 레벨 무관`,route:`${STORY_ROUTES[profile.route]}에서 돌아오기`,friend:'다른 종류의 별과 가까이 지내기',complete:'다섯 이야기를 모두 읽기'};
 const canPlace=started&&!d.stored&&!isAway(state,d.uid);
 const content=`<section class="journey-afterword afterword-collection" aria-label="함께 남긴 후일담">${compact?'':`<header><h3>함께 남긴 후일담</h3><small>열린 장면 ${entries.length} / 4</small></header>`}${!started?'<p>첫 이야기를 읽으면 후일담을 모을 수 있어요.</p>':''}<ol class="growth-timeline" role="list">${AFTERWORD_KINDS.map(kind=>{
  const e=afterwordRecord(state,d,kind);
  const label=e?(e.read?'다시 읽기':'새 장면')+' · '+AFTERWORD_LABELS[kind]:(started?hints[kind]:'첫 이야기 뒤에 이어져요');
  const row={title:e?afterwordScene(d,e,p.favorite).title:AFTERWORD_LABELS[kind],label,available:!!e,unread:e&&!e.read,action:`data-afterword="${d.uid}:${kind}"`};
  const extra=e?'':(canPlace&&kind==='favorite'?`<button class="button secondary full" data-cozy-place="${d.uid}">${state.decorations.includes(p.favorite.id)?favoritePlacementLabel(d,p.favorite.id):'설치물 찾기'}</button>`:canPlace&&kind==='route'?`<button class="text-button" data-story-route="${d.uid}">${routeUnlocked(state,profile.route)?'랜덤 탐험 수첩 열기':'은하계 Lv.'+routeUnlockLevel(profile.route)}</button>`:canPlace&&kind==='friend'?`<button class="text-button" data-story-friend="${d.uid}">곁에 놓기</button>`:'');
  return storyStep(!!e,row,extra);
 }).join('')}</ol><p class="afterword-footnote help-text">읽은 후일담은 은하계의 말과 작은 반응으로 남아요.</p></section>`;
 return compact?`<details class="journey-afterword afterword-disclosure ui-disclosure" data-story-section="afterwords" ${unreadAfterwords(d)?'open':''}>${disclosureSummary(tripCopy('함께 남긴 후일담','Afterwords'),entries.length+' / 4'+(unreadAfterwords(d)?tripCopy(' · 새 장면 ',' · New ')+unreadAfterwords(d):''))}${content}</details>`:content;
}
function afterwordBook(uid,kind='favorite'){
 const r=readAfterword(state,uid,kind);if(!r.ok)return;
 const d=r.dust,p=personality(d.id),scene=afterwordScene(d,r.entry,p.favorite);save();render();
 const kinds=AFTERWORD_KINDS.filter(k=>afterwordRecord(state,d,k));
 const position=kinds.indexOf(kind);
 const move=k=>k && `data-afterword="${uid}:${k}"`;
 storyModal('afterword',()=>afterwordBook(uid,kind),scene.title,`<div class="story-cover field-cover star-record-card" style="--record-color:${getDust(d.id).color}">${dustPortrait(d,journeyComplete(d))}<span>${esc(getDust(d.id).name)}와 함께 남긴 후일담</span></div>${storyParagraph(scene.body,r.firstRead,'story-body')}<aside class="afterword-change"><b>은하계에 남은 변화</b><p>${esc(scene.change)}</p></aside><button class="button primary full" data-afterword-room="${uid}">은하계에서 만나기</button>${storyNavigation(tripCopy,move(kinds[position-1]),move(kinds[position+1]),tripCopy('후일담','Afterwords'),position+1,kinds.length)}`,null,{key:'records',open:()=>sharedStoryBook(uid)});
 playStoryEmotion(d,'afterword',kind,r.firstRead);
}
async function commitPlacement(move,ready){
 const before=structuredClone(state);
 if(!move()||!ready()){
  state=before;
  toast(tripCopy('자리를 다시 확인해 주세요.','Please check the placement and try again.'));
  return false;
 }
 observeLife(state);
 if(await save(true))return true;
 state=before;
 toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));
 return false;
}
function nearbyCandidate(d,different=false){
 const others=roomResidents(state).filter(x=>x.uid!==d.uid&&(!different||x.id!==d.id));
 return others.find(x=>starZone(x)===starZone(d))||others[0];
}
async function placeStoryFriend(uid,different=true){
 const d=roomResidents(state).find(x=>x.uid===uid),other=d&&nearbyCandidate(d,different);
 if(!d)return;
 if(!other)return toast(tripCopy('함께할 친구가 돌아오면 가까이 놓아 주세요.','Try again when a friend returns.'));
 if(!await commitPlacement(()=>placeBeside(state,d,other),()=>different?storyCompanion(state,d):companionship(state,d)))return;
 close();go('room');toast(tripCopy('친구 곁에 놓았어요.','Placed next to a friend.'),'check');
}
function openStoryRoute(uid){const d=state.dusts.find(x=>x.uid===uid);if(!d)return;const route=aftermathFor(d).route;if(!routeUnlocked(state,route))return toast('은하계 Lv.'+routeUnlockLevel(route)+'에서 열리는 항로예요.');if(selectDust(state,uid))save();openTrips();}
function returnFromAfterword(uid){const d=state.dusts.find(x=>x.uid===uid);close();go('room');if(d&&!d.stored&&!isAway(state,uid))focusRoomDust(uid,true);else toast('후일담은 간직했어요. 별이 은하계에 돌아오면 변화를 만날 수 있어요.','story');}
function fieldPage(entry,firstRead=false){if(!entry)return '';const [title,story,fact,source]=entry;return `<section class="field-page"><h3>${esc(title)}</h3>${storyParagraph(story,firstRead,'story-body')}</section>${observationNote(fact,source,firstRead)}`; }
function finalGrowthLine(id,index){
 const line=index===4&&LUMI_LINES[id];
 return line?'<aside class="afterword-change"><b>'+tripCopy('루미의 관측 한 줄','From Lumi’s notebook')+'</b><p>'+tripCopy(...line)+'</p></aside>':'';
}
function growthReaderBody(d,story,index,firstRead){
 return `<div class="story-cover field-cover star-record-card" style="--record-color:${getDust(d.id).color}">${dustPortrait(d,journeyComplete(d))}<span>${esc(story.topic)}</span></div>${storyParagraph(story.body,firstRead,'story-body')}${finalGrowthLine(d.id,index)}`;
}
function growthReaderNote(story){
 return story.observation?storyNote('루미의 관측 노트',story.observation,{source:story.source[1],sourceLabel:displayCopy(story.source[0])}):`<a class="story-source" aria-label="관측 자료" href="${esc(story.source[1])}" target="_blank" rel="noopener noreferrer">${esc(story.source[0])} ${uiIcon('arrow')}</a>`;
}
function growthReaderContent(d,story,index,firstRead,firstStory,nav,fromShelf=false){
 if(fromShelf)return `${growthReaderBody(d,story,index,firstRead)}<div class="story-reader-footer">${growthReaderNote(story)}${nav}</div>`;
 const count=unlockedStories(d);
 return `${growthReaderBody(d,story,index,firstRead)}<div class="story-reader-footer">${growthReaderNote(story)}${firstStory&&furnitureQuest(state,'rug').ready?`<button class="button secondary full" data-quest-guide="today">${tripCopy('나리에게 행성 고리 받으러 가기','Visit Nari for the Planet Ring')}</button>`:''}${nav}${index+1>=count&&count<5?`<p class="next-story-hint help-text">다음 이야기는 Lv.${count+2}에 열려요.</p>`:''}${journeyExtra(d,true)}</div>`;
}
async function storyBook(uid,index=null,guided=false,shelfCount=0){const d=state.dusts.find(x=>x.uid===uid);if(!d)return;const count=unlockedStories(d);if(!count)return storyList(uid);if(index===null)index=Array.from({length:count},(_,i)=>i).find(i=>!d.readStories.includes(i))??count-1;const firstRead=!d.readStories.includes(index),firstStory=firstRead&&!firstSteps(state)[1].done,before=(guided||firstStory)&&structuredClone(state),result=readGrowthStory(d,index);if(!result.ok)return toast(result.message);observeLife(state);if(before){if(!await saveReward(before))return;}else save();render();storyModal('growth',()=>storyBook(uid,index,guided,shelfCount),result.story.title,growthReaderContent(d,result.story,index,firstRead,firstStory,storyNavigation(tripCopy,index>0 && (shelfCount?`data-book-page="${index-1}"`:`data-chapter="${uid}:${index-1}"`),index+1<(shelfCount||count) && (shelfCount?`data-book-page="${index+1}"`:`data-chapter="${uid}:${index+1}"`),tripCopy('성장 이야기','Growth stories'),index+1,shelfCount||count),shelfCount>0),null,guided?null:{key:'growth-list',open:()=>storyList(uid)});playStoryEmotion(d,'growth',index,firstRead);rememberReading('star-'+d.id,index);}
let roomDrag=null,moveReady=null,suppressRoomClickUntil=0;
let suppressDustClickUntil=0;
async function petDetail(dust){
 if(committing||saveConflict)return;
 const before=structuredClone(state);
 const result=pet(state,Date.now(),dust.uid);
 if(!result.ok)return;
 rememberPetReaction(state,dust.id);
 if(!await saveReward(before))return;
 guides.signal('pet',performance.now());
 sounds.play('pet');
 $('#sparkles').textContent=walletCount(state.sparkles);
 return result;
}
let pendingHomecomingSway=false;
function render({resumeStorage=false}={}){quietSpeech();clearSkyMerge();playSchedule.pause(Date.now());finishVisit?.();cancelExchange();cancelReunion();cancelRide();cancelScoot();cancelRoomTouch();stopLiveMotion();if(dustPopupUid!==null&&(page!=='room'||placementMode||selected()?.uid!==dustPopupUid))hideDustPopup();
 const newDrops=page==='room'&&!saveBlocked?dropDailySparkles(state,Date.now(),d=>roomSpot(state,d)):[];
 if(newDrops.length)save();
 deskScene?.dispose();deskScene=null;cancelRoomInteraction();if(page==='explore'&&!state.deskRun)page='room';document.documentElement.classList.toggle('desk-open',page==='explore');document.documentElement.classList.toggle('room-open',page==='room');const c=counts();renderHeader();$('#sparkles').textContent=walletCount(state.sparkles);$('#gold').textContent=walletCount(state.gold);$('.gold-wallet').setAttribute('aria-label',`골드 ${state.gold} · 상점 열기`);$('#storageCount').textContent=c.stored;
 const main=$('#main');
 const previousPage=main.dataset.pageView;
 const previousTab=main.querySelector('[role="tabpanel"]')?.getAttribute('aria-labelledby');
 if(previousTab==='collection-tab-dust'&&(page!=='collection'||collectionTab!=='dust'))freshSpecies.clear();
 const sky=$('.galaxy-sky');
 const skyKey=page==='room'?JSON.stringify(wardrobe(state).wear):'';
 if(sky&&sky.dataset.look!==skyKey){
  sky.dataset.look=skyKey;
  sky.innerHTML=skyKey&&skyKey!=='{}'?skyArt(wardrobe(state).wear):'';
 }
 showHorizon(sky,page==='room'?currentRoom(state):null,!!state.oneSky);
 main.dataset.pageView=page;
 main.innerHTML=page==='explore'?renderDesk():page==='room'?renderRoom():page==='mix'?renderMix():page==='shop'?renderShop():page==='storage'?renderStorage():renderCollection();document.querySelectorAll('.navigation button').forEach(button=>{const active=button.dataset.page===page;button.classList.toggle('active',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});tick(false);if(page==='explore')attachDesk();
 const view=main.querySelector('.room-playfield');
 $('.topbar .sky-beacon')?.remove();
 if(view&&state.oneSky){
  view.classList.add('one-sky');
  $('.topbar').insertAdjacentHTML('beforeend',`<div class="sky-beacon"><input type="range" class="sky-pan" min="0" max="100" value="50" aria-label="${tripCopy('은하계 위치','Galaxy position')}"><span aria-hidden="true"></span></div>`);
  view.style.setProperty('--mist',Math.pow((100-state.roomLevel)/99,.83));
  camera.move(view,camera.offset);
  clearRoomButtons(view);
  camera.center(view,state.selectedUid,previousPage!=='room');
 }
 if(page==='shop'){
  syncShopTabs();
  const portrait=main.querySelector('.fairy-portrait');
  if(portrait){
   const entering=previousPage!=='shop';
   if(entering){shopEntered=performance.now();shopHello=-Infinity;}
   portrait.querySelector('svg').dataset.panelFairy=entering?'intro':'rest';
   const greet=()=>{shopHello=performance.now();updateShopMoa();};
   portrait.addEventListener('pointerenter',greet);
   $('#buyFairy').addEventListener('focus',greet);
   updateShopMoa();
  }
 }
 if(page==='shop'&&shopTab==='furniture')showHorizon(main.querySelector('.gl-cover'),currentRoom(state));
 if(page==='room'&&!placementMode){
  // Prime the room before the first 300 ms tick without consuming queued rewards.
  for(const svg of main.querySelectorAll('#adventureDoor [data-companion],#roomQuestGuide [data-companion]')){
   resumeCompanion(svg,guides,!reduced.matches&&userPrefs.visualEffects);
  }
  const moa=$('#fairyCollect svg');
  if(moa){
   const gesture=guides.gesture('fairy');
   const idle=$('#fairyCollect').dataset.badge?'ready':'rest';
   updateMoa(moa,gesture??idle,guides.started('fairy'),!reduced.matches&&userPrefs.visualEffects);
  }
 }
 watchRoomSpeech();placeRoomPickups();
 playSparkleArrival(newDrops);
 if(page==='room'&&!saveBlocked&&!state.seenMatureHomeNote&&roomResidents(state).some(d=>level(d.xp)>=6)){
  main.insertAdjacentHTML('beforeend','<aside class="afterword-change mature-home-note"><p>'+tripCopy('별 상세에서 다 자란 별을 가까이 볼 수 있어요.','Open a grown star’s profile for a closer look.')+'</p><button type="button" class="button secondary" data-mature-note-ok>'+tripCopy('확인','Got it')+'</button></aside>');
  main.querySelector('[data-mature-note-ok]').onclick=e=>{state.seenMatureHomeNote=true;save();e.currentTarget.closest('aside').remove();};
 }
 if(memoryOrigin&&page!==memoryOrigin.page)main.insertAdjacentHTML('afterbegin',memoryBackButton(false));
 storageSearchView=page==='storage'&&storageTab==='stars'
  ?bindStorageSearch(main,state.dusts.filter(d=>d.stored),getDust,displayCopy,tripCopy,storageSearchView):null;
 const panel=main.querySelector('[role="tabpanel"]');
 if(pendingHomecomingSway&&page==='room')requestAnimationFrame(playHomecomingSway);
 if(resumeStorage)return;
 if(previousPage!==page)enterSections(main);
 else if(panel&&panel.getAttribute('aria-labelledby')!==previousTab)enterSections(panel);
}
async function refreshGame(){
 if(saveBlocked||await save(true))window.location.reload();
 else toast('기록을 저장할 수 없어 새로고침을 멈췄어요.');
}
let refreshPull=null;
function endRefreshPull(){
 refreshPull?.feedback?.remove();
 refreshPull=null;
}
function canPullRefresh(){
 return page==='room'&&!placementMode&&!$('#dustPopup .care-dock')&&$('#modal').classList.contains('hidden');
}
function pullDistance(e){
 const down=e.clientY-refreshPull.y;
 return down>Math.abs(e.clientX-refreshPull.x)*1.5?down:0;
}
document.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='touch')return;
 if(!e.isPrimary){endRefreshPull();return;}
 if(!matchMedia('(max-width: 700px)').matches||!canPullRefresh())return;
 if(!e.target.closest('.dust-room, .topbar')||
    e.target.closest('button, a, .sky-pan, [data-room-item], #dustPopup'))return;
 refreshPull={id:e.pointerId,x:e.clientX,y:e.clientY,feedback:null};
});
document.addEventListener('pointermove',e=>{
 if(refreshPull?.id!==e.pointerId)return;
 if(!canPullRefresh()){endRefreshPull();return;}
 const distance=pullDistance(e);
 if(distance<28){refreshPull.feedback?.remove();refreshPull.feedback=null;return;}
 if(!refreshPull.feedback){
  const feedback=document.createElement('div');
  feedback.className='pull-refresh-feedback';
  feedback.setAttribute('aria-hidden','true');
  $('.dust-room').append(feedback);
  refreshPull.feedback=feedback;
 }
 refreshPull.feedback.textContent=distance>=80?'놓으면 새로고침':'아래로 당겨 새로고침';
});
document.addEventListener('pointerup',e=>{
 if(refreshPull?.id!==e.pointerId)return;
 const refresh=canPullRefresh()&&pullDistance(e)>=80;
 endRefreshPull();
 if(refresh){e.preventDefault();refreshGame();}
});
document.addEventListener('pointercancel',e=>{
 if(refreshPull?.id===e.pointerId)endRefreshPull();
});
// Duration tokens consumed by Web Animations and cleanup timers resolve to milliseconds.
function targetScrollBehavior(target) {
 return getComputedStyle(target).getPropertyValue('--motion-scroll-to-target').trim() || 'instant';
}
let navigationArrival;
function animateNavigation(button){
 navigationArrival?.cancel();
 const nav=button.closest('.navigation');
 nav.querySelector('.nav-drops')?.remove();
 if(document.documentElement.matches('.reduce-motion, .simple-effects')||
    matchMedia('(prefers-reduced-motion: reduce)').matches)return;

 const timing=getComputedStyle(button);
 const selection=nav.querySelector('.nav-selection');
 navigationArrival=selection?.animate?.([
  {scale:'1'},
  {scale:'1.08 .91',offset:.48},
  {scale:'.98 1.04',offset:.75},
  {scale:'1'},
 ],{duration:motionMs(timing,'nav-drop-in'),easing:timing.getPropertyValue('--motion-easing-settle').trim()});

 const drops=document.createElement('span');
 drops.className='nav-drops';
 drops.setAttribute('aria-hidden','true');
 // Start just outside the pill and ease the droplets back into its center.
 const radiusX=button.clientWidth/2+8;
 const radiusY=button.clientHeight/2+7;
 for(let index=0;index<8;index++){
  const angle=(index+.4)*Math.PI/4;
  const drop=document.createElement('i');
  drop.style.setProperty('--drop-x',Math.round(Math.cos(angle)*radiusX)+'px');
  drop.style.setProperty('--drop-y',Math.round(Math.sin(angle)*radiusY)+'px');
  drop.style.setProperty('--drop-size',3+(index%3)*2+'px');
  drop.style.animationDelay='calc(var(--motion-nav-drop-stagger) * '+(index%3)+')';
  drops.append(drop);
 }
 button.append(drops);
 setTimeout(()=>drops.remove(),motionMs(timing,'nav-drop-in')+2*motionMs(timing,'nav-drop-stagger')+motionMs(timing,'nav-drop-rest'));
}
function go(next,fromNavigation=false,species=null){
 storageSpecies=species;
 storageSearchView=null;
 const target=fromNavigation&&next==='storage'&&storageTab==='stars'?storageReturn:null;
 storageReturn=null;
 endRefreshPull();hideDustPopup();cancelRoomInteraction();placementMode=false;if(next==='mix')return openMix();close();
 if(next!=='collection'||collectionTab!=='stories')leaveAlbum();
 page=next;render({resumeStorage:!!target});
 if($('#albumRecords'))syncBackStep();
 const row=target&&document.querySelector('#storagePanel [data-take-out="'+target.uid+'"]')?.closest('.storage-card');
 if(row)window.scrollBy({top:row.getBoundingClientRect().top-target.top,behavior:'instant'});
 else window.scrollTo(0,0);
 if(fromNavigation&&next==='collection'&&collectionTab==='dust')revealLatestSpecies();
}
const storyEffects=connectStoryEffects($('#modal'));
let returnFromPostcard=null;
const boundFoilCards = new WeakSet();
$('#modal').addEventListener('pointerover', event => {
 const card = event.target.closest('.star-record-card.has-foil');
 if (!card || boundFoilCards.has(card)) return;
 bindPostcardFoil(card, () => !reduced.matches && userPrefs.visualEffects);
 boundFoilCards.add(card);
}, true);
// Adjacent chapters share a destination so Back always leads out of the reader.
let storyPanel=null, reopenPanel=null, restoringStory=false;
let skyMerge=null;
const storyParents=[];
// Readers, album sections and memory detours share a single browser history entry.
const backHistoryKey='dustBackStep';
// 창을 닫으며 화면을 옮기면 브라우저가 이전 화면의 스크롤을 되살린다. 위치는 게임이 직접 정한다.
if('scrollRestoration' in history)history.scrollRestoration='manual';
let releasingBackStep=false;
function dialogOpen(){
 const dialog=$('#modal');
 return !dialog.classList.contains('hidden')&&dialog.dataset.motionPhase!=='exit';
}
function syncBackStep(){
 if(releasingBackStep)return;
 const needed=!!skyMerge||dialogOpen()||!!memoryOrigin||!!$('#albumRecords'),held=!!history.state?.[backHistoryKey];
 if(needed&&!held)history.pushState({...history.state,[backHistoryKey]:true},'');
 else if(!needed&&held){releasingBackStep=true;history.back();}
}
// Flows such as close() → detail() reopen at once, so wait before giving the entry back.
function releaseBackStep(){
 queueMicrotask(syncBackStep);
}
// One return entry covers non-reader destinations reached from the memory card.
let memoryOrigin=null;
function restoreMemoryOrigin(){
 const origin=memoryOrigin;
 if(!origin)return;
 memoryOrigin=null;
 if(page!==origin.page){page=origin.page;render();}
 // Replace the detour's dialog instead of stacking Nari on top of it.
 storyParents.length=0;
 storyPanel='nari';
 openQuestGuide('today');
 const panel=document.getElementById('nari-panel-today');
 const tutorial=panel?.querySelector('[data-story-section=guide-memory]');
 if(tutorial)tutorial.open=true;
 const target=panel?.querySelector('.memory-action')||panel?.querySelector('.memory-overview')||panel?.querySelector('#goalPanel');
 target?.focus({preventScroll:true});
 const body=panel?.closest('.modal-body');
 if(body)body.scrollTop=origin.scroll;
}
function memoryBackButton(inDialog){
 const label=tripCopy('작은 쉼터의 기억으로 돌아가기','Back to shelter memories');
 return inDialog
  ?`<button type="button" class="story-back close-icon-only" data-memory-back aria-label="${label}" title="${label}">${uiIcon('previous')}</button>`
  :`<button type="button" class="text-button" data-memory-back>${uiIcon('previous')} ${label}</button>`;
}
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 if(button.closest('#goalPanel'))button.focus({preventScroll:true});
 if(button.hasAttribute('data-memory-back')){
  event.stopPropagation();
  restoreMemoryOrigin();
  return;
 }
 if(button.matches('.memory-action')){
  button.focus({preventScroll:true});
  if(button.hasAttribute('data-memory-chapter'))return;
  const panel=button.closest('[role="tabpanel"]');
  memoryOrigin={page,scroll:panel?.closest('.modal-body')?.scrollTop??0};
  syncBackStep();
 }else if(memoryOrigin&&(button.closest('.navigation')||button.matches('.close')&&page===memoryOrigin.page)){
  memoryOrigin=null;
  releaseBackStep();
 }
},true);
function endStoryNavigation(){
 storyPanel=null;
 storyParents.length=0;
}
window.addEventListener('popstate',()=>{
 if(releasingBackStep)releasingBackStep=false;
 else if(!history.state?.[backHistoryKey])stepBack();
 syncBackStep();
});
// Capture the originating control before reading updates the game and redraws the list.
let clickedStoryParent=null;
function readFromStoryRow(button,read){
 const dialog=button.closest('#modal');
 if(dialog)clickedStoryParent=rememberStoryParent(dialog,button);
 try{return read();}finally{clickedStoryParent=null;}
}
// A goal can move between the lead, the deck and rewards while its reader is open.
function nariPosition(control){
 const panel=control?.closest('#goalPanel');
 if(!panel)return null;
 const goal=control.closest('[data-goal]')?.dataset.goal;
 const section=control.closest('[data-story-section]')?.dataset.storySection;
 const rewards='[data-story-section="guide-rewards"] button.reward';
 const index=Array.from(panel.querySelectorAll(rewards)).indexOf(control);
 const level=state.roomLevel;
 const {roomStory,roomReward}=control.dataset;
 return current=>{
  const action=name=>current.querySelector('[data-goal="'+CSS.escape(name)+'"] button');
  const group=section&&current.querySelector('[data-story-section="'+CSS.escape(section)+'"]');
  let target;
  if(index>=0){
   const remaining=current.querySelectorAll(rewards);
   target=remaining[Math.min(index,remaining.length-1)];
  }else if(roomStory||roomReward||goal==='room'&&level!==state.roomLevel){
   const chapter=roomStory||roomReward||state.roomLevel;
   target=current.querySelector('[data-room-reward="'+chapter+'"]')||
    action('room-chapter')||(roomReward&&action('room'))||action('galaxy-story')||action('room');
  }else if(goal){
   target=action(goal);
   if(!target&&goal==='memory')target=(memoryProgress(state).next===2&&action('upgrade'))||current.querySelector('.memory-overview');
   if(!target&&goal==='upgrade')target=action('memory');
   if(!target&&goal==='read')target=action('pair')||action('farewell');
  }else if(control.matches('summary'))target=group?.querySelector('summary');
  else if(control.hasAttribute('data-fold-goals'))target=current.querySelector('[data-fold-goals]');
  else return null;
  target??=current.querySelector('.nari-current-goal button')||current.querySelector('#goalPanel');
  return target?.closest('details:not([open])')?.querySelector('summary')||target;
 };
}
function revealNariAction(target){
 const body=target.closest('.modal-body');
 if(!body)return;
 const bounds=body.getBoundingClientRect(),button=target.getBoundingClientRect();
 if(button.top>=bounds.top&&button.bottom<=bounds.bottom)return;
 const card=target.closest('.nari-current-goal')?.getBoundingClientRect();
 const box=card&&card.height<=body.clientHeight?card:button;
 body.scrollTop+=box.top<bounds.top?Math.floor(box.top-bounds.top):Math.ceil(box.bottom-bounds.bottom);
}
function rememberStoryParent(dialog,focused=document.activeElement){
 const nari=nariPosition(focused);
 const card=dialog.firstElementChild;
 const scrollSelector='.modal-body, .trip-book-content, [role="tabpanel"]:not([hidden])';
 const offsets=Array.from(card.querySelectorAll(scrollSelector),el=>el.scrollTop);
 const section=focused?.closest('[data-story-section]')?.dataset.storySection;
 const sections=new Map(Array.from(card.querySelectorAll('details[data-story-section]'),el=>[el.dataset.storySection,el.open]));
 const focusKey=card.contains(focused)?Object.entries(focused.dataset).find(([key])=>key==='roomStory'||key==='roomChapter')||Object.entries(focused.dataset).find(([key])=>key!=='tooltip'):null;
 const reopen=reopenPanel;
 const flags=[roomDialogOpen,adventureDialogOpen,mixDialogOpen],title=dialog.dataset.panelTitle,postcardReturn=returnFromPostcard;
 return {key:storyPanel,listOrigin:focused?.closest('[data-story-list-origin]')?.dataset.storyListOrigin,settingsRoot:!!card.querySelector('#settingsRecordsTitle'),restore(){
  if(reopen&&storyPanel==='nari')reopen(sections);
  else if(reopen)reopen();
  else{
   storyEffects.reset();
   reopenPanel=null;
   dialog.replaceChildren(card);
   dialog.dataset.panelTitle=title;
   [roomDialogOpen,adventureDialogOpen,mixDialogOpen]=flags;
   returnFromPostcard=postcardReturn;
   const skyView=card.querySelector(".sky-view");
   if(skyView)skyView.outerHTML=renderSky();
   if(card.querySelector('.trip-tab[data-trip-tab="discover"][aria-pressed="true"]'))refreshRecordStory(card);
   storyEffects.refresh();
  }
  const current=dialog.firstElementChild;
  for(const el of current.querySelectorAll('details[data-story-section]')){
   if(sections.has(el.dataset.storySection))el.open=sections.get(el.dataset.storySection);
  }
  const scope=section?current.querySelector('[data-story-section="'+CSS.escape(section)+'"]'):current;
  const matchingButton=focusKey&&Array.from(scope?.querySelectorAll('button')||[]).find(b=>b.dataset[focusKey[0]]===focusKey[1]);
  let target=focused?.isConnected&&current.contains(focused)?focused:matchingButton;
  const next=nari?.(current);
  if(next)target=next;
  if(focused?.closest('.galaxy-shortcuts')){
   // A read or claim can remove the shortcut or collapse the reward list to one row.
   const shortcuts=current.querySelector('.galaxy-shortcuts');
   target=shortcuts?.querySelector('[data-room-story="'+focused.dataset.roomStory+'"]')
    ||shortcuts?.querySelector('[data-galaxy-next-story], .galaxy-rewards > summary, [data-story-reward-ready]')
    ||current.querySelector('.galaxy-archive > summary');
  }
  const memoryTarget=focused?.matches('.memory-action,.memory-overview')&&(current.querySelector('.memory-action')||current.querySelector('.memory-overview')||current.querySelector('#goalPanel'));
  const destination=memoryTarget||target||(focusKey?.[0]==='roomStory'&&current.querySelector('[data-galaxy-next-story], [data-story-section="galaxy-stories"] > summary'))||current.querySelector('.sky-unread [data-month-read]')||current.querySelector('.survey-journal h3')||current.querySelector('#skyDate')||current;
  destination.focus({preventScroll:true});
  // Native nested disclosures may not have a focusable row until the next layout.
  // Recover only when the same restored map still owns focus.
  if(focusKey?.[0]==='roomStory'&&destination!==current&&document.activeElement!==destination)requestAnimationFrame(()=>{
   if(dialog.firstElementChild===current&&(document.activeElement===current||document.activeElement===document.body))destination.closest('[data-story-list-origin]')?focusArchiveRow(destination,true):destination.focus({preventScroll:true});
  });
  current.querySelectorAll(scrollSelector).forEach((el,i)=>{
   const offset=offsets[i]??0;
   if(current.matches('.shared-story-dialog')&&el.matches('.modal-body')){
    // Reading can remove the next-clue row and shorten the list below the saved position.
    const shortage=offset-(el.scrollHeight-el.clientHeight);
    if(shortage>0)el.style.paddingBottom=(parseFloat(getComputedStyle(el).paddingBottom)+Math.ceil(shortage))+'px';
   }
   el.scrollTop=offset;
  });
  if(next)revealNariAction(next);
 }};
}
// The header arrow, Escape and the browser back button all take this one step.
function stepBack(){
 if(dismissBookList())return;
 if(skyMerge)return backFromMerge();
 if(!dialogOpen()){
  if($('#albumRecords'))return changeAlbumKind('stories');
  if(memoryOrigin)restoreMemoryOrigin();
  return;
 }
 const parent=storyParents.pop();
 if(!parent){if(memoryOrigin)return restoreMemoryOrigin();return close();}
 // Returning to Nari completes a detour that started from her memory card.
 if(parent.key==='nari'&&page===memoryOrigin?.page)memoryOrigin=null;
 restoringStory=true;
 try{
  storyPanel=parent.key;
  parent.restore();
 }finally{restoringStory=false;}
}
// Opens a page that remembers the dialog beneath it. Without one it is a root page with only ×.
function storyModal(key,reopen,title,html,after,listTarget,options={}){
 const dialog=$('#modal');
 if(!restoringStory&&key!==storyPanel){
  const ancestor=storyParents.findIndex(parent=>parent.key===key);
  if(ancestor>=0)storyParents.length=ancestor;
  else if(!dialog.classList.contains('hidden')&&dialog.dataset.motionPhase!=='exit')
   storyParents.push(clickedStoryParent||rememberStoryParent(dialog));
 }
 storyPanel=key;
 const openList=()=>{
  const volume=dialog.querySelector('.modal-body')?.dataset.readingKey;
  if(volume&&page==='collection'&&collectionTab==='stories'&&!storyParents.length)
   return openVolume(volume,true);
  if(listTarget?.origin && storyParents.at(-1)?.listOrigin===listTarget.origin){
   stepBack();
   listTarget.afterOpen?.();
   return;
  }
  if(!listTarget||storyParents.at(-1)?.key===listTarget.key||storyParents.at(-1)?.key==='volume')stepBack();
  else{
   const old=restoringStory;
   restoringStory=true;
   try{listTarget.open();}finally{restoringStory=old;}
  }
  listTarget?.afterOpen?.();
 };
 modal(title,html,after,{...options,story:true,openList});
 reopenPanel=reopen;
}
function focusModal(){
 (isIOSApp?$('#modalTitle'):$('#modal .modal-card')).focus({preventScroll:true});
}
function modal(title,html,after,{keepSeen=false,story=false,compact=false,deferPanel=false,openList=stepBack}={}){
 clearSkyMerge();
 finishVisit?.();cancelExchange();cancelReunion();cancelRide();cancelRoomTouch();stopLiveMotion();
 if(!story&&!restoringStory&&storyPanel)endStoryNavigation();
 reopenPanel=null;
 returnFromPostcard=null;storyEffects.reset({keepSeen});cancelRoomInteraction();roomDialogOpen=false;adventureDialogOpen=false;mixDialogOpen=false;hideTooltip();const dialog=$('#modal');
 const entering=dialog.classList.contains('hidden')||dialog.dataset.motionPhase==='exit';
 dialog.dataset.panelTitle=title;
 if(dialog.classList.contains('hidden'))lastFocus=document.activeElement;
 delete dialog.dataset.motionPhase;
 dialog.inert=false;
 const showStoryBack=story&&storyParents.length;
 const backLabel=storyParents.at(-1)?.settingsRoot?tripCopy('설정으로 돌아가기','Back to settings'):tripCopy('뒤로가기','Go back');
 $('#modal').innerHTML=`<div class="modal-card" tabindex="0"><header class="modal-heading${showStoryBack?' story-heading':''}">${showStoryBack?`<button type="button" class="story-back close-icon-only" data-story-back aria-label="${backLabel}" title="${backLabel}">${uiIcon('previous')}</button>`:''}<div><h2 id="modalTitle"${isIOSApp ? ' tabindex="-1"' : ''}>${title}</h2></div><button class="close close-icon-only" aria-label="닫기">${uiIcon('close')}</button></header><div class="modal-body">${previewEnabled&&title!==sceneMenuTitle()&&title!=='작은 기록과 설정'?devToolbar():''}${html}</div></div>`;$('#modal').classList.remove('hidden');document.body.style.overflow='hidden';document.body.classList.add('modal-open');$('.app-shell').inert=true;
 syncBackStep();
 if(entering){
  delete dialog.dataset.nariIntroAt;
  enterSurface(dialog);
 }
 const body=dialog.querySelector('.modal-body');
 // Compact decisions and reward celebrations keep their existing centered surface.
 const compactContent=body.querySelector('.merge-confirm, .merge-complete, .star-greeting, .returned-dust, .desk-return-seal, .trip-return, .observation-birth, #confirmReset, #applyImport, #nicknameForm, [data-final-confirm]');
 dialog.dataset.presentation=compact||compactContent?'compact':'page';
 if(!deferPanel)enterSections(body.querySelector('#tripBookContent, [data-first-day-page]:not([hidden])')||body);
 if(memoryOrigin&&!dialog.querySelector('[data-story-back]')){
  const heading=dialog.querySelector('.modal-heading');
  heading.classList.add('story-heading');
  heading.insertAdjacentHTML('afterbegin',memoryBackButton(true));
 }
 mountStoryNavigation(body,openList);
 if(story)dialog.querySelectorAll('[data-story-back]').forEach(button=>button.onclick=stepBack);
 $('.close').onclick=close;dialog.onclick=e=>{if(e.target===dialog)close()};
 if(!deferPanel)focusModal();
 after?.();
 if(!deferPanel)storyEffects.refresh();
}
function close(){
 stopLiveMotion();
 const dialog=$('#modal');
 if(dialog.classList.contains('hidden')||dialog.dataset.motionPhase==='exit')return;
 if(storyPanel)endStoryNavigation();
 if(returnFromPostcard){const back=returnFromPostcard;returnFromPostcard=null;return back();}
 storyEffects.reset();
 if(introOpen){introOpen=false;userPrefs.introSeen=true;persistPreferences();if(!previewEnabled&&trackIntroClose)trackFirstPlay('start');trackIntroClose=false;}roomDialogOpen=false;adventureDialogOpen=false;mixDialogOpen=false;
 releaseBackStep();
 exitSurface(dialog,()=>{
  delete dialog.dataset.motionPhase;
  dialog.classList.add('hidden');
  dialog.inert=false;
  dialog.replaceChildren();
  document.body.style.overflow='';
  document.body.classList.remove('modal-open');
  playHomecomingSway();
  $('.app-shell').inert=false;
  welcomeSpeech();
  storyEffects.refresh();
  const opener=lastFocus?.isConnected?lastFocus:lastFocus?.id?document.getElementById(lastFocus.id):null;
  lastFocus=null;
  if(opener?.matches('a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),summary,[tabindex]')&&opener.getClientRects().length)opener.focus({preventScroll:true});
  else if(keyboardInput) $('.navigation .active')?.focus({preventScroll:true});
  if(opener?.matches('[data-album-galaxy],[data-album-entry]'))opener.scrollIntoView({block:'nearest',behavior:'instant'});
 });
}
function makeHappy(uid){happyUid=uid;clearTimeout(happyTimer);render();happyTimer=setTimeout(()=>{happyUid=null;$('.room-dust.happy')?.classList.remove('happy')},motionMs(getComputedStyle($('.room-dust.happy') || document.documentElement),'star-happy-display'))}
function mergeZone(d,result=false){
 if(state.oneSky)return d.stored?'<small class="merge-zone">'+tripCopy('보관함','Storage')+'</small>':'';
 if(zoneCount(state.roomLevel)<2)return '';
 const label=zoneTitle(state,starZone(d),tripCopy);
 return `<small class="merge-zone" translate="no">${esc(result?tripCopy('합친 뒤 남는 곳 · ','After merging · ')+label:label)}</small>`;
}
function clearSkyMerge(){
 if(!skyMerge)return;
 skyMerge.root.remove();
 skyMerge=null;
 document.querySelectorAll('.merge-source').forEach(el=>el.classList.remove('merge-source'));
 $('#main').inert=false;
 playSchedule.pause(Date.now());
 releaseBackStep();
}
function backFromMerge(){
 if(skyMerge.busy)return;
 const {origin,canSwap,keepMatch}=skyMerge;
 clearSkyMerge();
 if(canSwap)openMerge(origin,keepMatch);
}
function mergeTray(html,options={}){
 if(skyMerge&&!skyMerge.busy)clearSkyMerge();
 else go('room');
 dismissToast();
 const root=document.createElement('section');
 root.id='skyMerge';
 root.translate=false;
 root.innerHTML='<div class="merge-tray">'+html+'</div>';
 document.body.append(root);
 $('#main').inert=true;
 skyMerge={root,...options};
 syncBackStep();
 root.onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn||skyMerge?.root!==root||skyMerge.busy)return;
  const {uid,other,origin,keepMatch}=skyMerge;
  if(btn.dataset.mergePreview){
   const [source,match]=btn.dataset.mergePreview.split(':').map(Number);
   if(keepMatch)previewMerge(match,source,null,source,true);
   else previewMerge(source,match);
   return;
  }
  if(btn.hasAttribute('data-dismiss-merge'))clearSkyMerge();
  else if(btn.hasAttribute('data-merge-next')){
   const run=skyMerge.prepare;
   clearSkyMerge();
   run();
  }
  else if(btn.hasAttribute('data-back-merge'))backFromMerge();
  else if(btn.hasAttribute('data-swap-merge'))previewMerge(other,uid,null,origin,keepMatch);
  else if(btn.hasAttribute('data-commit-merge'))commitSkyMerge(skyMerge);
  else if(btn.hasAttribute('data-pair-action')||btn.hasAttribute('data-chapter'))clearSkyMerge();
 };
 root.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 return root;
}
const mergeName=d=>esc(displayCopy(dustName(d)))+' #'+d.uid;
document.addEventListener('click',e=>{
 const option=e.target.closest('[data-sky-pair]');
 if(!option)return;
 const uid=Number(option.dataset.skyPair);
 close();go('room');focusRoomDust(uid);openMerge(uid)
});
function mergePreparation(d){
 const t=tripCopy,star=getDust(d.id),recipe=recipeOf(star);
 const away=state.dusts.find(x=>x.id===d.id&&x.xp<10&&!finalStar(state,x)&&isAway(state,x.uid));
 const action=(label,run,body='')=>({html:body+`<button type="button" class="button primary full action-large" data-merge-next>${label}</button>`,run});
 const message=text=>`<p>${esc(text)}</p>`;
 if(away)return action(t('탐험 확인','View expedition'),()=>state.deskRun?.uid===away.uid?openSurvey():openAdventures(),
  message(t('같은 종류의 별이 돌아오면 합칠 수 있어요.','You can merge when the matching star returns.')));
 if(state.pending)return {html:message(t('별이 태어나는 중이에요.','A star is forming.'))};
 if(mixFull())return action(t('자리 확인','Check space'),()=>openMix(recipe),
  message(t('은하계와 보관함이 가득 찼어요.','Your galaxy and storage are full.')));
 const quote=bundleQuote(state,recipe);
 if(!quote){
  const check=checkMix(state,recipe);
  if(!check.ok)return {html:message(displayCopy(check.message))};
 }
 const names={group:GROUPS,rarity:RARITIES,essence:ESSENCES};
 const items=quote?quote.needs:materialNeeds(state,d.id);
 const rows=items.map(n=>{
  const name=displayCopy(find(names[n.key],n.id).name);
  const amount=quote?n.missing:n.need;
  return `<li>${icon(n.id)}<span>${esc(name)}</span><b>${t(amount+'개',String(amount))}</b></li>`;
 }).join('');
 const heading=quote?t('부족한 탄생 재료','Missing materials')
  :uiIcon('check')+t('탄생 재료 준비 완료','Materials ready');
 const body=`<div class="merge-needs${quote?'':' is-ready'}"><p>${heading}</p><ul>${rows}</ul></div>`;
 if(!quote)return action(t('조합하러 가기','Review recipe'),()=>openMix(recipe),body);
 const lack=quote.total-state.sparkles;
 if(lack>0)return action(t('반짝이 모으기','Collect sparkles'),()=>sparkleTask().run(),
  body+message(t('구매에 반짝이 '+lack+'개가 더 필요해요.','You need '+lack+' more sparkles.')));
 const discount=quote.discount?message(t('모아 할인 · 반짝이 '+quote.discount+'개','Moa discount · '+quote.discount+' sparkles')):'';
 return action(paymentLabel('sparkle',quote.total,state.sparkles,t('부족분 구매','Buy missing items'),t),async()=>{
  if(committing||saveConflict)return;
  const before=structuredClone(state);
  if(!buyBundle(state,recipe,JSON.stringify(quote)))return openMerge(d.uid);
  if(await saveReward(before)){render();openMerge(d.uid);}
 },body+discount);
}
function openMerge(uid,keepMatch=false){
 const pair=firstSolaPair(state,uid);
 if(pair)return previewMerge(...pair);
 const d=state.dusts.find(d=>d.uid===uid);
 if(!d||d.stored||isAway(state,uid))return toast('은하계에 있는 별을 골라 주세요.');
 const matches=mergeCandidates(state,uid),t=tripCopy;
 if(!matches.length&&firstSola(state)?.uid===uid)return prepareFirstStory(uid);
 const preparation=matches.length?null:mergePreparation(d);
 const closeLabel=t('닫기','Close');
 mergeTray(`<header class="sky-merge-row merge-heading"><b>${mergeName(d)} · Lv.${level(d.xp)}</b>
 <button type="button" class="text-button close-icon-only" data-dismiss-merge aria-label="${closeLabel}" title="${closeLabel}">${uiIcon('close')}</button></header>
 ${matches.length?`<p>${t('함께 자랄 별을 골라 주세요.','Choose a star to grow with.')}</p>
 <div class="sky-merge-options">${matches.map(x=>`<button class="sky-merge-option" data-merge-preview="${uid}:${x.uid}">${dustPortrait(x)}<span>${mergeName(x)} · Lv.${level(x.xp)}
 <small>${t('읽은 이야기 '+x.readStories.length+'편',x.readStories.length+' stories read')}</small>${mergeZone(x)}</span><b>→ Lv.${mergeResultLevel(d,x)}</b></button>`).join('')}</div>`:preparation.html}`,{prepare:preparation?.run,keepMatch});
}
function pairButton(p,action,label,primary=false){
 return `<button class="button ${primary?'primary':'secondary'} full action-large" data-pair-action="${action}" data-pair-key="${pairKey(p)}">${label}</button>`;
}
function pairTitle(p){
 const species=displayCopy(getDust(p.stars[0].id).name);
 return species+' · '+(p.stage==='merged'?tripCopy('첫 이야기','First story'):p.stage==='taken'?tripCopy('꺼낸 두 별','Your two stars'):tripCopy('첫 이야기를 열 수 있어요','Unlock the first story'));
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-repeat-star]');
 if(!button)return;
 const d=state.dusts.find(d=>d.uid===Number(button.dataset.repeatStar));
 if(d)showStarGrowth(getDust(d.id),d);
});
function pairShelf(){
 const p=storagePair(state);
 if(!p)return '';
 const label=p.stage==='offer'?tripCopy('두 별 꺼내기','Bring out both stars'):p.stage==='taken'?tripCopy('합치기 확인','Review merge'):tripCopy('첫 이야기와 보관','First story and storage');
 return `<section class="nari-companion-card" data-card-stack data-card-surface="card" data-card-layout="related"><h3 data-card-part="title">${esc(pairTitle(p))}</h3><p data-card-part="description">${pairNames(p)}</p>${pairButton(p,'review',label,true)}</section>`;
}
function pairNames(p){
 return p.stars.map(d=>`${esc(dustName(d))} #${d.uid} · Lv.${level(d.xp)}`).join('<br>');
}
function pairChoices(p){
 const merged=p.stage==='merged',read=p.stars[0].readStories.includes(0);
 modal(esc(pairTitle(p)),`<div class="merge-confirm"><p>${pairNames(p)}</p><div class="merge-actions">
  ${merged?pairButton(p,'read',read?tripCopy('첫 이야기 다시 읽기','Reread first story'):tripCopy('첫 이야기 읽기','Read first story'),!read):''}
  ${pairButton(p,'rest',merged?tripCopy('다시 보관','Return to storage'):tripCopy('두 별 다시 보관','Store both stars'),!merged||read)}
  ${pairButton(p,'keep',merged?tripCopy('은하계에 두기','Keep in galaxy'):tripCopy('그대로 두기','Leave both in galaxy'))}
 </div></div>`);
 reopenPanel=()=>{const current=storagePair(state);if(pairKey(current)===pairKey(p))pairChoices(current);else close();};
}
document.addEventListener('click',async event=>{
 const button=event.target.closest('[data-pair-action]');
 if(!button||committing||saveConflict)return;
 const {pairAction:action,pairKey:key}=button.dataset,p=storagePair(state);
 const changed=()=>{close();render();toast(tripCopy('별과 빈자리를 다시 확인해 주세요.','Check the stars and free spaces again.'));};
 if(!p||pairKey(p)!==key)return changed();
 const [a,b]=p.stars;
 if(action==='show')return openStorage();
 if(action==='cancel')return pairChoices(p);
 if(action==='review'){
  if(p.stage==='merged')return pairChoices(p);
  if(p.stage==='taken')return previewMerge(a.uid,b.uid,p);
  const n=homeCount(state);
  return storyModal('pair-take',null,tripCopy('두 별을 꺼낼까요?','Bring out both stars?'),`<div class="merge-confirm"><p>${pairNames(p)}</p>
   <p>${tripCopy('은하계 배치','In galaxy')} ${n} → ${n+2} / ${roomCapacity(state)}<br>${tripCopy('합치기는 다음 화면에서 선택해요.','Choose whether to merge on the next screen.')}</p>
   <div class="merge-actions">${pairButton(p,'take',tripCopy('두 별 꺼내기','Bring out both stars'),true)}<button class="button secondary full" data-modal-back>${tripCopy('취소','Cancel')}</button></div></div>`);
 }
 if(action==='read'&&p.stage==='merged')return storyBook(a.uid,0,true);
 const before=state,next=pairChange(state,key,action);
 if(!next)return changed();
 state=next;
 if(!await saveReward(before))return;
 render();
 if(action==='take')return previewMerge(a.uid,b.uid,storagePair(state));
 if(action==='merge'){sounds.play('birth');return pairChoices(storagePair(state));}
 close();
 toast(action==='rest'?tripCopy('다시 보관했어요.','Returned to storage.'):tripCopy('은하계에 남겨 두었어요.','Kept in the galaxy.'));
});
function mergeMemory(star,role){
 const {greeting,met}=greetingMemory(state,star,tripCopy,displayCopy);
 return `<li><b>${role} #${star.uid}</b> ${esc(greeting)}${met?' · '+esc(met):''}</li>`;
}
// The two stars show their own greeting in turn, so the keeper is a face, not a number.
function greetBeforeMerge(root,stars){
 if(reduced.matches||!userPrefs.visualEffects)return;
 root.querySelectorAll('.merge-actor>.dust-art').forEach((art,i)=>{
  const duration=motionMs(getComputedStyle(art),'duration-extra-long2')*1.4;
  art.animate(greetingFrames(stars[i]),{id:'greeting',duration,delay:duration*(.35+i),easing:'ease-in-out'});
 });
}
function previewMerge(uid,otherUid,guided=null,origin=uid,keepMatch=false){
 const pair=firstSolaPair(state,uid);
 const onboarding=!guided&&pair?.includes(otherUid)&&uid!==otherUid;
 if(onboarding)[uid,otherUid]=pair;
 const d=state.dusts.find(d=>d.uid===uid),other=mergeCandidates(state,uid).find(x=>x.uid===otherUid);
 if(!other)return openMerge(origin,keepMatch);
 const canSwap=!onboarding&&!guided,t=tripCopy;
 const root=mergeTray(`<div class="sky-merge-row"><b>${mergeName(d)} → Lv.${mergeResultLevel(d,other)}</b>
 ${canSwap?`<button class="text-button" data-swap-merge>${t('남을 별 바꾸기','Switch keeper')}</button>`:''}</div>
 ${mergeZone(d,true)}
 <p>${onboarding?t('처음 만난 솔라가 빛방울로 자라고 첫 이야기가 열려요.','Your first Sola grows and unlocks the first story.'):
 (d.stored||other.stored)?t('두 별을 합치면 #'+uid+'의 별명과 인사, 두 별의 이야기와 골드가 남아요. 은하계에 있던 자리를 써요.', 'Merge with '+mergeName(other)+'. Keep #'+uid+'’s name and greeting, both stories and gold, and the galaxy position.'):
 t(mergeName(other)+'와 하나가 돼요. 읽은 이야기와 쌓인 골드는 모두 남고, 별명·자리·인사는 #'+uid+'의 것을 유지해요.',
 'Merge with '+mergeName(other)+'. Keep all read stories and gold, and the name, spot and greeting of #'+uid+'.')}</p>
 ${onboarding?'':`<ul class="merge-memory">${mergeMemory(d,t('남을 별','Keep'))}${mergeMemory(other,t('합쳐질 별','Join'))}</ul>`}
 <div class="sky-merge-row">
 ${guided?pairButton(guided,'cancel',t('취소','Cancel')):`<button class="button secondary action-large" data-back-merge>${canSwap?t('다시 고르기','Choose again'):t('취소','Cancel')}</button>`}
 <button class="button primary action-large" data-commit-merge disabled>${onboarding?t('솔라 키우기','Grow Sola'):t('#'+uid+'로 합치기','Merge into #'+uid)}</button></div>`,
 {uid,other:otherUid,origin,canSwap,guided,onboarding,keepMatch});
 stagePair(root,[d,other],x=>dustPortrait(x,journeyComplete(x),true),[t('남을 별','Keep'),t('합쳐질 별','Join')]);
 if(!onboarding)greetBeforeMerge(root,[d,other]);
 const confirm=root.querySelector('[data-commit-merge]');
 setTimeout(()=>{confirm.disabled=false},motionMs(getComputedStyle(confirm),"command-reflection"));
}
async function commitSkyMerge(session){
 if(committing||saveConflict||session.busy)return;
 const {uid,other,root,guided,onboarding}=session,t=tripCopy;
 if(guided&&pairKey(storagePair(state))!==pairKey(guided))return render();
 session.busy=true;
 const snapshot=structuredClone(state);
 const r=mergeDust(state,uid,other);
 if(!r.ok){render();return toast(r.message);}
 if(guided)state.storagePair={stage:'merged',id:r.dust.id,uids:[uid]};
 root.inert=true;
 for(const art of root.querySelectorAll('.merge-actor>.dust-art'))art.getAnimations().filter(a=>a.id==='greeting').forEach(a=>a.cancel());
 if(!await saveReward(snapshot)){render();return;}
 if(skyMerge!==session)return;
 if(isIOSApp)void import('./native-merge-haptics.mjs').then(({playMergeHaptic})=>playMergeHaptic()).catch(()=>{});
 sounds.play('birth');
 root.dataset.phase='playing';
 await playMerge(root,dustPortrait(r.dust,journeyComplete(r.dust),true),reduced.matches||!userPrefs.visualEffects);
 if(skyMerge!==session)return;
 const chapter=STORIES[r.dust.id][r.chapter];
 const rewards=[r.gold&&t('골드 +','Gold +')+r.gold,r.bonus&&t('합치기 반짝이 +','Merge sparkles +')+r.bonus,r.goldSparkles&&t('골드 보너스 반짝이 +','Gold bonus sparkles +')+r.goldSparkles].filter(Boolean);
 if(r.bonus&&r.goldSparkles)rewards.push(t('총 반짝이 +','Total sparkles +')+r.totalSparkles);
 const p=guided&&storagePair(state);
 const result=mergeTray(`<b role="status">${mergeName(r.dust)} · Lv.${level(r.dust.xp)}</b>
 <p>${t('새 이야기 · ','New story · ')}${esc(displayCopy(chapter.title))}</p>
 ${rewards.length?'<small>'+rewards.join(' · ')+'</small>':''}
 <div class="sky-merge-row">${p?pairButton(p,'rest',t('다시 보관','Store'))+pairButton(p,'keep',t('은하계에 두기','Keep here'))+pairButton(p,'read',t('첫 이야기','Read'),true):
 `<button class="button secondary action-large" data-dismiss-merge>${t('나중에','Later')}</button>
 <button class="button primary action-large" data-chapter="${uid}:${r.chapter}">${onboarding?t('첫 이야기 읽기','First story'):t('새 이야기 읽기','Read story')}</button>`}</div>`);
 const survivor=$('.care-mode .room-dust[data-dust="'+uid+'"] .dust-body');
 if(survivor&&survivor.getBoundingClientRect().bottom>result.firstElementChild.getBoundingClientRect().top)
  result.classList.add('result-above');
 guides.signal('merge',performance.now());
}

function copyAction(star, action, icon, label) {
 return `<button class="text-button copy-action" data-${action}="${star.uid}" title="${label}" aria-label="${esc(dustName(star))} · ${label}">${uiIcon(icon)}</button>`;
}
function starIdentity(star, headingId, showPersonality=false) {
 const rank=level(star.xp);
 const name=esc(dustName(star));
 const rarity=find(RARITIES,getDust(star.id).rarity).name;
 const status=star.stored?' · 보관 중':isAway(state,star.uid)?' · 모험 중':'';
 return `<div class="star-identity"><div class="compact-name"><h2 id="${headingId}" title="${name}">${name}</h2><b>${finalStar(state,star)?completionLabel():"Lv."+rank}</b></div><p class="star-meta">${finalStar(state,star)?inheritedLabel():growthName(rank)} · ${showPersonality?esc(displayCopy(personality(star.id).mood.name)):rarity}${status}</p></div>`;
}
function starHeaderActions(star, all) {
 const away=isAway(state,star.uid);
 const picker=all.length>1?`<div class="select-field record-copy-field"><select id="recordCopy" data-record-copy="${star.id}" aria-label="보유 별 선택">${all.map(v=>`<option value="${v.uid}" ${v.uid===star.uid?'selected':''}>#${v.uid} ${esc(dustName(v))} · ${finalStar(state,v)?inheritedLabel():'Lv.'+level(v.xp)}</option>`).join('')}</select></div>`:'';
 const locationAction=star.stored?copyAction(star,'take-out','home','은하계로 꺼내기'):away?copyAction(star,'copy','survey','탐험 확인'):copyAction(star,'store','storage','보관하기');
 return `<div class="star-header-tools">${picker}<div class="copy-row">${locationAction}</div></div>`;
}
function profileRow(iconName, label, title, action, tone='', art=''){
 return `<button type="button" data-card-part="action" class="star-link ${tone}" data-card-surface="card" ${action}>${art||uiIcon(iconName)}<span><small>${esc(label)}</small><strong>${esc(title)}</strong></span>${uiIcon('next')}</button>`;
}
function starStoryRow(star){
 const t=tripCopy,book=profileBook(star),letters=starLetters(star),recent=letters[0];
 const memories=personalRecords(sharedRecords(state,star)).flatMap(section=>section.entries);
 const dot=fresh=>fresh?`<span class="profile-new" role="img" aria-label="${t('새 기록','New entry')}">${albumDot}</span>`:'';
 const place=recent?displayCopy(find(QUESTS,recent.route).name):'';
 const stamp=recent?speciesPortrait(star.id,true):uiIcon('mail');
 const face=`<span class="letter-face"><small>${recent?'#'+postcardNumber(getDust(star.id),recent.route):''}</small><span class="postcard-stamp">${stamp}</span><b>${esc(place)}</b></span>`;
 const action=book.count?`data-shared-entry="${star.uid}|growth:${book.start}"`:`data-star-book-hint="${star.uid}"`;
 const count=book.count+' / '+book.rows.length,cards=letters.length+' / '+QUESTS.length,n=memories.length;
 return `<div class="star-library">
  <button type="button" data-card-surface="card" ${action} class="profile-book${book.count?'':' is-missing'}">
   <span class="profile-art">${bookCover(book,true)}</span><strong>${t('성장 이야기','Growth stories')}</strong><small>${t(count+'편',count)}</small>${dot(book.fresh)}
  </button>
  <button type="button" data-card-surface="card" data-star-letters="${star.uid}">
   <span class="profile-art"><span class="letter-stack" data-letters="${letters.length}">${face}</span></span><strong>${t('엽서','Postcards')}</strong><small>${t(cards+'장',cards)}</small>${dot(letters.some(p=>p.unread))}
  </button>
 </div>
 <button type="button" class="star-link profile-memories" data-card-surface="card" data-shared-story="${star.uid}">${uiIcon('journal')}<strong>${t('함께 쓴 이야기','Our stories')}</strong><small>${dot(memories.some(e=>!e.read))}<span class="profile-memory-count">${memoryCount(n)}</span></small>${uiIcon('next')}</button>`;
}
function memoryCount(n){
 return tripCopy('추억 '+n+'편',n===1?'1 memory':n+' memories');
}
function growthAction(d,star){
 const rank=star?level(star.xp):completedSpecies(state,d.id)?6:0;
 const candidates=star?mergeCandidates(state,star.uid):[];
 const next=rank<5?displayCopy(growthName(rank+1)):'Lv.6';
 const browse=tripCopy('성장·조합 보기','View growth & recipe');
 const growing=rank>0&&rank<6;
 const label=growing?tripCopy('다음 성장','Next growth'):tripCopy('성장 모습','Growth stages');
 const browseRow=profileRow('recipe',label,growing?next:browse,'data-star-growth','star-growth-link');
 if(!candidates.length)return browseRow;
 return profileRow('merge',tripCopy('함께 자랄 별이 있어요','A matching star is ready'),tripCopy('합치기','Merge stars'),`data-open-merge="${star.uid}"`,'star-growth-link')+`<button class="text-button detail-link" data-star-growth>${browse}</button>`;
}
function starStages(d,rank,mark=true){
 return STAGES.map((name,i)=>{
  const reached=rank>=i+1,current=mark&&Math.min(rank,5)===i+1;
  return `<div class="${current?'current':reached?'':'unseen'}" ${current?'aria-current="step"':''}>${dustArt(d.id,stage(i*2),reached?'':'silhouette',i+1)}<span>${name}</span><small>Lv.${i+1}${i===4?'+':''}</small></div>`;
 }).join('');
}
function starMaterials(d){
 return materialNeeds(state,d.id).map(n=>{
  const names={group:GROUPS,rarity:RARITIES,essence:ESSENCES};
  const count=n.have+' / '+n.need;
  const status=n.missing?tripCopy(n.missing+'개 부족',n.missing+' more needed'):'';
  return `<div>${icon(n.id)}<b>${esc(displayCopy(find(names[n.key],n.id).name))}</b><span>${count}</span>${status?`<small class="material-short">${status}</small>`:''}</div>`;
 }).join('');
}
function recipeActionLabel(d,ready=tripCopy('한 마리 더 만나기','Meet one more')){
 return materialNeeds(state,d.id).some(n=>n.missing)
  ?tripCopy('부족한 재료 보기','View missing materials')
  :ready;
}
// 도감은 종을 소개하고, 내가 키우는 별은 보관함에서 고른다.
function speciesPage(id){
 const d=getDust(id),owned=copies(id),complete=completedSpecies(state,id),name=displayCopy(d.name);
 const rank=complete?6:Math.max(1,...owned.map(v=>level(v.xp)));
 const meta=[d.dexNo,displayCopy(find(GROUPS,d.group).name),displayCopy(find(RARITIES,d.rarity).name),complete?completionLabel():''].filter(Boolean).join(' · ');
 const recipe=complete?'':`<section><header><h3>발견한 조합법</h3><small>${tripCopy('보유 / 필요','Owned / needed')}</small></header><div class="star-materials">${starMaterials(d)}</div><button class="text-button detail-link" data-recipe="${id}">${recipeActionLabel(d)}</button></section>`;
 const companion=owned.find(v=>remainingCompanion(state,v));
 const care=companion?`<p class="help-text">${esc(companionHint(companion))}</p>`:'';
 const chosen=state.collectionBook.target===id?`<p class="goal-note">${uiIcon('pin')}${tripCopy('나리에게 먼저 안내받는 별이에요.','Nari guides you to this star first.')}<button class="text-button" data-clear-target="${id}">${tripCopy('목표 해제','Clear goal')}</button></p>`:'';
 const book=rank>=2?`<button class="text-button detail-link" data-volume="star-${id}">${uiIcon('story')}${tripCopy('이야기 읽기','Read stories')}</button>`:'';
 const mine=owned.length?`<button class="button primary full action-large" data-species-stars="${id}">${tripCopy('내 '+esc(name)+' 보기 · '+owned.length+'마리','See my '+esc(name)+' · '+owned.length)}</button>`:'';
 storyModal('species:'+id,()=>speciesPage(id),esc(name),`<div class="star-growth-body species-page"><div class="species-intro">${speciesPortrait(id)}<p class="species-meta" data-card-part="meta">${meta}</p><p>${esc(displayCopy(d.story))}</p></div>${chosen}${care}<section><h3>${tripCopy('자라는 모습','Growth stages')}</h3><div class="star-stages">${starStages(d,rank,false)}</div></section>${book}${recipe}${profileArchiveRow(id)}${departedButtons(id)}${mine}</div>`,()=>$('.modal-card').classList.add('star-growth-dialog','species-dialog'));
}
function showStarGrowth(d,star){
 const rank=star?level(star.xp):completedSpecies(state,d.id)?6:0;
 const next=rank<5?displayCopy(growthName(rank+1)):'Lv.6';
 let heading=tripCopy('성장 모습','Growth stages'),hint='';
 if(rank>0&&rank<6){
  heading=tripCopy('다음 성장 · ','Next growth · ')+next;
  const other=copies(d.id).find(v=>v.uid!==star.uid&&v.xp<10);
  if(remainingCompanion(state,star))hint=companionHint(star);
  else if(star.stored)hint=tripCopy('은하계로 꺼낸 뒤 같은 별과 합칠 수 있어요.','Bring this star home to merge it with a matching star.');
  else if(isAway(state,star.uid))hint=tripCopy('탐험에서 돌아오면 다시 함께 자랄 수 있어요.','This star can grow again when it returns.');
  else if(mergeCandidates(state,star.uid).length)hint=tripCopy('함께 자랄 별이 있어요.','A matching star is ready.');
  else if(other)hint=tripCopy('같은 별 두 마리가 은하계에 함께 있어야 해요.','Both matching stars need to be home.');
  else hint=tripCopy('같은 별 두 마리를 합치면 자라요.','Merge two matching stars to grow.');
 }
 storyModal('star-growth',()=>showStarGrowth(d,star),tripCopy('성장·조합','Growth & recipe'),`<div class="star-growth-body"><div class="growth-owner">${esc(star?dustName(star):d.name)} ${rank?`<small>Lv.${rank}</small>`:''}</div><section><h3>${esc(heading)}</h3>${hint?`<p>${esc(hint)}</p>`:''}<div class="star-stages">${starStages(d,rank)}</div></section><section><header><h3>발견한 조합법</h3><small>${tripCopy('보유 / 필요','Owned / needed')}</small></header><div class="star-materials">${starMaterials(d)}</div>${completedRecipeBook()}</section>${completedSpecies(state,d.id)?archiveButton(d.id):`<button class="button primary full action-large" data-recipe="${d.id}">${uiIcon('recipe')} ${recipeActionLabel(d)}</button>`}</div>`,()=>$('.modal-card').classList.add('star-growth-dialog'));
}
function greetingRow(star){
 const [ko,en]=GREETINGS[greetingOf(star)],first=firstVisitor(state,star);
 const words=`<span><small>${tripCopy('내 인사','My greeting')}</small><strong>${tripCopy(ko,en)}</strong></span>`;
 // Reduced motion has nothing to replay, so the row only names the greeting.
 const row=reduced.matches||!userPrefs.visualEffects?`<div class="star-link">${uiIcon('heart')}${words}</div>`:
  `<button type="button" class="star-link" data-card-part="action" data-star-greet aria-label="${tripCopy('내 인사 · '+ko+' · 다시 보기','My greeting · '+en+' · Replay')}">${uiIcon('heart')}${words}${uiIcon('reload')}</button>`;
 const met=first?`<p class="star-met-by"><small>${tripCopy('처음 반겨 준 별','First to say hello')}</small><strong translate="no">${esc(visitorName(first,tripCopy,displayCopy))}</strong></p>`:'';
 return `<div class="star-greeting-group" data-card-surface="group">${row}${met}</div>`;
}
function replayGreeting(star){
 const art=$('#modal .shared-book-profile .dust-art');
 if(!art||art.closest('.live-emotion'))return;
 art.getAnimations().filter(a=>a.id==='greeting').forEach(a=>a.cancel());
 art.scrollIntoView({block:'nearest'});
 art.animate(greetingFrames(star),{id:'greeting',duration:motionMs(getComputedStyle(art),'duration-extra-long2')*1.4,easing:'ease-in-out'});
}
function giftProfile(star,resident){
 const status=giftStatus(state,star.uid),history=state.starGifts?.individuals?.[star.uid];
 const action=resident?`<button class="button secondary full" data-star-gift="${star.uid}" ${status.done?'disabled':''}>${tripCopy(status.done?'오늘 선물했어요':'선물하기',status.done?'Gift given today':'Give a gift')}</button>`:'';
 const notes=[];
 if(history?.firstAt!=null)notes.push(tripCopy('첫 선물을 간직하고 있어요.','Keeps the memory of the first gift.'));
 if(status.known){
  const material=destinations[preferredMaterial(star.id)].material;
  notes.push(tripCopy('좋아하는 재료','Favorite material')+' · '+displayCopy(material));
 }
 return action+(notes.length?`<p class="help-text">${esc(notes.join(' · '))}</p>`:'');
}
function openStarGift(uid){
 const star=state.dusts.find(x=>x.uid===uid),status=giftStatus(state,uid);if(!star||!status.eligible||status.done)return;
 const j=journal(state),name=esc(star.nickname||displayCopy(getDust(star.id).name));
 const title=tripCopy(name+'에게 선물하기','Give '+name+' a gift');
 const fav=status.known?preferredMaterial(star.id):-1,place=destinations[fav];
 const empty=j.stock.every(n=>n<1);
 const suggest=place&&!j.stock[fav]&&!j.trip&&!pendingReturns(state);
 const canPlan=suggest&&roomResidents(state).some(p=>canSendTo(p,place));
 const route=suggest
  ?canPlan
   ?`<button type="button" class="button secondary full" data-trip-plan="${fav}">${esc(displayCopy(place.name))} · ${tripCopy('탐험 준비','Plan expedition')}</button>`
   :`<p class="help-text">${esc(displayCopy(place.name))} · ${destinationCondition(place)}</p>`:'';
 const choices=destinations.map((d,i)=>{
  const stock=j.stock[i];
  const favorite=status.known&&preferredMaterial(star.id)===i;
  return `<label class="gift-choice"><input type="radio" name="gift" value="${i}" ${stock<1?'disabled':''}>
   ${icon(d.materialArt)}<span>${esc(displayCopy(d.material))}${favorite?' · '+tripCopy('좋아해요','Favorite'):''}</span>
   <small>${tripCopy(stock+'개',stock+' owned')}</small></label>`;
 }).join('');
 storyModal('star-gift',()=>openStarGift(uid),title,`<form id="giftForm" class="star-gift-form">
  ${empty?'':`<p>${tripCopy('하루 한 번, 탐험 재료 1개를 건넬 수 있어요.','Give one expedition material per day.')}</p>
  <div role="radiogroup" aria-label="${tripCopy('선물할 재료','Gift material')}" data-card-surface="group">${choices}</div>`}
  ${empty?`<p class="help-text">${tripCopy('선물할 재료가 없어요. 탐험이나 작은 상점에서 모을 수 있어요.','No gift materials yet. Collect them on expeditions or in the little shop.')}</p>${place?`<p>${tripCopy('좋아하는 재료 · ','Favorite material · ')}${esc(displayCopy(place.material))}</p>`:''}`:''}
  ${route}
  ${empty?(canPlan?'':`<button type="button" class="button secondary full" data-open-adventure>${tripCopy('탐험 수첩 열기','Open expedition journal')}</button>`):
  `<p id="giftWarning" class="help-text" role="status">${tripCopy('선물할 재료를 골라 주세요.','Choose a material to give.')}</p>
  <button id="giftConfirm" class="button primary full action-large" type="submit" aria-describedby="giftWarning" disabled>${tripCopy('재료 1개 선물하기','Give 1 material')}</button>`}

 </form>`,()=>{
  if(empty)return;
  const form=$('#giftForm'),confirm=$('#giftConfirm'),warning=$('#giftWarning');
  form.onchange=()=>{const v=form.querySelector(':checked');if(!v)return;const i=Number(v.value);confirm.disabled=false;warning.textContent=reserveWarning(state,i,1)?tripCopy('선물 후 '+(j.stock[i]-1)+'개 남아요. '+destinations[i].furniture+' 제작에는 3개가 필요해요.','After gifting: '+(j.stock[i]-1)+' left. '+displayCopy(destinations[i].furniture)+' needs 3 to craft.'):tripCopy('선물 후 '+(j.stock[i]-1)+'개 남아요.',(j.stock[i]-1)+' left after gifting.');};
  form.onsubmit=async e=>{e.preventDefault();const choice=form.querySelector(':checked');if(!choice||confirm.disabled)return;confirm.disabled=true;const snapshot=structuredClone(state),result=giveStarGift(state,uid,Number(choice.value));if(!result.ok){confirm.disabled=false;return;}if(!await save(true)){state=snapshot;confirm.disabled=false;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));return;}guides.signal('gift',performance.now());render();detail(star.id,uid);
   const host=$('#modal .pet-portrait'),quote=$('#modal .star-quote');const pair=giftVoices[star.id];const en=giftVoicesEn[star.id][result.preferred?1:0];
   if(quote)quote.textContent='“'+tripCopy(pair[result.preferred?1:0],en)+'”';
   playLiveMotion(host,star,'gift',null,reduced.matches||!userPrefs.visualEffects,result.preferred);
   if(result.discovered)toast(tripCopy('좋아하는 재료를 발견했어요!','Discovered a favorite material!'));
  };
 });
}
// 목표를 정하거나 풀어도 보던 창과 테마 노트에 그대로 머문다.
function changeGoal(button,target){
 const id=target||button.dataset.clearTarget,card=button.closest('.theme-card')?.id,inDialog=!!button.closest('#modal');
 setCollectionTarget(state,target);save();
 if(page==='collection')render();
 if(inDialog){
  if(knownDust(state,id))speciesPage(id);else detail(id);
  $('#modal :is(.detail-collect-target,.species-page) :is([data-recipe],[data-collect-target],[data-species-stars])')?.focus({preventScroll:true});
 }else if(card)document.querySelector('#'+card+' .theme-prize :is([data-recipe],[data-collect-target])')?.focus({preventScroll:true});
}
function collectionClue(d){
 const id=d.id,t=tripCopy,chosen=state.collectionBook.target===id;
 const label=chosen?recipeActionLabel(d,t('재료 채우기','Fill in materials')):'';
 return `<div class="detail-collect-target">
  ${chosen?`<div class="goal-note">${uiIcon('pin')}${t('내 수집 목표','My goal')}<button class="text-button" data-clear-target="${id}">${t('목표 해제','Clear goal')}</button></div>
   <div><small>${t('보유 / 필요','Owned / needed')}</small><div class="star-materials">${starMaterials(d)}</div></div>
   <button class="button primary full action-large" data-recipe="${id}">${label}</button>`:
   `${clueNote(recipeHint(id),'조합 단서')}
   <p>${t('목표로 정하면 나리가 필요한 재료를 알려줘요.','Set a goal and Nari will show you what you need.')}</p>
   <button class="button primary full action-large" data-collect-target="${id}">${uiIcon('pin')}${t('목표 설정','Set goal')}</button>`}
  <button class="text-button detail-link" id="detailMix">${t('직접 재료 고르기','Choose materials myself')}</button>
 </div>`;
}
function detail(id,uid=null){
 const d=getDust(id),found=knownDust(state,id),all=copies(id);
 const star=all.find(v=>v.uid===uid)||all.find(v=>v.uid===state.selectedUid)||all[0];
 const resident=roomResidents(state).find(v=>v.uid===star?.uid);
 const bond=star&&currentDailyBond(star),growthText=bond?bondCopy(bond):displayCopy(d.quote);
 const reaction=resident&&growthPortraitReaction(id,level(star.xp),()=>bondCopy(bond));
 const portrait=star?dustPortrait(star,journeyComplete(star)):dustArt(id,completedSpecies(state,id)?2:found?0:2,found?'':'silhouette',completedSpecies(state,id)?6:found?1:5);
 const hero=resident?`<div class="detail-pet"><button type="button" class="pet-portrait" data-emotion-uid="${star.uid}" data-personality="${reaction?.motion||''}" data-bond-stage="${bond.stage}" aria-describedby="petRewardHint" aria-label="${esc(dustName(star))} 쓰다듬기"><span class="pet-pose"><span class="dust-lift">${portrait}</span></span></button><span class="portrait-status" role="status"></span><strong class="star-quote" ${bond.speech?'data-star-speech':''}>${esc(bond.speech?'“'+growthText+'”':growthText)}</strong><small id="petRewardHint" class="pet-reward-hint help-text">별을 살살 문질러 주세요 ${rewardAmount(uiIcon('sparkle'),'반짝이',petSparkles(state,star),'sparkle')}</small><small class="star-earned" role="status"></small></div>`:`<div class="star-still">${portrait}${found?`<strong ${!bond||bond.speech?'data-star-speech':''}>${esc(!bond||bond.speech?'“'+growthText+'”':growthText)}</strong>`:''}</div>`;
 const p=personality(id);
 const favoriteLabel=tripCopy('좋아하는 설치물','Favorite furniture')+' · '+displayCopy(p.favorite.name);
 const favorite=`<button type="button" data-card-part="action" class="star-link" data-card-surface="row" data-star-favorite aria-label="${esc(favoriteLabel)}">${furnitureArt(p.favorite.id)}<span class="favorite-caption"><small>${tripCopy('좋아하는 설치물','Favorite furniture')}</small><strong>${esc(p.favorite.name)}</strong></span>${uiIcon('next')}</button>`;
 const favAction=resident?(state.decorations.includes(p.favorite.id)?favoritePlacementLabel(star,p.favorite.id):state.ownedFurniture.includes(p.favorite.id)?'보관한 설치물 보기':tripCopy('획득 조건 보기','View requirements')):'';
 const story=found&&star?starStoryRow(star):'';
 const favoriteSection=`<div class="star-favorite-group${favAction?' has-inline-action':''}" data-card-surface="group">${favorite}${favAction?`<button class="text-button detail-link favorite-inline-action" data-card-part="action" data-cozy-place="${star.uid}">${favAction}</button>`:''}</div>`;
 const companion=remainingCompanion(state,star);
 const companionInfo=companion?`<p class="help-text" data-care-progress>${esc(companionHint(star))}</p>`:'';
 const gift=star&&level(star.xp)>=3?giftProfile(star,resident):'';
 const profile=found?`${story}${gift}${star?observationEntry(star):profileArchiveRow(id)}${completedSpecies(state,id)?departedButtons(id):''}${companionInfo}${favoriteSection}${growthAction(d,star)}`:collectionClue(d);
 // The copy picker swaps stars of one species in place, so the species identifies the page.
 storyModal('star-detail:'+id,null,star?esc(dustName(star)):found?d.name:'No.'+d.dexNo+' · '+tripCopy('미발견','Undiscovered'),`<div class="star-profile-body">${hero}${found&&!star?`<p class="profile-bio">${esc(displayCopy(d.story))}</p>`:''}${profile}</div>`,()=>{
  $('.modal-card').classList.add('star-detail','star-profile-dialog');
  if(star){
   $('#modalTitle').parentElement.outerHTML=starIdentity(star,'modalTitle',true);
   if(level(star.xp)>=5)$('#modal .star-identity').insertAdjacentHTML('afterend',`<button class="text-button detail-rename" data-rename="${star.uid}" aria-label="별명 수정">${uiIcon('edit')}</button>`);
   $('#modal .close').insertAdjacentHTML('beforebegin',starHeaderActions(star,all));
  }
  if(resident){
   const portraitButton=$('#modal .pet-portrait'),quote=$('#modal .star-quote'),earned=$('#modal .star-earned');
   portraitButton.addEventListener('pointerdown',()=>{earned.textContent=''});
   bindPortraitPet(portraitButton,star.uid,async()=>{
    const current=state.dusts.find(d=>d.uid===star.uid);
    if(!current)return;
    const oldRank=level(current.xp);
    const result=await petDetail(current),amount=result?.amount;
    if(!portraitButton.isConnected)return;
    if(result&&$('#petRewardHint'))$('#petRewardHint').innerHTML=tripCopy('별을 살살 문질러 주세요 ','Gently pet your star ')+rewardAmount(uiIcon('sparkle'),'반짝이',petSparkles(state,current),'sparkle');
    if(result?.grew){
     $('#modal [data-care-progress]').textContent=companionHint(current);
     if(level(current.xp)!==oldRank){
      // Rebuild the profile only on a new level so all newly unlocked actions appear.
      detail(id,star.uid);
      return;
     }
    }
    if(result&&$('#modal .profile-memories')){
     const count=personalRecords(sharedRecords(state,current)).reduce((sum,s)=>sum+s.entries.length,0);
     $('#modal .profile-memory-count').textContent=memoryCount(count);
    }
    const voice=currentDailyBond(current),hello=result?.firstHello;
    const response=!hello&&result&&spoken.line(current,tripCopy('네 손길이 포근해.','Your touch feels warm.'));
    const words=hello?letterFor(id).back:response||bondCopy(voice);
    if(!quote.hasAttribute('data-pet-line')||hello){
     quote.toggleAttribute('data-star-speech',!!hello||!!response||voice.speech);
     quote.textContent=hello||response||voice.speech?'“'+words+'”':words;
    }
    if(response){
     quote.dataset.petLine=words;
     setTimeout(()=>{
      if(!quote.isConnected||quote.dataset.petLine!==words)return;
      delete quote.dataset.petLine;
      if(quote.textContent!=='“'+words+'”')return;
      quote.toggleAttribute('data-star-speech',voice.speech);
      quote.textContent=voice.speech?'“'+bondCopy(voice)+'”':bondCopy(voice);
     },motionMs(getComputedStyle(quote),'toast-read-time'))
    }
    earned.innerHTML=amount?uiIcon('sparkle')+tripCopy('반짝이 +','Sparkles +')+amount:'';
   },reaction);
  }
  const growth=$('[data-star-growth]'),favorite=$('[data-star-favorite]');
  if(growth)growth.onclick=()=>showStarGrowth(d,star);
  if(favorite)favorite.onclick=()=>storyModal('star-favorite',null,esc(p.favorite.name),preferenceDetails(d,star,resident),()=>$('.modal-card').classList.add('star-preference-dialog'));
  if($('#detailMix'))$('#detailMix').onclick=()=>openMix(emptyMix());
 });
 reopenPanel=()=>detail(id,star?.uid);
}

let nextGoalDeadline=0;
function goalDeadline(now){
 const koreaOffset=9*3600000,day=86400000;
 const midnight=(Math.floor((now+koreaOffset)/day)+1)*day-koreaOffset;
 const ends=state.adventures.map(q=>q.end).concat(state.starTrips?.trip?.end);
 return Math.min(midnight,...ends.filter(end=>end>now));
}
function tick(finish=true){
 if(skyMerge)return;
 const nariOpen=!!$('#modal:not(.hidden) .quest-guide-dialog');
 if(!nariOpen)updateGoldUI();
 if(!finish||Date.now()>=nextGoalDeadline)updateGoalUI();
 updateAdventureUI();
 const skyPanel=$('#modal:not(.hidden) .sky-calendar');
 if(skyPanel && skyPanel.dataset.today!==today()){
  if(calendarDay===skyPanel.dataset.today)calendarDay=today();
  openTrips('sky');
 }

 const trip=state.starTrips?.trip,clock=$('#tripClock');
 if(trip){const seconds=Math.max(0,Math.ceil(((trip.end??0)-Date.now())/1000));
 const door=$('#adventureDoorStatus');if(door&&!pendingReturns(state))door.textContent=seconds?trip.arrival?tripCopy('긴 탐험 · ','Exploring · ')+fieldTime(seconds):'탐험 중 · '+seconds+'초':'돌아온 별 맞이하기';
 if(clock){if(seconds){clock.textContent=trip.arrival?tripCopy(fieldTime(seconds)+' 뒤 돌아와요','Returns in '+fieldTime(seconds)):seconds+'초 뒤 돌아와요';clock.previousElementSibling.value=clock.previousElementSibling.max-seconds;}else openTrips('discover');}}
 if(finish&&!document.hidden){
  tickLife();maybeShowReturnBook();
  if(page==='shop'&&!state.fairyOwned)updateShopMoa();
  if(page==='room'&&!placementMode&&!roomDrag&&$('#modal').classList.contains('hidden'))updateFairies(document,guides,performance.now(),!reduced.matches&&userPrefs.visualEffects);
 }
 if(state.tempo&&state.pending){
  for(const el of document.querySelectorAll('#glowTrigger small,#mixStatus span')){
   const text=birthTime();
   if(el.textContent!==text){
    el.textContent=text;
    if(el.parentElement.id==='glowTrigger'){
     el.parentElement.setAttribute('aria-label',text);
     el.parentElement.title=text;
    }
   }
  }
 }
 if(!finish||page==='explore'||!state.pending)return;
 const snapshot=state.tempo&&Date.now()>=state.pending.end&&(hasHomeSpace(state)||hasStorageSpace(state))?structuredClone(state):null;
 const firstDiscovery=!knownDust(state,state.pending.id);
 const result=finishMix(state);
 if(!result)return;
 if(snapshot){
  saveReward(snapshot).then(saved=>{
   if(!saved)return;
   sounds.play('birth');
   welcomeNewStar(result.dust,firstDiscovery);
   if(firstDiscovery)guides.signal('discovery',performance.now());
  });
  return;
 }
 sounds.play('birth');
 const writing=save();
 welcomeNewStar(result.dust,firstDiscovery);
 writing.then(saved=>{
  if(saved&&firstDiscovery)guides.signal('discovery',performance.now());
 });
}
function welcomeNewStar(dust,first){
 if(first)freshSpecies.add(dust.id);
 // A pending birth can finish while the player is doing something else.
 if(!mixDialogOpen&&(page!=='room'||!$('#modal.hidden')||placementMode||roomDrag||dustPopupUid!==null)){
  render();
  const arrival=first?tripCopy('첫 발견','First discovery')+' · No.'+getDust(dust.id).dexNo+' '+displayCopy(dustName(dust)):dustName(dust);
  toast(arrival+' · '+(dust.stored?tripCopy('보관함','Storage'):tripCopy('은하계','Galaxy')));
  return;
 }
 go('room');
 const field=$('.room-playfield');
 if(!field)return;
 const story=nextGoal(state).id==='story';
 const matches=!first&&!story&&!dust.stored?mergeCandidates(state,dust.uid):[];
 finishVisit=startWelcome({
  state,field,dust,first,story,storage:$('nav [data-page="storage"]'),
  quiet:reduced.matches||!userPrefs.visualEffects,
  portrait:d=>characterArt(d,journeyComplete(d)),t:tripCopy,display:displayCopy,
  onMet:visitor=>{if(rememberWelcome(dust,visitor))save();},
  onEnd:()=>{finishVisit=null;},
  onStored:showStoredNewborn,
  onMeet:uid=>detail(dust.id,uid),
  // From a welcome, keep the existing companion by default, even after reselecting.
  onMerge:matches.length?()=>{
   if(matches.length===1)previewMerge(matches[0].uid,dust.uid,null,dust.uid,true);
   else openMerge(dust.uid,true);
  }:null,
  onNext:()=>{
   const goal=nextGoal(state);
   if(story&&goal.id==='story'){
    if(goal.action==='story')return followGoal();
    const starterPair=goal.action==='duplicate'&&state.dusts.length===2&&!dust.stored&&goal.uid===firstSola(state)?.uid;
    return prepareFirstStory(starterPair?goal.uid:dust.uid);
   }
   if(dust.stored)showStoredNewborn(dust.uid);
  }
 });
}

function guide(){settingsPage(tripCopy('자세한 게임 설명','Detailed game guide'),`<div class="guide-list"><p><b>${uiIcon('merge')}별 합치기</b>같은 종류의 별을 길게 눌러 다른 친구 위에 놓으면 합쳐져요.<br>빛나는 테두리와 ‘놓으면 레벨업’ 표시를 확인하세요. 겹쳐 놓은 대상의 별명·자리를 유지해요.<br>별을 선택한 뒤 ‘별 합치기’에서 함께할 친구와 결과를 확인해요.<br>${tripCopy('쓰다듬으면 반짝이를 받아요. 한 종류의 마지막 관측을 완료하면, 곁에 남은 같은 종류의 일반 별은 쓰다듬기와 탐험으로도 자라요.','Pet stars to gather sparkles. After completing a species’ final observation, its other ordinary stars also grow through petting and expeditions.')}</p><p><b>${uiIcon('heart')}별의 취향과 작은 부탁</b>좋아하는 설치물 가까이에 놓으면 특별한 반응을 보여요.<br>설치물을 Lv.3까지 키우고 곁에 두면 작은 추억이 열려요.<br>${tripCopy('부탁은 한국 시간으로 매일 바뀌어요. 들어준 뒤 나리의 ‘받을 보상’에서 반짝이를 받으세요.','Wishes change daily at midnight in Korea. Claim your sparkles in Nari’s rewards after helping a star.')}</p><p><b>${uiIcon('journal')}생활 수첩</b>랜덤 탐험을 다녀온 별이 가끔 엽서를 보내요.<br>${tripCopy('받은 엽서는 모은 별의 ‘엽서’에서 다시 볼 수 있어요.','Find your postcards in Collection → Postcards.')}<br>친구들을 가까이 두면 첫 만남도 기록돼요.<br>접속하지 않은 동안의 기록은 배치와 취향으로 엮은 작은 이야기예요.</p><p><b>${uiIcon('move')}별과 설치물 옮기기</b>몸이나 설치물을 잠깐(약 0.7초) 가만히 누른 뒤 테두리가 나타나면 끌어 주세요.<br>원하는 곳에 놓으면 위치가 저장돼요.<br>가만히 누르다 손을 떼면 이동은 취소돼요.<br>‘배치하기’에서는 기다리지 않고 끌 수 있어요.<br>키보드는 선택 후 Alt + 방향키로 옮길 수 있어요.</p><p><b>${uiIcon('gold')}별이 모아주는 골드</b>별마다 기본 20~46초에 한 번 골드가 준비돼요.<br>머리 위 골드를 눌러 받아요.<br>상점에서 요정 모아를 데려오면 은하계에 찾아와요.<br>은하계의 모아를 누르거나 상점에서 한 번에 받을 수 있어요.<br>${state.tempo?tripCopy('별마다 30분 동안 완성된 골드를 모아요. 한 주기가 더 길면 한 번까지 쌓여요.','Each star stores 30 minutes of complete cycles, or one cycle if it takes longer.'):'접속 중이든 쉬는 중이든, 별마다 최대 30분의 완성된 생산분을 보관해요.'}<br>가득 차면 생산이 멈추고, 받아야 다시 모여요.<br>${state.tempo?longProductionHelp():'보관함·모험 중에는 생산이 멈추며 이미 모인 골드는 유지돼요.'}<br>자세한 수치는 ‘성장과 골드 안내’에서 확인할 수 있어요.</p><p><b>${uiIcon('planet')}은하계와 설치물</b>${tripCopy('은하계를 넓히면 별이 머물 자리가 두 곳 늘어요. 모든 확장은 골드 또는 반짝이 중 하나를 골라 써요.','Each expansion adds two spaces for stars. Choose either gold or sparkles at every level.')}<br>${tripCopy('상점의 은하계 확장 메뉴에서 다음 레벨과 이야기 보상을 확인해요.','See the next level and story rewards under galaxy expansion in the shop.')}<br>${tripCopy('임무와 제작 설치물은 빈 설치물 자리에 놓여요. 자리가 가득 차면 보관함으로 가요. 별 자리는 따로 세요.','Quest and crafted furniture fills free furniture slots, then goes to storage. Star spaces are separate.')}<br>설치물은 Lv.10까지 자라고 단계마다 이야기가 열려요.<br>넣어둔 설치물은 효과가 멈추고 다시 무료로 놓을 수 있어요.<br>작은 상점에서 소행성 암석 조각은 골드로, 감람석 결정과 달 현무암은 반짝이로 사요.</p><p><b>${uiIcon('sparkle')}반짝이 쓰기</b>쓰다듬어서 모은 반짝이는 재료 구매, 은하계 확장, 요정 구매에 써요.</p><p><b>${uiIcon('story')}레벨마다 열리는 이야기</b>같은 종류 두 마리를 합치면 더 높은 쪽보다 한 레벨 올라요.<br>Lv.2부터 Lv.6까지 한 편씩, 총 5편을 읽을 수 있어요.</p><p><b>${uiIcon('storage')}잠시 보관하기</b>별 상세에서 ‘보관하기’를 누르세요.<br>하단 ‘보관함’에서 꺼내면 레벨과 이야기가 이어져요.</p><p><b>${uiIcon('heart')}살짝 쓰다듬기</b>별 상세에서 별을 문지르면 반짝이를 받아요. 별을 끌면 위치를 옮겨요.</p><p><b>${uiIcon('more')}새로운 별 만나기</b>은하계의 빛을 누르면 그 자리에서 태어나요.<br>둘레의 작은 빛에 재료를 놓으면 그 재료에 맞는 별이 랜덤으로 태어나요. 희귀 재료는 정수와 함께 놓아요. 세 가지를 모두 맞추면 정해진 별을 만나요.<br>같은 별이 와도 각각 따로 자라요.</p><p><b>${uiIcon('flag')}작은 모험</b>루미를 누르거나 별을 루미에게 끌어놓으면 탐험 수첩이 열려요.<br>‘랜덤 탐험’을 고른 뒤 ‘탐험 보내기’를 눌러요. 목적지를 직접 골랐다면 ‘탐험 시작’을 눌러요.<br>루미를 다시 누르면 모험 소식과 돌아온 선물을 확인해요.<br>떠난 별은 귀환 예정 시각부터 골드를 다시 모아요. 돌보기와 보관은 보상을 받은 뒤에 열려요.<br>창을 닫아도 모험은 계속되고 보상은 한 번만 받을 수 있어요.</p></div><button class="button primary full" id="guideDone">별 보러 가기</button>`,()=>{$('.modal-card').classList.add('settings-dialog','settings-detail-dialog');$('#guideDone').onclick=close;})}
function settingsSwitch(id,label,description,checked){
 return `<label class="setting-switch"><span><span id="${id}Label">${label}</span>${description?`<small data-card-part="meta" id="${id}Description">${description}</small>`:''}</span><span class="switch-control"><input id="${id}" type="checkbox" role="switch" aria-labelledby="${id}Label" ${description?`aria-describedby="${id}Description"`:''} ${checked?'checked':''}><span class="switch-track" aria-hidden="true"></span></span></label>`;
}
function settingsPage(title,html,after){
 storyModal('settings:'+title,null,title,html,after);
}
function settingsRowContent(iconName,label,endIcon=''){
 return `<span>${uiIcon(iconName)}</span><b data-card-part="title">${label}</b>${endIcon?`<i>${uiIcon(endIcon)}</i>`:''}`;
}
function settingsAction(iconName,label,attributes,endIcon=''){
 return `<button type="button" class="record-help action-list-row" data-card-part="action" ${attributes}>${settingsRowContent(iconName,label,endIcon)}</button>`;
}
function goldRules(){
 return tripCopy('항법 비콘은 생산 시간을 줄여요. 포드와 시계의 비율은 더하고 소수점은 다음 수령까지 모아요. 이미 생산한 골드는 바뀌지 않아요. 수신기를 설치하고 별이 생산하는 동안 은하계 전체에 5분마다 수신기 레벨만큼 반짝이가 쌓여요. 최대 30분까지 모아 골드와 함께 받아요.','The beacon shortens production time. Pod and clock bonuses add up, and fractions carry over. Earned gold stays fixed. While stars produce with the receiver placed, the galaxy earns its level in sparkles every 5 minutes. Collect up to 30 minutes with gold.');
}
function openFurnitureEffects(){
 const rows=FURNITURE.map(f=>[f.name,...[1,10].map(level=>
  furnitureEffect({...state,ownedFurniture:[f.id],furnitureLevels:{[f.id]:level}},f.id)
 )]);
 rows.push(...destinations.map(d=>[d.furniture,tripCopy('해당 목적지 골드 +0','Matching destination gold +0'),tripCopy('해당 목적지 골드 +9','Matching destination gold +9')]));
 settingsPage(tripCopy('설치물 효과와 중첩 규칙','Furniture effects and how they combine'),`<div class="player-options furniture-effects-guide" data-card-surface="group">
  <p data-card-part="description">은하계에 놓은 설치물의 효과는 함께 적용돼요. 보관한 설치물은 다시 놓으면 효과가 돌아와요.</p>
  ${economyTable(['설치물','Lv.1','Lv.10'],rows)}
  <p data-card-part="description">${tripCopy('귀가의 별모빌 · 배치 중 첫 귀환 엽서 1회 (강화 없음)','Homecoming Star Mobile · One first homecoming letter while displayed (no upgrades)')}</p>
  <p data-card-part="description">${goldRules()}</p>
  <p data-card-part="description">${tripCopy('첫 교감 보너스는 별마다 한국 시간 자정에 초기화돼요. 이후에도 쓰다듬을 때마다 반짝이 1개를 받아요.','First-pet bonuses reset per star at midnight in Korea. Each later pet still gives one sparkle.')}</p>
  <p data-card-part="description">${tripCopy('오늘 첫 골드 수령과 첫 시간제 탐험 귀환은 한국 시간 0시에 초기화돼요. 첫 수령 당시 설치 중이어야 보너스를 받아요.','The first gold claim and first timed expedition return reset at midnight in Korea. The respective furniture must be displayed when you claim the first reward.')}</p>
  <p data-card-part="description">${tripCopy('합치기·골드 수령·귀환의 반짝이 효과는 조건이 맞으면 함께 더해져요. 제작 설치물은 해당 목적지에만 적용되고, 장식은 효과를 바꾸지 않아요.','Merge, gold claim and return sparkle bonuses add together when eligible. Crafted furniture only affects its matching destination; ornaments do not change rewards.')}</p>
 </div>`,()=>{
  $('.modal-card').classList.add('settings-dialog','settings-detail-dialog');
 });
}
function openSoundSettings(){
 settingsPage('소리와 화면 효과',`<div class="player-options sound-settings" data-card-surface="group">
  ${settingsSwitch('soundEnabled','효과음 켜기','음악 없이 작은 반응 소리만 나요.',userPrefs.sound)}
  <label for="soundVolume">효과음 음량 <b id="volumeValue">${userPrefs.volume}%</b></label>
  <input id="soundVolume" type="range" min="0" max="100" step="1" value="${userPrefs.volume}">
  <button data-card-part="action" class="button secondary" id="testSound">${uiIcon('volume','action-glyph')}소리 들어보기</button>
  ${settingsSwitch('reduceMotion','움직임 줄이기','기기에서 줄이도록 설정한 경우에도 적용돼요.',userPrefs.motionReduced)}
  ${settingsSwitch('visualEffects','반짝이 장식 효과','꺼도 획득량과 선택 표시는 유지돼요.',userPrefs.visualEffects)}
  <p id="optionsStatus" role="status">설정은 ${saveLocation}에 저장돼요.</p>
</div>`,()=>{
  $('.modal-card').classList.add('settings-dialog','settings-detail-dialog');
  $('#soundEnabled').onchange=e=>{userPrefs.sound=e.target.checked;persistPreferences();if(userPrefs.sound)sounds.play('test');};
  $('#soundVolume').oninput=e=>{userPrefs.volume=Number(e.target.value);$('#volumeValue').textContent=userPrefs.volume+'%';persistPreferences();};
  $('#testSound').onclick=()=>{if(!userPrefs.sound||userPrefs.volume===0)return toast('효과음을 켜고 음량을 올려 주세요.');if(!sounds.play('test'))toast('이 브라우저에서는 소리를 재생할 수 없어요.');};
  $('#reduceMotion').onchange=e=>{userPrefs.motionReduced=e.target.checked;persistPreferences();applyPreferences();render();};
  $('#visualEffects').onchange=e=>{userPrefs.visualEffects=e.target.checked;persistPreferences();applyPreferences();};
 });
}
function openGameGuide(){
 const welcomeGuideLabel=()=>'게임 사용법 · 처음 안내';
 settingsPage(tripCopy('게임 안내','Game guide'),`<div class="settings-actions action-list" data-card-surface="group">
  ${settingsAction('heart',welcomeGuideLabel(),'data-quick-start','next')}
  ${settingsAction('help','자세한 게임 설명','id="guide"','next')}
  ${settingsAction('gold','성장과 골드 안내','data-economy','next')}
  ${settingsAction('collection',tripCopy('설치물 효과와 중첩 규칙','Furniture effects and how they combine'),'id="furnitureEffectsSettings"','next')}
 </div>`,()=>{
  $('.modal-card').classList.add('settings-dialog');
  $('#furnitureEffectsSettings').onclick=openFurnitureEffects;
 });
}
function settings(){
 const privacyUrl = isNativeApp ? 'https://crazyjamy.github.io/dustgame/privacy.html' : './privacy.html';
 modal('작은 기록과 설정',`
 ${saveBlocked?'<p class="save-error">'+(migrationBackupFailed?'업데이트 전 백업을 저장하지 못해 자동 저장을 멈췄어요. 원본을 내보내고 저장 공간을 확인한 뒤 새로고침해 주세요.':'기존 기록을 읽지 못해 덮어쓰기를 멈췄어요. 원본을 먼저 내보내 주세요.')+'</p>':''}
 <div class="settings-actions action-list" data-card-surface="group">
  ${settingsAction('planet','은하계 성장 지도','data-open-rooms','next')}
  ${settingsAction('reload','게임 새로고침','data-refresh-game')}
  ${settingsAction('help',tripCopy('게임 안내','Game guide'),'id="gameGuide"','next')}
 </div>
 <div class="settings-actions action-list" data-card-surface="group">
  ${settingsAction('volume','소리와 화면 효과','id="soundSettings"','next')}
 </div>
 <div class="language-setting player-options" data-card-surface="group">
  <label for="gameLanguage" class="record-help settings-field-label">${settingsRowContent('globe','언어 · Language')}</label>
  <div class="select-field"><select id="gameLanguage"><option value="ko" lang="ko" translate="no">한국어</option><option value="en" lang="en">English</option></select></div>
 </div>
 <span id="languageStatus" role="status"></span>
 <div class="settings-actions action-list" data-card-surface="group">
  ${settingsAction('detail','라이선스와 출처','id="licenses"','next')}
  <a id="privacyPolicy" class="record-help action-list-row" data-card-part="action" href="${privacyUrl}?lang=${userPrefs.language}">${settingsRowContent('detail','개인정보 처리방침','arrow')}</a>
 </div>
 <section class="settings-actions settings-records action-list" data-card-surface="group" aria-labelledby="settingsRecordsTitle">
  <h3 data-section-title id="settingsRecordsTitle">나의 별 기록</h3>
  <p data-card-part="description">내보내기에는 성장·수집·설치물·엽서·별명과 설정이 포함돼요.<br>불러오기·초기화 전 기록은 최근 한 개만 복구용으로 보관해요.</p>
  ${settingsAction('download','기록 내보내기','id="export"')}
  ${settingsAction('upload','기록 불러오기','id="importLabel"')}
  <input id="import" type="file" accept=".json,application/json" hidden>
  ${unifiedDev&&readLocal(KEY+':before-unify')?settingsAction('download',tripCopy('통합 전 기록 내보내기','Export pre-update save'),'id="exportBeforeUnify"'):''}
  ${unifiedDev&&readLocal(KEY+':E')?settingsAction('reload',tripCopy('이전 E 기록 확인','Review previous E save'),'id="previousDevSave"','next'):''}
  ${readLocal(BACKUP_KEY)?settingsAction('reload','이전 기록 복구','id="restoreBackup"','next'):''}
  ${!previewEnabled&&readLocal(MIGRATION_BACKUP_KEY)?'<p>'+'업데이트 전 기록은 별도로 한 번 보관했어요. 현재 기록은 기록 내보내기로 보관해 주세요.'+'</p>':''}
  ${!previewEnabled&&readLocal(MIGRATION_BACKUP_KEY)?settingsAction('download','업데이트 전 원본 기록 내보내기','id="exportMigrationBackup"'):''}
  ${damagedRaw?settingsAction('download','읽지 못한 원본 내보내기','id="exportOriginal"'):''}
  ${settingsAction('sparkle','새로운 은하계에서 시작','id="reset"','next')}
  ${practiceAllowed?settingsAction('story',sceneMenuTitle(),'id="openPracticeMode"','next'):""}
 </section>
 <small class="release-version">게임 버전 ${APP_VERSION}</small>`,()=>{
 $('.modal-card').classList.add('settings-dialog');
 const body=$('.settings-dialog .modal-body');
 body.addEventListener('click',event=>{
  event.target.closest('button')?.focus({preventScroll:true});
 },true);
 if($('#openPracticeMode'))$('#openPracticeMode').onclick=openSceneMenu;
 $('#soundSettings').onclick=openSoundSettings;
 $('#gameGuide').onclick=openGameGuide;
 $('#licenses').onclick=()=>showLicenses(settingsPage,userPrefs.language);
 const languageSelect = $('#gameLanguage');
 languageSelect.value = userPrefs.language;
 languageSelect.onchange = () => {
   userPrefs.language = languageSelect.value;
   $('#privacyPolicy').href=privacyUrl+'?lang='+userPrefs.language;
   const saved = persistPreferences();
   applyLanguage(userPrefs.language);
   render();
   $('#languageStatus').textContent = saved ? '' : userPrefs.language === 'en' ? 'Could not save. Language applies to this session only.' : '언어를 저장하지 못해 이번 접속에만 적용돼요.';
 };
 $('#export').onclick=()=>downloadText(damagedRaw||encodeSave(state,userPrefs),'my-little-dusts.json',true);
 $('#import').onchange=e=>{
  const file=e.target.files[0];
  e.target.value='';
  previewImportFile(file,body);
 };
 $('#importLabel').onclick=()=>$('#import').click();
 if($('#exportBeforeUnify'))$('#exportBeforeUnify').onclick=()=>downloadText(readLocal(KEY+':before-unify'),'before-dev-update.json');
 if($('#previousDevSave'))$('#previousDevSave').onclick=()=>previewImportText(readLocal(KEY+':E'),tripCopy('이전 E 기록 확인','Review previous E save'));
 if($('#restoreBackup'))$('#restoreBackup').onclick=()=>previewImportText(readLocal(BACKUP_KEY),'이전 기록 복구');
 if($('#exportMigrationBackup'))$('#exportMigrationBackup').onclick=()=>downloadText(readLocal(MIGRATION_BACKUP_KEY),'before-farewell-update.json');
 if($('#exportOriginal'))$('#exportOriginal').onclick=()=>downloadText(damagedRaw,'original-dust-record.json');
 $('#reset').onclick=()=>settingsPage('새로운 은하계로 갈까요?',`<p>현재 성장·수집 기록을 초기화해요.<br>현재 기록은 복구용으로 한 개 보관해요. 내보내기도 먼저 할 수 있어요.</p><button class="button secondary full" id="exportBeforeReset">${uiIcon('download','action-glyph')}먼저 기록 내보내기</button><button class="button primary full" id="confirmReset">새로 시작하기</button><button class="button secondary full" id="cancelReset">취소</button>`,()=>{$('#exportBeforeReset').onclick=()=>downloadText(damagedRaw||encodeSave(state,userPrefs),'my-little-dusts.json');$('#confirmReset').onclick=async()=>{const next=migrateSky(freshGame(),false);try{if(!await replaceProgress(next,userPrefs))return;}catch{return toast('저장 공간을 확인해 주세요. 현재 기록은 유지했어요.');}state=next;saveBlocked=false;damagedRaw=null;migrationBackupFailed=false;offlineReturn=false;save();close();go('room');quickStart();};$('#cancelReset').onclick=stepBack;});
 });}

document.addEventListener('change', event => {
 const field = event.target;
 if(field.id==='galaxyMapRange'){
  galaxyMapStart=Number(field.value);
  field.closest('.map-records').innerHTML=galaxyEpisodes(galaxyMapStart,true);
  $('#galaxyMapRange').focus({preventScroll:true});
  return;
 }
});
function leaveAlbum(){
 shelfSearching=false;shelfQuery='';
 if($('#albumRecords'))releaseBackStep();
}
function changeAlbumKind(kind){
 collectionTab=kind;
 render();syncBackStep();
 $('#collection-tab-stories')?.focus();
}
$('#main').addEventListener('click',event=>{
 const filter=event.target.closest?.('.selection-filters .filter-choice');
 if(!filter || filter.getAttribute('aria-pressed')==='true')return;

 const results=document.getElementById(filter.getAttribute('aria-controls'));
 if(!results)return;
 if(filter.dataset.skyShelf){
  skyShelf=filter.dataset.skyShelf;
  results.innerHTML=skyShelfContent();
 }else{
  furnitureFilter=filter.dataset.furnitureFilter;
  results.innerHTML=renderFurnitureFilterResults();
 }
 enterSections(results);
 for(const button of filter.parentElement.querySelectorAll('.filter-choice')){
  button.setAttribute('aria-pressed',String(button===filter));
 }
 sounds.unlock();
});
document.addEventListener('click',async e=>{if(Date.now()<suppressRoomClickUntil)return;const b=e.target.closest('button');if(!b||b.disabled)return;sounds.unlock();if(b.hasAttribute('data-close-modal'))close();else if(b.hasAttribute('data-modal-back'))stepBack();else if(b.hasAttribute('data-refresh-game'))refreshGame();else if(b.hasAttribute('data-journal-sparkle'))claimJournalGifts(b);else if(b.id==='denseDirectory')openDenseDirectory();else if(b.dataset.dailySparkle)claimRoomPickup(b,e,()=>earnDailySparkle(b,e));else if(b.dataset.roomChapter)readFromStoryRow(b,()=>roomChapter(Number(b.dataset.roomChapter)));else if(b.dataset.roomReward){const fromGrowth=!!b.closest('#roomList'),fromToday=!!b.closest('#goalPanel');const before=structuredClone(state);const r=claimRoomChapter(state,Number(b.dataset.roomReward));if(r.ok){if(!await saveReward(before,'nari'))return;guides.signal('mission',performance.now());render();if(fromGrowth)refreshRooms();else if(fromToday)updateGoalUI();else roomChapter(Number(b.dataset.roomReward));celebrateQuest(ornamentArt(r.chapter.level),tripCopy('은하계 이야기 완료','Galaxy story complete'),displayCopy(r.chapter.reward),tripCopy('장식을 은하계에 놓았어요','Decoration placed in your galaxy'),0,'chapter');}}else if(b.hasAttribute('data-room-decor')){equipRoomDecor(state,Number(b.dataset.roomDecor));save();render();refreshRooms(b.dataset.decorLevel);}else if(b.hasAttribute('data-room-guest'))openRoomGuest();else if(b.dataset.openMerge)openMerge(Number(b.dataset.openMerge));else if(b.hasAttribute('data-open-survey'))openSurvey();else if(b.hasAttribute('data-desk-start'))beginDesk();else if(b.hasAttribute('data-desk-legacy-return'))returnDesk(true);else if(b.hasAttribute('data-desk-resume')&&state.deskRun)go('explore');else if(b.hasAttribute('data-desk-pause'))pauseDesk();else if(b.hasAttribute('data-quick-start'))quickStart({replay:true});else if(b.hasAttribute('data-open-theme')){collectionTab='themes';go('collection');const focus=document.getElementById('theme-card-'+b.dataset.openTheme)||$('#collection-tab-themes');focus?.focus();focus?.scrollIntoView({block:'nearest'});}else if(b.dataset.collectTarget){changeGoal(b,b.dataset.collectTarget);}else if(b.hasAttribute('data-clear-target')){changeGoal(b,null);}else if(b.dataset.claimTheme){const before=structuredClone(state);const r=claimTheme(state,b.dataset.claimTheme);if(r.ok){if(!await saveReward(before,'nari'))return;guides.signal('mission',performance.now(),'theme');render();celebrateQuest(themeArt(r.theme.id),tripCopy('테마 완성','Theme complete'),displayCopy(r.theme.reward),tripCopy('은하계에 놓았어요','Placed in your galaxy'),0,'theme');}}else if(b.dataset.themeDecor){toggleThemeDecor(state,b.dataset.themeDecor);save();render();}else if(b.dataset.rename)nicknameDialog(Number(b.dataset.rename));else if(b.dataset.cozyPlace)placeFavorite(Number(b.dataset.cozyPlace));else if(b.hasAttribute('data-memory-grow'))openMemoryGrowth();else if(b.hasAttribute('data-room-memory'))openRoomMemory();else if(b.dataset.memoryChapter){readFromStoryRow(b,()=>openRoomMemory(Number(b.dataset.memoryChapter)-1));}else if(b.hasAttribute('data-homecoming-letter'))openHomecomingLetter();else if(b.hasAttribute('data-memory-info'))toast(tripCopy('귀가의 별모빌 · 작은 쉼터의 기억 복원 보상이에요.','Homecoming Star Mobile · A reward for restoring the memories of the little shelter.'),'story');else if(b.hasAttribute('data-memory-decor')){toggleMemoryDecor(state);save();render();if(b.hasAttribute('data-shelf-mobile'))document.querySelector('[data-shelf-mobile]')?.focus({preventScroll:true});else openRoomMemory();}else if(b.hasAttribute('data-economy'))economyBook();else if(b.hasAttribute('data-quest-guide'))openQuestGuide(b.dataset.questGuide);else if(b.hasAttribute('data-guide-pet'))sparkleTask().run();else if(b.hasAttribute('data-next-goal'))followGoal();else if(b.hasAttribute('data-dismiss-offline')){offlineReturn=false;updateGoalUI();}else if(b.id==='togglePlacementStars'){togglePlacementStarVisibility();}else if(b.id==='togglePlacement'){cancelRoomInteraction();placementMode=!placementMode;render();}else if(b.dataset.collectionTab){leaveAlbum();collectionTab=b.dataset.collectionTab;render();if(collectionTab==='dust')revealLatestSpecies();document.getElementById('collection-tab-'+collectionTab)?.focus({preventScroll:true});}else if(b.hasAttribute('data-life-book'))lifeBook();else if(b.hasAttribute('data-postcards'))postcardBook(b.dataset.postcards==='stories'?'stories':undefined);else if(b.dataset.postcard)openPostcard(b.dataset.postcard);else if(b.hasAttribute('data-fold-goals')){
 const deck=b.closest('.nari-deck[open]');
 if(!deck)return;
 deck.open=false;
 deck.querySelector('summary').focus({preventScroll:true});
}else if(b.dataset.nariUpgrade||b.dataset.nariPlace){
 openNariShelf(b.dataset.nariUpgrade||b.dataset.nariPlace,!!b.dataset.nariUpgrade);
}else if(b.dataset.claimWish){const before=structuredClone(state);const r=claimWish(state,Number(b.dataset.claimWish));if(r.ok){if(!await saveReward(before,'nari'))return;guides.signal('mission',performance.now(),'wish');const place=wishClaims().indexOf(b);refreshDailyWishes(Number(b.dataset.claimWish));toast(tripCopy(`반짝이 ${r.amount}개를 받았어요.`,`Collected ${r.amount} sparkles.`),'sparkle');uncoverClaim(place);}else{updateGoalUI();toast(r.message);}}else if(b.dataset.placeWish)placeForWish(Number(b.dataset.placeWish),Number(b.dataset.wishDay));else if(b.hasAttribute('data-open-rooms')){openRooms();}else if(b.dataset.roomStory)readFromStoryRow(b,()=>roomStory(Number(b.dataset.roomStory)-1));else if(b.dataset.claimFurniture)receiveFurniture(b.dataset.claimFurniture);else if(b.dataset.upgradeFurniture){const snapshot=structuredClone(state),r=upgradeFurniture(state,b.dataset.upgradeFurniture);if(!r.ok)return toast(r.message);if(!await save(true)){state=snapshot;return toast(tripCopy('저장하지 못했어요.','Could not save.'));}refreshFurnitureUpgrade(b);
 if(!snapshot.roomMemory.unlocked.includes(2)&&state.roomMemory.unlocked.includes(2)){
  celebrateQuest(furnitureArt(b.dataset.upgradeFurniture,r.level),tripCopy('강화 완료','Upgrade complete'),displayCopy(FURNITURE.find(f=>f.id===b.dataset.upgradeFurniture).name)+' Lv.'+r.level,tripCopy('쉼터의 기억 조각을 열었어요','Shelter memory piece unlocked'));
 }else toast('Lv.'+r.level+' · 설치물의 새 이야기가 열렸어요.');}else if(b.dataset.furnitureStory){furnitureBook(b.dataset.furnitureStory.split(':')[0]);}else if(b.dataset.furnitureIndex){const [id,index]=b.dataset.furnitureIndex.split(':');furnitureBook(id,Number(index));}else if(b.dataset.furnitureChapter){const [id,index]=b.dataset.furnitureChapter.split(':');readFurnitureChapter(id,Number(index));}else if(b.id==='buyFairy'){const before=structuredClone(state);const r=buyFairy(state);if(!r.ok)return toast(r.message);if(!await saveReward(before))return;render();toast('요정 모아가 은하계에 찾아왔어요. 모아를 눌러 골드를 모두 받아요.');}else if(b.id==='fairyCollect')earnGold(null,b,e);else if(b.dataset.collectGold)claimRoomPickup(b,e,()=>earnGold(Number(b.dataset.collectGold),b,e));else if(b.dataset.storageTab){storageTab=b.dataset.storageTab;storageSpecies=null;if(page==='storage'&&!b.closest('#modal'))render();else go('storage');document.getElementById('storage-tab-'+storageTab)?.focus({preventScroll:true});}else if(b.dataset.shopTab){shopTab=b.dataset.shopTab;render();document.getElementById('shop-tab-'+shopTab)?.focus({preventScroll:true});}else if(b.hasAttribute('data-shop-materials')){shopTab='materials';go('shop')}else if(b.hasAttribute('data-upgrade-room')){const snapshot=structuredClone(state),r=upgradeRoom(state,b.dataset.upgradeRoom,Number(b.dataset.targetLevel));if(!r.ok)return toast(r.message);if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요.','Could not save.'));return;}render();refreshRooms();if(!showExpansionResult(currentRoom(snapshot)))toast('Lv.'+state.roomLevel+' · '+currentRoom(state).name+tripCopy(' · 새로운 은하계 이야기가 열렸어요.',' · New galaxy story unlocked.'))}else if(b.dataset.furniture){const snapshot=structuredClone(state);const r=toggleFurniture(state,b.dataset.furniture);if(!r.ok)return r.reason==='full'?fullFurnitureNotice():toast(r.message);if(!await save(true)){state=snapshot;return toast(tripCopy('저장하지 못했어요.','Could not save.'));}render();followShelfMove('[data-furniture="'+b.dataset.furniture+'"]');toast(r.placed?'설치물을 놓았어요. 효과가 적용돼요.':tripCopy('설치물을 보관했어요.','Furniture stored.'),'check')}else if(b.dataset.buyMaterial){const [key,id]=b.dataset.buyMaterial.split(':');const before=structuredClone(state);const r=buyMaterial(state,key,id);if(!r.ok)return toast(r.message);if(!await saveReward(before))return;render();toast('조합 재료 1개를 받았어요.','recipe')}else if(b.hasAttribute('data-open-storage'))openStorage();else if(b.dataset.store)archiveDust(Number(b.dataset.store));else if(b.dataset.takeOut)bringBack(Number(b.dataset.takeOut));else if(b.dataset.finalConfirm)confirmObservation(Number(b.dataset.finalConfirm));else if(b.dataset.farewellConfirm)confirmFarewell(Number(b.dataset.farewellConfirm));else if(b.dataset.inviteStar)confirmInvite(Number(b.dataset.inviteStar));else if(b.hasAttribute('data-invite-catalog'))openInviteCatalog();else if(b.dataset.choiceStore)choiceStore(Number(b.dataset.choiceStore));else if(b.dataset.companionMemory){const [id,uid]=b.dataset.companionMemory.split(':');openCompanionArchive(id,Number(uid));}else if(b.dataset.finalArchive)openFinalArchive(b.dataset.finalArchive);else if(b.dataset.nariObserve)openPrologue(Number(b.dataset.nariObserve));else if(b.dataset.nariObserved)collectPrologue(Number(b.dataset.nariObserved));else if(b.dataset.finalObservation)openFinalObservation(Number(b.dataset.finalObservation));else if(b.dataset.sharedStory)sharedStoryBook(Number(b.dataset.sharedStory));else if(b.dataset.sharedEntry){const [uid,key]=b.dataset.sharedEntry.split('|');readFromStoryRow(b,()=>sharedStoryEntry(Number(uid),key));}else if(b.dataset.recordClue)followRecordClue(Number(b.dataset.recordClue));else if(b.dataset.afterword){const [uid,kind]=b.dataset.afterword.split(':');readFromStoryRow(b,()=>afterwordBook(Number(uid),kind||'favorite'));}else if(b.dataset.afterwordRoom)returnFromAfterword(Number(b.dataset.afterwordRoom));else if(b.dataset.storyFriend)placeStoryFriend(Number(b.dataset.storyFriend));else if(b.dataset.storyRoute)openStoryRoute(Number(b.dataset.storyRoute));else if(b.dataset.story)storyBook(Number(b.dataset.story));else if(b.dataset.storyList)storyList(Number(b.dataset.storyList));else if(b.dataset.chapter){const [uid,index]=b.dataset.chapter.split(':').map(Number);storyBook(uid,index)}else if(b.dataset.page){const changed=page!==b.dataset.page;/* 확장·모아·골드 안내에서 온 이동은 그 카드가 있는 탭을 연다. 아래 메뉴는 마지막 탭을 기억한다. */if(b.dataset.page==='shop'&&!b.closest('.navigation'))shopTab='furniture';go(b.dataset.page,!!b.closest('.navigation'));if(changed&&b.closest('.navigation'))animateNavigation(b);}else if(b.dataset.dust){if(e.detail>1||Date.now()<suppressDustClickUntil)return;focusRoomDust(Number(b.dataset.dust),true,true)}else if(b.dataset.findInstallation)findFavoriteInstallation(b.dataset.findInstallation);else if(b.dataset.detail)detail(b.dataset.detail,Number(b.dataset.detailUid)||null);else if(b.dataset.copy){const d=state.dusts.find(x=>x.uid===Number(b.dataset.copy));if(d&&isAway(state,d.uid)){if(state.deskRun?.uid===d.uid)openSurvey();else openAdventures();return;}if(d?.stored)bringBack(d.uid);else if(d){state.selectedUid=d.uid;viewZone(state,starZone(d));save();close();go('room')}}else if(b.id==='recipeToggle'){mixJournal=!mixJournal;refreshMix('recipeToggle');$('.modal-body').scrollTo({top:0});}else if(b.dataset.recipe){const d=getDust(b.dataset.recipe);if(mixDialogOpen){selection=recipeOf(d);mixJournal=false;refreshMix('recipeToggle');}else prepareRecipe(d);}else if(b.dataset.mixGoal){const d=getDust(b.dataset.mixGoal);selection=sameRecipe(d,selection)?emptyMix():recipeOf(d);refreshMix('mixGoal');if(page==='room')render();}else if(b.dataset.pick){const key=b.dataset.pick;selection[key]=selection[key]===b.dataset.value?'':b.dataset.value;refreshMix(b.id);if(page==='room')render();}else if(b.id==='clearMix'){selection=emptyMix();refreshMix('pick-daily');if(page==='room')render();}else if(b.id==='placeMix')showGlow();else if(b.dataset.birthSlot){openMix();$('#modal .mix-choice[data-pick="'+b.dataset.birthSlot+'"]')?.focus();}else if(b.id==='glowTrigger')birthHere();else if(b.hasAttribute('data-open-adventure')||b.id==='adventureDoor')openAdventures();else if(b.dataset.claimQuest)receiveAdventure(Number(b.dataset.claimQuest));else if(b.id==='settings')settings();else if(b.id==='guide')guide()});
$('#home').onclick=e=>{e.preventDefault();go('room')};document.addEventListener('keydown',e=>{if(saveConflict)return;if(e.key==='Tab'&&!$('#bookList')&&!$('#modal').classList.contains('hidden')){const nodes=[...$('#modal').querySelectorAll('.modal-card,button,input,select,summary,a[href]')].filter(n=>!n.disabled&&n.getClientRects().length&&(n.type!=='radio'||n.checked));if(toastClose.tabIndex===0)nodes.push(toastClose);const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){last?.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===last){first?.focus();e.preventDefault()}}});document.addEventListener('visibilitychange',()=>{if(saveConflict||committing)return;if(document.hidden)save();else{offlineReturn=Date.now()-state.life.lastSeen>=60000;if(offlineReturn)guides.signal('welcome',performance.now());resumeLife(state);save();render();tick();}});applyPreferences();render();save();if(saveBlocked)recoveryNotice();else if(!previewEnabled&&!userPrefs.introSeen)quickStart({trackFirstEntry:!state.importedCats&&!state.dusts.some(dust=>dust.readStories.length)});else welcomeSpeech();setInterval(()=>{if(!saveConflict&&!committing)tick()},300);setInterval(()=>{if(!saveConflict&&!document.hidden)save()},15000);


function roomDecor(){return `<div class="room-decor" aria-label="놓아둔 설치물">${tripDecor()}${state.decorations.filter(id=>propZone(state,id)===currentZone(state)).map(id=>{const p=screenProp(id,toPlanetScreen(state.roomPositions.furniture[id]||DEFAULT_DECOR[id]));return `<button type="button" class="decor decor-${id} ${selected()&&personality(selected().id).favorite.id===id?'favorite-decor':''}" data-room-item="furniture" data-room-id="${id}" role="button" tabindex="0" aria-label="${FURNITURE.find(f=>f.id===id).name} · ${placementMode?"위치 이동":"이야기 읽기"}" style="left:${p.x}%;top:${p.y}%;right:auto;bottom:auto;translate:-50% -50%">${furnitureArt(id,furnitureLevel(state,id))}</button>`;}).join('')}</div>`;}
function goldBubble(d,amount){
 return `<button type="button" class="gold-bubble" data-collect-gold="${d.uid}" aria-label="${esc(dustName(d))} 골드 ${amount} 받기">${collectibleGoldArt()}</button>`;
}
function selectedIncome(){
 return `<span class="compact-income" role="img"><strong id="selectedGoldTimer">${uiIcon('gold')}${uiIcon('clock')}<span id="goldTimerValue"></span></strong></span>`;
}
function updateGoldUI(reposition=false){
 const slots=document.querySelectorAll('[data-gold-slot]');
 const fairy=$('#fairyCollect'),timer=$('#selectedGoldTimer');
 const shared=$('.care-mode #dailySparkleDrops');
 if(!slots.length&&!fairy&&!timer&&!shared)return;
 const now=Date.now(), ready=new Map();
 for(const d of state.dusts){
  const production=goldProduction(state,d,now);
  if(!production.paused&&production.amount>0)ready.set(d.uid,production.amount);
 }
 let seatOrigin;
 if(shared){
  // Selecting a star changes the dock geometry. Paint only the final layout.
  if(reposition)seatOrigin=placeRoomPickups(ready);
  else syncRoomPickups(shared,ready);
 }
 else slots.forEach(el=>{
  const uid=Number(el.dataset.goldSlot);
  const amount=ready.get(uid), bubble=el.querySelector('.gold-bubble');
  if(amount===undefined){bubble?.remove();return;}
  const d=state.dusts.find(x=>x.uid===uid);
  if(!bubble){
   el.insertAdjacentHTML('afterbegin',goldBubble(d,amount));
  }else{
   const label=`${dustName(d)} 골드 ${amount} 받기`;
   if(bubble.getAttribute('aria-label')!==label)bubble.setAttribute('aria-label',label);
  }
 });

 if(fairy){
  const sum=[...ready.values()].reduce((total,amount)=>total+amount,0);
  const label=ready.size?`${sum} 골드 모두 받기`:'골드가 모이는 중';
  const badge=ready.size?'◉':'',accessible='요정 모아 · '+label;
  if(fairy.dataset.badge!==badge)fairy.dataset.badge=badge;
  if(fairy.title!==label)fairy.title=label;
  if(fairy.disabled!==!ready.size)fairy.disabled=!ready.size;
  if(fairy.getAttribute('aria-label')!==accessible)fairy.setAttribute('aria-label',accessible);
  const status=$('#fairyStatus');if(status&&status.textContent!==label)status.textContent=label;
 }
 const d=timer&&selected();
 if(d&&timer){
  const p=goldProduction(state,d,now);
  const seconds=Math.ceil(p.remaining/1000);
  timer.classList.toggle('gold-ready',Boolean(p.amount));
  const value=$('#goldTimerValue'),label=p.amount?String(p.amount):seconds+'초';
  if(value.textContent!==label)value.textContent=label;
  const income=timer.closest('.compact-income'),accessible=p.amount?`${p.amount} 골드 받기 가능`:`${seconds}초 뒤 골드`;
  if(income.getAttribute('aria-label')!==accessible)income.setAttribute('aria-label',accessible);
 }
 return seatOrigin;
}
// Leave the accessible amount and actual pickup targets in place. Only the
// decorative icon animations yield to the next action.
function settleRoomRewards(field){
 const layer=field.querySelector('#dailySparkleDrops');
 // getAnimations() forces a style update for the whole room during selection.
 for(const animation of dropAnimations.get(layer)??[])animation.cancel();
 dropAnimations.delete(layer);
 for(const [token,animation] of roomFlights){
  animation.cancel();
  token.remove();
 }
 roomFlights.clear();
}
function showCurrencyGain(source,rewards,event){
 const from=source?.getBoundingClientRect();
 if(!from?.width||!from.height)return false;

 const x=event?.detail?event.clientX:from.left+from.width/2;
 const y=event?.detail?event.clientY:from.top+from.height/2;
 const gain=document.createElement('span');
 gain.className='currency-gain';
 gain.setAttribute('role','status');
 gain.style.left=x+'px';
 gain.style.top=y+'px';
 // Keep the receipt clear of Moa's face. Coins still fly from the tap.
 if(source.id==='fairyCollect'){
  gain.style.left=(from.left-8)+'px';
  gain.style.top=(from.top+from.height/2)+'px';
  gain.style.translate='-100% -50%';
 }
 for(const [kind,amount] of rewards){
  const number=document.createElement('b');
  number.className='currency-'+kind;
  number.setAttribute('aria-label',`${kind==='gold'?'골드':'반짝이'} ${amount} 획득`);
  number.textContent='+'+amount.toLocaleString(userPrefs.language);
  gain.append(number);
 }
 document.body.append(gain);
 const timing=getComputedStyle(gain);
 setTimeout(()=>gain.remove(),motionMs(timing,'currency-gain-fade')+motionMs(timing,'duration-short1'));
 const field=source.closest('.room-playfield');
 if(field){
  settleRoomRewards(field);
  if(field.classList.contains('touch-focus'))return true;
 }
 for(const [kind] of rewards)flyCurrency(source,kind,x,y);
 return true;
}
function flyCurrency(source,kind,x,y){
 const wallet=$(kind==='gold'?'.gold-wallet':'.sparkle-wallet');
 const target=wallet?.querySelector('svg')||wallet;
 if(!target||typeof source.animate!=='function'||
    document.documentElement.matches('.reduce-motion, .simple-effects')||
    matchMedia('(prefers-reduced-motion: reduce)').matches)return;

 const to=target.getBoundingClientRect();
 if(!to.width||!to.height)return;

 const dx=to.left+to.width/2-x,dy=to.top+to.height/2-y;
 const token=document.createElement('span');
 token.className='currency-flight currency-flight-'+kind;
 token.setAttribute('aria-hidden','true');
 token.style.left=x+'px';
 token.style.top=y+'px';
 const isDrop=source.matches('.daily-sparkle');
 token.innerHTML=kind==='gold'?icon('coin'):(isDrop&&source.querySelector('svg')?.outerHTML)||uiIcon('sparkle');
 document.body.append(token);

 const timing=getComputedStyle(token);
 const flight=token.animate([
   {transform:'translate(0, 0) scale(.8)',opacity:0,offset:0},
   {transform:'translate(0, -18px) scale(1.07)',opacity:1,offset:.18},
   {transform:`translate(${dx*.68}px, ${dy*.63-12}px) scale(.9)`,opacity:1,offset:.72},
   {transform:`translate(${dx}px, ${dy}px) scale(.4)`,opacity:0,offset:1},
 ],{duration:motionMs(timing,'currency-flight'),delay:kind==='sparkle'&&!isDrop?motionMs(timing,'duration-short2'):0,easing:timing.getPropertyValue('--motion-easing-currency-flight').trim()});
 if(source.closest('.room-playfield'))roomFlights.set(token,flight);
 const remove=()=>{roomFlights.delete(token);token.remove()};
 flight.finished.then(remove,remove);
}
async function earnGold(uid=null,source=null,event){
 const before=structuredClone(state);
 const r=uid===null?collectAllGold(state):collectGold(state,uid);
 if(!r.ok){toast(r.message||'아직 골드가 모이는 중이에요.');return false;}
 if(!await saveReward(before,uid===null?'fairy':null))return;
 sounds.play('gold');
 $('#gold').textContent=walletCount(state.gold);
 $('.gold-wallet').setAttribute('aria-label',`골드 ${state.gold} · 상점 열기`);
 $('#sparkles').textContent=walletCount(state.sparkles);
 if(uid===null)guides.signal('gold',performance.now());
 if(source)thankForDrop(source,uid===null?r.contributors:[uid]);
 const rewards=[['gold',r.amount]];
 if(r.sparkles)rewards.push(['sparkle',r.sparkles]);
 const displayed=page==='room'&&showCurrencyGain(source,rewards,event);
 if(page==='shop')render();
 updateGoldUI();
 updateGoalUI();
 if(r.bonus)toast(tripCopy('생산 '+(r.amount-r.bonus)+' 골드 · 모아 +'+r.bonus,'Gold '+(r.amount-r.bonus)+' · Moa +'+r.bonus),'gold');
 else if(!displayed){
  toast('작은 보답, '+r.amount+' 골드'+(r.sparkles?'와 반짝이 '+r.sparkles+'개':'')+'를 받았어요.','gold');
 }
 return true;
}
function renderFurnitureFilterResults(){
 return FURNITURE.filter(item=>!state.ownedFurniture.includes(item.id)&&(furnitureFilter==='all'||furnitureCategory(item.id)===furnitureFilter))
  .map(furnitureCard).join('')||'<p>이 분류의 설치물을 모두 얻었어요.</p>';
}
function furnitureSpaceText(){
 return tripCopy('설치물 자리 ','Slots ')+placedCount(state)+' / '+furnitureLimit(state.roomLevel);
}
function fullFurnitureNotice(){
 toast(tripCopy('설치물 자리가 가득 찼어요. 다른 설치물을 회수해 주세요.','No free furniture slots. Store some furniture first.'));
}
function starSpaceCounts(room){
 const used=homeCount(state),free=Math.max(0,room.capacity-used);
 const away=state.dusts.filter(d=>!d.stored&&isAway(state,d.uid)).length;
 return {used,free,away};
}
function shopGalaxyCard(room,next) {
 const guide=`<button type="button" class="text-button detail-link card-footer-action" data-card-part="footer" data-quest-guide="progress">${tripCopy('은하계 성장과 이야기 보기','Galaxy growth and stories')}</button>`;
 if(!next)return `<section class="upgrade-card shop-galaxy-fold" data-card-surface="card"><div class="shop-galaxy-body"></div>${guide}</section>`;
 const useSparkles=!next.goldCost||(state.gold<next.goldCost&&state.sparkles>=next.cost);
 const price=useSparkles?roomPriceText('sparkles',next.cost):roomPriceText('gold',next.goldCost);
 const title=tripCopy('은하계 Lv.'+next.level+' 확장','Galaxy expansion · Lv.'+next.level);
 return `<section class="upgrade-card shop-galaxy-fold" data-card-surface="card"><details class="shop-galaxy-disclosure" data-disclosure="card" ${shopGalaxyOpen?'open':''}>
  <summary class="shop-galaxy-line">${uiIcon('planet')}<span><b data-card-part="title">${title}</b><small class="shop-galaxy-price" data-card-part="meta">${price}</small></span>${uiIcon('next')}</summary>
  <div class="shop-galaxy-body">${expansionCard(room,next,growthSteps())}</div>
  ${guide}
 </details></section>`;
}

function studioCover(){
 const {owned,wear}=wardrobe(state);
 const locked=state.roomLevel<styleLevel;
 const label=locked?tripCopy('배경 꾸미기 · Lv.10부터','Sky styles · Lv.10'):tripCopy('배경 꾸미기 · 소장 '+owned.length+' / '+looks.length,'Sky styles · '+owned.length+' / '+looks.length+' owned');
 const content=`${skyArt(wear)}<span class="gl-cover-copy"><span class="gl-cover-title" data-card-part="title">${uiIcon(locked?'lock':'edit')}<span>${tripCopy('별빛 공방','Starlight Studio')}</span></span><small data-card-part="meta">${label}</small></span>`;
 if(locked)return `<div class="gl-cover" data-card-surface="surface">${content}</div>`;
 return `<button class="gl-cover" data-card-surface="surface" data-card-part="action" type="button" data-studio>${content}<span class="gl-cover-next" aria-hidden="true">${uiIcon('next')}</span></button>`;
}
function openStudio(group='sky',pick=null,confirm=false){
 if(state.roomLevel<styleLevel){openRooms();return;}
 const id=pick||wardrobe(state).wear[group]||'default';
 const title=tripCopy('별빛 공방','Starlight Studio');
 const content=studioView(state,group,id,confirm,tripCopy);
 const bind=()=>{
  const panel=$('.gl-studio');
  const preview=panel.querySelector('.gl-preview');
  if(preview)showHorizon(preview,currentRoom(state));
  panel.onclick=async e=>{
   const b=e.target.closest('button');
   if(!b||b.disabled||!panel.isConnected)return;
   const a=b.dataset;
   if(a.lookTab)return openStudio(a.lookTab);
   if(a.lookPick)return openStudio(group,a.lookPick);
   if(b.hasAttribute('data-look-cancel'))return openStudio(group,id);
   if(!confirm&&a.lookAction===id&&id!=='default'&&!wardrobe(state).owned.includes(id))return openStudio(group,id,true);
   if(confirm?a.lookCommit!==id:a.lookAction!==id)return;
   const before=structuredClone(state);
   if(!changeLook(state,group,id,!!a.lookCommit))return openStudio(group);
   if(!await save(true)){state=before;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));return;}
   render();openStudio(group,id);
   toast(state.oneSky?tripCopy('은하계에 적용했어요.','Applied to your galaxy.'):a.lookCommit?tripCopy('소장하고 현재 공간에 적용했어요.','Purchased and applied to this zone.'):tripCopy('현재 공간에 적용했어요.','Applied to this zone.'),'check');
  };
 };
 const existing=$('#modal:not(.hidden):not([data-motion-phase="exit"]) .gl-studio');
 if(existing){
  existing.outerHTML=content;bind();
  const panel=$('.gl-studio');
  const focus=confirm?'[data-look-cancel]':pick?'[data-look-pick="'+id+'"]':'[data-look-tab="'+group+'"]';
  panel.querySelector(focus)?.focus({preventScroll:true});
  if(pick&&!confirm)panel.querySelector(focus)?.scrollIntoView({block:'nearest'});
  const body=panel.closest('.modal-body');
  if(body&&(confirm||!pick))body.scrollTop=0;
 }else storyModal('galaxy-studio',null,title,content,bind);
 reopenPanel=()=>openStudio(group,id);
}
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-studio]');
 if(b&&!b.disabled)openStudio();
});
function materialPurchase(name,price,currency,attr){
 const gold=currency==='gold',balance=gold?state.gold:state.sparkles;
 const missing=price-balance;
 const cost=roomPriceText(gold?'gold':'sparkles',price);
 const label=tripCopy(name+' 1개 구매','Buy 1 '+displayCopy(name))+' · '+cost
  +(missing>0?tripCopy(' · '+missing+' 부족',' · Need '+missing+' more'):'');
 return `<button class="button secondary action-compact" data-card-part="action" ${attr} aria-label="${esc(label)}" ${missing>0?'disabled':''}>
  ${paymentLabel(currency,price,balance,tripCopy('1개 구매','Buy 1'),tripCopy)}
 </button>`;
}
function renderShop(){const room=currentRoom(state),next=ROOMS[state.roomLevel];return `<div class="page-tabs collection-tabs shop-tabs" role="tablist" aria-label="상점 분류">${[['furniture',tripCopy('은하계 꾸미기','Decor')],['materials',tripCopy('조합 재료','Materials')],['trip',tripCopy('탐험 재료','Expedition')]].map(([id,label])=>`<button id="shop-tab-${id}" role="tab" data-shop-tab="${id}" aria-selected="${shopTab===id}" aria-controls="shopPanel" tabindex="${shopTab===id?0:-1}" class="${shopTab===id?'active':''}">${label}</button>`).join('')}</div><section id="shopPanel" role="tabpanel" tabindex="0" aria-labelledby="shop-tab-${shopTab}">${shopTab==='furniture'?`${shopGalaxyCard(room,next)}${fairyShopCard()}${studioCover()}${choiceFilters({label:'설치물 효과 필터', className:'furniture-filters', attribute:'data-furniture-filter', resultsId:'furnitureFilterResults', selected:furnitureFilter, choices:[['all','모두'],['sparkles','반짝이'],['gold','골드'],['adventure','모험']]})}<div class="furniture-grid" id="furnitureFilterResults">${renderFurnitureFilterResults()}</div>`:shopTab==='trip'?tripShop():`${[['group',GROUPS,'그룹'],['rarity',RARITIES,'희귀도'],['essence',ESSENCES,'정수']].map(([key,items,title])=>`<section class="shop-materials" data-card-surface="group"><h2 data-section-title>${title}</h2><div>${items.map(x=>{const price=materialPrice(key,x.id,state);return `<article class="material-card" data-card-surface="row">${icon(x.id)}<h3 data-card-part="title">${x.name}</h3><p data-card-part="meta">보유 ${state.materials[key][x.id]}개</p>${materialPurchase(x.name,price,'sparkle',`data-buy-material="${key}:${x.id}"`)}</article>`;}).join('')}</div></section>`).join('')}<button class="button primary full action-large" data-page="mix">재료 조합하러 가기</button>`}</section>`;}


function renderHeader(){
 const unread=journalCards(state.life.journal.filter(e=>!e.seen)).length;
 $('#lifeUnread').textContent=unread?'+'+unread:'';
 // UX 14-5: 받을 테마 수집 보상이 있으면 하단 '모은 별' 메뉴에 점을 단다.
 const ready=THEMES.filter(t=>{const p=themeProgress(state,t.id);return p.complete&&!p.claimed;}).length;
 const nav=$('nav [data-page="collection"]');
 if(nav){nav.classList.toggle('has-reward',ready>0);nav.setAttribute('aria-label',ready?tripCopy(`모은 별 · 받을 보상 ${ready}개`,`Star collection · ${ready} ${ready===1?'reward':'rewards'} ready`):tripCopy('모은 별','Star collection'));}
}

function careDock(active){return `<section class="care-dock care-panel compact-dock" aria-labelledby="dustPopupName"><div class="compact-top"><div class="compact-profile">${starIdentity(active,'dustPopupName')}</div><div class="compact-actions">
 ${selectedIncome()}
 <button class="text-button dock-labeled" data-detail="${active.id}" data-detail-uid="${active.uid}" aria-label="별 상세보기" title="별 상세보기">${uiIcon('detail')}<span class="dock-caption" aria-hidden="true">${tripCopy('상세','Profile')}</span></button>
${!remainingCompanion(state,active)||mergeCandidates(state,active.uid).length?`<button class="${active.xp<10&&!mergeCandidates(state,active.uid).length?'text-button':'button primary'} dock-labeled" data-open-merge="${active.uid}" aria-label="${active.xp>=10?'최고 레벨':'별 합치기'}" title="${active.xp>=10?'최고 레벨':'별 합치기'}" ${active.xp>=10?'disabled':''}>${uiIcon(active.xp>=10?'check':'merge')}<span class="dock-caption" aria-hidden="true">${active.xp>=10?tripCopy('최고','Max'):tripCopy('합치기','Merge')}</span></button>`:''}
 </div></div>${hasJourney(active)?journeyCue(active):''}</section>`;}


function hideDustPopup(restoreFocus=false){
 cancelRoomTouch();
 const uid=dustPopupUid;
 if(uid===null){clearFurnitureActions();return;}
 dustPopupUid=null;
 const card=$('#dustPopup > .care-dock');
 if(card)exitSurface(card,()=>{card.remove();placeRoomPickups();});
 const dust=document.querySelector(`[data-dust="${uid}"]`);
 dust?.setAttribute('aria-expanded','false');
 if(restoreFocus)dust?.focus({preventScroll:true});
}
document.addEventListener('click',event=>{
 if(dustPopupUid===null||Date.now()<suppressRoomClickUntil||
    !$('#modal').classList.contains('hidden'))return;
 if(!event.target.closest('#dustPopup, .room-dust'))hideDustPopup();
},true);
function focusRoomDust(uid,showPopup=false,direct=false){
 // Grid stars have fixed homes. Measure one only if the dock actually
 // displaces it, in the same layout pass as the other blockers.
 const tapped=direct&&document.querySelector(`[data-dust="${uid}"]`);
 const fixed=tapped&&tapped.closest('.dense-life')&&!tapped.matches('[data-dock-seat],[data-touch-phase],.moving-item');
 const origin=tapped&&!fixed?tapped.getBoundingClientRect():null;
 const touch=seatOrigin=>{
  if(!direct||placementMode)return;
  const host=$('.room-dust.selected');
  if(!host)return;
  settleRoomRewards(host.closest('.room-playfield'));
  const d=selected();
  touchRoomStar(host,d,reduced.matches||!userPrefs.visualEffects,tripCopy('한 번 더 톡','Tap again'),state,placeRoomPickups,origin??seatOrigin,reply=>touchLine(d,reply));
 };
 if(showPopup&&!placementMode&&uid===dustPopupUid&&uid===state.selectedUid&&$('#dustPopupName'))return touch();
 cancelRoomTouch();
 if(!selectDust(state,uid))return;
 quietSpeech();
 if(state.oneSky){
  if(!document.querySelector('.room-dust[data-dust="'+uid+'"]'))render();
  camera.center($('.room-playfield'),uid,!direct);
 }
 const zone=starZone(selected());
 if(zone!==currentZone(state)){viewZone(state,zone);render();}
 save();const active=selected();
 if(showPopup&&!placementMode){
  storyEffects.beginDock();
  dustPopupUid=uid;
 }
 else if(dustPopupUid!==uid)hideDustPopup();
 document.querySelectorAll('.room-dust').forEach(el=>{
  const on=Number(el.dataset.dust)===uid;
  el.classList.toggle('selected',on);
  const expanded=String(on&&uid===dustPopupUid&&!placementMode);
  if(el.getAttribute('aria-pressed')!==String(on))el.setAttribute('aria-pressed',String(on));
  if(el.getAttribute('aria-expanded')!==expanded)el.setAttribute('aria-expanded',expanded);
  const bubble=el.querySelector('.rub-bubble');
  if(bubble&&!bubble.classList.contains('show'))bubble.classList.toggle('hint',on);
 });
 const popup=$('#dustPopup');
 if(popup){
  popup.innerHTML=uid===dustPopupUid&&!placementMode?careDock(active):'';
  enterSurface(popup.firstElementChild);
  enterSections(popup.firstElementChild);
 }
 updateLifeView();watchRoomSpeech();
 const seatOrigin=updateGoldUI(true);
 touch(seatOrigin);
 if(!direct&&!placementMode)sayInSky(active,lifePresentation(active,lifeScene(state).get(active.uid)).label)
}
function adventureDoor(){return `<button class="adventure-keeper" id="adventureDoor" data-badge="" aria-label="은하계 요정 루미 · 탐험 관리"><span class="keeper-gate" aria-hidden="true">${icon('residents')}</span><span class="keeper-character">${icon('keeper')}</span><b>모험 관리인 루미</b><small>탐험 수첩</small><span id="adventureDoorStatus">별을 이곳으로</span></button>`;}
function rewardAmount(symbol, label, amount, kind='material'){
 return `<span class="reward-amount" data-kind="${kind}"><i aria-hidden="true">${symbol}</i>${esc(label)} +${amount}</span>`;
}
// Shared informational reward chips: identical surface in previews, records and return receipts.
function rewardGroup(chips,label){
 return chips.length?`<div class="trip-return-rewards reward-chip-group" role="group" aria-label="${esc(label)}">${chips.join('')}</div>`:'';
}
function expeditionLootChip(item){
 const material=({group:GROUPS,rarity:RARITIES,essence:ESSENCES}[item.key]||[]).find(x=>x.id===item.id);
 const label=item.label||material?.name||item.id;
 const place=destinations.find(d=>d.material===label);
 const kind=label==='골드'||label==='Gold'?'gold':label==='반짝이'||label==='Sparkles'?'sparkle':'material';
 const art=kind!=='material'?uiIcon(kind):material?icon(material.id):place?icon(place.materialArt):uiIcon('bag');
 return rewardAmount(art,displayCopy(label),item.amount,kind);
}
function expeditionBonusPreview({postcard=false,includeBase=false,now=Date.now(),essenceId=null}={}){
 const first=firstExpeditionBonus(state,now),blanket=third(activeLevel(state,'blanket')),basket=basketEssenceBonus(activeLevel(state,'basket')),post=postcard?activeLevel(state,'postbox'):0;
 const chips=[
  includeBase&&blanket?rewardAmount(uiIcon('sparkle'),tripCopy('귀환 반짝이','Return sparkles'),blanket,'sparkle'):'',
  includeBase&&basket?rewardAmount(essenceId?icon(essenceId):uiIcon('recipe'),tripCopy('주 정수','Primary essence'),basket):'',
  first?rewardAmount(uiIcon('sparkle'),tripCopy('오늘 첫 귀환 시 반짝이','First return today: sparkles'),first,'sparkle'):'',
  post?rewardAmount(uiIcon('sparkle'),tripCopy('새 엽서일 때 반짝이','New postcard: sparkles'),post,'sparkle'):''
 ].filter(Boolean);
 return rewardGroup(chips,tripCopy('귀환 보상 안내','Return reward preview'));
}
function rewardChips(route,rewards=adventureRewards(state,route),preview=true){return `<span class="quest-rewards">${rewards.materials.map(([key,id,amount])=>{const item=find({group:GROUPS,rarity:RARITIES,essence:ESSENCES}[key],id);return `${rewardAmount(icon(id),item.name,amount)}`;}).join('')}${rewardAmount(uiIcon('sparkle'),'반짝이',rewards.sparkles,'sparkle')}${preview&&activeLevel(state,'postbox')?`<span class="quest-sparkles">${uiIcon('mail')}${tripCopy('새 엽서일 때만 +','New postcard only +')}${activeLevel(state,'postbox')}</span>`:''}</span>${preview?expeditionBonusPreview():''}`;}
function legacyTravelers(trips=state.adventures){return `${trips.length?`<section class="travelers" data-card-surface="surface"><h3>모험 소식 <small>${trips.length}마리</small></h3>${trips.map(q=>{const d=state.dusts.find(x=>x.uid===q.uid),route=find(QUESTS,q.route);return `<article class="traveler" data-traveler="${q.uid}" style="--route-color:${route.color}"><div class="traveler-heading"><b>${esc(dustName(d))}</b><span>${route.name}</span><small data-quest-time="${q.uid}"></small></div><div class="travel-scene"><span class="travel-home">${uiIcon('home')}</span><i class="travel-path"></i><span class="travel-dust">${dustPortrait(d,journeyComplete(d))}</span><span class="travel-flag">${uiIcon('flag')}</span></div>${expeditionBonusPreview({postcard:true,includeBase:true})}<button class="button reward full" data-claim-quest="${q.uid}" disabled>모험 중이에요</button></article>`;}).join('')}</section>`:''}`;}
function openAdventures(){openTrips(pendingReturns(state)?'discover':state.deskRun&&!state.starTrips?.trip?'survey':'trip');}
function updateAdventureUI(){
 const now=Date.now(),ready=pendingReturns(state,now),keeper=$('#adventureDoor'),door=$('#adventureDoorStatus');
 const timer=$('#goalPanel [data-return-time]');
 if(timer){
  const label=timeLeft(Number(timer.dataset.returnTime),now,tripCopy);
  if(timer.textContent!==label)timer.textContent=label;
 }
 if(keeper){
  const label=ready?`루미 · 확인할 귀환 ${ready}건`:'은하계 요정 루미 · 탐험 관리';
  const badge=ready?String(ready):'';if(keeper.dataset.badge!==badge)keeper.dataset.badge=badge;
  const accessible=displayCopy(label);
  if(keeper.title!==accessible)keeper.title=accessible;
  if(keeper.getAttribute('aria-label')!==accessible)keeper.setAttribute('aria-label',accessible);
 }
 if(door){const label=ready?`${ready}마리 돌아왔어요!`:state.adventures.length?`${state.adventures.length}마리 모험 중`:'별을 이곳으로';if(door.textContent!==label)door.textContent=label;}
 const skyTrip=state.starTrips?.trip&&$('#modal:not(.hidden) [data-sky-trip]');
 if(skyTrip&&state.starTrips.trip.end<=now){
  const label=tripCopy('귀환 보상 보기','View return rewards');
  if(skyTrip.textContent!==label)skyTrip.textContent=label;
 }
 const rewardTab=$('#modal:not(.hidden) [data-trip-tab="discover"].trip-tab');
 if(rewardTab){const count=rewardTab.querySelector('.lumi-reward-count');if(count){const changed=Number(count.textContent)!==ready;count.hidden=!ready;count.textContent=String(ready);if(changed&&$('.trip-book-content')&&!$('.sky-view')&&!$('.desk-entry')){openTrips(rewardTab.getAttribute('aria-pressed')==='true'?'discover':'trip');return;}}}
 if(!adventureDialogOpen)return;
 for(const q of state.adventures){const card=document.querySelector(`[data-traveler="${q.uid}"]`);if(!card)continue;const complete=q.end<=now,progress=Math.max(0,Math.min(1,(now-q.start)/(q.end-q.start)));card.style.setProperty('--travel-progress',String(progress));card.classList.toggle('returned',complete);card.classList.toggle('needs-review',complete);card.querySelector('[data-quest-time]').textContent=complete?'돌아왔어요!':Math.ceil((q.end-now)/1000)+'초 남음';const button=card.querySelector('[data-claim-quest]');button.disabled=!complete;button.textContent=complete?'돌아온 별 맞이하고 선물 받기':'모험 중이에요';}
}
function visitReturnedStar(star){
 if(!star||star.stored||isAway(state,star.uid))return '';
 return `<button class="button secondary full" data-card-part="action" data-visit-star="${star.uid}">${esc(tripCopy('돌아온 별 보러 가기','Visit the returning star'))}</button>`;
}
async function receiveAdventure(uid){const before=structuredClone(state);const r=claimAdventure(state,uid);if(!r.ok)return toast(r.message);if(!await saveReward(before,r.dust?'keeper':null))return;greetReturningStar(r.dust,r.isNew?'find':undefined);render();if(!before.adventureCount)celebrateQuest(uiIcon('check'),tripCopy('첫 탐험 완료','First expedition complete'),tripCopy('귀환 보상 획득','Rewards collected'),displayCopy(r.route.name));modal('돌아온 별 · '+esc(dustName(r.dust)),`<div class="returned-dust">${dustPortrait(r.dust,journeyComplete(r.dust))}</div><p>${r.route.name}에서 소중한 재료를 모아왔어요.</p>${r.afterword?`<section class="return-afterword"><b>이전 질문에서 이어진 새 후일담</b><p>${esc(aftermathFor(r.dust).onReturn)}</p><button class="button secondary" data-afterword="${r.dust.uid}:route">돌아온 뒤의 이야기 읽기</button></section>`:''}${rewardChips(r.route,r.rewards,false)}${r.isNew?postcardPaper(r.postcard,true):''}${visitReturnedStar(r.dust)}<button class="button secondary full" data-postcards>모은 별에서 엽서 보기</button><button class="button primary full" data-open-adventure>다른 모험 확인하기</button><button class="text-button detail-link return-mix" data-page="room">같이 은하계에서 쉬기</button>`);}
document.addEventListener('dblclick',event=>{if(event.target.closest?.('.room-dust'))event.preventDefault();});


let shopEntered=0,shopHello=-Infinity;
function updateShopMoa(){
 const svg=$('.fairy-portrait .comet-moa');
 if(!svg)return;
 const now=performance.now();
 showMood(svg,shopMoaMood(now-shopEntered,now-shopHello,!reduced.matches&&userPrefs.visualEffects));
}
function fairyShopCard(){
 if(state.fairyOwned)return '';
 return `<section class="fairy-shop-card" data-card-surface="card"><div class="fairy-portrait">${icon('fairy')}</div><div><h2 data-card-part="title">골드 모으는 요정, 모아</h2><span class="effect-badge">골드 한 번에 수령</span></div><button class="button primary" data-card-part="action" id="buyFairy" ${state.sparkles<FAIRY_PRICE?'disabled':''}>${paymentLabel('sparkle',FAIRY_PRICE,state.sparkles,tripCopy('모아 영입','Invite Moa'),tripCopy)}</button></section>`;
}

function setSpeechAnchor(el,x,y){if(el.dataset.roomItem==='dust'){el.style.setProperty('--room-x',x+'cqw');el.dataset.speechBelow=String(speechBelow(y,!!$('.birth-slot')));}}
function setItemAnchor(el,x,y){setSpeechAnchor(el,x,y);el.style.left=x+'%';el.style.top=y+'%';const gold=el.dataset.roomItem==='dust'?document.querySelector(`[data-gold-slot="${el.dataset.roomId}"]`):null;if(gold){gold.style.left=x+'%';gold.style.top=y+'%';gold.style.animation='none';}}
function clearMoveReady(){if(moveReady)moveReady.classList.remove('move-ready','moving-item','press-pending');moveReady=null;}
function restoreDragAnchor(d){setSpeechAnchor(d.el,parseFloat(d.initialLeft),parseFloat(d.initialTop));d.el.style.left=d.initialLeft;d.el.style.top=d.initialTop;d.el.style.animation=d.initialAnimation;d.el.classList.toggle('positioned',d.wasPositioned);if(d.gold){d.gold.style.left=d.goldLeft;d.gold.style.top=d.goldTop;d.gold.style.animation=d.goldAnimation;d.gold.classList.toggle('positioned',d.goldPositioned);}}
function clearMergeDrop(){document.querySelectorAll('.merge-eligible,.merge-target').forEach(el=>el.classList.remove('merge-eligible','merge-target'));const status=$('#mergeDropStatus');if(status){status.textContent='';status.classList.remove('show');}}
function mergeTargetUnder(d,point=null){if(d.el.dataset.roomItem!=='dust')return null;const body=d.el.querySelector('.dust-body>path');if(!body)return null;const box=body.getBoundingClientRect();const targets=mergeCandidates(state,Number(d.el.dataset.roomId)).map(x=>{const el=document.querySelector(`.room-dust[data-dust="${x.uid}"]`),shape=el?.querySelector('.dust-body>path');return shape?{uid:x.uid,el,rect:shape.getBoundingClientRect()}:null;}).filter(Boolean);return pickMergeDropTarget(point||d.dropPoint||{x:box.left+box.width/2,y:box.top+box.height/2},targets);}
function updateMergeDrop(d){if(d.el.dataset.roomItem!=='dust')return;const target=mergeTargetUnder(d);document.querySelectorAll('.merge-target').forEach(el=>el.classList.toggle('merge-target',el===target?.el));if(target)target.el.classList.add('merge-target');const status=$('#mergeDropStatus');if(!status)return;const dust=state.dusts.find(x=>x.uid===target?.uid);const moving=state.dusts.find(x=>x.uid===Number(d.el.dataset.roomId));const text=dust&&moving?`놓으면 ${dustName(dust)} Lv.${mergeResultLevel(dust,moving)} · 이 자리에서 자라요`:'같은 종류의 빛나는 친구 위에 놓아 주세요';if(status.textContent!==text)status.textContent=text;status.classList.add('show');}
function insideSky(field,e){
 const r=field.getBoundingClientRect();
 return e.clientX>=r.left&&e.clientX<r.right&&e.clientY>=r.top&&e.clientY<r.bottom;
}
let skySwipe=null,skySlider=null,skyStopTimer,beaconTimer;
function lightSkyTrack(){
 clearTimeout(beaconTimer);
 $('.sky-beacon')?.setAttribute('data-lit','')
}
function dimSkyTrack(){
 const track=$('.sky-beacon[data-lit]');
 if(!track)return;
 clearTimeout(beaconTimer);
 beaconTimer=setTimeout(()=>track.removeAttribute('data-lit'),motionMs(getComputedStyle(track),'duration-long4'))
}
function panSky(field,offset){
 clearTimeout(skyStopTimer);
 if(!field.hasAttribute('data-scrolling')){
  lightSkyTrack();
  const speaker=field.querySelector('.room-dust.selected');
  if(speaker?.hasAttribute('data-dock-seat')){
   clearDockSeat(speaker);
   fitRoomSpeech()
  }
  const bubble=speaker?.querySelector('.life-bubble');
  if(bubble&&bubble.offsetWidth){
   // Freeze the offset relative to the star, not the edge of the viewport.
   bubble.style.left=bubble.parentElement.hasAttribute('data-beyond')
    ?'calc(50% - var(--speech-width) / 2)':bubble.offsetLeft+'px';
  }
  field.setAttribute('data-scrolling','');
  cancelScoot();cancelExchange();cancelReunion();cancelRide();finishVisit?.();hideDustPopup();
 }
 playSchedule.pause(Date.now());
 camera.move(field,offset);
}
function settleSky(field){
 if(!field?.isConnected)return;
 const moving=field.hasAttribute('data-scrolling');
 field.removeAttribute('data-scrolling');
 dimSkyTrack();
 placeRoomPickups();
 if(moving&&!reduced.matches&&!document.documentElement.classList.contains('reduce-motion')){
  const duration=motionMs(getComputedStyle(field),'duration-short3');
  const drops=field.querySelector('.daily-sparkle-drops');
  if(drops&&getComputedStyle(drops).visibility==='visible')drops.animate([{opacity:0},{}],{duration})
 }
}
// The birth site travels with the sky. Reveal clipped controls on keyboard focus.
document.addEventListener('focusin',e=>{
 const field=e.target.closest('.one-sky');
 if(!field||!e.target.matches(':is(.birth-glow,.birth-slot):focus-visible'))return;
 const r=e.target.getBoundingClientRect(),view=field.getBoundingClientRect();
 if(r.left<view.left||r.right>view.right){
  camera.move(field,1);placeRoomPickups()
 }
});
function deferSkyStop(field){
 clearTimeout(skyStopTimer);
 skyStopTimer=setTimeout(()=>settleSky(field),motionMs(getComputedStyle(field),'duration-short4'))
}
function scrollSky(field,offset){
 panSky(field,offset);
 if(!skySlider)deferSkyStop(field)
}
document.addEventListener('input',e=>{
 if(!e.target.matches('.sky-pan')||roomDrag||skyMerge)return;
 scrollSky($('.one-sky'),1+(e.target.value/100-.5)*(3-1/camera.scale))
});
window.addEventListener('wheel',e=>{
 const field=e.target.closest('.one-sky:not([data-wide])');
 if(!field||e.ctrlKey||roomDrag||skyMerge||skySwipe||skySlider||e.target.closest('#dustPopup'))return;
 const x=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX;
 if(!x||(!e.shiftKey&&Math.abs(x)<Math.abs(e.deltaY)))return;
 e.preventDefault();
 scrollSky(field,camera.offset+x*(e.deltaMode===1?16:1)/(field.clientWidth*camera.scale))
},{passive:false});
window.addEventListener('resize',()=>{
 const field=$('.one-sky');
 if(!field)return;
 clearTimeout(skyStopTimer);skySlider=null;skySwipe=null;cancelRoomInteraction();cancelScoot();cancelRide();
 camera.move(field,camera.offset);clearRoomButtons(field);camera.move(field,camera.offset);settleSky(field)
});
window.addEventListener('pointerdown',e=>{
 if(!e.isPrimary){settleSky(skySwipe?.field);skySwipe=null;cancelRoomInteraction();return}
 const field=e.target.matches('.sky-pan')?$('.one-sky'):e.target.closest('.one-sky');
 if(field&&e.button===0&&e.target.matches('.sky-pan')){
  lightSkyTrack();
  clearTimeout(skyStopTimer);
  skySlider={field,id:e.pointerId};
  return
 }
 if(!field||field.hasAttribute('data-wide')||e.button!==0||e.target.closest('#dustPopup,.room-placement,.sky-merge-tray')||skyMerge)return;
 cancelExchange();cancelReunion();cancelRide();
 skySwipe={field,id:e.pointerId,x:e.clientX,y:e.clientY,offset:camera.offset};
},true);
window.addEventListener('pointermove',e=>{
 const p=skySwipe;
 if(!p||p.id!==e.pointerId||roomDrag?.active)return;
 const x=e.clientX-p.x,y=e.clientY-p.y;
 if(!p.moving&&Math.hypot(x,y)<10)return;
 if(!p.moving){
  p.moving=true;cancelRoomInteraction();cancelRoomTouch();
  try{p.field.setPointerCapture(e.pointerId)}catch{}
 }
 e.preventDefault();e.stopImmediatePropagation();
 panSky(p.field,p.offset-x/(p.field.clientWidth*camera.scale));
},{capture:true,passive:false});
function endSkyPan(e){
 if(skySlider?.id===e.pointerId){
  const {field}=skySlider;skySlider=null;
  if(field.hasAttribute('data-scrolling'))deferSkyStop(field);else dimSkyTrack();
  return
 }
 if(!skySwipe||e.pointerId!==skySwipe.id)return;
 const p=skySwipe;skySwipe=null;
 if(!p.moving)return;
 e.preventDefault();e.stopImmediatePropagation();
 suppressRoomClickUntil=Date.now()+250;suppressDustClickUntil=Date.now()+400;
 deferSkyStop(p.field)
}
window.addEventListener('pointerup',endSkyPan,true);
window.addEventListener('pointercancel',endSkyPan,true);
window.addEventListener('blur',()=>{settleSky(skySlider?.field||skySwipe?.field);skySlider=null;skySwipe=null});

function cleanRoomDrag(d){d.gaze?.clear();clearTimeout(d.timer);clearMergeDrop();d.el.classList.remove('move-ready','moving-item','press-pending');$('#adventureDoor')?.classList.remove('drop-ready');$('.dust-room')?.classList.remove('dragging-dust','dragging-furniture');try{if(d.el.hasPointerCapture(d.pointerId))d.el.releasePointerCapture(d.pointerId);}catch{}moveReady=null;}
function cancelRoomInteraction(){const d=roomDrag;if(!d)return;roomDrag=null;if(d.active)restoreDragAnchor(d);cleanRoomDrag(d);}
function activateRoomDrag(d){
 if(roomDrag!==d||!d.el.isConnected)return;
 d.gesture=placementMode||d.gesture.phase==='moving'?d.gesture:armGesture(d.gesture,performance.now(),d.holdMs);if(d.gesture.phase!=='moving')return;
 if(!placementMode&&d.el.dataset.roomItem==='dust'&&!reduced.matches&&userPrefs.visualEffects){
  // A pointer press cancels idle expressions before their next scheduled tick.
  updateFairies(document,guides,performance.now(),!reduced.matches&&userPrefs.visualEffects);
  d.gaze=startFairyGaze(document);
 }
 const temporary=rewardSpeech.has(d.el)||finishVisit?d.el.getBoundingClientRect():null;
 finishVisit?.();
 hideDustPopup();d.active=true;moveReady=d.el;d.el.classList.remove('press-pending','rubbing');d.el.classList.add('move-ready','moving-item');
 const box=temporary||d.el.getBoundingClientRect(),room=d.playfield.getBoundingClientRect();d.offsetX=box.x+box.width/2-d.x;d.offsetY=box.y+box.height/2-d.y;d.el.style.animation='none';setItemAnchor(d.el,(box.x+box.width/2-room.x)/room.width*100,(box.y+box.height/2-room.y)/room.height*100);
 d.room.classList.add(d.el.dataset.roomItem==='dust'?'dragging-dust':'dragging-furniture');if(d.el.dataset.roomItem==='dust'){for(const x of mergeCandidates(state,Number(d.el.dataset.roomId)))document.querySelector(`.room-dust[data-dust="${x.uid}"]`)?.classList.add('merge-eligible');updateMergeDrop(d);}try{d.el.setPointerCapture(d.pointerId);}catch{}if(!placementMode)navigator.vibrate?.(15);
}
document.addEventListener('pointerdown',event=>{
 if(event.isPrimary===false){cancelRoomInteraction();return;}if(page!=='room'||!$('#modal').classList.contains('hidden')||event.button!==0)return;
 const el=event.target.closest?.('[data-room-item]');if(!el||(!placementMode&&el.dataset.roomItem==='furniture'))return;cancelScoot(el);cancelRoomInteraction();
 const gold=el.dataset.roomItem==='dust'?document.querySelector(`[data-gold-slot="${el.dataset.roomId}"]`):null;
 const d={el,gold,room:el.closest('.dust-room'),playfield:el.closest('.room-playfield'),pointerId:event.pointerId,x:event.clientX,y:event.clientY,active:false,gesture:beginGesture(event.clientX,event.clientY,performance.now(),placementMode),initialLeft:el.style.left,initialTop:el.style.top,initialAnimation:el.style.animation,wasPositioned:el.classList.contains('positioned'),goldLeft:gold?.style.left,goldTop:gold?.style.top,goldAnimation:gold?.style.animation,goldPositioned:gold?.classList.contains('positioned')};roomDrag=d;
 if(event.pointerType==='touch')try{el.setPointerCapture(event.pointerId);}catch{}
 if(placementMode&&!state.oneSky)activateRoomDrag(d);else{d.holdMs=state.oneSky?HOLD_MS:motionMs(getComputedStyle(el),'hold-intent',HOLD_MS);el.classList.add('press-pending');d.timer=setTimeout(()=>activateRoomDrag(d),d.holdMs+5);}
},true);
document.addEventListener('pointermove',event=>{
 const d=roomDrag;if(!d||event.pointerId!==d.pointerId)return;if(!state.oneSky&&!d.active&&d.el.dataset.roomItem==='dust'&&Math.hypot(event.clientX-d.x,event.clientY-d.y)>=10){
  clearTimeout(d.timer);d.gesture.phase='moving';activateRoomDrag(d);
 }
 d.gesture=advanceGesture(d.gesture,event.clientX,event.clientY);
 if(!d.active)return;
 event.preventDefault();event.stopImmediatePropagation();
 if(!shouldPlace(d.gesture))return;
 const room=d.playfield.getBoundingClientRect(),box=d.el.getBoundingClientRect(),padX=(box.width/2+8)/room.width*100,padY=(box.height/2+12)/room.height*100;
 const x=Math.max(padX,Math.min(100-padX,(event.clientX+d.offsetX-room.x)/room.width*100)),y=Math.max(padY,Math.min(100-padY,(event.clientY+d.offsetY-room.y)/room.height*100));
 d.gaze?.follow(room.x+room.width*x/100,room.y+room.height*y/100);
 setItemAnchor(d.el,x,y);d.dropPoint={x:event.clientX,y:event.clientY};updateMergeDrop(d);const keeper=$('#adventureDoor');if(keeper&&d.el.dataset.roomItem==='dust')keeper.classList.toggle('drop-ready',overAdventureKeeper(keeper,event,event.clientX+d.offsetX,event.clientY+d.offsetY));
},true);
function overAdventureKeeper(keeper,event,x,y){
 const box=keeper.getBoundingClientRect();
 return insideAdventureGate(box,event.clientX,event.clientY)||insideAdventureGate(box,x,y);
}
function finishRoomDrag(event,cancel=false){
 const d=roomDrag;if(!d||event.pointerId!==d.pointerId)return;roomDrag=null;clearTimeout(d.timer);const active=d.active,place=active&&shouldPlace(d.gesture)&&!cancel&&(!state.oneSky||insideSky(d.playfield,event)),mergeTarget=place?mergeTargetUnder(d,{x:event.clientX,y:event.clientY}):null;
 if(active){event.preventDefault();event.stopImmediatePropagation();suppressRoomClickUntil=Date.now()+250;suppressDustClickUntil=Date.now()+400;}
 cleanRoomDrag(d);if(!place){if(active)restoreDragAnchor(d);return;}
 const keeper=$('#adventureDoor'),box=d.el.getBoundingClientRect();
 if(d.el.dataset.roomItem==='dust'&&keeper&&overAdventureKeeper(keeper,event,box.x+box.width/2,box.y+box.height/2)){restoreDragAnchor(d);selectDust(state,Number(d.el.dataset.roomId));save();openTrips();return;}
 if(mergeTarget){restoreDragAnchor(d);previewMerge(mergeTarget.uid,Number(d.el.dataset.roomId));return;}
 const end={x:parseFloat(d.el.style.left),y:parseFloat(d.el.style.top)};
 const local=state.oneSky?camera.local(end):end;
 const point=fromPlanetScreen(local);
 const r=moveRoomItem(state,d.el.dataset.roomItem,d.el.dataset.roomId,point.x,point.y);
 if(r.ok){
  if(state.oneSky)state.oneSky[d.el.dataset.roomItem][d.el.dataset.roomId]=local.page;
  const p=state.oneSky?camera.screen(toPlanetScreen(r.position),local.page):toPlanetScreen(r.position);setItemAnchor(d.el,p.x,p.y);d.el.classList.add('positioned');d.el.style.animation='';if(d.gold){d.gold.classList.add('positioned');d.gold.style.animation='';}save();updateLifeView();toast('원하는 자리에 놓았어요.','check');}else restoreDragAnchor(d);
}
document.addEventListener('pointerup',e=>finishRoomDrag(e),true);
document.addEventListener('pointercancel',e=>finishRoomDrag(e,true),true);
document.addEventListener('lostpointercapture',e=>{if(roomDrag?.pointerId===e.pointerId)cancelRoomInteraction();},true);
window.addEventListener('blur',cancelRoomInteraction);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelRoomInteraction();});
// 게임 안의 글자·이미지 복사를 막는다. 별명 입력칸만 예외로 둔다.
const copyAllowed=target=>Boolean(target?.closest?.('#nicknameInput'));
for(const type of ['copy','cut','contextmenu','dragstart'])document.addEventListener(type,e=>{if(!copyAllowed(e.target))e.preventDefault();});
document.addEventListener('selectstart',e=>{if(!e.target?.closest?.('input,textarea,select'))e.preventDefault();});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  if(skyMerge){event.preventDefault();return backFromMerge();}
  if(event.defaultPrevented)return;
  if(!$('#modal').classList.contains('hidden')){event.preventDefault();stepBack();return;}
  if($('#albumRecords')){event.preventDefault();stepBack();return;}
  if($('#dustPopup .care-dock')){event.preventDefault();hideDustPopup(true);return;}
  cancelRoomInteraction();clearMoveReady();
  if(placementMode){placementMode=false;render();}
  return;
 }
 const el=event.target.closest?.('[data-room-item]');if(!el||!event.altKey||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
 event.preventDefault();const x=parseFloat(el.style.left)+(event.key==='ArrowLeft'?-2:event.key==='ArrowRight'?2:0),y=parseFloat(el.style.top)+(event.key==='ArrowUp'?-2:event.key==='ArrowDown'?2:0),local=state.oneSky?camera.local({x,y}):{x,y},point=fromPlanetScreen(local),r=moveRoomItem(state,el.dataset.roomItem,el.dataset.roomId,point.x,point.y);
 if(r.ok){if(state.oneSky)state.oneSky[el.dataset.roomItem][el.dataset.roomId]=local.page;const p=state.oneSky?camera.screen(toPlanetScreen(r.position),local.page):toPlanetScreen(r.position);setItemAnchor(el,p.x,p.y);el.classList.add('positioned');save();updateLifeView();}
});
function onScreen(d){return !state.oneSky||!!document.querySelector('.room-dust[data-dust="'+d.uid+'"]:not([data-beyond])')}
function nearbyOptions(scene,item){
 if(page!=='room'||placementMode||finishVisit||!userPrefs.visualEffects)return [];
 const visible=new Map([...scene].filter(([,v])=>starZone(v.d)===currentZone(state)&&(!item||onScreen(v.d))).map(([uid,v])=>[uid,{...v,spot:v.world||v.spot}]));
 const props=Array.from(item?[item]:document.querySelectorAll('.care-mode .decor[data-room-id]'),el=>{
  const id=el.dataset.roomId;
  const spot=state.roomPositions.furniture[id]||DEFAULT_DECOR[id]||
   fromPlanetScreen({x:parseFloat(el.style.left),y:parseFloat(el.style.top)});
  return {id,spot:el.hasAttribute('data-beyond')?null:worldPoint(spot,propPage(state,id))};
 });
 return playOptions(visible,props);
}
function nearbyPlay(scene,item){
 return playSchedule.choose(nearbyOptions(scene,item),selected()?.uid);
}
function tryIdlePlay(scene,now){
 if(page!=='room'||placementMode||skySwipe||skySlider||$('.one-sky[data-scrolling]')||skyMerge||roomDrag||finishVisit||exchanging()||reuniting()||riding()||reduced.matches||
    !userPrefs.visualEffects||dustPopupUid!==null||!$('#modal').classList.contains('hidden')||
    $('.room-playfield.touch-focus,.room-playfield .care-dock,.room-playfield [data-touch-phase],.room-playfield .press-pending,.room-playfield .moving-item')){
  playSchedule.pause(now);return;
 }
 if(!playSchedule.ready(now)||liveMotionKind()||$('.room-playfield .scooting,.scoot-words,.sky-visit,.room-dust.happy,.room-dust.rubbing'))return;
 if(document.hidden)return;
 const field=$('.care-mode .room-playfield');
 if(!field)return;
 const visible=new Map([...scene].filter(([,v])=>onScreen(v.d)));
 const options=[...nearbyOptions(visible),...lightPairs(visible,currentZone(state)),...reunions.open(reunionPairs(visible,currentZone(state)))];
 const boxes=new Map();
 function box(selector){
  if(!boxes.has(selector))boxes.set(selector,field.querySelector(selector)?.getBoundingClientRect());
  return boxes.get(selector);
 }
 const host=d=>field.querySelector('.room-dust[data-dust="'+d.uid+'"]');
 const body=d=>box('.room-dust[data-dust="'+d.uid+'"] .dust-body');
 const candidates=[];
 for(const choice of options){
  const a=body(choice.d),b=choice.other?body(choice.other):box('.decor[data-room-id="'+choice.id+'"] svg');
  if([a,b].some(r=>!r?.width||!r.height||r.right<=0||r.left>=innerWidth||r.bottom<=0||r.top>=innerHeight))continue;
  choice.bounds={left:Math.min(a.left,b.left),right:Math.max(a.right,b.right),top:Math.min(a.top,b.top),bottom:Math.max(a.bottom,b.bottom)};
  candidates.push(choice);
 }
 const light=playSchedule.lightTurn();
 function begin(pool,secondary){
  while(pool.length){
   const choice=playSchedule.choose(pool);
   const ok=choice.id==='reunion'?reunite(host(choice.d),host(choice.other),motionMs(getComputedStyle(field),'guide-welcome')*2.8,choice,userPrefs.language,()=>reunions.finished(choice)):
    choice.other?exchange(host(choice.d),host(choice.other),motionMs(getComputedStyle(field),'guide-welcome')*1.6,choice):
    startFurniturePlay(choice,{automatic:true,secondary});
   if(ok)return choice;
   pool.splice(pool.indexOf(choice),1);
  }
 }
 // A reunion has its own words, so nothing else plays beside it.
 const meeting=begin(candidates.filter(c=>c.id==='reunion'),false);
 if(meeting){reunions.started();playSchedule.played(now,meeting);return;}
 const plays=candidates.filter(c=>c.id!=='reunion');
 const first=begin(plays.filter(c=>!!c.other===light),false)||begin(plays.filter(c=>!!c.other!==light),false);
 if(!first)return;
 reunions.other();
 const second=begin(plays.filter(c=>separatePlays(first,c)),true);
 playSchedule.played(now,first,second);
}
// Two rides can finish in the same frame. Serialize their existing wish saves.
let wishSaves=Promise.resolve();
function startFurniturePlay(choice,{automatic=false,guided=false,secondary=false}={}){
 const {id,d}=choice;
 const host=$('.care-mode .room-dust[data-dust="'+d.uid+'"]');
 const item=$('.care-mode .decor[data-room-id="'+id+'"]');
 if(!host||!item||roomDrag||!$('#modal').classList.contains('hidden'))return;
 if(automatic){
  const rect=item.getBoundingClientRect();
  if(rect.bottom<=0||rect.top>=innerHeight||host.matches('.happy,.rubbing,.scooting,:active'))return;
 }else{
  if(host.classList.contains('scooting'))cancelScoot(host);
  if(!guided)item.focus({preventScroll:true});
 }
 const day=state.life.wishPlan?.day;
 const session=state;
 const complete=()=>{
  if(session.life.wishPlan?.stars[d.uid]?.kind!==0)return;
  wishSaves=wishSaves.then(()=>{if(session===state)return completePlayWish(d,id,day,guided);}).catch(console.error);
 };
 if(!userPrefs.visualEffects){complete();return;}
 const line=playCopy(id,tripCopy,true);
 const started=playAtFurniture(host,item.querySelector('svg'),motionMs(getComputedStyle(host),'guide-welcome'),reduced.matches,id,()=>{
  if(!secondary)sayInSky(d,line);
  complete();
 });
 if(!started)return false;
 if(!automatic)playSchedule.played(Date.now(),choice);
 if(!secondary){
  quietSpeech();
  playLiveMotion(host,d,'idle','happy',reduced.matches);
 }
 if(reduced.matches)complete();
 if(reduced.matches&&spoken.line(d,line))toast(displayCopy(dustName(d))+' · '+line);
 return true;
}
function clearFurnitureActions(){
 const card=document.getElementById('furnitureActions');
 if(card)exitSurface(card,()=>{card.remove();placeRoomPickups();});
 }
document.addEventListener('click',event=>{
 if(event.target.closest('[data-upgrade-furniture],[data-trip-upgrade]'))return;
 clearFurnitureActions();
 const action=event.target.closest('[data-furniture-play]');
 if(action){
  const prop=$('.care-mode .decor[data-room-id="'+action.dataset.furniturePlay+'"]');
  const choice=prop&&nearbyPlay(lifeScene(state),prop);
  if(choice&&choice.d.uid===Number(action.dataset.playUid))startFurniturePlay(choice);
  return;
 }
 const item=event.target.closest('.decor[data-room-item="furniture"]');
 if(!item||placementMode||Date.now()<suppressRoomClickUntil)return;
 showFurnitureActions(item);
});
function showFurnitureActions(item,refresh=false){
 const crafted=item.hasAttribute('data-trip-item'),i=Number(item.dataset.tripItem);
 const f=crafted?destinations[i]:FURNITURE.find(entry=>entry.id===item.dataset.roomId);
 if(!f)return;
 if(!refresh)hideDustPopup();
 const host=item.closest('.room-playfield').querySelector('#dustPopup');
 const lv=crafted?journal(state).levels[i]:furnitureLevel(state,f.id);
 const price=crafted?(lv<10?tripUpgradePrice(lv):null):upgradeCost(state,f.id);
 const name=crafted?f.furniture:f.name,art=crafted?tripFurnitureArt(i,lv):furnitureArt(f.id,lv);
 const effect=crafted?tripFurnitureEffect(f,lv):furnitureEffect(state,f.id);
 const storyAttr=crafted?`data-trip-story="${i}"`:`data-furniture-story="${f.id}:${lv-1}"`;
 const upgradeAttr=crafted?`data-trip-upgrade="${i}"`:`data-upgrade-furniture="${f.id}"`;
 const next=crafted?tripFurnitureEffect(f,lv+1):nextFurnitureEffect(f.id,lv);
 const clue=upgradePreview(crafted?f.art:f.id,lv,effect,next);
 const choice=nearbyPlay(lifeScene(state),item);
 let ride='';
 if(choice){
  const {id,d}=choice;
  const name=displayCopy(dustName(d))+(copies(d.id).length>1?' #'+d.uid:'');
  ride=`<button type="button" data-furniture-play="${id}" data-play-uid="${d.uid}" ${id==='rug'?'data-ring-ride':''} class="button secondary action-compact" translate="no">${esc(name)} · ${playCopy(id,tripCopy)}</button>`;
 }
 const content=`<div class="compact-top"><div class="compact-profile"><span class="furniture-portrait">${art}</span><div><div class="compact-name"><h2 id="furniturePopupName">${esc(name)}</h2><b>Lv.${lv}</b></div><p class="effect-badge">${esc(effect)}</p></div></div><div class="compact-actions"><button class="text-button" aria-label="이야기 읽기" title="이야기 읽기" ${storyAttr}>${uiIcon("story")}</button></div></div>${ride}${clueNote(clue,next?'Lv.'+(lv+1):tripCopy('최고 레벨','Max level'))}${crafted?'':cushionUpgradePreview(f.id,lv)}${furnitureUpgradeRow(crafted?f.art:f.id,lv,price,upgradeAttr)}`;
 if(refresh){
  const card=host.querySelector('#furnitureActions');
  if(card){card.innerHTML=content;return;}
 }
 storyEffects.beginDock();
 host.innerHTML=`<section id="furnitureActions" class="care-dock care-panel compact-dock" aria-labelledby="furniturePopupName">${content}</section>`;
 enterSurface(host.firstElementChild);
 enterSections(host.firstElementChild);
 placeRoomPickups();
}
function refreshFurnitureUpgrade(button){
 const trip=button.hasAttribute('data-trip-upgrade');
 const id=trip?Number(button.dataset.tripUpgrade):button.dataset.upgradeFurniture;
 const selector=trip?`[data-trip-upgrade="${id}"]`:`[data-upgrade-furniture="${id}"]`;
 const dock=button.closest('#furnitureActions');
 const card=button.closest('.furniture-card');
 $('#gold').textContent=walletCount(state.gold);
 $('.gold-wallet').setAttribute('aria-label',`골드 ${state.gold} · 상점 열기`);
 if(dock){
  const item=document.querySelector(trip?`[data-trip-item="${id}"]`:`[data-room-item="furniture"][data-room-id="${id}"]`);
  item.innerHTML=trip?tripFurnitureArt(id,journal(state).levels[id]):furnitureArt(id,furnitureLevel(state,id));
  showFurnitureActions(item,true);
  (dock.querySelector(selector+':enabled')||dock.querySelector('[data-design]')||dock.querySelector('button'))?.focus({preventScroll:true});
  updateGoldUI();
 }else if(card){
  const nextCardParent=card.parentElement,cardIndex=Array.from(nextCardParent.children).indexOf(card);
  const expanded=Array.from(card.querySelectorAll('details[open]'),d=>d.dataset.shelfSection);
  card.outerHTML=trip?tripShelfCard(id):ownedShelfCard(FURNITURE.find(f=>f.id===id));
  const updatedCard=nextCardParent.children[cardIndex];
  for(const section of updatedCard.querySelectorAll('details'))section.open=expanded.includes(section.dataset.shelfSection);
  for(const other of document.querySelectorAll('.furniture-card [data-upgrade-furniture],.furniture-card [data-trip-upgrade]')){
   const crafted=other.hasAttribute('data-trip-upgrade');
   const level=crafted?journal(state).levels[Number(other.dataset.tripUpgrade)]:furnitureLevel(state,other.dataset.upgradeFurniture);
   const price=crafted?tripUpgradePrice(level):upgradeCost(state,other.dataset.upgradeFurniture);
   other.disabled=state.gold<price;
   other.innerHTML=upgradeLabel(level,price);
  }
  const designId=trip?destinations[id].art:id;
  const next=document.querySelector(selector+':enabled')||document.querySelector(`[data-design="${designId}"]`)||document.querySelector(trip?`[data-trip-story="${id}"]`:`[data-furniture-story^="${id}:"]`);
  (next?.getClientRects().length?next:updatedCard.querySelector('summary'))?.focus({preventScroll:true});
 }else render();
}
function togglePlacementStarVisibility(){
 hidePlacementStars=!hidePlacementStars;
 render();
 const button=document.getElementById('togglePlacementStars');
 button?.focus({preventScroll:true});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.matches('.reduce-motion, .simple-effects'))return;
 button?.querySelectorAll('svg animate').forEach(animation=>animation.beginElement?.());
}
function zoneButton(){
 if(state.oneSky)return '';
 const total=zoneCount(state.roomLevel);
 if(total<2)return '';
 return `<button type="button" class="button secondary zone-switch" translate="no" data-zones aria-label="${tripCopy('공간 전환 및 배치','Switch and arrange zones')} · ${esc(zoneTitle(state,currentZone(state),tripCopy))}"><span>${esc(state.zones?.names?.[currentZone(state)]||tripCopy('공간','Zone'))}</span> ${currentZone(state)+1}/${total} ${uiIcon('next')}</button>`;
}
import {drawSky,validSky,skyLevel} from './personal-sky.mjs?v=galaxy-stories-100-20261213';
function mySkyEntry(){
 return state.roomLevel>=skyLevel?`<button data-card-part="action" class="button secondary full" data-my-sky>${tripCopy('나만의 별자리','My constellation')}</button>`:'';
}
function openMySky(edit=false){
 if(state.roomLevel<skyLevel)return;
 const t=tripCopy,title=t('나만의 별자리','My constellation');
 const saved=state.personalSky, portrait=id=>dustArt(id,2),label=id=>esc(displayCopy(getDust(id).name));
 const draft=saved?structuredClone(saved):{ids:[],shape:0,name:''};
 const stars=DUSTS.filter(d=>knownDust(state,d.id));
 if(saved&&!edit){
  storyModal('my-sky',()=>openMySky(),title,`<section class="zone-panel"><h3 class="sky-label" translate="no">${esc(saved.name||title)}</h3>
  ${drawSky(saved,portrait)}<p class="sky-label">${saved.ids.map(label).join(' · ')}</p>
  <button data-card-part="action" class="button secondary full" data-edit-sky>${t('별자리 수정','Edit constellation')}</button></section>`,()=>{
   $('[data-edit-sky]').onclick=()=>openMySky(true);
  });
  return;
 }
 const ids=draft.ids;
 storyModal(saved?'sky-editor':'my-sky',()=>openMySky(edit),title,`<form class="zone-panel" id="skyEditor">
 <div id="skyCanvas"></div>
 <div class="zone-actions" data-card-part="actions"><button data-card-part="action" type="button" class="button secondary" data-shape>${t('모양 변경','Change shape')}</button>
 <button data-card-part="action" type="submit" class="button primary" disabled></button></div>
 <label class="zone-select">${t('별자리 이름 (선택)','Name (optional)')}<input name="skyName" maxlength="16" placeholder="${title}"></label>
 <p data-card-part="description" class="help-text">${stars.length<5?t('도감에 서로 다른 별 5종을 모으면 저장할 수 있어요.','Discover five different stars to save a constellation.'):t('만난 별 5종을 고른 순서대로 이어요. 다시 누르면 선택이 풀려요.','Pick five stars in order. Tap again to deselect.')}</p>
 <div class="sky-stars">${stars.map(({id})=>`<button data-card-part="action" type="button" data-pick-star="${id}">${portrait(id)}<span>${label(id)}</span><b></b></button>`).join('')}</div></form>`,()=>{
  const form=$('#skyEditor'),input=form.elements.skyName,submit=form.querySelector('[type=submit]');
  input.value=draft.name;
  const buttons=form.querySelectorAll('[data-pick-star]');
  function update(){
   $('#skyCanvas').innerHTML=drawSky(draft,portrait);
   submit.textContent=t('저장','Save')+' · '+ids.length+'/5';
   submit.disabled=ids.length!==5;
   buttons.forEach(b=>{
    const n=ids.indexOf(b.dataset.pickStar);
    b.setAttribute('aria-pressed',String(n>=0));
    b.disabled=n<0&&ids.length===5;
    b.querySelector('b').textContent=n<0?'':n+1;
   });
  }
  buttons.forEach(b=>b.onclick=()=>{
   const id=b.dataset.pickStar,n=ids.indexOf(id);
   if(n>=0)ids.splice(n,1);else if(ids.length<5)ids.push(id);
   update();
  });
  $('[data-shape]').onclick=()=>{draft.shape=(draft.shape+1)%3;update();};
  form.onsubmit=async e=>{
   e.preventDefault();
   draft.name=input.value.trim();
   if(!validSky(state,draft))return toast(t('별과 이름을 확인해 주세요.','Check the selected stars and name.'));
   state.personalSky=draft;
   if(!await save(true)){
    if(saved)state.personalSky=saved;else delete state.personalSky;
    return toast(t('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));
   }
   openMySky();
   toast(t('별자리를 저장했어요.','Constellation saved.'));
  };
  update();
 });
}
document.addEventListener('click',e=>{if(e.target.closest('[data-my-sky]'))openMySky();});
async function changeZones(update){
 if(committing)return;
 const before=structuredClone(state);
 if(!update()){state=before;return openZones();}
 const home=roomResidents(state).filter(d=>starZone(d)===currentZone(state));
 if(home.length&&!home.some(d=>d.uid===state.selectedUid))state.selectedUid=home[0].uid;
 if(!await save(true)){
  state=before;
  return toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));
 }
 hideDustPopup();close();render();
}
function zoneDirection(z){
 const number=z+1;
 return '공간 '+number+([0,3,6].includes(number%10)?'으로':'로');
}
function favoritePlacementLabel(star,id){
 const target=propZone(state,id);
 if(starZone(star)===target)return tripCopy('좋아하는 설치물 곁에 놓기','Place star nearby');
 return tripCopy(zoneDirection(target)+' 이동해 곁에 놓기','Move star to Zone '+(target+1)+' and place nearby');
}
function spreadSummary(stars){
 // Run the actual distribution on isolated positions without copying story histories.
 const preview={roomLevel:state.roomLevel,decorations:state.decorations,starTrips:state.starTrips};
 const positions=stars.map(()=>({}));
 distributeZones(preview,positions);
 const separated=stars.filter((star,i)=>{
  const id=personality(star.id).favorite.id;
  return state.decorations.includes(id)&&starZone(star)===propZone(state,id)
   &&starZone(positions[i])!==propZone(preview,id);
 }).length;
 if(!separated)return '';
 return `<p data-card-part="description">${tripCopy('지금 같은 공간에 있는 별 '+separated+'마리가 좋아하는 설치물과 떨어져요.',
  separated===1?'One star will be separated from its favorite furniture.':separated+' stars will be separated from their favorite furniture.')}</p>`;
}
function openZones(){
 const t=tripCopy,active=currentZone(state),count=zoneCount(state.roomLevel);
 if(count<2)return;
 const stars=roomResidents(state),props=placedProps(state);
 const rows=Array.from({length:count},(_,z)=>{
  const n=stars.filter(d=>starZone(d)===z).length,f=props.filter(id=>propZone(state,id)===z).length;
  const label=t('별 '+n+' · 설치물 '+f,n+(n===1?' star':' stars')+' · '+f+(f===1?' furnishing':' furnishings'));
  return storyRow({title:zoneTitle(state,z,t)+(z===active?t(' · 현재',' · Here'):''),label,action:`translate="no" data-visit-zone="${z}"`,icon:z===active?'check':'next'});
 });
 const local=stars.some(d=>starZone(d)===active)||props.some(id=>propZone(state,id)===active);
 const summary=t('별 자리 '+homeCount(state)+' / '+roomCapacity(state)+' · 설치물 자리 '+props.length+' / '+furnitureLimit(state.roomLevel),'Star slots '+homeCount(state)+' / '+roomCapacity(state)+' · Furniture slots '+props.length+' / '+furnitureLimit(state.roomLevel));
 const body=`<section class="zone-panel"><h3 data-card-part="title">${summary}</h3>
 <p data-card-part="description" class="help-text">${t('자리와 생산 효과는 은하계 전체가 공유해요. 친구나 좋아하는 설치물은 같은 공간에 가까이 놓아 주세요.','Slots and production are shared. Keep friends and favorite furniture close in the same zone.')}</p>
 <div class="zone-actions" data-card-part="actions"><button data-card-part="action" class="button secondary" data-rename-zone>${t('이름 변경','Rename')}</button><button data-card-part="action" class="button secondary" data-studio>${t('현재 공간 꾸미기','Style this zone')}</button></div>
 ${mySkyEntry()}
 ${recordGroup(rows,'','divided','group')}
 ${local?`<button data-card-part="action" class="button primary full" data-transfer-zone>${t('별·설치물 옮기기','Move stars and furniture')}</button>`:''}
 ${stars.filter(d=>starZone(d)===active).length>9&&relatedZonePlan(state)?`<button data-card-part="action" class="button secondary full" data-related-zone>${t('친구·취향을 고려해 나누기','Arrange around friends and favorites')}</button>`:''}
 ${stars.length+props.length>1?`<button data-card-part="action" class="text-button detail-link" data-arrange-zone>${t('고르게 나누기','Spread out evenly')}</button>`:''}</section>`;
 storyModal('zones',openZones,t('은하계 공간','Galaxy zones'),body,()=>{
  const panel=$('.zone-panel');
  panel.querySelectorAll('[data-visit-zone]').forEach(b=>b.onclick=()=>{
   const z=Number(b.dataset.visitZone);
   if(z===active)return close();
   changeZones(()=>viewZone(state,z));
  });
  panel.querySelector('[data-rename-zone]').onclick=()=>openZoneName(active);
  const move=panel.querySelector('[data-transfer-zone]');
  if(move)move.onclick=openZoneMove;
  const related=panel.querySelector('[data-related-zone]');if(related)related.onclick=()=>openRelatedZones();
  const auto=panel.querySelector('[data-arrange-zone]');
  if(auto)auto.onclick=()=>storyModal('zone-spread',openZones,t('고르게 나누기','Spread out evenly'),`<section class="zone-panel"><p>${t('별 '+stars.length+'마리와 설치물 '+props.length+'개를 '+count+'개 공간에 순서대로 나눠요. 직접 정한 위치는 유지되지만 친구나 선호 설치물과 떨어질 수 있어요. 탐험 중인 별과 보관한 별은 그대로예요.','Spread '+stars.length+(stars.length===1?' star':' stars')+' and '+props.length+(props.length===1?' furnishing':' furnishings')+' across '+count+' zones. Custom positions stay, but friends and favorite furniture may be separated. Traveling and stored stars stay where they are.')}</p>${spreadSummary(stars)}<button data-card-part="action" class="button primary full" data-spread>${t('나누고 공간 1 보기','Apply and view Zone 1')}</button><button data-card-part="action" class="button secondary full" data-cancel-spread>${t('취소','Cancel')}</button></section>`,()=>{
   $('[data-cancel-spread]').onclick=stepBack;
   $('[data-spread]').onclick=()=>changeZones(()=>distributeZones(state,roomResidents(state)));
  });
 });
}
function openRelatedZones(mode='friends'){
 const t=tripCopy,plan=relatedZonePlan(state,mode);
 if(!plan)return openZones();
 const metric=(ko,en,n,total,near)=>`<div class="shared-record-row"><span><b>${t(ko,en)}</b><small>${t('같은 공간 '+n+' / '+total+' · 실제 근처 '+near,'Same zone '+n+' / '+total+' · Nearby '+near)}</small></span></div>`;
 storyModal('related-zones',()=>openRelatedZones(mode),t('친구·취향을 고려한 배치','Arrange around friends and favorites'),`<section class="zone-panel"><p>${t('현재 공간과 비어 있는 공간만 사용해요. 직접 정한 위치는 그대로 유지해요. 친구 우선에서는 자동 위치도 가까운 거리로 정해 저장하며, 확인 후에만 이동해요.','Use this zone and empty zones only. Custom positions stay. Friends first also saves suggested positions for automatically placed stars; nothing moves until confirmed.')}</p><div class="related-mode-choice" role="group" aria-label="${t('배치 기준','Arrangement priority')}">${['friends','favorites'].map(m=>`<button type="button" class="button ${mode===m?'primary':'secondary'}" data-related-mode="${m}" aria-pressed="${mode===m}">${m==='friends'?t('친구 우선','Friends first'):t('취향 우선','Favorites first')}</button>`).join('')}</div>${recordGroup([metric('선호 설치물','Favorite furniture',plan.favoriteTogether,plan.favoriteBefore,plan.favoriteNear),metric('현재 친구','Current friends',plan.pairsTogether,plan.pairsBefore,plan.pairsNear),...(plan.rememberedBefore?[metric('기록된 친구','Remembered friends',plan.rememberedTogether,plan.rememberedBefore,plan.rememberedNear)]:[])],'','divided','group')}<p class="help-text">${t('같은 공간에서도 거리가 멀면 바로 교감하지 않을 수 있어요.','Friends in the same zone may be too far apart to interact.')}</p>${recordGroup(plan.assignments.map(g=>`<div class="shared-record-row"><span><b>${esc(zoneTitle(state,g.zone,t))}</b><small>${t('별 '+g.uids.length+' · 선호 설치물 '+g.props.length,g.uids.length+' stars · '+g.props.length+' favorite furnishings')}</small></span></div>`),'','divided','group')}<button class="button primary full" data-apply-related>${t('이 배치 적용','Apply arrangement')}</button><button class="button secondary full" data-cancel-related>${t('취소','Cancel')}</button></section>`,()=>{
  for(const b of document.querySelectorAll('[data-related-mode]'))b.onclick=()=>openRelatedZones(b.dataset.relatedMode);
  $('[data-apply-related]').onclick=()=>{
   const latest=relatedZonePlan(state,mode);
   if(JSON.stringify(latest)!==JSON.stringify(plan)){openRelatedZones(mode);return toast(t('배치 정보가 바뀌었어요. 다시 확인해 주세요.','Arrangement changed. Please review again.'));}
   changeZones(()=>applyRelatedZonePlan(state,plan));
  };
  $('[data-cancel-related]').onclick=stepBack;
 });
}
function openZoneName(z){
 const t=tripCopy;
 storyModal('zone-name',()=>openZoneName(z),t('공간 이름 변경','Rename zone'),`<form class="zone-panel" id="zoneNameForm">
 <label class="zone-select">${zoneLabel(z,t)}<input name="zoneName" maxlength="16" autocomplete="off" placeholder="${zoneLabel(z,t)}" value="${esc(state.zones?.names?.[z]||'')}"></label>
 <p data-card-part="description" class="help-text">${t('최대 16자까지 입력할 수 있어요. 비워 두면 기본 이름으로 돌아가요.','Up to 16 characters. Leave blank to restore the default name.')}</p>
 <button data-card-part="action" class="button primary full" type="submit">${t('저장','Save')}</button></form>`,()=>{
  $('#zoneNameForm').onsubmit=e=>{
   e.preventDefault();
   const name=e.currentTarget.elements.zoneName.value;
   changeZones(()=>currentZone(state)===z&&renameZone(state,name));
  };
 });
}
function openZoneMove(){
 const t=tripCopy,z=currentZone(state);
 const choices=Array.from({length:zoneCount(state.roomLevel)},(_,i)=>i).filter(i=>i!==z);
 const row=(key,name,art,hint='')=>`<label class="zone-choice"><span aria-hidden="true">${art}</span><span>${esc(name)}${hint?`<small data-card-part="meta">${esc(hint)}</small>`: ''}</span>${checkControl(`value="${esc(key)}"`)}</label>`;
 const stars=roomResidents(state).filter(d=>starZone(d)===z).map(d=>{
  const favorite=personality(d.id).favorite;
  const location=propZone(state,favorite.id);
  const hint=state.decorations.includes(favorite.id)
   ?t('좋아하는 설치물 · ','Favorite · ')+displayCopy(favorite.name)+(location===z?'':' · '+zoneLabel(location,t)):'';
  return row('star-'+d.uid,displayCopy(dustName(d))+' · Lv.'+level(d.xp)+' #'+d.uid,dustPortrait(d),hint);
 });
 const props=placedProps(state).filter(id=>propZone(state,id)===z).map(id=>{
  const i=Number(id.slice(5)),trip=id.startsWith('trip-');
  return row(id,displayCopy(trip?destinations[i].furniture:find(FURNITURE,id).name),trip?tripFurnitureArt(i,journal(state).levels[i]):furnitureArt(id,furnitureLevel(state,id)));
 });
 const heading=t('옮길 공간','Destination');
 storyModal('zone-move',openZoneMove,t('별·설치물 옮기기','Move stars and furniture'),`<section class="zone-panel zone-move">
 <label class="zone-select"><span>${heading}</span><select id="zoneDestination" translate="no">${choices.map(i=>`<option value="${i}">${esc(zoneTitle(state,i,t))}</option>`).join('')}</select></label>
 <h3 translate="no">${esc(zoneTitle(state,z,t))}</h3>
 <div class="zone-items" role="group" aria-label="${t('옮길 항목','Items to move')}">${recordGroup([...props,...stars],'','divided','group')}</div>
 <button data-card-part="action" type="button" class="button primary full" data-move-items disabled>${t('선택한 항목 옮기기','Move selected items')}</button></section>`,()=>{
  const panel=$('.zone-panel'),apply=$('[data-move-items]');
  const keys=()=>Array.from(panel.querySelectorAll('input:checked'),el=>el.value);
  const destination=$('#zoneDestination');
  panel.onchange=()=>{
   const count=keys().length;
   const target=Number(destination.value);
   apply.disabled=!count;
   apply.textContent=count?t(count+'개 선택 · '+zoneDirection(target)+' 옮기기','Move '+count+' to Zone '+(target+1)):t('선택한 항목 옮기기','Move selected items');
  };
  apply.onclick=()=>changeZones(()=>transferZone(state,roomResidents(state),keys(),Number(destination.value)));
 });
}
document.addEventListener('click',e=>{
 const join=e.target.closest('[data-join-friend]');
 if(join)return placeStoryFriend(Number(join.dataset.joinFriend),false);
 if(e.target.closest('[data-zones]')&&!roomDrag)openZones();
});

// Cache geometry on the transient layer, never in a save. A claim removes
// only its own UID so the next button does not jump under a second tap.
function skyDrops(){
 const drops=visibleDrops(state);
 if(!state.oneSky)return drops;
 const displayed=new Map([...document.querySelectorAll('.room-dust[data-dust]')].map(el=>[Number(el.dataset.dust),el]));
 return drops.filter(d=>!displayed.get(d.uid)?.hasAttribute('data-beyond'));
}
function syncRoomPickups(layer,ready){
 const gold=roomResidents(state).filter(d=>starZone(d)===currentZone(state)&&ready.has(d.uid)&&onScreen(d));
 const drops=skyDrops();
 const layout=pickupLayouts.get(layer);
 if(!layout||gold.some(d=>!layout.gold.has(d.uid))||drops.some(d=>!layout.sparkle.has(d.uid))){
  placeRoomPickups(ready);
  return;
 }
 paintPickups(layer,layout,ready,gold,drops);
}
function paintPickups(layer,layout,ready,gold,drops){
 const byKind={gold:new Map(gold.map(d=>[d.uid,d])),sparkle:new Map(drops.map(d=>[d.uid,d]))};
 const previous=new Map([...layer.closest('.room-playfield').querySelectorAll('[data-pickup-key]')].map(el=>[el.dataset.pickupKey,el]));
 for(const group of layout.groups){
  const isGold=group.kind==='gold';
  const entries=group.uids.map(uid=>byKind[group.kind].get(uid)).filter(Boolean);
  const d=nextRoomReward(entries,state.selectedUid);
  if(!d)continue;
  const key=group.kind+'-'+group.uids[0];
  let button=previous.get(key);
  if(!button||(!isGold&&Number(button.dataset.dailySparkle)!==d.uid)){
   button?.remove();
   layer.insertAdjacentHTML('beforeend',isGold?goldBubble(d,ready.get(d.uid)):dailySparkleButton(d,true));
   button=layer.lastElementChild;
   button.dataset.pickupKey=key;
  }
  previous.delete(key);
  const parent=group.slot||layer;
  if(button.parentNode!==parent)parent.append(button);
  if(group.left!==undefined){
   if(button.style.left!==group.left)button.style.left=group.left;
   if(button.style.top!==group.top)button.style.top=group.top;
  }else if(button.style.left)button.removeAttribute('style');
  if(isGold){
   const amount=ready.get(d.uid);
   if(button.dataset.collectGold!==String(d.uid))button.dataset.collectGold=String(d.uid);
   const label=tripCopy(dustName(d)+' · 골드 '+amount+' 받기',dustName(d)+' · Collect '+amount+' gold');
   if(button.getAttribute('aria-label')!==label)button.setAttribute('aria-label',label);
  }
 }
 for(const button of previous.values())button.remove();
}
let directoryScroll=0;
function openDenseDirectory(){
 if(page!=='storage')return;
 const t=tripCopy,stars=roomResidents(state);
 const rows=stars.map(d=>{
  const name=dustName(d),zone=zoneLabel(starZone(d),t);
  const detail=(!state.oneSky&&zoneCount(state.roomLevel)>1?zone+' · ':'')+'Lv.'+level(d.xp);
  return `<button type="button" class="button secondary" data-dense-name="${esc(name.toLowerCase())}" data-dense-select="${d.uid}"><span>${esc(name)}${copies(d.id).length>1?' #'+d.uid:''}</span><small>${esc(detail)}</small></button>`;
 }).join('');
 modal(t('은하계에 있는 별','Stars in the galaxy'),`<section class="dense-directory"><label class="zone-select"><input placeholder="${t('별 이름으로 찾기','Find a star')}" aria-label="${t('별 이름으로 찾기','Find a star')}" id="denseDirectorySearch" type="search" autocomplete="off"></label><div id="denseDirectoryList">${rows}</div><p id="denseDirectoryEmpty" hidden>${t('찾는 별이 없어요.','No matching stars.')}</p></section>`,()=>{
  const list=$('#denseDirectoryList'),body=list.closest('.modal-body'),search=$('#denseDirectorySearch');
  body.scrollTop=directoryScroll;
  body.onscroll=()=>{if(!search.value&&list.isConnected)directoryScroll=body.scrollTop;};
  search.oninput=()=>{
   const q=search.value.trim().toLowerCase();let shown=0;
   for(const el of list.children){el.hidden=!el.dataset.denseName.includes(q)&&!el.querySelector('span').textContent.toLowerCase().includes(q);if(!el.hidden)shown++;}
   $('#denseDirectoryEmpty').hidden=shown!==0;
  };
  list.onclick=e=>{
   const b=e.target.closest('[data-dense-select]');
   if(!b)return;
   const uid=Number(b.dataset.denseSelect);
   go('room');focusRoomDust(uid,true);
  };
 });
}
function roomGestureTools(){return `<div class="room-placement">${zoneButton()}<button class="button ${placementMode?'primary':'secondary'}" id="togglePlacement" aria-pressed="${placementMode}" aria-label="${placementMode?'배치 끝내기':'배치하기'}" title="${placementMode?'배치 끝내기':'배치하기'}">${uiIcon(placementMode?'check':'move')}<span class="desktop-label">${placementMode?'배치 끝내기':'배치하기'}</span></button>${placementMode?`<button id="togglePlacementStars" class="button secondary" aria-label="별 숨기기" aria-pressed="${hidePlacementStars}" title="${hidePlacementStars?'별 다시 표시':'별 숨기기'}">${uiIcon(hidePlacementStars?'eyeOff':'eye')}<span class="desktop-label">${hidePlacementStars?'별 숨김':'별 표시'}</span></button>`:''}<small>${placementMode?'원하는 곳으로 끌어다 놓으세요':'길게 눌러도 옮길 수 있어요'}</small></div>`;}

function tripFurnitureEffect(destination,level){
 if(level>10)return null;
 if(level===1)return tripCopy('탐험 골드 보너스 없음','No expedition gold bonus');
 return tripCopy('배치 시 '+destination.name+' 탐험 골드 +'+(level-1),'Placed · '+displayCopy(destination.name)+' +'+(level-1)+' gold per expedition');
}
function nextFurnitureEffect(id,level){
 if(level>=10)return null;
 return furnitureEffect({...state,furnitureLevels:{...state.furnitureLevels,[id]:level+1}},id);
}
function upgradePreview(id,level,current,next){
 if(!next)return tripCopy('모든 강화가 끝났어요.','All upgrades complete.');
 const effect=current===next?tripCopy('효과 동일','Same effect'):displayCopy(next);
 const title=FURNITURE_STORIES[id]?.[level]?.[0];
 return title?effect+tripCopy(' · 새 이야기 〈'+title+'〉',' · New story: '+displayCopy(title)):effect;
}
function upgradeLabel(level,price){
 return paymentLabel('gold',price,state.gold,tripCopy('Lv.'+(level+1)+' 강화','Upgrade to Lv.'+(level+1)),tripCopy);
}
function upgradeLock(level,price){
 const target=upgradeGalaxy[level+1];
 const cost=price.toLocaleString(userPrefs.language);
 return '<small data-card-part="meta">'+tripCopy(cost+'골드 · 은하계 Lv.'+target+'부터 강화 가능',cost+' gold · Unlocks at galaxy Lv.'+target)+'</small>';
}
function furnitureUpgradeRow(id,level,price,action){
 const upgrade=price===null?'':!canUpgrade(state,level)?upgradeLock(level,price):`<button class="button primary action-compact" ${action} ${state.gold<price?'disabled':''}>${upgradeLabel(level,price)}</button>`;
 return ornamentControls(id,level,false,upgrade);
}
function cushionUpgradePreview(id,lv){
 if(id!=='cushion'||lv>=10)return '';
 const d=selected()||inRoom(state)[0];if(!d)return '';
 const placed={...state,decorations:[...new Set([...state.decorations,id])],furnitureLevels:{...state.furnitureLevels,[id]:lv}};
 const current=goldAmount(placed,d),next=goldAmount({...placed,furnitureLevels:{...placed.furnitureLevels,[id]:lv+1}},d);
 return `<p class="next-furniture-effect">${esc(tripCopy(dustName(d)+' · 설치 시 1회 생산량 '+current+' → '+next,dustName(d)+' · Gold produced per cycle '+current+' → '+next))}</p>`;
}
function furnitureCard(f){
 const owned=state.ownedFurniture.includes(f.id), on=installed(state,f.id);
 // 아직 얻지 않은 설치물은 획득 조건을 줄에 바로 적고, 조건을 채웠을 때만 받기 버튼을 둔다. 오른쪽 아이콘은 이야기를 연다.
 if(!owned){
  const name=esc(displayCopy(f.name)),{condition,ready}=furnitureQuest(state,f.id);
  const claim=hasFurnitureSpace(state)?tripCopy('받아서 놓기','Claim and place'):tripCopy('받아서 보관','Claim and store');
  return `<article class="furniture-card furniture-card-compact" data-card-surface="row"><div class="furniture-compact-main"><span class="furniture-compact-art" style="--furniture-color:${f.color}">${furnitureArt(f.id,1)}</span><div class="furniture-compact-copy"><b data-card-part="title">${f.name}</b><span class="effect-badge">${furnitureEffect(state,f.id)}</span>${ready?'':`<p data-card-part="description">${esc(displayCopy(condition))}</p>`}</div></div>${ready?`<button type="button" class="button reward action-compact furniture-compact-claim" data-card-part="action" data-claim-furniture="${f.id}" aria-label="${name} · ${claim}">${tripCopy('받기','Claim')}</button>`:''}<button type="button" class="text-button furniture-compact-story" data-furniture-story="${f.id}:0" aria-label="${name} · ${tripCopy('이야기 보기','View stories')}" title="${tripCopy('이야기 보기','View stories')}">${uiIcon('story')}</button></article>`;
 }
 const lv=furnitureLevel(state,f.id), price=upgradeCost(state,f.id);
 let growth='';
 if(owned){
  const next=nextFurnitureEffect(f.id,lv);
  growth=(next?clueNote(next,'다음 레벨'):'<p data-card-part="meta" class="next-furniture-effect">모든 효과와 이야기가 열렸어요.</p>')+
   `<p data-card-part="description">${esc(FURNITURE_STORIES[f.id][lv-1][0])}</p>
    ${cushionUpgradePreview(f.id,lv)}${furnitureUpgradeRow(f.id,lv,price,`data-upgrade-furniture="${f.id}"`)}`;
 }
 return `<article class="furniture-card ${on?'placed':''}" data-card-surface="card"><h2 class="furniture-heading" data-card-part="title">${f.name}</h2>
  <div class="furniture-picture" data-card-part="media" style="--furniture-color:${f.color}">${furnitureArt(f.id,lv)}<span data-card-part="meta">${on?'우리 은하계에 있어요':'보관 중 · 효과 쉼'} · Lv.${lv} / 10</span></div>
  <div class="furniture-info"><span class="effect-badge">${furnitureEffect(state,f.id)}</span>${growth}
   <div class="furniture-toolbar" data-card-part="actions"><button class="button secondary action-compact" data-card-part="action" ${!on&&!hasFurnitureSpace(state)?'disabled':''} data-furniture="${f.id}">${on?'회수하기':hasFurnitureSpace(state)?'은하계에 설치':tripCopy('자리 가득 참','No free slots')}</button></div>
  </div>
  <button type="button" class="text-button detail-link card-footer-action furniture-story-footer" data-card-part="footer" data-furniture-story="${f.id}:${Math.max(0,lv-1)}">${tripCopy('설치물 상세','Furniture details')}</button></article>`;
}
function openNariShelf(id,upgrade){
 storageTab='furniture';
 go('storage');
 if(id==='placed')return followShelfMove('.inventory-shelf-card.placed :is([data-furniture],[data-trip-place])');
 const trip=id.startsWith('trip-');
 const attr=upgrade?(trip?'trip-upgrade':'upgrade-furniture'):(trip?'trip-place':'furniture');
 const selector='[data-'+attr+'="'+(trip?id.slice(5):id)+'"]';
 if(!upgrade)return followShelfMove(selector);
 const panel=$('#storagePanel '+selector)?.closest('details');
 if(panel){
  panel.open=true;
  panel.querySelector('summary')?.focus({preventScroll:true});
  panel.scrollIntoView({block:'center',behavior:'instant'});
 }
}
function followShelfMove(selector){
 const button=document.querySelector('#storagePanel '+selector);
 if(!button)return;
 button.focus({preventScroll:true});
 button.closest('article')?.scrollIntoView({block:'center',behavior:'instant'});
}
function shelfHeader(title,art,placed,attribute,level){
 const full=!!level&&!placed&&!hasFurnitureSpace(state);
 const action=full?tripCopy('자리 가득 참','No free slots'):placed?tripCopy('보관하기','Store'):tripCopy('은하계에 설치','Place in galaxy');
 return `<header class="inventory-card-header">
  <div class="inventory-card-identity">${art}<div>${level?`<small data-card-part="meta">Lv.${level} / 10</small>`:''}<h2 data-card-part="title">${esc(title)}</h2></div></div>
  <button type="button" class="button ${placed?'secondary':'primary'} action-compact" data-card-part="action" ${attribute} title="${action}" aria-label="${esc(displayCopy(title))} · ${action}" ${full?'disabled':''}>${full?action:uiIcon(placed?'storage':'home')}</button></header>`;
}
function leveledShelfCard({title,art,id,level,placed,placement,effect,next,price,upgrade,story,detail,unlockHint}){
 const summary=unlockHint||effect;
 let growth=`<small data-card-part="meta">${tripCopy('최고 레벨','Max level')}</small>`;
 if(next){
  const heading='Lv.'+(level+1)+(unlockHint?tripCopy(' 강화 비용',' cost'):tripCopy(' 강화 결과',' upgrade'));
  const preview=unlockHint?'':`<p data-card-part="description">${esc(upgradePreview(id,level,effect,next))}</p>`;
  const upgradeButton=canUpgrade(state,level)
   ?`<button class="button secondary action-accent action-compact" data-card-part="action" ${upgrade} ${state.gold<price?'disabled':''}>${upgradeLabel(level,price)}</button>`
   :upgradeLock(level,price);
  growth=`<details class="ui-disclosure" data-shelf-section="growth">
   ${disclosureSummary(tripCopy('강화 관리','Manage upgrades'))}
   <section class="shelf-growth"><h3 data-card-part="title">${heading}</h3>${preview}${cushionUpgradePreview(id,level)}${upgradeButton}</section>
  </details>`;
 }
 return `<article class="furniture-card inventory-shelf-card ${placed?'placed':''}" data-card-surface="card">
  ${shelfHeader(title,art,placed,placement,level)}
  <p data-card-part="description">${esc(summary)}</p>
  ${growth}
  <button type="button" class="text-button detail-link card-footer-action" data-card-part="footer" ${detail}>${tripCopy('설치물 상세','Furniture details')}</button></article>`;
}
function ownedShelfCard(f){
 const level=furnitureLevel(state,f.id);
 const next=nextFurnitureEffect(f.id,level);
 return leveledShelfCard({title:f.name,art:furnitureArt(f.id,level),id:f.id,level,placed:installed(state,f.id),
  placement:`data-furniture="${f.id}"`,effect:furnitureEffect(state,f.id),next,price:upgradeCost(state,f.id),
  upgrade:`data-upgrade-furniture="${f.id}"`,story:FURNITURE_STORIES[f.id][level-1][0],detail:`data-furniture-story="${f.id}:${level-1}"`});
}
const ringNotes=[
 '사진을 펼쳐 놓고도 둘이 앉을 자리가 남네. 딱 이만큼이면 되겠다.',
 '빈자리가 아직 따뜻해. 돌아올 때까지 나도 옆에 앉아 있어야지.',
 '실밥에 초록 가루가 묻었네. 오늘은 어디까지 다녀왔을까?',
 '조금씩 옆으로 구르니까 내 자리까지 생겼어.',
 '고리가 살짝 들썩였어. 이번엔 누가 돌아왔을까?',
 '기운 자리가 금방 보이네. 나는 이 한 땀이 제일 마음에 들어.',
 '어제까진 없던 색이야. 옆자리 친구랑 꼭 닮았네.',
 '저녁빛이 빈자리를 먼저 데워 뒀어. 돌아오면 포근하겠다.',
 '리본이 한쪽으로 기울었네. 별이 묶은 그대로 두고 싶어.',
 '눈을 감고 만져도 처음 기운 자리를 찾을 수 있어.'
];
const seenFurnitureChapters=new Set();
function firstFurnitureRead(key){
 const firstRead=!seenFurnitureChapters.has(key);
 seenFurnitureChapters.add(key);
 return firstRead;
}
function furnitureStoryHero(id,lv){
 return `<div class="furniture-story-art">${furnitureArt(id,lv||1)}</div>
 <div class="compact-name furniture-story-status"><b>Lv.${lv} / 10</b><span class="effect-badge">${esc(furnitureEffect(state,id))}</span></div>`;
}
function furnitureBook(id,returnIndex=null){
 const f=FURNITURE.find(item=>item.id===id);
 if(!f)return;
 const lv=furnitureLevel(state,id);
 const stories=FURNITURE_STORIES[id];
 // 잠긴 이야기는 바로 다음 한 편만 보여 주고 나머지는 편수로 묶는다. 받기 전에는 받는 방법이 첫 조건을 대신한다.
 const shown=lv?Math.min(lv+1,stories.length):0,later=stories.length-shown;
 const rows=stories.slice(0,shown).map(([title],i)=>{
  const open=i<lv;
  return storyStep(open,{title:open?title:tripCopy('다음 이야기','Next story'),label:open?'Lv.'+(i+1):tripCopy('Lv.'+(i+1)+'에 열려요','Unlocks at Lv.'+(i+1)),available:open,action:`data-furniture-chapter="${id}:${i}" ${returnIndex===i?'aria-current="true"':''}`});
 }).join('');
 storyModal('furniture-list',()=>furnitureBook(id,returnIndex),f.name+'의 작은 이야기',`${furnitureStoryHero(id,lv)}
 ${lv?ornamentControls(id,lv,true):''}
 ${lv?'':'<p>별빛 임무에서 보상을 받으면 첫 이야기가 열려요.</p>'}
 ${rows?`<ol class="growth-timeline" role="list" aria-label="설치물 이야기 목록">${rows}</ol>`:''}
 ${later?`<p class="furniture-story-rest" data-card-part="meta">${tripCopy((lv?'이후 이야기 ':'이야기 ')+later+'편',later+(lv?' more':'')+(later===1?' story':' stories'))}</p>`:''}`,()=>{
  if(returnIndex!==null) $('#modal [aria-current="true"][data-furniture-chapter]')?.focus();
 });
}
function readFurnitureChapter(id,i){
 const lv=furnitureLevel(state,id),f=FURNITURE.find(item=>item.id===id);
 if(!f||!Number.isInteger(i)||i<0||i>=lv)return;
 const chapter=FURNITURE_STORIES[id][i];
 storyModal('furniture',()=>readFurnitureChapter(id,i),esc(chapter[0]),`<div class="furniture-story-art">${furnitureArt(id,lv)}</div>
 <p class="help-text">${esc(f.name)}</p>
 ${storyParagraph(chapter[1],firstFurnitureRead(id+':'+i),'story-body')}
 ${id==='rug'&&i===0&&!state.adventureCount?`<button class="button secondary full" data-quest-guide="today">${tripCopy('나리와 첫 탐험 준비하기','Plan your first expedition with Nari')}</button>`:''}
 ${id==='rug'?storyNote('나리의 노트',ringNotes[i]):''}
 ${id==='rug'&&i===0?storyNote('루미의 관측 노트 · 장미성운','사진 속 꽃의 가운데를 들여다보세요. 그곳에는 NGC 2244라는 별무리가 있어요. 이 별들이 내보내는 빛과 항성풍이 주변 가스를 밀어내 가운데에 빈 공간이 생겨요.',{
  source:'https://apod.nasa.gov/apod/ap240214.html',sourceLabel:'NASA에서 장미성운 사진 보기'
 }):''}
 ${storyNavigation(tripCopy,i>0 && `data-furniture-chapter="${id}:${i-1}"`,i+1<lv && `data-furniture-chapter="${id}:${i+1}"`,tripCopy('설치물 이야기','Furniture stories'),i+1,lv)}`,null,{key:'furniture-list',open:()=>furnitureBook(id,i)});
 rememberReading('item-'+id,i);
}

function roomPriceText(currency, amount) {
 const value=amount.toLocaleString(userPrefs.language);
 return currency==='gold' ? tripCopy(value+'골드',value+' gold') : tripCopy('반짝이 '+value+'개',value+' sparkles');
}
function roomCostText(room) {
 const sparkles=roomPriceText('sparkles',room.cost);
 return room.goldCost ? roomPriceText('gold',room.goldCost)+tripCopy(' 또는 ',' or ')+sparkles : sparkles;
}
function roomPaymentControls(room) {
 if (!room.goldCost) {
  const missing=Math.max(0,room.cost-state.sparkles);
  const have=state.sparkles.toLocaleString(userPrefs.language),cost=room.cost.toLocaleString(userPrefs.language);
  const funds=tripCopy(`반짝이 보유 ${have}개 · 필요 ${cost}개`,`Sparkles: ${have} owned, ${cost} needed`);
  const action=missing ? tripCopy(`반짝이 ${missing.toLocaleString('ko')}개 부족`,`Need ${missing.toLocaleString('en')} more ${missing===1?'sparkle':'sparkles'}`) : tripCopy('은하계 넓히기','Expand galaxy');
  return `<div class="room-payment" data-card-layout="related">
   <div class="room-funding-label" data-card-part="meta"><span>${uiIcon('sparkle')}${tripCopy('반짝이','Sparkles')}</span><span>${tripCopy(`보유 ${have} / 필요 ${cost}`,`${have} owned / ${cost} needed`)}</span></div>
   <progress value="${Math.min(state.sparkles,room.cost)}" max="${room.cost}" aria-label="${funds}"></progress>
   <button class="button primary full" data-card-part="action" data-upgrade-room="sparkles" data-target-level="${room.level}" ${missing?'disabled':''}>${action}</button></div>`;
 }
 const currencies=['gold','sparkles'];
 const buttons=currencies.map(currency=>{
  const cost=currency==='gold'?room.goldCost:room.cost;
  const price=roomPriceText(currency,cost);
  const balance=state[currency];
  const missing=cost-balance;
  const count=balance.toLocaleString(userPrefs.language);
  const detail=missing>0 ? tripCopy('보유 '+count+' · '+missing.toLocaleString('ko')+' 부족','Have '+count+' · Need '+missing.toLocaleString('en')+' more') : tripCopy('확장 후 '+(balance-cost).toLocaleString('ko'),'After: '+(balance-cost).toLocaleString('en'));
  const hint=missing>0?tripCopy(missing.toLocaleString('ko')+' 부족','Need '+missing.toLocaleString('en')+' more'):detail;
  const name=tripCopy(price+'로 은하계 넓히기','Expand galaxy for '+price)+' · '+detail;
  return `<button type="button" class="button secondary action-accent" data-card-part="action" data-upgrade-room="${currency}" data-target-level="${room.level}" aria-label="${name}" title="${name}" ${missing>0?'disabled':''}>
   <span>${uiIcon(currency==='gold'?'gold':'sparkle')}${cost.toLocaleString(userPrefs.language)}</span><small data-card-part="meta">${hint}</small></button>`;
 }).join('');
 return `<div class="room-payment" data-card-layout="related">
  <div class="room-payment-options growth-prices" data-card-part="actions" role="group" aria-label="${tripCopy('확장에 쓸 재화 선택','Choose a currency to expand')}">${buttons}</div></div>`;
}
// The reference guide includes every level, including the current one.
function growthLevelTable(lo,hi,current){
 const rows=ROOMS.slice(lo-1,hi).map(room=>{
  // Earlier levels show their base limits, without grandfathered slots from a later save.
  const r=currentRoom(room.level<current?{roomLevel:room.level,oneSky:state.oneSky?{home:0,storage:0}:undefined}:{...state,roomLevel:room.level});
  const here=room.level===current;
  return `<tr${here?' aria-current="step"':''}><th scope="row">Lv.${room.level}${here?`<small>${tripCopy('현재','Current')}</small>`:''}</th>
   <td>${r.capacity} / ${furnitureLimit(room.level)}<small>${tripCopy('보관함 ','Storage ')}${r.storage}</small></td>
   <td>${room.level===1?tripCopy('시작','Start'):roomCostText(room)}<small>${tripCopy('골드 보상','Gold bonus')} +${r.bonus}%</small></td></tr>`;
 }).join('');
 return `<table class="growth-levels"><thead><tr><th scope="col">${tripCopy('레벨','Level')}</th><th scope="col">${tripCopy('별 / 설치물','Stars / Furniture')}</th><th scope="col">${tripCopy('확장 비용','Expansion cost')}</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function growthSteps(){
 return roadmap({oneSky:!!state.oneSky,chapters:ROOM_CHAPTERS,furniture:FURNITURE,gates:unlockGalaxy,upgrades:upgradeGalaxy,limit:furnitureLimit,t:tripCopy,translate:x=>esc(displayCopy(x)),routes:QUESTS,routeGate:routeUnlockLevel});
}
function growthUnlocks(level,steps){
 const chapter=ROOM_CHAPTERS.find(c=>c.level===level);
 const title=chapter&&esc(displayCopy(chapter.title));
 const existing=state.roomGrowth.legacyRoutes?QUESTS.map(q=>esc(displayCopy(q.name))+tripCopy(' 열림',' opens')):[];
 const labels=(steps.find(([l])=>l===level)?.[1]||[]).filter(x=>x!==title&&x!==tripCopy('설치물 자리 +1','+1 furniture slot')&&!existing.includes(x));
 if(level===10)labels.push(tripCopy('먼 하늘 원정','Distant expedition'));
 return labels;
}
function expansionReceipt(previous){
 const room=currentRoom(state),n=room.level;
 const features=growthUnlocks(n,growthSteps()),gains=state.oneSky?[tripCopy('먼지가 조금 걷혔어요','The dust has thinned')]:[];
 const delta=(label,a,b)=>{if(b>a)gains.push(label+' +'+(b-a));};
 delta(tripCopy('별 자리','Star spaces'),previous.capacity,room.capacity);
 delta(tripCopy('설치물 자리','Furniture slots'),furnitureLimit(previous.level),furnitureLimit(n));
 delta(tripCopy('보관함','Storage'),previous.storage,room.storage);
 if(room.bonus>previous.bonus)gains.push(tripCopy('골드 보상','Gold bonus')+' '+previous.bonus+'% → '+room.bonus+'%');
 const story=galaxyStory(n);
 const label=story.chapter?tripCopy('새 이야기 읽고 보상 받기','Read new story to claim reward'):tripCopy('새 이야기 읽기','Read new story');
 const link=storyRow({surface:'row',title:galaxyStoryTitle(story),label,action:`data-room-story="${n}"`,unread:true});
 const title=n===100?tripCopy('마지막 은하계 도착','Final galaxy reached'):tripCopy('확장 완료','Expansion complete');
 const unlocks=features.length>1?`<details class="ui-disclosure">
  ${disclosureSummary(tripCopy('새로 열린 항목 '+features.length+'개',features.length+' new unlocks'))}
  <ul class="room-next-unlocks">${features.map(item=>`<li>${item}</li>`).join('')}</ul>
 </details>`:features.length?`<p data-card-part="description">${features[0]}</p>`:'';
 return `<section data-growth-result data-card-surface="row" data-card-layout="related" tabindex="-1" aria-labelledby="growth-title">
  <div class="growth-summary">
   <header data-growth-sky role="status">
    <small data-card-part="meta">${title}</small>
    <h3 id="growth-title" data-card-part="title">Lv.${previous.level} → Lv.${n}</h3>
   </header>
   ${gains.length?`<div class="expansion-gains" data-card-part="description">${gains.map(item=>`<span>${item}</span>`).join('')}</div>`:''}
   ${unlocks}
  </div>
  ${link}
 </section>`;
}
function currentGalaxyDetails(r,hasNext){
 const {used,away}=starSpaceCounts(r);
 const label=tripCopy('별 자리 ','Star spaces ')+used+' / '+r.capacity;
 const spaces=[away&&tripCopy('귀환 자리 '+away+'개 포함',away+' reserved for return'),tripCopy('설치물 자리 ','Furniture slots ')+placedCount(state)+' / '+furnitureLimit(r.level),tripCopy('보관함 '+r.storage+'자리',r.storage+' storage spaces'),tripCopy('골드 보상','Gold bonus')+' +'+r.bonus+'%'];
 return `<div class="growth-path" data-card-surface="card">
  ${hasNext?'<div class="galaxy-milestones" aria-hidden="true"><i></i></div>':''}
  <div class="galaxy-current"><header><b data-card-part="title"><span aria-current="step">Lv.${r.level}</span> · ${esc(displayCopy(r.name))}</b><small data-card-part="meta">${label}</small></header>
  <p data-card-part="meta">${spaces.filter(Boolean).join(' · ')}</p></div></div>`;
}
function expansionCard(r,next,steps,map=false,milestone=galaxyMilestone(r,steps)){
 const immediate=milestone?.target===next.level?milestone:null;
 const target=currentRoom({...state,roomLevel:next.level});
 const change=(label,before,after)=>{
  if(before===after)return '';
  const value=typeof before==='number'?'+'+(after-before):before+' → '+after;
  return `<span>${label} <strong>${value}</strong></span>`;
 };
 const changes=[
  change(tripCopy('별 자리','Star spaces'),r.capacity,target.capacity),
  change(tripCopy('설치물 자리','Furniture slots'),furnitureLimit(r.level),furnitureLimit(target.level)),
  change(tripCopy('보관함','Storage'),r.storage,target.storage),
  change(tripCopy('골드 보상','Gold bonus'),r.bonus+'%',target.bonus+'%')
 ];
 const unlocks=growthUnlocks(next.level,steps).filter(item=>item!==immediate?.title);
 const story=galaxyStory(next.level);
 unlocks.push(tripCopy('열리는 이야기 · ','Story unlock · ')+esc(galaxyStoryTitle(story)));
 if(story.chapter)unlocks.push(tripCopy('읽고 받는 보상 · ','Story reward · ')+esc(displayCopy(story.chapter.reward)));
 if(r.name!==target.name)unlocks.unshift(esc(displayCopy(target.name)));
 const items=`<ul class="room-next-unlocks">${unlocks.map(label=>`<li>${label}</li>`).join('')}</ul>`;
 const short=state.gold<next.goldCost&&state.sparkles<next.cost;
 const gather=short&&roomResidents(state).length
  ?`<button type="button" class="button secondary full" data-guide-pet data-card-part="action">${uiIcon('sparkle')}${tripCopy('별 쓰다듬어 반짝이 모으기','Pet a star for sparkles')}</button>`:'';
 const heading=map?`<b data-card-part="title">${tripCopy('Lv.'+target.level+' 확장','Expand to Lv.'+target.level)}</b>`:'';
 return `<section class="galaxy-expansion" data-card-layout="related" data-card-surface="${map?'card':'row'}">
  <header class="expansion-preview">${heading}${items}</header>
  ${immediate?.html||''}
  <div class="expansion-gains" data-card-part="description">${changes.join('')}</div>
  ${roomPaymentControls(next)}${gather}
 </section>`;
}
function galaxyStoryTitle(story){return story.enTitle?tripCopy(story.title,story.enTitle):displayCopy(story.title);}
function galaxyEpisode(level){
 const story=galaxyStory(level),read=galaxyStoryRead(state,level);
 const claimed=story.chapter&&state.roomGrowth.claimed.includes(level);
 const pending=story.chapter&&read&&!claimed;
 const label=claimed?tripCopy('보상 받음','Reward claimed')
  :pending?tripCopy('받을 보상 · ','Reward available · ')+displayCopy(story.chapter.reward)
  :read?tripCopy('읽은 이야기','Read')
  :story.chapter?tripCopy('새 이야기 · 보상 있음','New story · Includes a reward'):tripCopy('새 이야기','New story');
 return {title:'Lv.'+level+' · '+galaxyStoryTitle(story),label,unread:!read,
  action:`data-room-story="${level}"${pending?' data-story-reward-ready':''}`};
}
function pendingGalaxyRewards(){
 return ROOM_CHAPTERS.filter(c=>c.level<=state.roomLevel&&galaxyStoryRead(state,c.level)&&!state.roomGrowth.claimed.includes(c.level));
}
function galaxyEpisodes(start,map=false){
 const {unlocked,read}=galaxyStoryProgress(state);
 const groups=galaxyStoryGroups(state);
 const pending=pendingGalaxyRewards();
 const hasReward=group=>pending.some(c=>group.levels.includes(c.level));
 const hasNew=group=>group.read<group.levels.length;
 const current=groups.find(group=>group.lo===start)||groups.find(hasReward)||groups.findLast(hasNew)||groups.at(-1);
 const range=group=>'Lv.'+group.lo+(group.hi===group.lo?'':'–'+group.hi);
 const picker=groups.length===1?`<b>${range(current)}</b>`:
  `<select id="${map?'galaxyMapRange':'galaxyAlbumRange'}" aria-label="${tripCopy('이야기 레벨 구간','Story level range')}">${groups.map(group=>{
   const hint=hasReward(group)?tripCopy(' · 받을 보상',' · Reward ready'):hasNew(group)&&group!==current?' •':'';
   return `<option value="${group.lo}" ${group===current?'selected':''}>${range(group)}${hint}</option>`;
  }).join('')}</select>`;
 const progress=tripCopy(read+' / '+unlocked+'편 읽음',read+' / '+unlocked+' read');
 const rows=current.levels.map(level=>{
  const episode=galaxyEpisode(level);
  const chapter=galaxyStory(level).chapter;
  const ready=pending.some(c=>c.level===level);
  const claimed=chapter&&state.roomGrowth.claimed.includes(level);
  const prize=claimed?uiIcon('check'):chapter?uiIcon('gift')+(chapter.essence?icon(chapter.essence)+'×3':''):'';
  const label=episode.title+' · '+episode.label;
  const action=map?`data-room-story="${level}"`:`id="album-galaxy-${level}" data-album-galaxy="${level}"`;
  return `<button type="button" class="album-episode" ${action} aria-label="${esc(label)}"${ready?' data-story-reward-ready':''}>
   <span>${esc(episode.title)}</span>${episode.unread?albumDot:''}${prize?`<small>${prize}</small>`:''}${uiIcon('next')}
  </button>`;
 });
 return `<div class="album-galaxy-heading">${picker}<progress value="${read}" max="${unlocked}" aria-label="${progress}"></progress></div>`+rows.join('');
}

function galaxyRewardCards(pending){
 const card=c=>`<div class="growth-prize" data-card-layout="related">
  <header><b>${tripCopy('이야기 보상','Story reward')}</b><small data-card-part="meta">Lv.${c.level} · ${esc(displayCopy(c.title))}</small></header>
  <span aria-hidden="true">${ornamentArt(c.level)}</span>
  <div>
  <b>${esc(displayCopy(c.reward)).split(' · ').join('<br>').replace(/×[0-9]+|[0-9]+개/g,'<strong>$&</strong>')}</b></div>
  <button class="button reward action-compact" data-card-part="action" data-room-reward="${c.level}" aria-label="${esc(displayCopy(c.reward))} · ${tripCopy('받고 놓기','Claim &amp; place')}">${tripCopy('받고 놓기','Claim &amp; place')}</button>
 </div>`;
 if(!pending.length)return '';
 return card(pending[0])+(pending.length>1?`<details class="ui-disclosure galaxy-rewards" data-story-section="galaxy-rewards">
  ${disclosureSummary(tripCopy('남은 보상 '+(pending.length-1)+'개','More rewards ('+(pending.length-1)+')'),'',true)}
  ${pending.slice(1).map(card).join('')}
 </details>`:'');
}
function galaxyStoryRows(pending){
 const {firstUnread,read,unlocked}=galaxyStoryProgress(state);
 const progress=tripCopy(read+' / '+unlocked+'편',read+' / '+unlocked+' read');
 const shortcuts=[];
 if(firstUnread){
  const episode=galaxyEpisode(firstUnread);
  const label=galaxyStory(firstUnread).chapter?tripCopy('읽고 보상 받기','Read for reward'):null;
  shortcuts.push(storyRow({...episode,label,surface:'row',action:episode.action+' data-galaxy-next-story'}));
 }
 const archive=`<details class="ui-disclosure galaxy-archive" data-disclosure="card" data-story-section="galaxy-stories">
  <summary class="album-line"><span class="guide-symbol">${uiIcon('planet')}</span><b>${tripCopy('성장 이야기','Growth stories')}</b><small>${progress}</small>${uiIcon('next')}</summary>
  <div class="map-records">${galaxyEpisodes(galaxyMapStart,true)}</div>
 </details>`;
 return `<section class="galaxy-stories" data-story-list-origin="galaxy-stories" data-card-surface="card" data-card-layout="action">
  ${archive}${recordGroup(shortcuts,'galaxy-shortcuts')}
 </section>`;
}
function galaxyMilestone(r,steps){
 // Skip changes already covered by the space counts and the story preview.
 for(const [target] of steps){
  if(target<=r.level)continue;
  const unlocks=growthUnlocks(target,steps);
  if(!unlocks.length)continue;
  const item=FURNITURE.find(f=>unlockGalaxy[f.id]===target);
  const title=item?esc(displayCopy(item.name))+tripCopy(' 획득 임무',' quest'):unlocks[0];
  const when=target===r.level+1?'':`<small data-card-part="meta">${tripCopy('Lv.'+target+'에 열려요','Unlocks at Lv.'+target)}</small>`;
  return {target,title,html:`<div class="growth-unlock">${item?furnitureArt(item.id):uiIcon('sparkle')}<div>${when}<b>${title}</b></div></div>`};
 }
}
function roomListContent(){
 const steps=growthSteps();
 const r=currentRoom(state),next=ROOMS[state.roomLevel];
 const milestone=galaxyMilestone(r,steps);
 const immediate=next&&milestone?.target===next.level;
 const expansion=next?expansionCard(r,next,steps,true,milestone):'';
 const later=milestone&&!immediate?milestone.html:'';
 const pending=pendingGalaxyRewards();
 const finalStatus=next?'':`<p class="room-map-final" data-card-part="title">${tripCopy('마지막 은하계에 도착했어요','You reached the final galaxy')}</p>`;
 const legacy=state.roomGrowth.legacyRoutes?'<p class="room-legacy-note" data-card-part="meta">이전 레벨과 별·설치물·생산 보너스·열린 모험을 유지해요. 정원보다 많은 친구도 사라지지 않아요.</p>':'';
 const overview=galaxyRewardCards(pending)+currentGalaxyDetails(r,!!next)+expansion+finalStatus+galaxyStoryRows(pending)+later+legacy;
 const decor=galaxyDecorations();
 const actions=recordGroup([
  r.level>=styleLevel?storyRow({surface:'row',title:tripCopy('별빛 공방 열기','Open Starlight Studio'),action:'data-studio',icon:'next'}):'',
  r.level>=skyLevel?storyRow({surface:'row',title:tripCopy('나만의 별자리','My constellation'),action:'data-my-sky',icon:'next'}):'',
  !next&&hasUpgradeableFurniture(state)?storyRow({surface:'row',title:tripCopy('보유 설치물 보기','View owned furniture'),action:'data-storage-tab="furniture"',icon:'next'}):''
 ],'galaxy-links','divided','row');
 return overview+decor+actions;
}
function galaxyDecorations(){
 const items=ROOM_CHAPTERS.filter(c=>state.roomGrowth.claimed.includes(c.level)).map(c=>{
  const equipped=state.roomGrowth.decor===c.level;
  const action=equipped?tripCopy('넣어두기','Store'):tripCopy('놓기','Place');
  return `<button class="button secondary" data-card-part="action" data-room-decor="${equipped?0:c.level}" data-decor-level="${c.level}">Lv.${c.level} · ${esc(displayCopy(c.name))} · ${action}</button>`;
 }).join('');
 return items?`<details class="ui-disclosure galaxy-plan" data-story-section="galaxy-decor">${disclosureSummary(tripCopy('보상 장식','Reward decorations'),'',true)}<div class="room-chapter-actions" data-card-part="actions">${items}</div></details>`:'';
}
function galaxyStages(){
 const r=currentRoom(state),steps=growthSteps();
 const chapters=[{level:1,name:'작은 쉼터'},...ROOM_CHAPTERS];
 const rangeEnd=c=>c.level===1?9:Math.min(100,c.level+9);
 const chapterRow=c=>{
  const lo=c.level,hi=rangeEnd(c),open=lo<=r.level,current=open&&r.level<=hi;
  const header={surface:'row',title:`Lv.${lo}${hi>lo?'–'+hi:''} · ${displayCopy(c.name)}`,label:current?tripCopy('현재','Current'):null,icon:'next',disclosure:true};
  const reward=c.reward?`<p data-card-part="description">${tripCopy('이야기 보상','Story reward')} · ${esc(displayCopy(c.reward))}</p>`:'';
  return storyStep(open,`<details data-card-surface="row" data-story-section="room-${lo}"${current?' open':''}>
   ${storyRow(header)}
   <div class="room-chapter-body" data-card-layout="action">
    <details class="ui-disclosure room-plan-more" data-story-section="costs-${lo}">${disclosureSummary(tripCopy('레벨별 자리 수와 비용','Spaces and costs by level'),'',true)}<p>한 단계씩 확장해요. 골드 또는 반짝이 중 하나만 사용해요.</p>${growthLevelTable(lo,hi,r.level)}</details>
    ${chapterGoals(steps,lo,hi)}${reward}
   </div>
  </details>`);
 };
 const timeline=rows=>`<ol class="growth-timeline" role="list">${rows.map(chapterRow).join('')}</ol>`;
 const past=chapters.filter(c=>rangeEnd(c)<r.level),later=chapters.filter(c=>c.level>r.level);
 const nearby=timeline(chapters.filter(c=>c.level<=r.level&&r.level<=rangeEnd(c)));
 const more=later.length?`<details class="ui-disclosure room-plan-more" data-story-section="galaxy-later">${disclosureSummary(tripCopy(`Lv.${later[0].level}부터 보기`,`From Lv.${later[0].level}`),'',true)}${timeline(later)}</details>`:'';
 const history=past.length?`<details class="ui-disclosure room-past-chapters" data-story-section="galaxy-past">${disclosureSummary(tripCopy('지난 성장 단계','Past growth stages'),'',true)}${timeline(past)}</details>`:'';
 const title=tripCopy('성장 단계와 확장 비용','Growth stages and costs');
 return `<details class="ui-disclosure galaxy-plan" data-story-section="galaxy-plan" data-disclosure="card">${disclosureSummary(title,'',true)}<div class="room-decades" data-card-surface="group">${nearby}${more}${history}</div></details>`;
}
function openRooms(){
 settingsPage('은하계 성장 지도',`<div id="roomList" data-compact>${roomListContent()}</div>`);
 roomDialogOpen=true;
 reopenPanel=()=>openRooms();
 $('.modal-card').classList.add('rooms-dialog');
}
function showExpansionResult(previous){
 const anchor=roomDialogOpen?$('#roomList .growth-path'):$('.shop-galaxy-body');
 if(!anchor)return;
 anchor.insertAdjacentHTML(roomDialogOpen?'beforebegin':'afterbegin',expansionReceipt(previous));
 const root=roomDialogOpen?$('#roomList'):anchor;
 const result=root.querySelector('[data-growth-result]');
 root.querySelector('.room-map-final')?.remove();
 const archive=root.querySelector('.galaxy-archive');
 if(archive)archive.open=false;
 const duplicate=root.querySelector('[data-galaxy-next-story]');
 if(duplicate?.dataset.roomStory===String(state.roomLevel)){
  const shortcuts=duplicate.closest('.galaxy-shortcuts');
  duplicate.remove();
  if(!shortcuts.childElementCount)shortcuts.remove();
 }
 showHorizon(result.querySelector('[data-growth-sky]'),currentRoom(state));
 result.focus({preventScroll:true});
 result.scrollIntoView({block:'center',behavior:'instant'});
 return true;
}
function refreshRooms(decorLevel){
 const list=$('#roomList');
 if(!roomDialogOpen||!list)return;
 const opened=new Set(Array.from(list.querySelectorAll('details[open][data-story-section]'),el=>el.dataset.storySection));
 list.innerHTML=roomListContent();
 for(const el of list.querySelectorAll('details[data-story-section]')){
  el.open=opened.has(el.dataset.storySection);
 }
 if(decorLevel)list.querySelector(`[data-decor-level="${decorLevel}"]`)?.focus({preventScroll:true});
}
function roomStory(index){return openGalaxyStory(index+1);}
function roomChapter(n){return openGalaxyStory(n);}
function focusArchiveRow(row,center=false){
 const previous=document.activeElement;
 let frames=0;
 const focusWhenVisible=()=>{
  if(!row.isConnected||!row.closest('details')?.open||row.closest('details:not([open])'))return;
  if(document.activeElement!==previous&&document.activeElement!==document.body)return;
  row.focus({preventScroll:true});
  if(document.activeElement===row&&center)row.scrollIntoView({block:"center",behavior:"instant"});
  if(document.activeElement!==row&&++frames<20)requestAnimationFrame(focusWhenVisible);
 };
 requestAnimationFrame(focusWhenVisible);
}
function focusGalaxyArchive(level){
 const archive=$('#modal [data-story-section="galaxy-stories"]');
 if(!archive)return;
 // The reader can cross a ten-level boundary while the map is unmounted.
 const range=galaxyStoryGroups(state).find(group=>group.levels.includes(level));
 if(!range)return;
 galaxyMapStart=range.lo;
 const records=archive.querySelector('.map-records');
 if(!records.querySelector('[data-room-story="'+level+'"]'))records.innerHTML=galaxyEpisodes(galaxyMapStart,true);
 const row=records.querySelector('[data-room-story="'+level+'"]');
 if(!row)return;
 // Opening the archive hides its shortcuts. Anchor focus before that happens.
 archive.querySelector('summary').focus({preventScroll:true});
 archive.open=true;
 focusArchiveRow(row,true);
}
function openGalaxyStory(n){
 const story=galaxyStory(n);
 if(!story||n>state.roomLevel)return;
 const firstRead=!galaxyStoryRead(state,n);
 if(!readGalaxyStory(state,n))return;
 if(firstRead)save();
 const nav=storyNavigation(tripCopy,n>1&&`data-room-story="${n-1}"`,n<state.roomLevel&&`data-room-story="${n+1}"`,tripCopy('은하계 성장 이야기','Galaxy growth stories'),n,state.roomLevel);
 const c=story.chapter,claimed=c&&state.roomGrowth.claimed.includes(n);
 const cover=`<div class="shared-reader-context galaxy-story-context"><span>Lv.${n} · ${esc(displayCopy(story.room.name))}</span></div>`
  +(c?`<div class="galaxy-story-art" aria-hidden="true">${ornamentArt(n)}</div>`:'');
 const reward=c?`<div class="chapter-reward"><p data-card-part="description">${tripCopy("이야기 보상","Story reward")} · ${esc(displayCopy(c.reward))}</p>${n===70?'<p>조합 단서 · 반짝 그룹 + 희귀 재료 + 별가루 8개. 작은 별의 온기를 따라가 보세요.</p>':''}<button data-card-part="action" class="button reward full" data-room-reward="${n}" ${claimed?'disabled':''}>${claimed?uiIcon('check')+tripCopy('보상 받음','Reward claimed'):'이야기 보상 받고 장식 놓기'}</button></div>`:'';
 const tutorial=n===1?`<button data-card-part="action" class="button secondary full" data-room-memory>${state.roomMemory.claimed?tripCopy('작은 쉼터의 기억 다시 읽기','Read shelter memories again'):tripCopy('튜토리얼 · 작은 쉼터의 기억','Tutorial · Memories of the little shelter')}</button>`:'';
 const body=c?(fieldPage(roomPage(n),firstRead)||storyParagraph(c.body,firstRead,'story-body')):storyParagraph(story.enBody?tripCopy(story.body,story.enBody):story.body,firstRead,'story-body');
 const fromNari=storyPanel==='nari'||(storyPanel==='room-chapter'&&storyParents.at(-1)?.key==='nari');
 storyModal('room-chapter',()=>openGalaxyStory(n),galaxyStoryTitle(story),cover+body+reward+tutorial+nav,null,fromNari?null:{
  key:'settings:은하계 성장 지도',
  open:()=>openRooms(),
  origin:'galaxy-stories',
  afterOpen:()=>focusGalaxyArchive(n)
 });
 rememberReading('home-galaxy',n-1);
}
function ornamentArt(n){const shapes={10:'<path d="M22 72V30a28 28 0 0 1 56 0v42ZM50 4v68M22 40h56"/>',20:'<path d="M22 75Q10 12 78 18Q82 76 22 75ZM22 75l42-42"/>',30:'<path d="M15 55L50 18l35 37M25 48v35h50V48M43 83V61h14v22"/>',40:'<rect x="13" y="12" width="74" height="76" rx="8"/><path d="M50 70V40M50 55Q20 25 28 62M50 53Q80 25 72 62"/>',50:'<path d="M50 5l13 28 31 3-23 22 7 31-28-15-28 15 7-31L6 36l31-3Z"/>',60:'<path d="M50 5v17M30 25h40l10 52H20ZM30 83h40M50 37v24M43 50h14"/>',70:'<circle cx="50" cy="50" r="31"/><path d="M20 30l18 3M65 20l-4 19M80 65l-18-2M35 80l4-18"/>',80:'<path d="M5 22Q50 45 95 22M18 28v38M50 34v38M82 28v38"/><path d="M8 45h20v25H8ZM40 50h20v25H40ZM72 45h20v25H72Z"/>',90:'<path d="M70 15a35 35 0 1 0 15 58A31 31 0 0 1 70 15ZM18 76Q5 55 23 51Q26 34 42 48Q67 38 70 65Q88 80 18 76Z"/>',100:'<ellipse cx="50" cy="50" rx="43" ry="18" transform="rotate(-25 50 50)"/><circle cx="50" cy="50" r="23"/><path d="M22 15v12M16 21h12M82 74v12M76 80h12"/>'};return `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[n]||''}</svg>`;}
function roomOrnament(){const n=state.roomGrowth.decor,c=ROOM_CHAPTERS.find(c=>c.level===n);return c?`<button class="room-growth-ornament ornament-${n}" data-room-chapter="${n}" aria-label="${esc(displayCopy(c.reward))} · ${esc(displayCopy('이야기 다시 보기'))}">${ornamentArt(n)}</button>`:'';}
function guestButton(){
 const v=roomGuest(state);
 if(!v?.ready||placementMode)return '';
 const guest=visitors[v.index];
 return `<button type="button" class="room-guest" data-room-guest="${v.day}" aria-label="${tripCopy('오늘의 손님 · 안부 선물 받기','Today’s guest · Collect a gift')}">${dustArt(guest.id,0)}<span aria-hidden="true">${tripCopy('손님','Guest')}</span></button>`;
}
function guestEntry(visit){
 const {guest,title,body}=visitStory(visit,tripCopy);
 const crafted=craftedStops.indexOf(visit.stop);
 const place=visit.stop==='sky'?tripCopy('은하계 가장자리','Galaxy edge'):displayCopy(crafted>=0?destinations[crafted].furniture:find(FURNITURE,visit.stop).name);
 const location=visit.zone===undefined?'':[zoneLabel(visit.zone,tripCopy),visit.zoneName].filter(Boolean).join(' · ');
 return {visit,title,body,label:[location,place].filter(Boolean).join(' · '),guest};
}
function guestArt(entry){
 const stop=entry.visit.stop;
 const prop=stop==='sky'?'':furnitureArt(stop,1,false);
 return dustArt(entry.guest.id,0)+prop;
}
async function openRoomGuest(){
 const before=structuredClone(state);
 const r=claimRoomGuest(state);
 if(!r.ok)return;
 if(!await save(true)){
  state=before;
  toast(tripCopy('저장하지 못했어요. 손님에게 다시 인사해 주세요.','Could not save. Please greet the visitor again.'));
  return;
 }
 render();
 const entry=guestEntry(r.visit);
 const gift=rewardGroup([expeditionLootChip({key:'essence',id:r.essence,amount:1})],tripCopy('안부 선물','Guest gift'));
 const message=r.isNew?tripCopy('이야기 책장에 새 장면을 담았어요.','A new moment was added to your bookshelf.'):tripCopy('다시 찾아온 손님이에요.','A familiar visitor stopped by again.');
 modal(entry.title,`<section class="guest-story"><div class="album-portrait" aria-hidden="true">${guestArt(entry)}</div>
  <h3 data-card-part="title" translate="no">${esc(entry.label)}</h3>${storyParagraph(entry.body,false,'story-body')}${gift}
  <p class="help-text" data-card-part="meta">${message}<br>${tripCopy('다음 손님은 한국 시간 자정에 찾아와요.','The next guest arrives at midnight in Korea.')}</p>
  <button data-card-part="action" class="button primary full" data-visit-album>${tripCopy('손님과의 추억 보기','See visitor memories')}</button>
  <button data-card-part="action" class="text-button detail-link" data-open-rooms>${tripCopy('은하계 성장 지도','Galaxy growth map')}</button></section>`,
  ()=>{$('[data-visit-album]').onclick=()=>postcardBook('visits');},{compact:true});
}
function roomFairy(){return state.fairyOwned?`<button class="room-fairy" id="fairyCollect" aria-label="요정 모아 · 골드 모두 받기"><span class="fairy-aura" aria-hidden="true"></span>${icon('fairy')}${uiIcon('gold','fairy-ready-icon')}<b>골드 모으는 모아</b><small id="fairyStatus">골드 모두 받기</small></button>`:'';}


function windowSpot(){
 const open=currentRoom(state).theme>=1;
 return `<button type="button" data-starlight-window class="life-window galaxy-portal ${open?'window-open':'window-closed'}" aria-label="${open?'열린 별빛 창가':'별빛 창가'}">
  <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="19"/><ellipse cx="26" cy="26" rx="10" ry="19" transform="rotate(37 26 26)"/><path d="M26 20v12m-6-6h12"/></svg>
  <span>별빛 창가</span></button>`;
}
function currentBondPhase(d,now){
 // The stage-comparison scene always shows the original stage reference.
 if(previewEnabled&&activeScene?.mode==='bondGrowth')return 0;
 if(previewEnabled&&activeScene?.mode==='bondDaily')return dev.bondDailyPhase(activeScene);
 return bondDayPhase(d,now);
}
function currentDailyBond(d,now=Date.now(),phase=currentBondPhase(d,now)){
 return dailyBond(state,d,level(d.xp),now,phase);
}
function bondCopy(bond){return bond.en===null?displayCopy(bond.text):tripCopy(bond.text,bond.en);}
var selectedCareUid=null,selectedCareAt=0;
function lifePresentation(d,scene){
 const {near=false,pair=null,storyOther=null,rememberedStoryOther=null}=scene||{},profile=characterProfile(d.id),rank=level(d.xp),now=Date.now(),active=selected()?.uid===d.uid;
 if(active&&selectedCareUid!==d.uid){selectedCareUid=d.uid;selectedCareAt=now;}
 const personal=!!profile&&rank>=5&&personalCareMoment({near,pair,selected:active,stage:level(d.xp),elapsed:now-selectedCareAt});
 const r=roomStoryReaction(state,d,{near,other:rememberedStoryOther||storyOther});
 const storyText=personal&&pair&&r.tone!=='favorite'?'':r.text;
 const phase=active?currentBondPhase(d,now):0;
 const bond=active?currentDailyBond(d,now,phase):growthBond(d.id,rank);
 const variedStory=active&&storyText?dailyStoryBond(d,rank,r,phase):null;
 // Earlier stages keep their real face/art; only the selected star's subtle cue
 // is shown when no actual friend/afterword is already expressing itself.
 const early=!!bond&&growthRoomCue({rank,selected:active,placement:placementMode,pair,storyText});
 // A quiet alternative is safe even away from favorite furniture; it
 // does not start a favorite animation or claim that the furniture is present.
 const restVoice=matureRestVoice({rank,selected:active,placement:placementMode,near,pair,storyText,bond});
 const voice=early||personal||restVoice?bondCopy(bond):'';
 const classes=[...(personal?['character-active','character-'+d.id]:[]),early?'growth-bond-active':'',early&&!bond.speech?'growth-bond-narrative':'',near?'cozy':'',near?'near-favorite':'',pair&&!personal?'social-'+pair.kind:'',r.settled?'story-settled':'',r.keepsake?'story-traveler':'',storyText||early||restVoice||personal&&active?'story-speaking':''].filter(Boolean);
 return {classes,label:storyText?(variedStory?bondCopy(variedStory):displayCopy(storyText)):pair&&!personal?displayCopy(pair.kind==='nap'?'zzz · 함께 낮잠':'♪ 함께 놀아요'):voice};
}
// QA-022: the shared pickups used to sit on a fixed spot that is also the Solar Wind Detector's
// default sky spot, so tapping the detector collected gold. Move them clear of other room
// controls, placed decor and star hit areas (pickupSpot in star-directory.mjs).
var pickupObserver,observedDock;
function clearDockSeat(host){
 rewardSpeech.delete(host);
 delete host.dataset.dockSeat;
 for(const el of [host,host.nextElementSibling]){
  el.style.removeProperty('--seat-x');
  el.style.removeProperty('--seat-y');
 }
 setSpeechAnchor(host,parseFloat(host.style.left),parseFloat(host.style.top));
}
// QA-044: keep each birth slot off placed decor and the other room controls (birth-slot-room.mjs).
function placeBirthSlots(){
 const field=$('.dust-room .room-playfield');
 const slots=field?[...field.querySelectorAll('.birth-slot')]:[];
 if(!slots.length)return;
 for(const el of slots){el.style.removeProperty('--slot-nudge-x');el.style.removeProperty('--slot-nudge-y');}
 const box=r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom});
 const bounds=box(field.getBoundingClientRect());
 const fixed=[...field.querySelectorAll('.decor,.birth-glow')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height).map(box);
 for(const el of slots){
  const others=slots.filter(o=>o!==el).map(o=>box(o.getBoundingClientRect()));
  const [dx,dy]=birthSlotNudge(box(el.getBoundingClientRect()),[...fixed,...others],bounds);
  if(dx)el.style.setProperty('--slot-nudge-x',dx+'px');
  if(dy)el.style.setProperty('--slot-nudge-y',dy+'px');
 }
}
function placeRoomPickups(production=null){
 placeBirthSlots();
 const layer=$('.care-mode #dailySparkleDrops');
 if(!layer){pickupObserver?.disconnect();observedDock=null;return;}
 const field=layer.closest('.room-playfield');
 if(!field)return;
 if(!pickupLayouts.has(layer)&&typeof ResizeObserver!=='undefined'){
  pickupObserver?.disconnect();
  pickupObserver=new ResizeObserver(()=>{
   if(layer.isConnected)placeRoomPickups();
  });
  pickupObserver.observe(layer);
  observedDock=null;
 }
 const speaker=field.querySelector('.room-dust.selected');
 const panel=field.querySelector('#dustPopup .care-dock:not(#furnitureActions)');
 if(pickupObserver&&panel!==observedDock){
  if(observedDock)pickupObserver.unobserve(observedDock);
  observedDock=panel;
  if(panel)pickupObserver.observe(panel);
 }
 for(const old of field.querySelectorAll('[data-dock-seat]')){
  if(old!==speaker||!panel||!dustPopupUid||rewardSpeech.has(old))clearDockSeat(old);
 }
 if(speaker){
  const d=selected();
  const hasReward=d&&(production?production.has(d.uid):goldProduction(state,d,Date.now()).amount>0);
  speaker.classList.toggle('pickup-space',!!hasReward);
  if(!panel||!dustPopupUid)fitRoomSpeech();
 }
 const box=layer.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const anchors=new Map();
 const fixed=!!layer.closest('.dense-life,.clustered-life');
 let speechRect;
 const blockers=[...field.querySelectorAll('button,[role="button"],a[href],.dust-hit-area,.care-dock,.room-dust.selected .life-bubble')]
  .filter(el=>!layer.contains(el)&&!el.closest('.gold-slot,.touch-invite')&&(el.matches('.dust-hit-area,.life-bubble')||!el.closest('.room-dust')))
  .map(el=>{
   const r=el.getBoundingClientRect();
   if(el.matches('.life-bubble'))speechRect=r;
   if(el.matches('.dust-hit-area')){
    const host=el.closest('.room-dust');
    // Measure the untransformed home, including the complete drift envelope.
    const slot=host.nextElementSibling;
    const x=box.left+box.width*parseFloat(slot.style.left)/100;
    const y=box.top+box.height*parseFloat(slot.style.top)/100;
    const drift=fixed||host.classList.contains('positioned')?0:parseFloat(slot.style.getPropertyValue('--drift'))||0;
    const uid=Number(host.dataset.dust),hw=el.offsetWidth/2,hh=el.offsetHeight/2;
    anchors.set(uid,{x,y,drift,slot:fixed?null:slot});
    return {uid,cx:x,cy:y,hw,hh,left:x-hw+Math.min(0,drift),right:x+hw+Math.max(0,drift),
     top:y-hh-(drift?9:0),bottom:y+hh+(drift?9:0),width:hw*2,height:hh*2};
   }
   return r;
  }).filter(r=>r.width>0&&r.height>0);
 let seatOrigin;
 function moveSpeaker(home,seat){
  if(production&&!speaker.hasAttribute('data-dock-seat'))seatOrigin=speaker.getBoundingClientRect();
  const uid=home.uid;
  const {x,y}=seat;
  speaker.dataset.dockSeat=seat.side?'side':'above';
  for(const el of [speaker,speaker.nextElementSibling]){
   el.style.setProperty('--seat-x',(x-box.left)+'px');
   el.style.setProperty('--seat-y',(y-box.top)+'px');
  }
  setSpeechAnchor(speaker,(x-box.left)*100/box.width,50);
  Object.assign(anchors.get(uid),{x,y,drift:0});
  Object.assign(home,{cx:x,cy:y,left:x-home.hw,right:x+home.hw,top:y-home.hh,bottom:y+home.hh});
 }
 if(panel&&speaker&&dustPopupUid&&!speaker.classList.contains('moving-item')){
  const uid=Number(speaker.dataset.dust),home=blockers.find(b=>b.uid===uid);
  const bubble=speaker.querySelector('.life-bubble');
  const seat=home&&dockSeat(box,panel.getBoundingClientRect(),home,blockers.filter(b=>b!==speechRect));
  if(seat){
   moveSpeaker(home,seat);
  }else if(speaker.hasAttribute('data-dock-seat'))clearDockSeat(speaker);
  fitRoomSpeech();
  const index=blockers.indexOf(speechRect);
  if(bubble&&index>=0)blockers[index]=bubble.getBoundingClientRect();
 }
 const size=48;
 const ready=production??new Map(),gold=[],drops=skyDrops(),now=Date.now();
 for(const d of roomResidents(state)){
  if(starZone(d)!==currentZone(state)||!onScreen(d))continue;
  if(production){if(ready.has(d.uid))gold.push(d);continue;}
  const p=goldProduction(state,d,now);
  if(!p.paused&&p.amount>0){ready.set(d.uid,p.amount);gold.push(d);}
 }
 const items=gold.map(d=>({kind:'gold',uid:d.uid,...anchors.get(d.uid)}));
 // A floor sparkle has its own position. Snapping it to the speaker can
 // block the only spot where speech and the gold button both fit.
 const dropScene=state.oneSky&&drops.length?lifeScene(state):null;
 for(const drop of drops){
  const point=toPlanetScreen(drop);
  if(dropScene)point.x=camera.screen(point,dropScene.get(drop.uid)?.page).x;
  items.push({kind:'sparkle',uid:drop.uid,x:box.left+point.x*box.width/100,y:box.top+point.y*box.height/100});
 }
 for(const item of items)item.selected=item.kind==='gold'&&item.uid===state.selectedUid;
 items.sort((a,b)=>Number(b.selected)-Number(a.selected));
 let groups=localPickupPlan(box,blockers,items,size);
 // Keep a covered star's dock seat and the player's own placement. If
 // the panel leaves the star visible but separates it from its gold,
 // look for a temporary pair of spots around the existing floor drops.
 if(!placementMode&&speaker&&!speaker.matches('.positioned,.moving-item,[data-touch-phase],[data-dock-seat]')&&
    groups?.some(g=>g.anchor.selected&&Math.hypot(g.x-g.anchor.x,g.y-g.anchor.y)>100)){
  const uid=Number(speaker.dataset.dust),home=blockers.find(b=>b.uid===uid);
  const seat=home&&rewardSeat(box,home,blockers,speechRect,groups);
  if(seat){
   moveSpeaker(home,seat);
   rewardSpeech.set(speaker,{box,obstacles:blockers.filter(b=>b!==speechRect&&b!==home)});
   fitRoomSpeech();
   const index=blockers.indexOf(speechRect);
   if(index>=0)blockers[index]=speaker.querySelector('.life-bubble').getBoundingClientRect();
   for(const item of items)if(item.kind==='gold'&&item.uid===uid)Object.assign(item,anchors.get(uid));
   groups=localPickupPlan(box,blockers,items,size);
  }
 }
 if(groups){
  for(const group of groups){
   const {anchor}=group;
   group.slot=group.attached&&anchor.slot;
   group.left=group.slot?'calc(50% + '+(group.x-anchor.x)+'px)':(group.x-box.left)+'px';
   group.top=group.slot?'calc(50% + '+(group.y-anchor.y)+'px)':(group.y-box.top)+'px';
  }
 }else{
  const [x,y]=pickupSpot(box,blockers,{size});
  layer.style.setProperty('--pickup-x',x+'%');
  layer.style.setProperty('--pickup-y',y+'%');
  groups=[{kind:'gold',uids:gold.map(d=>d.uid)},{kind:'sparkle',uids:drops.map(d=>d.uid)}];
 }
 const layout={groups,gold:new Set(gold.map(d=>d.uid)),sparkle:new Set(drops.map(d=>d.uid))};
 pickupLayouts.set(layer,layout);
 paintPickups(layer,layout,ready,gold,drops);
 return seatOrigin;
}
// Observe just the current speaker. Text, font and viewport changes can all
// change the height of a bubble, even when the star stays in the same spot.
var speechObserver;
function watchRoomSpeech(){
 speechObserver?.disconnect();
 hugRoomSpeech();
 const bubble=$('.care-mode .room-dust.selected .life-bubble'),glow=$('.care-mode .birth-glow');
 if(!bubble||!glow||typeof ResizeObserver==='undefined')return;
 speechObserver??=new ResizeObserver(fitRoomSpeech);
 speechObserver.observe(bubble);
 speechObserver.observe(glow.parentElement);
}
// Fit the bubble to its longest rendered line. CSS alone keeps the full width once a line wraps.
// CSS still caps the result, so an older value stays inside a room that became narrower.
function speechLineWidth(el){
 const box=el.getBoundingClientRect().width;
 if(!box||!el.textContent)return el.offsetWidth;
 const text=document.createRange(),style=getComputedStyle(el);
 text.selectNodeContents(el);
 const line=text.getBoundingClientRect().width*el.offsetWidth/box;
 // One spare pixel keeps rounding from pushing the last word onto another line.
 return Math.min(el.offsetWidth,Math.ceil(line+parseFloat(style.paddingLeft)+parseFloat(style.paddingRight))+1);
}
function hugRoomSpeech(el=$('.care-mode .room-dust.selected .life-bubble')){
 if(!el)return;
 const placed=el.style.width;
 el.style.width='';el.style.removeProperty('--speech-hug');
 const full=el.offsetWidth,hug=speechLineWidth(el);
 if(hug<full)el.style.setProperty('--speech-hug',hug+'px');
 el.style.width=placed;
 holdSpeech();
}
document.fonts?.addEventListener?.('loadingdone',()=>{hugRoomSpeech();fitRoomSpeech();});
// Keep the selected star's speech clear of the new-star glow (move up/down) and of the
// starlight window (narrow the bubble so it ends before the window). The bubble ignores
// pointer events; this only keeps the window's icon and name readable. Idempotent, so
// re-applying the same values does not trigger another resize notification.
function speechBoxesOverlap(a,b){return a.width>0&&b.width>0&&a.left<b.right&&a.right>b.left&&a.bottom>b.top&&a.top<b.bottom;}
// QA-015 (motion): the speaking star keeps drifting (dust-drift: x from 0 to --drift, y ±8px).
// Measure the bubble at the star's resting place and keep its whole drift path clear, so the fit
// does not depend on the moment it ran. Stars without the animation (reduced motion, moved by
// hand, dense rooms) have no drift path and keep the old result. Constants stay inside the
// function: a top-level const here is not initialised yet at the first render.
function speechDrift(star){
 const SPEECH_DRIFT_Y=8;
 const style=getComputedStyle(star);
 if(style.animationName==='none')return {dx:0,dy:0,lo:0,hi:0,v:0};
 const m=style.transform&&style.transform!=='none'?new DOMMatrixReadOnly(style.transform):{m41:0,m42:0};
 const drift=parseFloat(star.style.getPropertyValue('--drift'))||0;
 return {dx:m.m41,dy:m.m42,lo:Math.min(0,drift),hi:Math.max(0,drift),v:SPEECH_DRIFT_Y};
}
function driftPath(r,d){
 // A hidden bubble (width 0) stays empty, so it is never fitted (or collapsed) while hidden.
 if(!r.width)return r;
 return {left:r.left-d.dx+d.lo,right:r.right-d.dx+d.hi,top:r.top-d.dy-d.v,bottom:r.bottom-d.dy+d.v,width:r.width+d.hi-d.lo,height:r.height+2*d.v};
}
// Where the star's body ends, from the top of its box. Uses the resting size, not the painted box:
// that one changes as it breathes and floats.
function speechFoot(star){
 const body=star.querySelector('.dust-lift');
 return body?star.offsetHeight/2*(1+(parseFloat(getComputedStyle(body).scale)||1)):0;
}
function fitRoomSpeech(){
 const el=$('.care-mode .room-dust.selected .life-bubble'),button=$('.care-mode .birth-glow');
 if(!el?.textContent||!button)return;
 const star=el.closest('.room-dust'),auto=rewardSpeech.get(star);
 const field=star.closest('.one-sky');
 if(field&&(field.hasAttribute('data-scrolling')||star.hasAttribute('data-beyond')))return;
 const SPEECH_GAP=6;
 // Undo an earlier narrowed sway (see below) before measuring again.
 const slot=star.nextElementSibling?.matches('.gold-slot')?star.nextElementSibling:null;
 if(star.dataset.speechDrift){for(const n of [star,slot])n?.style.setProperty('--drift',star.dataset.speechDrift);delete star.dataset.speechDrift;}
 el.style.translate='';el.style.left='';el.style.width='';
 hugRoomSpeech();
 // A short line is already narrower than the usual minimum; never widen it.
 const SPEECH_MIN_WIDTH=Math.min(150,el.offsetWidth||150);
 const drift=speechDrift(star),span=drift.hi-drift.lo;
 if(field&&!star.hasAttribute('data-dock-seat')&&!auto){
  star.dataset.speechBelow='false';
  const above=driftPath(el.getBoundingClientRect(),drift);
  if(above.width){
   const bounds=field.getBoundingClientRect();
   const blocked=above.top<bounds.top+SPEECH_GAP||
    [...field.querySelectorAll('.birth-glow,.birth-glow small,.birth-slot,.birth-slot small')].some(item=>{
     const r=item.getBoundingClientRect();
     return r.width&&speechBoxesOverlap(above,{left:r.left,right:r.right,top:r.top-SPEECH_GAP,bottom:r.bottom+SPEECH_GAP,width:r.width})
    });
   // Short rooms: the empty space around the star's body counts too. The bubble is lifted into it below.
   const nav=$('.app-shell > .navigation')?.getBoundingClientRect(),rest=star.getBoundingClientRect(),foot=speechFoot(star);
   const tucked=nav?.height&&foot&&nav.top>rest.bottom&&rest.top-drift.dy+foot+2+above.height-drift.v+SPEECH_GAP<=nav.top;
   if(blocked&&(rest.bottom+above.height+2*SPEECH_GAP<bounds.bottom||tucked))star.dataset.speechBelow='true';
  }
 }
 const box=driftPath(el.getBoundingClientRect(),drift),target=button.getBoundingClientRect();
 const below=el.closest('.room-dust').dataset.speechBelow==='true';
 const shift=!speechBoxesOverlap(box,target)?0:below?Math.ceil(target.bottom-box.top+SPEECH_GAP):Math.floor(target.top-box.bottom-SPEECH_GAP);
 let left='',width='';
 const portal=el.closest('.dust-room')?.querySelector('.galaxy-portal')?.getBoundingClientRect();
 const moved={left:box.left,right:box.right,top:box.top+shift,bottom:box.bottom+shift,width:box.width};
 if(portal&&speechBoxesOverlap(moved,portal)){
  const toLeft=box.left+box.width/2<portal.left+portal.width/2;
  // box is the drift path; the bubble itself is span narrower than fit and slid.
  const fit=Math.floor(toLeft?portal.left-SPEECH_GAP-box.left:box.right-portal.right-SPEECH_GAP);
  if(fit-span>=SPEECH_MIN_WIDTH){width=(fit-span)+'px';left=(el.offsetLeft+(toLeft?0:box.width-fit))+'px';}
  else{
   // QA-015 (reopened): the star sits too close to the window to narrow in place, so slide the
   // bubble toward the room edge and end it before the window instead.
   const room=el.closest('.dust-room').getBoundingClientRect(),edge=SPEECH_GAP*2;
   const space=Math.floor(toLeft?portal.left-SPEECH_GAP-(room.left+edge):room.right-edge-portal.right-SPEECH_GAP);
   const slid=Math.min(Math.floor(box.width),space);
   if(slid-span>=SPEECH_MIN_WIDTH){const start=toLeft?portal.left-SPEECH_GAP-slid:portal.right+SPEECH_GAP;width=(slid-span)+'px';left=(el.offsetLeft+start-box.left)+'px';}
   else{
    // Too close even for that: the narrowest bubble at the room edge, and while it talks beside
    // the window this star sways only as far as the space allows (the gold slot follows it).
    const narrow=Math.min(SPEECH_MIN_WIDTH,Math.floor(box.width-span));
    if(span&&narrow>0&&space>=narrow){
     const sway=Math.max(0,Math.min(span,space-narrow)),next=Math.sign(drift.lo||drift.hi)*sway;
     if(sway<span){star.dataset.speechDrift=star.style.getPropertyValue('--drift');for(const n of [star,slot])n?.style.setProperty('--drift',next+'px');}
     const start=toLeft?room.left+edge:room.right-edge-narrow-sway;
     width=narrow+'px';left=(el.offsetLeft+start-Math.min(0,next)-(box.left-drift.lo))+'px';
    }
   }
  }
 }
 el.dataset.speechOffset=String(shift);
 el.style.translate=shift?'0 '+shift+'px':'';el.style.left=left;el.style.width=width;
 if(width){
  // Narrowing wraps the text again: drop the leftover space, staying inside the cleared box
  // and as close to the star's center as that box allows.
  const cleared=el.offsetWidth,hug=speechLineWidth(el),start=el.offsetLeft;
  if(hug<cleared){
   el.style.left=Math.min(start+cleared-hug,Math.max(start,(star.offsetWidth-hug)/2))+'px';
   el.style.width=hug+'px';
  }
 }
 const nav=$('.app-shell > .navigation')?.getBoundingClientRect(),foot=speechFoot(star);
 if(below&&shift<=0&&nav?.height&&foot){
  // Short rooms: use the empty space under the star before the bubble reaches the menu.
  const over=Math.ceil(driftPath(el.getBoundingClientRect(),drift).bottom+SPEECH_GAP-nav.top);
  const lift=Math.min(over,Math.floor(el.offsetTop-foot)-2);
  if(lift>0){el.dataset.speechOffset=String(shift-lift);el.style.translate='0 '+(shift-lift)+'px';}
 }
 if(span){
  // Keep the bubble on screen at both ends of the drift (it used to leave by up to 4px).
  const room=el.closest('.dust-room').getBoundingClientRect(),sway=speechDrift(star),now=driftPath(el.getBoundingClientRect(),sway);
  const over=now.right-(room.right-SPEECH_GAP),under=room.left+SPEECH_GAP-now.left;
  const move=over>0&&under<0?-Math.min(over,-under):under>0&&over<0?Math.min(under,-over):0;
  if(move){
   const moved={left:now.left+move,right:now.right+move,top:now.top,bottom:now.bottom,width:now.width};
   const side=move<0?sway.hi:-sway.lo;
   if(portal&&speechBoxesOverlap(moved,portal)&&side>=Math.abs(move)){
    // Moving would cover the window: sway less toward that edge instead.
    if(!star.dataset.speechDrift)star.dataset.speechDrift=star.style.getPropertyValue('--drift');
    const next=Math.sign(sway.lo||sway.hi)*(side-Math.abs(move));
    for(const n of [star,slot])n?.style.setProperty('--drift',next+'px');
   }else el.style.left=(el.offsetLeft+move)+'px';
  }
 }
 if(auto&&box.width){
  // Try a narrower line beside a neighbouring star before moving the
  // message up. Keep the new-star glow and galaxy window readable.
  const rect=driftPath(el.getBoundingClientRect(),drift);
  const stars=auto.obstacles.filter(b=>b.uid);
  if(!stars.some(b=>speechBoxesOverlap(rect,b)))return;
  const {box:room,obstacles}=auto;
  const right=room.right-12,leftEdge=room.left+12;
  const start=stars.reduce((x,b)=>speechBoxesOverlap(rect,b)&&b.cx<rect.left+rect.width/2?Math.max(x,b.right+6):x,rect.left);
  if(start>rect.left&&right-start-span>=SPEECH_MIN_WIDTH){
   el.style.left=(el.offsetLeft+start-rect.left)+'px';
   el.style.width=Math.min(el.offsetWidth,Math.floor(right-start-span))+'px';
  }
  const fitted=driftPath(el.getBoundingClientRect(),drift);
  const glow={left:target.left,right:target.right,width:target.width,top:target.top-SPEECH_GAP,bottom:target.bottom};
  const limits=[[...obstacles,glow],[...stars,glow,portal].filter(Boolean)];
  for(const avoid of limits){
   for(let y=rect.bottom-fitted.height+4;y>=room.top;y-=1){
    const top=fitted.top+Math.floor(y-fitted.top);
    const next={left:fitted.left,right:fitted.right,top,bottom:top+fitted.height,width:fitted.width};
    if(avoid.some(b=>speechBoxesOverlap(next,b)))continue;
    const offset=shift+Math.floor(y-fitted.top);
    el.dataset.speechOffset=String(offset);
    el.style.translate='0 '+offset+'px';
    return;
   }
  }
 }
}
function lifeBubble(d){return `<span class="life-bubble" data-life-bubble="${d.uid}" aria-hidden="true"></span>`;}
function preferenceDetails(d,star,resident){
 const favorite=personality(d.id).favorite;
 const quest=furnitureQuest(state,favorite.id);
 const placed=state.decorations.includes(favorite.id);
 const near=resident&&nearFavorite(state,resident);
 const memory=star&&state.life.memories.includes(String(star.uid));
 let label='',hint='',button='',action='';
 if(!quest.owned){
  label=tripCopy('획득 조건','Unlock condition');
  hint=quest.ready?tripCopy('조건을 달성했어요. 아래에서 설치물을 받을 수 있어요.','You can now claim this furniture.'):displayCopy(quest.condition);
  action=`data-quest-guide="furniture:${favorite.id}"`;
  button=tripCopy('획득 퀘스트 보기','View unlock quest');
 }else if(!placed){
  hint=tripCopy('보관함에서 이 설치물을 은하계에 놓아 주세요.','Place this furniture in your galaxy from storage.');
  action=`data-find-installation="${favorite.id}"`;button=tripCopy('보관한 설치물 보기','View in storage');
 }else if(memory){
  hint=tripCopy('함께한 자리의 추억이 열렸어요.','A memory of this place is open.');
  action=`data-shared-entry="${star.uid}|memory:favorite"`;button=tripCopy('추억 읽기','Read memory');
 }else if(!resident){
  hint=tripCopy('별이 은하계에 있을 때 설치물 곁에 놓을 수 있어요.','Bring your star home to place it beside this furniture.');
 }else if(!near){
  hint=tripCopy('설치물 곁에 놓으면 이 별의 반응을 볼 수 있어요.','Place your star nearby to see its reaction.');
  action=`data-cozy-place="${star.uid}"`;button=favoritePlacementLabel(star,favorite.id);
 }else{
  hint=tripCopy('이 자리에서 설치물이 Lv.3이 되면 함께한 추억이 열려요.','A shared memory opens here when the furniture reaches Lv.3.');
  action=`data-find-installation="${favorite.id}"`;button=tripCopy('설치물 보기','View furniture');
 }
 const name=displayCopy(d.name);
 const subject=d.name+((d.name.charCodeAt(d.name.length-1)-44032)%28?'이':'가');
 const relationship=tripCopy(subject+' 좋아하는 설치물',name+'’s favorite furniture');
 const response=displayCopy(favorite.action);
 return `<div class="star-preference-body">
  <header class="favorite-hero">${quest.owned?furnitureStoryHero(favorite.id,furnitureLevel(state,favorite.id)):`<div class="furniture-story-art">${furnitureArt(favorite.id,1)}</div>`}<small>${esc(relationship)}</small></header>
  <section><h3 data-star-speech>“${esc(displayCopy(favorite.words))}”</h3><p>${esc(response)}</p></section>
  <section>${label?`<h4>${label}</h4>`:''}<p>${esc(hint)}</p>${action?`<button class="button secondary full" ${action}>${button}</button>`:''}</section></div>`;
}
function groupedProgressCards(active,completed,group=rows=>rows.join('')){
 if(!completed.length)return group(active);
 return (active.length?group(active):'')+`<h4 class="completed-cards-heading">${tripCopy('완료','Completed')} <small>${completed.length}</small></h4>`+group(completed);
}
const taskRowGroup=(rows,surface='')=>recordGroup(rows,'task-row-group','spaced',surface);
function renderProgressCards(items,isComplete,renderCard,group){
 const active=[],completed=[];
 for(const item of items){
  const done=isComplete(item);
  (done?completed:active).push(renderCard(item,done));
 }
 return groupedProgressCards(active,completed,group);
}
function wishRow({d,w}){
 const item=personality(d.id).favorite;
 const favorite=item.id;
 const wishText=userPrefs.language==='en'?["I’d like to play at the "+displayCopy(item.name)+'.',"I’d like a sunny spot by the window today.","I’d like to be close to another star."][w.kind]:w.text;
 const installationLink=!w.done&&!w.ready&&w.kind===0&&!state.decorations.includes(favorite);
 let action;
 if(w.done)action=`<small class="nari-done" data-card-part="meta" role="img" aria-label="${tripCopy('완료','Done')}">${uiIcon('check')}</small>`;
 else if(w.ready)action=`<button data-card-part="action" class="button reward action-compact" data-claim-wish="${d.uid}">${tripCopy('고마움 받기','Collect gift')} ${priceLabel('sparkle',w.reward,tripCopy)}</button>`;
 else if(installationLink&&!hasFurnitureSpace(state)){
  action=`<button data-card-part="action" class="text-button detail-link wish-installation-link" data-cozy-place="${d.uid}">보관한 설치물 보기</button>`;
 }else{
  const play=installationLink?tripCopy('설치하고 놀기','Place and play'):w.near?tripCopy('바로 놀기','Play now'):tripCopy('곁으로 가서 놀기','Move and play');
  action=`<button data-card-part="action" class="button secondary action-accent action-compact" data-place-wish="${d.uid}" data-wish-day="${w.day}">${[play,'창가에 놓기','친구 곁에 놓기'][w.kind]}</button>`;
 }
 return `<article class="daily-wish nari-row${w.done?' progress-complete':''}${w.ready&&!w.done?' needs-review':''}"><span class="nari-art" data-card-part="media" aria-hidden="true">${dustPortrait(d)}</span><div><b data-card-part="title">${esc(dustName(d))}</b><p data-card-part="description" data-star-speech>“${esc(wishText)}”</p></div>${action}</article>`;
}
function dailyWishesContent(wishes){
 if(!wishes.length)return '';
 return `<section class="mission-section nari-wishes" id="dailyWishes" tabindex="-1">
  ${renderProgressCards(wishes,entry=>entry.w.done,wishRow,taskRowGroup)}
  <small data-card-part="meta">한국 시간 자정에 바뀌어요.</small></section>`;
}
function refreshDailyWishes(uid){
 const tab=$('#nari-panel-today')?.closest('.modal-body');
 const scrollTop=tab?.scrollTop;
 render();
 updateGoalUI();
 const wishes=$('#dailyWishes');
 if(wishes&&!wishes.contains(document.activeElement)){
  const ready=$('[data-story-section=guide-rewards]');
  if(ready?.open){ready.querySelector('summary').focus({preventScroll:true});return;}
  wishes.closest('details').open=true;
  (wishes.querySelector(`[data-claim-wish="${uid}"]`)||wishes).focus({preventScroll:true});
 }
 if(tab)tab.scrollTop=scrollTop;
}
async function placeForWish(uid,day){
 const d=roomResidents(state).find(x=>x.uid===uid);
 if(!d||committing)return;
 const wish=smallWish(state,d),favorite=personality(d.id).favorite.id;
 if(wish.day!==day||wish.done||wish.ready)return updateGoalUI();
 if(wish.kind===2&&!nearbyCandidate(d))return toast(tripCopy('친구가 돌아오면 함께 놓아 주세요.','Try again when a friend returns.'));
 if(wish.kind===0&&!state.decorations.includes(favorite)&&!hasFurnitureSpace(state))return fullFurnitureNotice();
 const ok=await commitPlacement(()=>{
  if(wish.kind===2)return placeBeside(state,d,nearbyCandidate(d));
  if(wish.kind===1)return moveRoomItem(state,'dust',uid,68,22).ok&&viewZone(state,starZone(d));
  if(!state.decorations.includes(favorite)&&!toggleFurniture(state,favorite).ok)return false;
  state.selectedUid=uid;
  const zone=propZone(state,favorite);
  if(!nearFavorite(state,d)){
   const a=state.roomPositions.furniture[favorite]||DEFAULT_DECOR[favorite];
   if(state.oneSky)state.oneSky.dust[uid]=propPage(state,favorite);
   setStarZone(d,zone);
   if(!moveRoomItem(state,'dust',uid,Math.max(8,Math.min(92,a.x-8)),Math.min(90,a.y+7)).ok)return false;
  }
  return viewZone(state,zone);
 },()=>wish.kind===0?nearFavorite(state,d):smallWish(state,d).ready);
 if(!ok)return;
 if(wish.kind!==0){refreshDailyWishes(uid);toast(tripCopy('원하는 자리에 놓았어요.','Placed just where they wished.'),'check');return;}
 go('room');
 const field=$('.room-playfield');
 if(state.oneSky){
  const a=state.roomPositions.furniture[favorite]||DEFAULT_DECOR[favorite];
  camera.move(field,propPage(state,favorite)+(a.x-50)/100);
  placeRoomPickups();
 }
 field.querySelector(`[data-dust="${uid}"]`)?.scrollIntoView({block:'center',behavior:'instant'});
 // Closing Nari and scrolling both interrupt an existing ride. Start after both settle.
 do{await new Promise(requestAnimationFrame);}while($('#modal').dataset.motionPhase==='exit');
 if(field.isConnected&&state.selectedUid===uid&&nearFavorite(state,d))startFurniturePlay({id:favorite,d},{guided:true});
}
async function completePlayWish(d,id,day,guided){
 const before=structuredClone(state);
 if(!finishWishPlay(state,d,id,day)||!await saveReward(before))return;
 updateLifeView();
 if(!guided||page!=='room'||!$('#modal').classList.contains('hidden'))return;
 openQuestGuide();
 const claim=$(`#goalPanel [data-claim-wish="${d.uid}"]`);
 if(claim){
  claim.closest('details').open=true;
  claim.focus();
  claim.scrollIntoView({block:'center',behavior:'instant'});
 }
}
function updateLifeView(scene=null,now=Date.now()){if(page!=='room')return;
 if(!placementMode&&state.roomLevel>=guestLevel){
  const button=$('[data-room-guest]'),guest=roomGuest(state);
  if(!guest.ready)button?.remove();
  else if(!button)$('#main .dust-room')?.insertAdjacentHTML('beforeend',guestButton());
  else if(Number(button.dataset.roomGuest)!==guest.day)button.outerHTML=guestButton();
 }
 scene??=lifeScene(state);
 for(const el of document.querySelectorAll('.room-dust')){
  const context=scene.get(Number(el.dataset.dust));if(!context||el.matches('.live-emotion,.rubbing,.happy'))continue;
  const d=context.d,{classes}=lifePresentation(d,context);
  for(const c of ['cozy','near-favorite','social-nap','social-play','character-active','growth-bond-active','growth-bond-narrative','story-settled','story-traveler','story-speaking','character-'+d.id]){
   const enabled=classes.includes(c);if(el.classList.contains(c)!==enabled)el.classList.toggle(c,enabled);
  }
 }
 const active=selected();
 for(const el of document.querySelectorAll('.decor'))el.classList.toggle('favorite-decor',!!active&&personality(active.id).favorite.id===el.dataset.roomId);
 const nari=$('#roomQuestGuide');
 if(nari){
  const {count}=readyMissionRewards(scene,now);
  // 홈에서는 받을 것이 있다는 점만 보인다. 개수는 나리 창 안과 읽어 주는 이름에만 있다.
  if(count!==Number(nari.dataset.rewards)){
   nari.dataset.rewards=count;
   nari.classList.toggle('has-reward',count>0);
   nari.setAttribute('aria-label',count?tripCopy('별빛 임무지기 나리 · 받을 보상 '+count+'개','Nari · '+count+(count===1?' reward ready':' rewards ready')):tripCopy('별빛 임무지기 나리','Nari, the quest keeper'));
   const mark=nari.querySelector('.quest-reward-dot');
   if(!count)mark?.remove();
   else if(!mark)nari.insertAdjacentHTML('beforeend','<i class="quest-reward-dot" aria-hidden="true"></i>');
  }
 }
 const badge=$('#lifeUnread');if(badge){const count=journalCards(state.life.journal.filter(e=>!e.seen)).length,label=count?'+'+count:'';if(badge.textContent!==label)badge.textContent=label;}
 const postcardCount=$('#postcardCount'),postcardLabel=String(state.life.postcards.length);if(postcardCount&&postcardCount.textContent!==postcardLabel)postcardCount.textContent=postcardLabel;
}
function dailySparkleButton(d,shared=false){const name=displayCopy(getDust(d.dustId).name),amount=d.amount||1;return `<button class="daily-sparkle" data-daily-sparkle="${d.uid}" aria-label="${esc(tripCopy(name+' · 반짝이 '+amount+'개 받기',name+' · Collect sparkles +'+amount))}" title="${tripCopy('별이 흘린 반짝이','Sparkles')} +${amount}" ${shared?'':`style="left:${d.x}%;top:${toPlanetScreen(d).y}%"`}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3Q18 13 29 16Q18 19 16 29Q13 19 3 16Q13 13 16 3Z" fill="var(--color-sparkle-fill)" stroke="var(--color-sparkle-edge)" stroke-width="1.4"/><circle cx="16" cy="16" r="2" fill="var(--color-sparkle-core)"/></svg>${d.amount>1?`<small>+${d.amount}</small>`:''}</button>`;}
function dailySparkleButtons(shared=false){
 return shared?'':visibleDrops(state).map(d=>dailySparkleButton(d)).join('');
}
// Only the creation event can start an arrival. Repainting a shared button,
// changing zones or restoring a save must never replay it.
function playSparkleArrival(created){
 if(!created.length||document.hidden||placementMode||roomDrag||dustPopupUid!=null||
    reduced.matches||!userPrefs.visualEffects||!$('#modal').classList.contains('hidden'))return;
 const layer=$('.care-mode #dailySparkleDrops'),field=layer?.closest('.room-playfield');
 if(!field||field.classList.contains('touch-focus'))return;
 const timing=getComputedStyle(layer),duration=motionMs(timing,'daily-sparkle-arrive');
 if(!duration)return;
 const fresh=new Set(created.map(d=>String(d.uid)));
 const buttons=[...layer.querySelectorAll('[data-daily-sparkle]')].filter(b=>fresh.has(b.dataset.dailySparkle));
 const selectedId=String(state.selectedUid);
 buttons.sort((a,b)=>Number(b.dataset.dailySparkle===selectedId)-Number(a.dataset.dailySparkle===selectedId));
 // Animate the icon alone. The 48px target and its owner label stay on the floor.
 const count=field.querySelectorAll('.room-dust').length;
 const limit=count>24?1:count>9?2:3;
 for(const [index,button] of buttons.slice(0,limit).entries()){
  const svg=button.querySelector('svg');
  const star=field.querySelector('.room-dust[data-dust="'+button.dataset.dailySparkle+'"] .dust-hit-area');
  if(!star||!svg?.animate)continue;
  const a=star.getBoundingClientRect(),b=svg.getBoundingClientRect();
  if(!a.width||!b.width)continue;
  const dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;
  // A distant queue or an uphill detour would send the light through other stars.
  const fall=dy<-26&&Math.hypot(dx,dy)<=110;
  // Keep the crest of the arc outside the face, even for a vertical drop.
  const side=dx>0?-1:1;
  const cheek=Math.min(16,a.width*.32);
  const pose=(x,y,k)=>'translate('+x+'px,'+y+'px) scale('+k+')';
  const settle=timing.getPropertyValue('--motion-easing-settle').trim();
  const frames=fall?[
   {transform:pose(dx+side*cheek,dy+cheek,.38),opacity:.28,easing:'ease-out'},
   {transform:pose(dx+side*(cheek+10),dy+cheek-4,.78),opacity:1,offset:.28,easing:'ease-in'},
   {transform:pose(0,0,1.14),offset:.67,easing:settle},
   {transform:pose(0,-3,.94),offset:.82,easing:'ease-in-out'},
  ]:[
   {transform:pose(0,0,.75),opacity:.55,easing:settle},
   {transform:pose(0,0,1.12),offset:.52,easing:settle},
  ];
  frames.push({transform:pose(0,0,1),opacity:1});
  const animation=svg.animate(frames,{id:'daily-drop',duration,delay:index*motionMs(timing,'duration-short1'),fill:'backwards'});
  if(!dropAnimations.has(layer))dropAnimations.set(layer,new Set());
  const active=dropAnimations.get(layer);
  active.add(animation);
  const release=()=>active.delete(animation);
  animation.finished.then(release,release);
 }
}
function syncDailySparkleButtons(){
 const layer=$('#dailySparkleDrops');
 if(!layer)return;
 const visible=visibleDrops(state);
 if(layer.closest('.care-mode')){updateGoldUI();return;}
 const drops=new Map(visible.map(drop=>[String(drop.uid),drop]));
 // Keep the existing nodes and their animation state while the drops are available.
 for(const button of layer.querySelectorAll('[data-daily-sparkle]')){
  if(!drops.delete(button.dataset.dailySparkle))button.remove();
 }
 for(const drop of drops.values())layer.insertAdjacentHTML('beforeend',dailySparkleButton(drop));

}
function thankForDrop(source,uids){
 if(page!=='room'||document.hidden||placementMode||roomDrag||!userPrefs.visualEffects||
    !$('#modal').classList.contains('hidden'))return;
 const field=source.closest('.room-playfield');
 if(!field?.isConnected||field.classList.contains('touch-focus'))return;
 const b=source.getBoundingClientRect(),dock=field.querySelector('.care-dock')?.getBoundingClientRect();
 const owners=new Set(uids),replies=[],dense=!!field.closest('.dense-life');
 for(const d of state.dusts){
  if(!owners.has(d.uid)||d.stored||isAway(state,d.uid)||starZone(d)!==currentZone(state))continue;
  const host=field.querySelector('.room-dust[data-dust="'+d.uid+'"]');
  if(!host||host.matches('.rubbing,.happy,.press-pending,.moving-item,.live-emotion,[data-touch-phase]')||
     host.querySelector('[data-pet-motion]'))continue;
  const a=host.getBoundingClientRect();
  if(!a.width||!a.height||a.bottom<=0||a.top>=innerHeight||a.right<=0||a.left>=innerWidth||
     (dock&&a.bottom>dock.top&&a.left<dock.right&&a.right>dock.left))continue;
  const direction=b.left+b.width/2>=a.left+a.width/2?1:-1;
  replies.push({host,d,motion:pickupMotion(d,direction,dense)});
 }
 for(const {host,d,motion} of replies)playDropThanks(host,d,motion,reduced.matches);
}
async function earnDailySparkle(button,event){
 if(placementMode)return;
 const before=structuredClone(state);
 const result=collectDailySparkle(state,Number(button.dataset.dailySparkle));
 if(!result.ok||!await saveReward(before))return;

 $('#sparkles').textContent=walletCount(state.sparkles);
 const displayed=showCurrencyGain(button,[['sparkle',result.amount]],event);
 // Read the original button before a shared queue switches to its next UID.
 thankForDrop(button,[result.drop.uid]);
 syncDailySparkleButtons();
 updateGoalUI();
 sounds.play('gold');
 if(!displayed)toast('별이 남긴 작은 빛, 반짝이 +'+result.amount,'sparkle');
 return true;
}
async function updateDailySparkleUI(){
 if(committing||saveConflict)return;
 const layer=$('#dailySparkleDrops');
 if(!layer||saveBlocked||roomDrag||!$('#modal').classList.contains('hidden'))return;
 const now=Date.now(),created=dropDailySparkles(state,now,d=>roomSpot(state,d));
 const before=state.furnitureDaily.jarAt&&state.furnitureDaily.jarAt<=now?structuredClone(state):null;
 const auto=placementMode?{amount:0,changed:false}:autoCollectDailySparkles(state,now);
 if(auto.amount){
  const entry=state.life.journal.find(e=>e.id===state.life.welcome&&!e.seen);
  if(entry)entry.earnedSparkles=(entry.earnedSparkles||0)+auto.amount;
 }
 if(auto.amount){
  if(!await saveReward(before)){syncDailySparkleButtons();return;}
 }else if(created.length||auto.changed)save();
 if(auto.amount){
  $('#sparkles').textContent=walletCount(state.sparkles);
  updateGoalUI();
  thankForDrop(layer,auto.contributors);
  toast('유리병이 반짝이 '+auto.amount+'개를 모았어요.','sparkle');
 }
 if(created.length||auto.amount)syncDailySparkleButtons();
 if(!auto.amount)playSparkleArrival(created);
}

function tickStarEmotion(){
 const now=Date.now();
 if(document.hidden||!userPrefs.visualEffects||placementMode||roomDrag||finishVisit||exchanging()||reuniting()||riding()||liveMotionKind()||now<nextIdleEmotion)return;
 const modalOpen=!$('#modal').classList.contains('hidden');
 if(modalOpen){
  const host=$('#modal .pet-portrait');
  if(!host||host.dataset.petting||host.dataset.response||host.matches(':active'))return;
  const rect=host.getBoundingClientRect();if(rect.width<=0||rect.height<=0||rect.bottom<=0||rect.top>=innerHeight)return;
  const d=state.dusts.find(x=>x.uid===Number(host.dataset.emotionUid));
  if(!eligibleEmotion(d)||isAway(state,d.uid))return;
  const pick=idleRotation.next(d);if(playLiveMotion(host,d,'idle',pick.emotion,reduced.matches)){pick.commit();nextIdleEmotion=now+16000;}return;
 }
 if(page!=='room')return;
 const hosts=new Map([...document.querySelectorAll('.room-dust')].map(host=>[Number(host.dataset.dust),host]));
 const candidates=roomResidents(state).filter(eligibleEmotion).map(d=>({d,host:hosts.get(d.uid)})).filter(({host})=>{
  if(!host||host.classList.contains('rubbing')||host.classList.contains('happy')||host.classList.contains('press-pending')||host.classList.contains('moving-item')||host.querySelector('[data-pet-motion]'))return false;
  const rect=host.getBoundingClientRect();return rect.width>0&&rect.height>0&&rect.bottom>0&&rect.right>0&&rect.top<innerHeight&&rect.left<innerWidth;
 });
 const returned=candidates.find(({d})=>pendingEmotionReturn?.uid===d.uid&&pendingEmotionReturn.until>=now);
 idleRotation.prune(state.dusts.map(d=>d.uid));
 const choice=returned||idleRotation.choose(candidates);if(!choice)return;
 const {d,host}=choice,kind=returned?'return':'idle';
 const context=!returned?(companionship(state,d)?.kind||(nearFavorite(state,d)?'favorite':null)):null;
 const pick=returned?null:idleRotation.next(d,context?seed=>socialEmotion(context,seed):null);
 const emotion=pick?.emotion||emotionFor(d.id,pendingEmotionReturn?.discovery?'discovery':'return',idleSerial++);
 if(playLiveMotion(host,d,kind,emotion,reduced.matches)){nextIdleEmotion=now+16000;if(returned)pendingEmotionReturn=null;else pick.commit();}
}
function quietStarInput(event){
 playSchedule.pause(Date.now());
 cancelExchange();cancelReunion();cancelRide();
 cancelNeighbor();
 const quiet=quietInteraction(event.type,liveMotionKind(),Date.now());
 if(quiet.stop&&liveMotionKind()!=='pet')stopLiveMotion();
 nextIdleEmotion=Math.max(nextIdleEmotion,quiet.until);
}
document.addEventListener('pointerdown',quietStarInput,true);
document.addEventListener('keydown',quietStarInput,true);
document.addEventListener('scroll',quietStarInput,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{playSchedule.pause(Date.now());if(document.hidden){cancelExchange();cancelReunion();cancelRide();cancelRoomTouch();stopLiveMotion();}});
document.addEventListener('click',e=>{if(e.target.closest('.pet-portrait')&&liveMotionKind()!=='gift'){stopLiveMotion();nextIdleEmotion=Math.max(nextIdleEmotion,Date.now()+12000);}},true);
systemReduced.addEventListener('change',()=>{cancelExchange();cancelReunion();cancelRide();cancelRoomTouch();stopLiveMotion()});
window.addEventListener('resize',cancelExchange);
window.addEventListener('resize',cancelReunion);
window.addEventListener('resize',cancelNeighbor);
window.addEventListener('pagehide',()=>{cancelExchange();cancelReunion();cancelRide();cancelRoomTouch();stopLiveMotion()});
// T-20: neighbours that cover each other step aside. Display only; nothing here is saved.
function scootCrowdedStars(scene){
 const field=$('.care-mode .room-playfield');
 if(page!=='room'||!field||document.hidden||skySwipe||skySlider||field.hasAttribute('data-scrolling')||skyMerge||roomDrag||finishVisit||exchanging()||reuniting()||riding()||dustPopupUid!==null||liveMotionKind()||
    field.matches('.touch-focus')||$('#furnitureActions')||!$('#modal').classList.contains('hidden'))return;
 const visible=roomResidents(state).filter(d=>starZone(d)===currentZone(state)&&onScreen(d));
 tickScoot({field,selectedUid:selected()?.uid,dense:visible.length>9,language:userPrefs.language,
  quiet:reduced.matches||!userPrefs.visualEffects,
  homes:new Map(visible.map(d=>[d.uid,screenStar(d,scene.get(d.uid))])),
  speakers:new Map(visible.filter(d=>level(d.xp)>=3).map(d=>[d.uid,d.id])),
  placed:new Set(visible.filter(d=>state.roomPositions.dust[d.uid]).map(d=>d.uid)),
  onMove:()=>placeRoomPickups()});
}
function tickLife(){tickStarEmotion();const now=Date.now();if(now-lifeLastTick<2000)return;lifeLastTick=now;const scene=lifeScene(state);const events=observeLife(state,now,scene);if(events.length)save();if(!roomDrag?.active&&!$('#modal:not(.hidden) .quest-guide-dialog')){updateLifeView(scene,now);updateDailySparkleUI();tryIdlePlay(scene,now);scootCrowdedStars(scene);}}
function acknowledgeLifeBook(ids){
 readLife(state,ids);
 save();
 renderHeader();
}
function maybeShowReturnBook(){
 if(previewEnabled)return;
 const entry=state.life.welcome;
 if(saveBlocked||document.hidden||page!=='room'||state.pending||!entry||entry===lastShownReturn||!$('#modal').classList.contains('hidden'))return;
 lastShownReturn=entry;
 updateDailySparkleUI();
 // UX 14-2: 재방문 때 수첩을 전체 화면으로 열지 않고 토스트로 알린다. 수첩 아이콘의 읽지 않음 표시는 수첩을 열 때까지 남는다.
 const offline=journalCards(state.life.journal).filter(e=>e.kind==='offline');
 const amount=returnGifts(offline).reduce((sum,d)=>sum+(d.amount||1),0);
 // 같은 복귀 알림은 한 번만 띄운다. 기록의 읽음 처리와 수령은 수첩을 열 때 한다.
 state.life.welcome=null;
 save();
 renderHeader();
 toast(amount?tripCopy(`자리를 비운 동안 반짝이 ${amount}개가 모였어요. 생활 수첩에서 받아요.`,`${amount} ${amount===1?'sparkle':'sparkles'} gathered while you were away. Collect in the journal.`):tripCopy('생활 수첩에 새 소식이 있어요.','New entries in your journal.'),amount?'sparkle':'journal');
 welcomeToastRevision=toastRevision;
}
function journalReward(entry){
 // Older wish receipts stored the credited amount in the sentence.
 return entry.earnedSparkles??(entry.kind==='wish'?Number(entry.text.match(/반짝이 (\d+)개를 나누었어요/)?.[1]||0):0);
}
// 문장을 여는 별. 이름이 겹치면 긴 이름을 고른다.
function leadStar(line){return DUSTS.filter(d=>line.startsWith(d.name)).sort((a,b)=>b.name.length-a.name.length)[0];}
function journalStarRow(art,body){return `<li class="away-story"><span class="away-story-art" aria-hidden="true">${art}</span>${body}</li>`;}
// 새 소식과 이전 기록: 별 옆에 설명만 둔다. 제목은 설명에 없는 내용일 때만 남긴다.
function journalEntry(entry){
 const reward=journalReward(entry);
 const lines=entry.text.split('\n');
 const stars=DUSTS.filter(d=>lines.some(line=>line.includes(d.name))||entry.title.startsWith(d.name));
 const rows=lines.map(line=>`<p class="journal-line">${esc(line)}</p>`).join('');
 const receipt=reward?`<small class="journal-sparkles">${uiIcon('sparkle')}<span>반짝이 +${reward}</span></small>`:'';
 const links=entry.linkedStories||(entry.storyUid?[entry]:[]);
 const afterword=links.map(story=>{
  const star=state.dusts.find(d=>d.uid===story.storyUid);
  if(!star){
   const retired=Object.entries(state.finalObservations||{}).find(([,a])=>a.oldUid===story.storyUid);
   if(retired)return archiveButton(retired[0]);
   for(const [id,a] of Object.entries(state.finalObservations||{})){
    const item=a.companions?.find(entry=>entry.oldUid===story.storyUid);
    if(item)return companionArchiveButton(id,item);
   }
   return '';
  }
  if(!afterwordRecord(state,star,story.afterwordKind))return '';
  const label=links.length>1?esc(dustName(star))+'의 후일담 읽기':'후일담 읽기';
  return `<button class="text-button detail-link" data-shared-entry="${story.storyUid}|afterword:${story.afterwordKind}">${label}</button>`;
 }).join('');
 const routine=entry.kind==='offline',lead=routine&&leadStar(entry.text);
 const art=routine?lead?speciesPortrait(lead.id):uiIcon('away'):stars.slice(0,2).map(d=>speciesPortrait(d.id)).join('')||uiIcon('story');
 const heading=routine||entry.title==='둘이 함께한 첫 순간'?'':`<h4 class="journal-row-title">${esc(entry.title)}</h4>`;
 const count=entry.repeats?`<small class="journal-row-count">${tripCopy(entry.repeats+'회',entry.repeats+' times')}</small>`:'';
 return journalStarRow(art,`<div class="journal-row-copy">${heading}${rows}${count}${receipt}${afterword}</div>`);
}
async function claimJournalGifts(button){
 const before=structuredClone(state);
 const gifts=JSON.parse(button.dataset.journalSparkle);
 let amount=0;
 for(const [uid,day] of gifts){
  if(state.dailySparkles.drops.some(drop=>drop.uid===uid&&drop.day===day)){
   amount+=collectDailySparkle(state,uid).amount;
  }
 }
 if(amount&&!await saveReward(before))return;
 button.closest('.journal-reward').remove();
 if(!amount)return;
 $('#sparkles').textContent=walletCount(state.sparkles);
 syncDailySparkleButtons();
 updateGoalUI();
 sounds.play('gold');
 toast(tripCopy('반짝이 '+amount+'개를 받았어요.','Collected '+amount+' sparkles.'),'sparkle');
}
// 부재 소식은 문장마다 나누고, 같은 문장은 가장 최근 날짜에 한 번만 보이며 횟수를 센다. entries는 최신순이다.
function journalHistoryRows(entries){
 const seen=new Map(),rows=[];
 for(const entry of entries){
  if(entry.kind!=='offline'){rows.push(entry);continue;}
  const lines=[...new Set(entry.text.split('\n'))].filter(Boolean),earned=journalReward(entry);
  lines.forEach((text,i)=>{
   const reward=i===lines.length-1?earned:0,prior=seen.get(text),times=entry.repeats||1;
   if(prior){prior.repeats=(prior.repeats||1)+times;prior.earnedSparkles+=reward;return;}
   const row={...entry,text,earnedSparkles:reward};
   seen.set(text,row);rows.push(row);
  });
 }
 return rows;
}
function journalDateGroups(items,renderEntry,compact=false){
  const groups=[];
  for(const item of items){
   const day=new Intl.DateTimeFormat(userPrefs.language,{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric'}).format(item.at);
   if(groups.at(-1)?.day!==day)groups.push({day,items:[]});
   groups.at(-1).items.push(item);
  }
  return groups.map(({day,items})=>`<div class="journal-date-group"><h4 class="journal-date">${esc(day)}</h4>${compact?`<ul class="away-stories">${items.map(renderEntry).join('')}</ul>`:recordGroup(items.map(renderEntry),'life-timeline notification-group')}</div>`).join('');
 }
function returnGifts(offline){
 return state.dailySparkles.drops.filter(drop=>offline.some(entry=>{
  if(drop.day>Math.floor((entry.at+9*3600000)/86400000))return false;
  const uids=entry.giftStarUids||entry.starUids;
  return uids?uids.includes(drop.uid):entry.text.includes(getDust(drop.dustId).name);
 }));
}
// 자리를 비운 동안: 별마다 가장 최근 소식 한 줄만 먼저 보이고, 나머지는 접어 둔다. stories는 최신순이다.
function awayStories(stories){
 const lines=[...new Set(stories.flatMap(e=>e.text.split('\n')))].filter(Boolean);
 const latest=new Map();
 for(const line of lines){const key=leadStar(line)?.id||line;if(!latest.has(key))latest.set(key,line);}
 const shown=[...latest.values()].slice(0,3),rest=lines.filter(line=>!shown.includes(line));
 const row=line=>{const star=leadStar(line);return journalStarRow(star?speciesPortrait(star.id):uiIcon('away'),`<p class="journal-line">${esc(line)}</p>`);};
 const list=items=>`<ul class="away-stories">${items.map(row).join('')}</ul>`;
 const when=new Intl.DateTimeFormat(userPrefs.language,{timeZone:'Asia/Seoul',month:'long',day:'numeric',hour:'numeric',minute:'2-digit'}).format(stories[0].at);
 const earned=stories.reduce((sum,e)=>sum+journalReward(e),0);
 return `<h4 class="journal-date">${esc(when)}</h4>${list(shown)}${earned?`<small class="journal-sparkles">${uiIcon('sparkle')}<span>반짝이 +${earned}</span></small>`:''}${rest.length?`<details class="ui-disclosure away-more">${disclosureSummary(tripCopy(`이야기 ${rest.length}개 더 보기`,`${rest.length} more ${rest.length===1?'story':'stories'}`))}${list(rest)}</details>`:''}`;
}
function lifeBook(){
 const entries=journalCards(state.life.journal).sort((a,b)=>b.at-a.at);
 const offline=entries.filter(e=>e.kind==='offline');
 const gifts=returnGifts(offline);
 const unread=offline.filter(e=>!e.seen);
 const stories=unread.length?unread:gifts.length?offline.slice(0,1):[];
 const news=entries.filter(e=>!e.seen&&e.kind!=='offline');
 const previous=groupJournalHistory(entries.filter(e=>e.seen&&!stories.includes(e)),stories);
 const section=(title,items,isNew)=>items.length?`<section class="journal-section${isNew?' needs-review':''}" data-card-surface="group"><h3 data-section-title>${title}</h3>${journalDateGroups(isNew?items:journalHistoryRows(items),journalEntry,true)}</section>`:'';
 let away='';
 if(stories.length){
  let reward='';
  if(gifts.length){
   const amount=gifts.reduce((sum,d)=>sum+(d.amount||1),0);
   const names=[...new Set(gifts.map(d=>displayCopy(getDust(d.dustId).name)))].join(', ');
   const keys=JSON.stringify(gifts.map(d=>[d.uid,d.day]));
   reward=`<div class="journal-reward"><small data-card-part="description">${esc(names)} · ${tripCopy('별들이 머물던 자리에 작은 빛이 모였어요.','Little lights gathered where the stars had rested.')}</small><button class="button reward action-large" data-card-part="action" data-journal-sparkle="${keys}">${tripCopy('반짝이 '+amount+'개 받기','Collect '+amount+(amount===1?' sparkle':' sparkles'))}</button></div>`;
  }
  away=`<section class="journal-section journal-claims" data-card-surface="group"><h3 data-section-title>${tripCopy('자리를 비운 동안','While you were away')}</h3>${reward}${awayStories(stories)}</section>`;
 }
 const timeline=away+section(tripCopy('새 소식','New entries'),news,true)+section(tripCopy('이전 기록','Previous entries'),previous,false);
 storyModal('life-book',null,'은하계 생활 수첩',`${timeline||`<p class="empty-life">${tripCopy('아직 생활 기록이 없어요. 별들이 처음 만나거나 자리를 비운 사이에 생긴 일이 여기에 기록돼요.','Your journal is empty. First meetings and stories from your time away will appear here.')}</p>`}${timeline?'<p class="life-footnote help-text">생활 기록은 최근 120개, 발견한 엽서·추억·후일담은 계속 보관해요.</p>':''}`,()=>{
  $('.modal-card').classList.add('life-dialog');
 });
 const read=[...unread.map(e=>e.id),...news.flatMap(e=>[e.id,...(e.linkedStories||[]).map(story=>story.id)])];
 if(read.length)acknowledgeLifeBook(read);
}
function lifeDate(at){return new Intl.DateTimeFormat(userPrefs.language,{timeZone:'Asia/Seoul',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(at);}
function postcardNumber(star,route){
 const slot={bookshelf:1,window:2,moonpath:3}[route];
 return String((Number(star.dexNo)-1)*3+slot).padStart(3,'0');
}
function postcardPaper(p, isNew = false) {
 const star = getDust(p.dustId);
 return postcardCard({
  ...postcardPassages(star, p.text), title: p.title, sender: star.name, signature: postcardSignature(p,tripCopy,displayCopy), portrait: speciesPortrait(p.dustId), color:star.color,
  context: find(QUESTS, p.route).name + '에서 · ' + personality(p.dustId).mood.name, date: '#'+postcardNumber(star,p.route)+' · '+lifeDate(p.at), isNew
 });
}
function postcardBook(kind='adventure'){
 collectionTab=kind==='adventure'?'postcards':'stories';go('collection');
 if(kind==='visits')openVolume('journal-visits');
}
// 도감처럼 늘어놓되 칸은 엽서 모양이다. 우표 자리에 보낸 별을, 아래 줄에 이름을 적는다.
function postcardThumb({kind,id,title,art,caption,color,isNew=false,missing=false,label}) {
 const action={shared:'data-shared-entry',monthly:'data-month-card',nari:'data-nari-observe',homecoming:'data-homecoming-letter',adventure:'data-postcard'}[kind];
 const name=[isNew?tripCopy('새 엽서','New postcard'):'',label||[caption,title].filter(Boolean).join(' · '),missing?tripCopy('미수집 엽서','Missing postcard'):''].filter(Boolean).join(' · ');
 const face=`<small data-card-part="meta">${esc(caption||'')}</small><span class="postcard-stamp" aria-hidden="true">${art}</span><b data-card-part="title">${esc(title)}</b>`;
 if(missing)return `<div class="mini-postcard is-missing" role="img" aria-label="${esc(name)}">${face}</div>`;
 return `<button type="button" class="mini-postcard${isNew?' is-new':''}" data-card-surface="card" ${action}="${esc(id)}" aria-label="${esc(name)}"${color?` style="--record-color:${color}"`:''}>${face}${isNew?albumDot:''}</button>`;
}
function renderPostcards(){
 return `<div id="postcardKindPanel">${albumPostcards()}</div>`;
}
const albumDot='<i class="unread-dot" aria-hidden="true"></i>';
function albumPostcards(){
 const letters=new Map(state.life.postcards.map(p=>[p.dustId+':'+p.route,p]));
 const collected=letters.size+state.nariObservation,total=DUSTS.length*QUESTS.length+prologueText.length;
 const finals=Object.entries(state.finalObservations||{}).sort((a,b)=>b[1].at-a[1].at);
 const archive=finals.length?`<section class="route-postcards"><h2 data-section-title>${finalTitle()}</h2>${archivedPostcards(finals)}</section>`:'';
 return `<div class="album-letters"><div id="postcardResults"><p class="catalog-progress">${tripCopy('수집','Collected')} ${collected}/${total}</p>
  <div class="postcard-book">${adventurePostcardList(letters)}${storyPostcardList()}</div></div>${archive}</div>`;
}
function storyPostcardList(){
 const nari=prologueText.map(([ko,en],i)=>{
  const step=i+1,missing=i>state.nariObservation,caption=nariNumber(step);
  const title=missing?tripCopy('나리','Nari'):tripCopy(ko,en);
  return postcardThumb({kind:'nari',id:String(step),title,caption,missing,isNew:i===state.nariObservation,
   art:furnitureArt(i===0?'candle':'basket'),label:[caption,tripCopy('나리','Nari'),missing?'':title].filter(Boolean).join(' · ')});
 }).join('');
 const cards=completedPostcards(state,today()).map(({story,sender,starId})=>postcardThumb({
  kind:'monthly',id:story.id,title:story.name,art:monthly.storyIcon(story),
  caption:displayCopy(sender),color:getDust(starId)?.color
 })).join('');
 return nari+homecomingThumb()+cards;
}
const homecomingTitle=()=>tripCopy('불을 켜 둔 자리','A Light Left On');
function homecomingThumb(){
 const letter=state.roomMemory?.homecomingLetter;
 if(!letter)return '';
 const star=getDust(letter.dustId);
 return postcardThumb({kind:'homecoming',id:'first',title:homecomingTitle(),art:speciesPortrait(star.id),caption:letter.nickname||displayCopy(star.name),color:star.color});
}
function openHomecomingLetter(){
 const letter=state.roomMemory?.homecomingLetter;
 if(!letter)return;
 const star=getDust(letter.dustId),title=homecomingTitle();
 const body=tripCopy('멀리서는 우리 집이 어느 쪽인지 헷갈렸어. 그런데 별 셋이 나란히 흔들리고 있더라. 다음에 길을 나설 때도 그 자리를 기억할게.','From far away, I couldn’t quite tell which way was home. Then I saw three stars swaying side by side. I’ll remember that spot the next time I set out.');
 storyModal('homecoming-letter',openHomecomingLetter,title,postcardCard({title,body,sender:letter.nickname||displayCopy(star.name),portrait:speciesPortrait(star.id),color:star.color,date:lifeDate(letter.at),context:tripCopy('첫 귀환 기념 엽서','First homecoming postcard')}));
}
// 빈 엽서도 받은 엽서와 같은 번호와 위치를 유지한다.
function adventurePostcardList(letters,stars=DUSTS,uid=null){
 const cards=stars.flatMap(d=>{
  const name=knownDust(state,d.id)?displayCopy(d.name):'';
  return QUESTS.map(q=>{
   const letter=letters.get(d.id+':'+q.id),place=displayCopy(q.name),number=postcardNumber(d,q.id);
   const caption='#'+number;
   const label=[caption,tripCopy('별','Star')+' '+d.dexNo,name,place,letter&&displayCopy(letter.title)].filter(Boolean).join(' · ');
   return postcardThumb({kind:uid?'shared':'adventure',id:uid?uid+'|postcard:'+q.id:letter?.id,title:place,caption,label,missing:!letter,isNew:letter?.unread,
    art:speciesPortrait(d.id,!!letter),color:d.color});
  });
 }).join('');
 return cards;
}
function openPostcard(id) {
 const p = state.life.postcards.find(x => x.id === id);
 markLetterRead(p);
 if (p) storyModal('postcard',()=>openPostcard(id),'모험 엽서',postcardPaper(p));
}

function readyMissionRewards(scene=lifeScene(state),now=Date.now()){
 const furniture=FURNITURE.map(f=>furnitureQuest(state,f.id)).filter(q=>q.ready);
 const chapters=pendingGalaxyRewards();
 const wishes=Array.from(scene.values(),({d})=>({d,w:smallWish(state,d,now,scene)}));
 const thanks=wishes.filter(({w})=>w.ready&&!w.done);
 return {furniture,chapters,wishes,thanks,count:furniture.length+chapters.length+thanks.length};
}
function todayRewards({furniture,chapters,thanks=[]}){
 const count=furniture.length+chapters.length+thanks.length;
 if(!count)return '';
 const items=thanks.map(wishRow);
 items.push(...furniture.map(({f})=>`<article class="daily-wish nari-row needs-review"><span class="nari-art" data-card-part="media" aria-hidden="true">${furnitureArt(f.id)}</span><div><b data-card-part="title">${f.name}</b></div><button data-card-part="action" class="button reward action-compact" data-claim-furniture="${f.id}">${hasFurnitureSpace(state)?tripCopy('받아서 놓기','Claim and place'):tripCopy('받아서 보관','Claim and store')}</button></article>`));
 for(const c of chapters)items.push(`<article class="daily-wish nari-row needs-review"><span class="nari-art" data-card-part="media" aria-hidden="true">${ornamentArt(c.level)}</span><div><b data-card-part="title">${c.title}</b><p data-card-part="description">${esc(displayCopy(c.reward))}</p></div><button data-card-part="action" class="button reward action-compact" data-room-reward="${c.level}">${tripCopy('보상 받기','Claim reward')}</button></article>`);
 return taskRowGroup(items);
}
function missionFairyArt(){return icon('nari');}
// Keyboard activation hides the opener. Continue on the first additional goal.
document.addEventListener('click',event=>{
 const summary=event.target.closest('.nari-deck > summary');
 if(!summary||event.detail!==0)return;
 const deck=summary.parentElement;
 requestAnimationFrame(()=>{
  if(!deck.isConnected||!deck.open)return;
  if(document.activeElement===summary||document.activeElement===document.body)deck.querySelector('.deck-list button')?.focus();
 });
});
// On collapse keep the lead and its opener in reach, even with other groups open.
document.addEventListener('toggle',event=>{
 const deck=event.target;
 if(!deck.isConnected||deck.open||!deck.matches('#goalPanel .nari-deck'))return;
 const body=deck.closest('.modal-body');
 if(!body)return;
 const bottom=deck.querySelector('summary').getBoundingClientRect().bottom;
 const overflow=bottom-body.getBoundingClientRect().bottom;
 body.scrollTop=Math.max(0,Math.ceil(body.scrollTop+overflow));
},true);
function questGuide(scene){
 const {count}=readyMissionRewards(scene);
 const label=count ? `별빛 임무지기 나리 · 받을 보상 ${count}개` : '별빛 임무지기 나리';
 return `<button type="button" class="quest-guide${count?' has-reward':''}" id="roomQuestGuide" data-quest-guide data-rewards="${count}" aria-label="${label}" aria-haspopup="dialog" title="별빛 임무 열기">
 ${missionFairyArt()}<span>별빛 임무지기 나리</span>${count?'<i class="quest-reward-dot" aria-hidden="true"></i>':''}</button>`;
}
// Restore the open groups before layout so their actions are focusable immediately.
function nariMarkup(html,sections){
 if(!sections?.size)return html;
 const template=document.createElement('template');
 template.innerHTML=html;
 for(const el of template.content.querySelectorAll('details[data-story-section]')){
  if(sections.get(el.dataset.storySection))el.open=true;
 }
 return template.innerHTML;
}
function openQuestGuide(focusSection,sections){
 // Only retire the room's welcome notice. A later error or reward still owns its toast.
 if(welcomeToastRevision===toastRevision&&toastCard.classList.contains('show'))dismissToast();
 if(focusSection?.startsWith('furniture:'))return openFurnitureQuest(focusSection.split(':')[1]);
 if(focusSection==='furniture'||focusSection==='quests-all')return openFurnitureMissions();
 const focusWishes=focusSection?.startsWith('wishes')||false;
 const active=focusSection==='progress'?'progress':'today';
 const title=active==='today'?'별빛 임무지기 나리':tripCopy('은하계 성장','Galaxy growth');
 let html;
 if(active==='today'){
  if(planWishes(state))save();
  goalHTML=goalPanelContent();
  html=`<section id="goalPanel" tabindex="-1">${nariMarkup(goalHTML,sections)}</section>`;
 }else{
  html=missionProgress();
 }
 const key=active==='today'?'nari':'guide-'+active;
 storyModal(key,groups=>openQuestGuide(focusSection,groups),title,`<div id="nari-panel-${active}" class="guide-content">${html}</div>`);
 $('.modal-card').classList.add('quest-guide-dialog');
 if(active==='progress'){
  roomDialogOpen=true;
  $('.modal-card').classList.add('rooms-dialog');
 }
 if(active==='today'){
  const panel=$('#goalPanel');
  const dialog=$('#modal'),now=performance.now();
  dialog.dataset.nariIntroAt??=String(now);
  panel.dataset.introAt=dialog.dataset.nariIntroAt;
  panel.style.setProperty('--guide-offset',(Number(panel.dataset.introAt)-now)+'ms');
  syncGoalPanel(panel);
 }
 if(focusWishes){
  const target=$('#dailyWishes')||$('#goalPanel [data-claim-wish]');
  if(target){
   target.closest('details').open=true;
   target.focus();
  }
 }
}
function openFurnitureMissions(){
 const quests=FURNITURE.map(f=>furnitureQuest(state,f.id)).sort((a,b)=>a.gate-b.gate);
 storyModal('furniture-missions',null,tripCopy('설치물 획득 조건','Furniture requirements'),furnitureMissions(quests));
 $('.modal-card').classList.add('quest-guide-dialog','furniture-mission-dialog');
 reopenPanel=openFurnitureMissions;
}
function furnitureQuestNext(id){
 if(['plant','cushion','bookshelf','teacup','starlamp','prism','workbench'].includes(id))return ['data-page="collection"',tripCopy('별 도감 보기','View star collection')];
 if(['lamp','hourglass','musicbox','glassjar','starmobile','candle'].includes(id))return ['data-quest-guide="progress"',tripCopy('은하계 성장 보기','View galaxy growth')];
 if(['basket','windchime','blanket'].includes(id))return ['data-open-adventure',tripCopy('탐험 수첩 열기','Open expedition journal')];
 if(id==='wishboard')return ['data-room-memory',tripCopy('작은 쉼터의 기억 보기','View shelter memories')];
 if(id==='postbox')return ['data-postcards',tripCopy('모험 엽서 보기','View expedition postcards')];
 if(id==='terrarium')return ['data-open-adventure',tripCopy('탐험 수첩 열기','Open expedition journal')];
 const star=state.dusts.find(d=>!d.stored&&!isAway(state,d.uid));
 if(id==='rug'&&star)return [`data-detail="${star.id}" data-detail-uid="${star.uid}"`,tripCopy('별 상세보기','View star')];
 return null;
}
function openFurnitureQuest(id){
 const q=furnitureQuest(state,id);
 if(!q)return openFurnitureMissions();
 const {f,condition,owned,ready}=q;
 const done=owned||ready;
 const next=done?null:q.locked?['data-quest-guide="progress"',tripCopy('은하계 성장 보기','View galaxy growth')]:furnitureQuestNext(id);
 const title=tripCopy('설치물 획득 조건','Furniture requirements');
 const requirement=displayCopy(condition);
 const placement=owned&&installed(state,id);
 const claim=ready?`<button type="button" class="button secondary full action-large" data-card-part="action" data-claim-furniture="${id}">${hasFurnitureSpace(state)?tripCopy('받아서 놓기','Claim and place'):tripCopy('받아서 보관','Claim and store')}</button>`:'';
 const ticketTitle=owned?(placement?tripCopy('은하계 배치 중','Placed in galaxy'):tripCopy('보관 중','In storage')):tripCopy('조건 달성','Requirement met');
 storyModal('furniture-quest:'+id,()=>openFurnitureQuest(id),title,`<section class="shelter-memory-card furniture-quest-detail" data-card-surface="row" aria-labelledby="furnitureQuestTitle">
 <div class="furniture-quest-heading">${furnitureArt(id)}<h3 data-card-part="title" id="furnitureQuestTitle">${esc(displayCopy(f.name))}</h3></div>
 ${done?rewardTicket({title:ticketTitle,detail:requirement,action:claim,stamp:tripCopy('획득 완료','Claimed')}):`<p class="requirement">${esc(requirement)}</p>`}
 ${next?`<button type="button" class="button primary full action-large" data-card-part="action" ${next[0]}>${esc(next[1])}</button>`:''}
 </section>`);
 $('.modal-card').classList.add('quest-guide-dialog','furniture-quest-dialog');
}
function furnitureMissionRow({f,condition,ready,owned}){
 return `<article id="furniture-mission-${f.id}" tabindex="-1" class="furniture-quest-card${owned?' progress-complete':''}${ready&&!owned?' needs-review':''}">${furnitureArt(f.id)}<div><b data-card-part="title">${f.name}</b><p data-card-part="description">${condition}</p></div>${owned?`<small data-card-part="meta">${uiIcon('check')}${tripCopy('완료','Done')}</small>`:ready?`<button data-card-part="action" class="button reward action-compact" data-claim-furniture="${f.id}">${hasFurnitureSpace(state)?tripCopy('받아서 놓기','Claim and place'):tripCopy('받아서 보관','Claim and store')}</button>`:''}</article>`;
}
function furnitureMissions(quests){
 const ordered=[...quests.filter(q=>q.ready&&!q.owned),...quests.filter(q=>!q.ready&&!q.owned),...quests.filter(q=>q.owned)];
 return `<section id="furnitureMissions" aria-label="${tripCopy('설치물 퀘스트','Furniture quests')}" tabindex="-1">${renderProgressCards(ordered,q=>q.owned,furnitureMissionRow,rows=>taskRowGroup(rows,'group'))}</section>`;
}
async function receiveFurniture(id){
 const fromToday=!!$('#goalPanel');
 const fromDetail=!!$('.furniture-quest-detail');
 const fromShop=page==='shop'&&!$('#modal:not(.hidden)');
 const snapshot=structuredClone(state);
 const reward=claimFurnitureQuest(state,id);
 if(!reward.ok)return toast(reward.message);
 rememberFairyVisit(state,'nari');
 if(!await save(true)){state=snapshot;return toast(tripCopy('저장하지 못했어요.','Could not save.'));}render();
 guides.signal('mission',performance.now());
 if(id==='rug')readFurnitureChapter(id,0);
 else if(fromDetail){
  openFurnitureQuest(id);
  $('.furniture-quest-detail [role="status"]')?.focus({preventScroll:true});
 }
 else if(fromShop)$('#shopPanel').focus({preventScroll:true});
 else if(fromToday)updateGoalUI();
 else openQuestGuide('furniture');
 const where=installed(state,id)?tripCopy('은하계에 놓았어요','Placed in your galaxy'):tripCopy('자리가 가득 차서 보관했어요','No free slots. Sent to storage');
 if(id==='rug'||fromToday)celebrateQuest(furnitureArt(id),tripCopy('설치물 획득','Furniture received'),displayCopy(reward.furniture.name),where,0,'furniture');
 else toast(where+' · '+displayCopy(reward.furniture.name),'check');
}
function sparkleTask(){
 const residents=roomResidents(state),star=residents.find(d=>d.uid===state.selectedUid)||residents[0];
 if(star)return {cta:'별 쓰다듬기',run:()=>detail(star.id,star.uid)};
 if(state.starTrips?.trip||state.adventures.length||state.deskRun)return {cta:'탐험 수첩 열기',run:openAdventures};
 if(state.dusts.some(d=>d.stored))return {cta:'보관함 열기',run:openStorage};
 return {cta:'새 별 만나기',run:openMix};
}
function goalPanelContent(){
 const rewards=readyMissionRewards();
 const base=nextGoal(state);
 const journey=firstJourney(state,base);
 const goals=journey?[]:growthGoals(state,base,tripCopy,displayCopy);
 const ready=goals.find(g=>g.action==='return');
 const goal=goals.find(g=>g.chosen)||goals[0]||base;
 const returnLink=ready&&goal!==ready?`<button class="button secondary full" data-open-adventure>${esc(ready.cta)}</button>`:'';
 const meter=(label,value,total)=>total?`<span class="guide-meter"><progress aria-label="${esc(label)}" value="${value}" max="${total}"></progress><small>${value}/${total}</small></span>`:'';
 // Keep a claim in one place. Secondary rewards stay in the rewards disclosure.
 const alternatives=goals.filter(g=>g!==goal&&g!==ready&&
  !(g.action==='room-chapter'&&rewards.chapters.some(c=>c.level===g.chapter))&&
  !(g.action==='rug'&&rewards.furniture.some(q=>q.f.id==='rug')));
 const ordered=[goal,...alternatives];
 function goalCard(goal,index){
  const gather=goal.currency==='sparkles'&&goal.missing>0;
  const choice=goal.currency==='choice'?ROOMS[state.roomLevel]:null;
  const short=choice&&state.gold<choice.goldCost&&state.sparkles<choice.cost;
  const pet=gather||(short&&!goals.length);
  const waiting=goal.action==='birth'&&state.pending;
  let {title,cta}=goal;
  let hint=goal.reward||goal.description;
  if(waiting){
   title=tripCopy('별이 태어나고 있어요','A star is forming');
   hint=tripCopy('잠시 후 새 친구를 만날 수 있어요.','Your new friend will arrive soon.');
  }else if(pet){
   const missing=(choice?.cost??goal.cost)-state.sparkles;
   title=tripCopy('별을 쓰다듬어 반짝이를 모아요','Pet a star for sparkles');
   hint=goal.action==='room'
    ?tripCopy(`반짝이 ${missing}개를 더 모으면 은하계를 넓힐 수 있어요.`,`Collect ${missing} more sparkles to expand your galaxy.`)
    :tripCopy(`반짝이 ${missing}개를 더 모으면 모아를 만나요.`,`Collect ${missing} more sparkles to meet Moa.`);
   cta=sparkleTask().cta;
  }else if(choice){
   hint=roomCostText(choice);
   cta=tripCopy('은하계 확장 보기','View expansion');
  }else if(goal.action==='birth'){
   title=tripCopy('새 별을 만나볼까요?','Meet a new star');
   hint=tripCopy('재료 없이도 랜덤한 별을 만날 수 있어요.','You can meet a random star without materials.');
  }else if(goal.action==='merge'){
   hint=tripCopy('합칠 두 별을 먼저 확인해요.','Check the pair before merging.');
  }
  const ringClaim=journey?journey.kind==='story'&&journey.done===4:goal.action==='rug';
  const alreadyReward=ringClaim&&rewards.furniture.some(q=>q.f.id==='rug')||!journey&&goal.action==='room-chapter'&&rewards.chapters.some(c=>c.level===goal.chapter);
  const claim=alreadyReward?(goal.action==='rug'?'data-claim-furniture="rug"':`data-room-reward="${goal.chapter}"`):'';
  const view=goals.length?growthView(state,goal,tripCopy,displayCopy,esc,{
   ornament:ornamentArt,theme:themeArt,mobile:homecomingMobileArt,furniture:furnitureArt
  }):{};
  const button=alreadyReward?tripCopy('보상 받기','Claim reward'):view.cta??cta;
  const symbol=alreadyReward?'gift':view.buttonIcon;
  const tone=alreadyReward?'reward':index?'secondary':'primary';
  const heading=esc(view.title??title);
  const kicker=view.kicker??(goal.chosen?tripCopy('내가 고른 별','My star goal'):tripCopy('지금 할 일','Next step'));
  const html=journey?journeyCard(state,journey,goal,tripCopy,esc):`<section class="nari-current-goal" data-goal="${esc(goal.action)}" data-card-surface="card">
  <div class="guide-intro"><header>${index&&!view.kicker?'':`<span class="guide-kicker">${kicker}</span>`}
  <h3 id="nari-title-${index}" data-section-title class="goal-title" data-card-part="title">${heading}</h3></header>
  ${index?'':`<span class="guide-fairy" aria-hidden="true">${icon('nari')}</span>`}</div>
  ${view.path||''}
  ${goal.end&&goal.action==='away'?`<small data-card-part="meta" data-return-time="${goal.end}">${timeLeft(goal.end,Date.now(),tripCopy)}</small>`:''}
  ${view.hint===''?'':storyParagraph(view.hint??hint,true)}
  ${view.hideMeter?'':pet?meter(tripCopy('반짝이','Sparkles'),state.sparkles,choice?.cost??goal.cost):goal.progress?meter(title,...goal.progress):''}
  ${view.prize||''}
  <button aria-describedby="nari-title-${index}" data-card-part="action" class="button ${tone} full${index?'':' action-large'}" ${claim||(pet?'data-guide-pet':goal.attr||'data-next-goal')} ${waiting?'disabled':''}>${symbol?uiIcon(symbol):''}${esc(button)}</button>
  </section>`;
  return {html,alreadyReward,ringClaim};
 }
 const cards=ordered.map(goalCard);
 const {alreadyReward,ringClaim}=cards[0];
 const remaining=cards.length-1;
 const currentGoal=!remaining?cards[0].html:`<div class="nari-stack">${cards[0].html}
 <details class="nari-deck" data-story-section="guide-deck" data-layers="${Math.min(3,cards.length)}">
 <summary>${tripCopy('다른 목표 '+remaining+'개',remaining+' other '+(remaining===1?'goal':'goals'))}${uiIcon('next')}</summary>
 <div class="deck-list" id="nari-other-goals">${cards.slice(1).map(card=>card.html).join('')}
 <button type="button" class="text-button" data-fold-goals aria-controls="nari-other-goals">${tripCopy('접기','Collapse')}${uiIcon('next')}</button></div></details></div>`;
 const fold=(id,glyph,label,body,value,total,note='')=>body?`<details class="ui-disclosure" data-story-section="guide-${id}" data-disclosure="card">
 <summary class="ui-disclosure-summary"><span class="guide-symbol">${uiIcon(glyph)}</span>
 <span class="guide-status"><b>${esc(label)}</b>${note?`<small>${esc(note)}</small>`:''}${meter(label,value,total)}</span>${uiIcon('next')}</summary>${body}</details>`:'';
 if(alreadyReward){
  if(ringClaim)rewards.furniture=rewards.furniture.filter(q=>q.f.id!=='rug');
  else rewards.chapters=rewards.chapters.filter(c=>c.level!==goal.chapter);
  rewards.count--;
 }
 const wishes=rewards.wishes.filter(({w})=>!w.ready||w.done);
 const claimed=wishes.filter(({w})=>w.done).length;
 const readyCount=rewards.wishes.length-wishes.length;
 const onlyThanks=readyCount>0&&readyCount===rewards.count;
 const rewardNote=readyCount&&!onlyThanks?tripCopy(`고마움 ${readyCount}건 포함`,`Includes ${readyCount} from wishes`):'';
 const rewardTitle=onlyThanks?tripCopy(`받을 고마움 ${readyCount}건`,`Wish rewards · ${readyCount}`):
  tripCopy(`받을 보상 ${rewards.count}개`,`Ready to claim · ${rewards.count}`);
 const wishTitle=tripCopy('오늘의 부탁','Today’s wishes');
 return currentGoal+returnLink+
  fold('rewards',onlyThanks?'heart':'sparkle',rewardTitle,todayRewards(rewards),null,null,rewardNote)+
  fold('wishes','heart',wishTitle,dailyWishesContent(wishes),claimed,rewards.wishes.length)+
  fold('memory','story',tripCopy('쉼터의 기억 조각','Shelter memory pieces'),shelterTutorialCard(alreadyReward?null:goal,alternatives),memoryProgress(state).pieces,3);
}
function syncGoalPanel(panel){
 nextGoalDeadline=goalDeadline(Date.now());
 panel.classList.toggle('journey-established',firstSteps(state).every(step=>step.done));
}
function updateGoalUI(){
 const panel=$('#goalPanel');
 if(!panel)return;
 syncGoalPanel(panel);
 if(planWishes(state))save();
 const html=goalPanelContent();
 if(html===goalHTML)return;
 const nari=nariPosition(document.activeElement);
 const expanded=new Map(Array.from(panel.querySelectorAll('details[open][data-story-section]'),el=>[el.dataset.storySection,true]));
 // A refreshed recommendation replaces the SVG. Resume the same greeting and breath.
 panel.style.setProperty('--guide-offset',(Number(panel.dataset.introAt)-performance.now())+'ms');
 goalHTML=html;
 panel.innerHTML=nariMarkup(html,expanded);
 const target=nari?.(panel.parentElement);
 if(target){
  revealNariAction(target);
  target.focus({preventScroll:true});
 }
 storyEffects.refresh();
}

// 나리의 무료 만남 안내. 보관함에도 자리가 없을 때만 자리 안내를 연다.
function meetFree(){
 if(!state.pending)selection=emptyMix();
 return hasHomeSpace(state)||hasStorageSpace(state)?showGlow():openMix(selection);
}
function openStoryRecipe(d){
 return prepareRecipe(getDust(d.id));
}
function prepareFirstStory(uid){
 const starter=firstSola(state),requested=state.dusts.find(star=>star.uid===uid);
 if(starter&&requested?.id===starter.id){
  if(isAway(state,starter.uid))return state.deskRun?.uid===starter.uid?openSurvey():openAdventures();
  uid=starter.uid;
 }
 const d=state.dusts.find(star=>star.uid===uid);
 if(!d)return followGoal();
 if(mergeCandidates(state,uid).length)return openMerge(uid);
 const matching=state.dusts.filter(star=>star.uid!==uid&&star.id===d.id&&star.xp<10);
 const incoming=d.stored?d:matching.find(star=>star.stored);
 if(incoming&&hasHomeSpace(state)){
  const result=takeOutDust(state,incoming.uid);
  if(!result.ok)return toast(result.message);
  save();render();
  return prepareFirstStory(uid);
 }
 if(incoming)return chooseStorySeat(d,incoming);
 const away=matching.find(star=>isAway(state,star.uid));
 if(away)return state.deskRun?.uid===away.uid?openSurvey():openAdventures();
 if(!hasHomeSpace(state))return chooseStorySeat(d);
 return openStoryRecipe(d);
}
function chooseStorySeat(d,incoming){
 const residents=inRoom(state);
 const matching=incoming?.uid===d.uid?residents.filter(star=>star.id===d.id&&star.xp<10):[];
 const protectedUid=firstSola(state)?.uid??(matching.length===1?matching[0].uid:null);
 const candidates=residents.filter(star=>star.uid!==d.uid&&star.uid!==protectedUid);
 if(!candidates.length){
  return storyModal('first-story',null,'첫 이야기 준비하기',`<p>모험 중인 별의 자리도 남겨두고 있어요. 돌아온 친구를 맞이하면 자리를 정할 수 있어요.</p>
   <button class="button primary full" ${state.deskRun?'data-open-survey':'data-open-adventure'}>${state.deskRun?'탐사 이어가기':'루미의 모험 소식 보기'}</button>`);
 }
 if(!incoming&&!hasStorageSpace(state)){
  return storyModal('first-story',null,'첫 이야기 준비하기','<p>보관함도 가득 찼어요. 은하계를 넓히면 새 친구를 위한 자리가 생겨요.</p><button class="button primary full" data-open-rooms>성장 지도 보기</button>');
 }
 const name=esc(dustName(incoming||d));
 storyModal('first-story',null,'첫 이야기 준비하기',`<div class="story-seat">
  <p>${incoming?name+'를 은하계로 데려오려면':name+'와 같은 별을 맞이하려면'} 자리가 하나 필요해요. 보관함에서 잠시 쉴 별을 골라 주세요.</p>
  <div class="merge-options">${candidates.map(star=>{
   const label=esc(dustName(star))+(copies(star.id).length>1?' #'+star.uid:'');
   return `<button type="button" class="merge-option" data-story-seat="${star.uid}" aria-label="${label} 보관함으로 옮기기">${dustPortrait(star)}<span><b>${label}</b><small>Lv.${level(star.xp)} · 이야기 ${star.readStories.length}편 읽음</small></span><i>보관함으로</i></button>`;
  }).join('')}</div>
  <small>보관함에서도 레벨과 이야기는 그대로예요.</small>
 </div>`,()=>{
  for(const button of document.querySelectorAll('[data-story-seat]')){
   button.onclick=()=>{
    const outgoingUid=Number(button.dataset.storySeat);
    const result=incoming?swapStoredDust(state,incoming.uid,outgoingUid):storeDust(state,outgoingUid);
    if(!result.ok)return toast(result.message);
    save();render();
    prepareFirstStory(d.uid);
   };
  }
 });
}

function followGoal(){
 const goal=nextGoal(state);
 if(goal.action==='birth')return meetFree();
 if(goal.action==='growth-detail')return detail(goal.species,goal.uid);
 if(goal.action==='selected-clue')return speciesPage(state.collectionBook.target);
 if(goal.action==='recall')return openInviteCatalog();
 if(goal.action==='story')return storyBook(goal.uid);
 if(goal.action==='merge')return openMerge(goal.uid);
 if(goal.action==='match-stored')return prepareFirstStory(goal.uid);
 if(goal.action==='match-survey')return openSurvey();
 if(goal.action==='duplicate')return prepareFirstStory(goal.uid);
 if(goal.action==='pet'){go('room');focusRoomDust(goal.uid);toast('별 상세에서 별을 문질러 주세요.');return;}
 if(goal.currency==='sparkles'&&goal.missing)return sparkleTask().run();
 if(goal.currency==='gold'&&goal.missing){go('room');toast(goldOverview(state).ready?'별 머리 위의 골드를 눌러 받아요.':'별이 모으는 중이에요. 쓰다듬거나 다른 친구도 만나보세요.');return;}
 if(goal.action==='rug')return receiveFurniture('rug');
 if(goal.action==='room-chapter')return roomChapter(goal.chapter);
 if(goal.action==='room')return openQuestGuide('progress');
 if(goal.action==='adventure')return openAdventures();
 if(goal.action==='storage')return openStorage();
 return go(goal.action==='collection'?'collection':'shop');
}
function economyTable(headers,rows){return `<div class="economy-table-wrap" tabindex="0" role="region" aria-label="${headers[0]} 표 · 옆으로 밀어 보기"><table class="economy-table"><thead><tr>${headers.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((x,i)=>i?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
function economyBook(){
 const residents=goldOverview(state).entries,baseState={...state,roomLevel:1,decorations:[]};
 const baseRows=RARITIES.map(r=>{const samples=DUSTS.filter(d=>d.rarity===r.id).map(d=>baseGoldInterval(d,state)/1000);const rates=DUSTS.filter(d=>d.rarity===r.id).map(d=>goldAmount(baseState,{...d,xp:0}));
 if(state.tempo)return [r.name,tripCopy(Math.min(...samples)/60+'~'+Math.max(...samples)/60+'분',Math.min(...samples)/60+'–'+Math.max(...samples)/60+' min'),Math.min(...rates)+'–'+Math.max(...rates)];
 return [r.name,`${Math.min(...samples)}~${Math.max(...samples)}초`,`${goldAmount(baseState,{...DUSTS.find(d=>d.rarity===r.id),xp:0})} 골드`];});
 const currentRows=residents.map(p=>[getDust(p.dust.id).name+` <small>Lv.${level(p.dust.xp)}</small>`,`${goldInterval(state,p.dust)/1000}초`,`${goldAmount(state,p.dust)} 골드`,`${p.amount} 골드${p.capped?' · 가득 참':''}`]);
 settingsPage('성장과 골드 안내',`<div class="economy-book">${offlineReturn?`<p>돌아온 소식 · 받을 골드 ${goldOverview(state).ready}개</p>`:''}<div id="roomList" data-compact>${galaxyStages()}</div><section><h3>처음 만나는 세 걸음</h3><p>새 게임은 60 골드와 반짝이 6개로 시작해요. 기존 기록의 재화는 그대로 유지해요.</p>${economyTable(['행동','필요한 재화','얻는 것'],[['별 탄생','무료 · 재료 없이 랜덤','별 1마리'],['첫 이야기','같은 종류 Lv.1 두 마리 합치기','첫 이야기 해금'],['첫 설치물','별의 첫 이야기 읽기','합치기 반짝이 +1 · 설치물 이야기']])}<p>같은 종류 두 마리를 합치면 더 높은 쪽보다 한 레벨 올라요. Lv.2~6에서 이야기가 한 편씩 열려요. 성장 완료 관측 이후 남은 같은 종류의 별은 쓰다듬기나 탐험으로도 성장해요. 반짝이는 재료와 요정, 은하계 확장에 써요. 모든 은하계 확장에는 골드 또는 반짝이를 선택할 수 있어요. 설치물 강화와 새 장식 제작에도 골드를 써요.</p></section><section class="offline-policy" data-card-surface="surface"><h3 data-card-part="title">${state.tempo?tripCopy('30분 적립 · 긴 주기는 최소 1회','30 min · at least one cycle'):'골드는 최대 30분까지 쌓여요'}</h3><p data-card-part="description">은하계에 남은 별이 접속 중에도, 창을 닫은 동안에도 모아요. 별별 30분에 해당하는 <b>완성된 생산 횟수</b>까지만 쌓이며, 한도에 도달하면 받을 때까지 쉬어요. 한도에 못 찼다면 받기 전의 미완성 시간은 이어져요.</p><p data-card-part="description"><b>받는 방법</b> 머리 위 골드를 눌러 개별 수령해요. 모아를 구매하면 한 번에 받을 수 있어요. 보관함·모험 중에는 생산이 멈추고 이미 쌓인 보상과 남은 시간은 보존돼요. 일반 탐험은 귀환 예정 시각부터 다시 생산해요. 모아 영입 후 은하계 Lv.99까지 매일 첫 생산 수령분에 25%가 더해져요. 조합 재료 부족분은 하루 첫 일괄 구매 때 반짝이 최대 20개를 할인받아요.</p>${state.tempo?'<p data-card-part="description">'+tripCopy('긴 탐험은 목적지에 도착하면 골드가 다시 쌓여요. 귀환 보상을 받은 뒤 골드를 받을 수 있어요.','On long expeditions, gold resumes at the destination. Claim expedition rewards before collecting gold.')+'</p>':''}<small>${state.tempo?tripCopy('Lv.1 솔라는 1분마다 3골드씩 최대 30회, 오로라는 3시간에 176골드 1회까지 모아요.','At Lv.1, Sola earns 3 gold per minute for up to 30 cycles. Aurora earns 176 gold in one 3-hour cycle.'):'예: Lv.1 솔라 · 기본 20초마다 1 골드 → 최대 90회, 90 골드. 레벨·방·설치물에 따라 실제 수치가 달라져요. 기기 시간을 기준으로 계산해요.'}</small></section><section><h3>골드 생산량</h3><p>기본값은 Lv.1 · 작은 쉼터 · 설치물 없음 기준이에요. 같은 희귀도 안에서도 별마다 간격이 달라요.</p>${economyTable(['희귀도','기본 생산 간격','1회 생산'],baseRows)}<p>${goldRules()}</p>${currentRows.length?`<h4>지금 우리 은하계 · 적용된 효과 포함</h4>${economyTable(['별','생산 간격','1회 생산','지금 받을 양'],currentRows)}`:'<p>은하계에 쉬는 별이 오면 현재 생산량이 여기에 표시돼요.</p>'}<details class="ui-disclosure">${disclosureSummary(tripCopy('50종 기본 생산표','View all 50 production rates'))}${economyTable(['별','희귀도','생산 간격','1회 생산'],DUSTS.map(d=>[d.name,find(RARITIES,d.rarity).name,`${baseGoldInterval(d,state)/1000}초`,`${goldAmount(baseState,{...d,xp:0})} 골드`]))}</details></section><section><h3>설치물 획득 · 업그레이드</h3><p>퀘스트 설치물은 Lv.1로 받아 같은 비용표에 따라 Lv.10까지 강화해요. 제작 설치물은 별도 비용을 사용하고, 귀가의 별모빌은 강화하지 않아요. 회수·재배치는 무료예요.</p>${economyTable(['설치물','획득 퀘스트','처음 놓았을 때'],FURNITURE.map(f=>[f.name,furnitureQuest(state,f.id).condition,furnitureEffect({...state,ownedFurniture:[f.id],furnitureLevels:{[f.id]:1}},f.id)]))}${economyTable(['업그레이드','비용','열리는 것'],Array.from({length:9},(_,i)=>i+2).map(l=>[`Lv.${l-1} → ${l}`,`${upgradeCost({...state,ownedFurniture:['rug'],furnitureLevels:{rug:l-1}},'rug')} 골드`,`${tripCopy('은하계','Galaxy')} Lv.${upgradeGalaxy[l]} · ${tripCopy('이야기','Story')} ${l}`]))}<p>${tripCopy('Lv.10까지 일반 설치물은 총 39,350골드, 제작 설치물은 현재 레벨 × 20골드로 총 900골드가 들어요. 강화 조건은 은하계 레벨을 따라요.','Upgrading to Lv.10 costs 39,350 gold for regular furniture or 900 for crafted furniture (current level × 20 gold). Both follow the galaxy level requirements.')}</p></section><section><h3>반짝이로 만나는 요정과 조합 재료</h3>${economyTable(['구매 항목','비용'],[['골드 요정 모아',`반짝이 ${FAIRY_PRICE}개 · 한 번 구매`],['그룹 재료 1개','반짝이 8개'],['보통 / 특별 / 희귀 재료 1개',`반짝이 ${materialPrice('rarity','common',state)} / ${materialPrice('rarity','rare',state)} / ${materialPrice('rarity','legend',state)}개`],['정수 1개','반짝이 3개']])}<p>확정 조합은 그룹 1개 + 희귀도 1개 + 정수 3 / 5 / 8개를 사용해요. 전부 상점에서 산다면 반짝이 보통 ${8+materialPrice('rarity','common',state)+9} · 특별 ${8+materialPrice('rarity','rare',state)+15} · 희귀 ${8+materialPrice('rarity','legend',state)+24}개예요. 궤도 실험실을 놓으면 희귀도 재료 할인이 위 가격에 반영돼요. 모험으로도 재료를 모을 수 있고, 랜덤 탄생은 계속 무료예요.</p></section><button class="button primary full" data-page="room">우리 은하계에서 목표 이어가기</button></div>`);
 $('.modal-card').classList.add('economy-dialog');
}

function memoryChapterList(index,progress){
 const m=state.roomMemory;
 return `<ol class="growth-timeline" role="list">${ROOM_MEMORY.map((c,i)=>{
  const read=m.read.includes(i),current=i===progress.next,open=read||current&&progress.canRead;
  const label=read?null:open?(i===4?tripCopy('읽고 별모빌 받기','Read to get the star mobile'):tripCopy('이어서 읽기','Continue reading'))
   :current?memoryTask(i)[0]:null;
  return storyStep(open,{title:c.title,label,available:open,unread:open&&!read,action:`data-memory-chapter="${i+1}" ${index===i?'aria-current="true"':''}`});
 }).join('')}</ol>`;
}
function openMemoryGrowth(){
 const stars=roomResidents(state);
 const pair=stars.find(star=>mergeCandidates(state,star.uid).length);
 if(pair)return openMerge(pair.uid);
 // Follow the initial free observation before offering an exact recipe.
 if(nextGoal(state).action==='birth')return meetFree();
 const star=stars.find(d=>d.uid===state.selectedUid)||stars[0];
 if(star){
  const partner=state.dusts.find(d=>d.uid!==star.uid&&d.id===star.id);
  if(partner?.stored)return openStorage();
  if(partner&&isAway(state,partner.uid))return state.deskRun?.uid===partner.uid?openSurvey():openAdventures();
  return hasHomeSpace(state)?openStoryRecipe(star):chooseStorySeat(star);
 }
 if(state.dusts.some(d=>d.stored))return openStorage();
 if(state.deskRun)return openSurvey();
 if(state.adventures.length||state.starTrips?.trip)return openAdventures();
 return openMix();
}
function missionProgress(){
 return `<section class="mission-progress" id="missionProgress" tabindex="-1" aria-label="${tripCopy('은하계 진행도','Galaxy progress')}">
  <div id="roomList" data-compact>${roomListContent()}</div>
 </section>`;
}
function memoryTask(step){
 const t=tripCopy;
 if(step===1)return [t('별 하나를 Lv.2까지 키우기','Raise a star to Lv.2'),t('별 키우기','Grow a star'),'data-memory-grow'];
 if(step===2){
  if(state.roomLevel<3)return [t('은하계 Lv.3부터 설치물을 강화할 수 있어요.','Furniture upgrades unlock at galaxy Lv.3.'),t('은하계 성장 보기','View galaxy growth'),'data-page="shop"'];
  if(!state.ownedFurniture.length)return [t('강화할 일반 설치물이 필요해요.','Get a regular furnishing to upgrade.'),t('획득 조건 보기','View requirements'),'data-quest-guide="furniture"'];
  return [t('일반 설치물 하나를 Lv.2로 강화하기','Upgrade one regular furnishing to Lv.2'),t('강화 효과 보기','Preview upgrade'),'data-nari-upgrade="'+esc(state.ownedFurniture[0])+'"'];
 }
 return [t('루미에게 모험 귀환 보상 받기','Collect an expedition reward from Lumi'),t('탐험 수첩 열기','Open expedition journal'),'data-open-adventure'];
}
function shelterTutorialCard(goal=null,alternatives=[]){
 const memory=memoryProgress(state);
 if(memory.complete)return '';
 const t=tripCopy,step=memory.next;
 const conditions=[
  t('별 하나를 Lv.2까지 키우기','Raise a star to Lv.2'),
  t('일반 설치물 하나를 Lv.2로 강화하기','Upgrade one regular furnishing to Lv.2'),
  t('루미에게 모험 귀환 보상 받기','Collect an expedition reward from Lumi')
 ];
 const checklist=conditions.map((label,i)=>{
  const done=state.roomMemory.unlocked.includes(i+1);
  const gate=i===1&&!done&&state.roomLevel<3?t(' · 은하계 Lv.3부터',' · From galaxy Lv.3'):'';
  return `<span role="listitem" class="memory-condition${done?' is-complete':''}"><span>${label}${gate}</span><small role="img" aria-label="${done?t('완료','Done'):t('남은 조건','Remaining')}">${uiIcon(done?'check':'incomplete')}</small></span>`;
 }).join('');
 const sameGoal=memory.canRead?goal?.action==='memory':goal&&(
  step===1&&['birth','merge','duplicate','match-stored','match-survey'].includes(goal.action)||
  step===2&&(goal.action==='upgrade'&&goal.shelterUpgrade!==false||state.roomLevel<3&&goal.action==='room')||
  step===3&&goal.action==='adventure');
 const [title,button,target]=memory.canRead
  ?[displayCopy(ROOM_MEMORY[step].title),step===0?t('첫 이야기 읽기','Read first story'):step===4?t('마지막 이야기 읽기','Read final story'):t('이어서 읽기','Continue reading'),`data-memory-chapter="${step+1}"`]
  :memoryTask(step);
 const inDeck=alternatives.some(g=>g.attr===target);
 const nextAction=sameGoal||inDeck?'':`<div class="memory-next"><b>${esc(title)}</b>
  <button type="button" class="button primary full action-large" data-card-part="action" ${target}>${button}</button></div>`;
 return `<section class="shelter-memory-card mission-section" aria-label="${t('튜토리얼','Tutorial')}">
  ${nextAction}
  <button type="button" class="memory-overview" data-card-part="action" data-room-memory>
   <span>${t('이야기 목록','Story list')}</span><small>${t(memory.read+' / 5편 읽음',memory.read+' / 5 read')}</small>${uiIcon('next')}</button>
  <details class="memory-guide" data-story-section="guide-memory-conditions">
   <summary>${t('조각을 모으는 방법','How to collect pieces')}${uiIcon('next')}</summary>
   <div class="memory-conditions" role="list" aria-label="${t('기억 복원 미션','Memory restoration missions')}">${checklist}</div>
  </details>
 </section>`;
}
function greetReturningStar(star,result){
 if(star)guides.signal('return',performance.now(),result);
 prepareHomecoming(star);
}
function prepareHomecoming(star){
 if(star)pendingEmotionReturn={uid:star.uid,until:Date.now()+120000};
 if(!star||!state.roomMemory?.placed)return;
 pendingHomecomingSway=true;
 if(keepHomecomingLetter(state,star))toast(tripCopy('첫 귀환 기념 엽서 〈불을 켜 둔 자리〉를 간직했어요.','Kept your first homecoming postcard, “A Light Left On.”'),'mail');
}
function playHomecomingSway(){
 if(!pendingHomecomingSway||page!=='room'||!$('#modal').classList.contains('hidden'))return;
 pendingHomecomingSway=false;
 const stars=$('.memory-mobile svg g');
 if(!stars||reduced.matches||userPrefs.motionReduced||!userPrefs.visualEffects)return;
 for(const star of stars.children){
  star.animate([{transform:'rotate(0deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(0deg)'}],{duration:1100,easing:'ease-in-out'});
 }
}
function homecomingMobileArt(){
 return `<svg class="furniture-art" viewBox="0 0 110 100" aria-hidden="true"><path d="M55 0V22M23 33Q55 10 87 33M23 33V55M55 22V70M87 33V52" fill="none" stroke="var(--furniture-outline)" stroke-width="1"/><g fill="var(--furniture-surface)" stroke="var(--furniture-outline)"><path d="m23 48 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/><path d="m55 62 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z"/><path d="m87 46 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z"/></g></svg>`;
}
function memoryDecor(){
 if(!state.roomMemory.claimed||!state.roomMemory.placed)return '';
 const saved=state.roomPositions.furniture['homecoming-mobile'];
 const p=screenProp('homecoming-mobile',saved?toPlanetScreen(saved):{x:50,y:20});
 return `<button type="button" class="memory-mobile" data-room-item="furniture" data-room-id="homecoming-mobile" data-memory-info style="left:${p.x}%;top:${p.y}%" aria-label="귀가의 별모빌${placementMode?' · 위치 이동':''}">${homecomingMobileArt()}<small>귀가의 별모빌</small></button>`;
}
async function openRoomMemory(index=null){
 if(committing)return;
 const firstRead=index!==null&&!state.roomMemory.read.includes(index);let chapter=null,result=null;
 if(index!==null){
  const before=firstRead&&structuredClone(state);
  result=readRoomMemory(state,index);
  if(!result.ok)return toast('앞의 기억을 읽고 표시된 행동을 완료해 주세요.');
  if(before&&!await saveReward(before))return;
  chapter=result.chapter;
  render();
 }
 const m=state.roomMemory,progress=memoryProgress(state);
 let nextAction='';
 if(!chapter&&!progress.complete&&!progress.canRead){
  const [,label,target]=memoryTask(progress.next);
  nextAction=`<button class="button primary full action-large" ${target}>${label}</button>`;
 }
 const available=i=>m.read.includes(i)||(i===progress.next&&progress.canRead);
 const move=i=>i>=0&&i<ROOM_MEMORY.length&&available(i)&&`data-memory-chapter="${i+1}"`;
 const content=chapter
  ?`<article class="memory-chapter"><small data-card-part="meta">${index===0?'프롤로그':index===4?'마지막 기억':'기억 '+index}</small><h3>${esc(chapter.title)}</h3>${storyParagraph(chapter.body,firstRead)}${observationNote(memoryPage(index)[2],memoryPage(index)[3])}${result.reward?'<b>'+uiIcon('gift')+'귀가의 별모빌을 받았어요. 은하계에 걸어두었어요.</b>':''}</article>
    ${storyNavigation(tripCopy,move(index-1),move(index+1),tripCopy('작은 쉼터의 기억','Shelter memories'),index+1,ROOM_MEMORY.filter((_,i)=>available(i)).length)}`
  :`<p class="memory-intro">자라는 온기, 남겨둔 자리, 돌아오는 바람.<br>세 조각을 모아 루미의 별지도를 함께 완성해요.</p><div class="memory-progress"><b>기억 조각 ${progress.pieces} / 3</b><span>${tripCopy(m.read.length+' / 5편 읽음',m.read.length+' / 5 read')}</span></div>
    ${memoryChapterList(index,progress)}${nextAction}
    <div class="memory-reward" data-card-surface="row"><b data-card-part="title">완성 보상 · 귀가의 별모빌</b><p data-card-part="description">이 은하계로 돌아오는 친구를 맞이하는 특별 장식이에요. 생산 효과는 없으며, 한 번만 받아요. 은하계를 바꿔도 기억과 장식은 남아요.</p>${m.claimed?`<button data-card-part="action" class="button secondary full" data-memory-decor>${m.placed?'별모빌 잠시 넣어두기':'별모빌 은하계에 걸기'}</button>`:`<small data-card-part="meta">${tripCopy('다섯 편을 차례로 읽으면 받아요.','Read all five chapters in order.')}</small>`}</div>`;
 storyModal(chapter?'memory':'memory-list',()=>openRoomMemory(index),tripCopy('작은 쉼터의 기억 · 튜토리얼','Memories of the little shelter · Tutorial'),`<div class="memory-book">${content}</div>`,null,{key:'memory-list',open:()=>openRoomMemory()});
 $('.modal-card').classList.add('memory-dialog');
 if(chapter)rememberReading('home-memory',index);
 if(result?.reward)celebrateQuest(homecomingMobileArt(),tripCopy('쉼터의 기억 복원 완료','Shelter memories restored'),tripCopy('귀가의 별모빌','Homecoming Star Mobile'),tripCopy('은하계에 걸어 두었어요','Displayed in your galaxy'));
}

function characterArt(d,settled=false){
 const {id}=d, c=characterProfile(id), art=dustPortrait(d,settled,true);
 if(!c)return art;
 const rank=level(d.xp);
 if(rank<5)return `<span class="bond-growth-gesture bond-cue-${c.motion}" data-bond-stage="${rank}">${art}</span>`;
 const prop={dance:'♪ ♫',sleep:'z Z',roll:'✦'}[c.motion];
 return `<span class="character-performance motion-${c.motion}" data-bond-stage="${Math.min(rank,6)}" style="--character-face:${getDust(id).face}">${art}${characterFace(id)}${prop?`<span class="character-prop prop-${c.motion}" aria-hidden="true">${prop}</span>`:''}</span>`;
}
function findFavoriteInstallation(id){
 if(!state.ownedFurniture.includes(id))return openQuestGuide('furniture:'+id);
 storageTab='furniture';
 go('storage');
 $('#storagePanel')?.querySelector('[data-furniture="'+id+'"]')?.focus();
}
async function placeFavorite(uid){
 const star=roomResidents(state).find(d=>d.uid===uid);
 if(!star||committing)return;
 const id=personality(star.id).favorite.id;
 if(!state.decorations.includes(id))return findFavoriteInstallation(id);
 const before=structuredClone(state);
 const point=state.roomPositions.furniture[id]||DEFAULT_DECOR[id];
 const moved=moveRoomItem(state,'dust',uid,Math.max(8,Math.min(92,point.x-8)),Math.min(90,point.y+7));
 if(!moved.ok)return;
 setStarZone(star,propZone(state,id));
 viewZone(state,starZone(star));
 state.selectedUid=uid;
 observeLife(state);
 if(!await saveReward(before))return;
 go('room');
 document.querySelector(`[data-dust="${uid}"]`)?.scrollIntoView({block:'center',behavior:targetScrollBehavior(document.documentElement)});
}
// Suggestions only fill the field. The nickname changes when the player saves it.
function bindNameIdeas(star,input){
 const button=$('#suggestNickname'),note=$('#nicknameError');
 const ideas=()=>nameIdeas(star.id,{language:userPrefs.language,used:playerNames()});
 let queue=[];
 button.onclick=()=>{
  if(document.activeElement===input)input.blur();
  const other=name=>name!==input.value.trim();
  if(!queue.some(other))queue=ideas();
  const at=queue.findIndex(other);
  if(at<0){button.disabled=true;note.textContent=tripCopy('추천할 이름을 모두 쓰고 있어요. 직접 지어 주세요.','You’ve used every suggestion. Try writing your own.');return;}
  [input.value]=queue.splice(at,1);
  note.textContent=tripCopy('‘'+input.value+'’ 어때요? 아래 버튼을 눌러야 별명이 바뀌어요.','How about “'+input.value+'”? Use the button below to save it.');
 };
 input.oninput=()=>{note.textContent='';};
}
function nicknameDialog(uid){const d=state.dusts.find(d=>d.uid===uid);if(!d||level(d.xp)<5)return;storyModal('nickname',()=>nicknameDialog(uid),'너만의 작은 이름',`<p>${esc(getDust(d.id).name)}에게 불러줄 별명을 지어 주세요.<br>같은 종류도 각각 다른 이름을 가질 수 있어요.</p><form id="nicknameForm"><label class="nickname-label" for="nicknameInput">별명 · 최대 12자</label><div class="nickname-row"><input id="nicknameInput" class="nickname-input" value="${esc(d.nickname||'')}" autocomplete="off" placeholder="예: 몽실이" aria-describedby="nicknameError"><button class="button secondary action-compact" id="suggestNickname" type="button" aria-label="${tripCopy('별명 추천받기','Suggest a nickname')}">${uiIcon('dice')}${tripCopy('추천','Suggest')}</button></div><p id="nicknameError" role="status"></p><button class="button primary full action-large" type="submit">이 이름으로 부르기</button></form><button class="text-button" id="clearNickname">원래 이름으로 돌아가기</button>`,()=>{const input=$('#nicknameInput');input.focus();input.select();bindNameIdeas(d,input);$('#nicknameForm').onsubmit=e=>{e.preventDefault();const r=renameDust(state,uid,input.value);if(!r.ok){$('#nicknameError').textContent=r.message;return;}save();close();render();toast(r.name+'! 반가워.');};$('#clearNickname').onclick=()=>{renameDust(state,uid,'');save();close();render();};});}

function characterFace(id){const c=characterProfile(id),left='<ellipse cx="41" cy="48" rx="2.5" ry="3.6"/>',right='<ellipse cx="59" cy="48" rx="2.5" ry="3.6"/>',closed='<path d="M37 47Q41 52 45 47M55 47Q59 52 63 47" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',wink='<path d="M55 48Q59 53 63 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
 return `<svg class="character-face" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor">${c.face==='wink'?left+wink:c.face==='blush'?left+right:closed}${c.face==='blush'?'<g opacity=".28"><ellipse cx="33" cy="55" rx="5" ry="2.5"/><ellipse cx="67" cy="55" rx="5" ry="2.5"/></g>':''}${c.face==='sleep'?'<ellipse cx="50" cy="59" rx="2.5" ry="2"/>':'<path d="M45 57Q50 63 55 57" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'}</g></svg>`;}

function recipeRow(d){
 const done=completedSpecies(state,d.id);
 const materials=materialNeeds(state,d.id).map(item=>{
  const list={group:GROUPS,rarity:RARITIES,essence:ESSENCES}[item.key];
  const missing=item.missing?tripCopy(' ('+item.missing+'개 부족)',' ('+item.missing+' short)'):'';
  return displayCopy(find(list,item.id).name)+' '+item.have+'/'+item.need+missing;
 });
 return `<button data-card-part="action" class="recipe" data-recipe="${d.id}" ${state.pending||done?'disabled':''}>
  ${dustArt(d.id,0)}<span><b>${esc(d.name)}</b><small>${done?completionLabel()+' · ':''}${esc(materials.join(' · '))}</small></span>
  ${done?'':uiIcon('next')}</button>`;
}
function recipeRecord(d,showLabel=true){const needs=materialNeeds(state,d.id);return `<div class="recorded-recipe">${showLabel?'<span>발견한 조합법</span>':''}<div>${needs.map(n=>{const list={group:GROUPS,rarity:RARITIES,essence:ESSENCES}[n.key];return `<span>${icon(n.id)}<b>${find(list,n.id).name} ×${n.need}</b><small data-card-part="meta">보유 ${n.have}${n.missing?' · '+n.missing+'개 부족':''}</small></span>`;}).join('')}</div></div>`;}
function completedRecipeBook(){
 if(remainingSpecies(state).length)return '';
 return `<details class="ui-disclosure">${disclosureSummary(tripCopy('조합 수첩','Recipe journal'))}
  <p>${tripCopy('성장 완료한 종류는 추가 탄생하지 않아요.','Completed species cannot be born again.')}</p>
  <div class="recipe-journal">${DUSTS.map(d=>`<article data-card-surface="card">
   <div class="recipe-journal-title">${speciesPortrait(d.id)}<h2>${esc(d.name)}</h2></div>
   ${recipeRecord(d,false)}</article>`).join('')}</div></details>`;
}
function renderThemes(){
 const goal=nextGoalStar(state);
 const themeCard=t=>{
  const p=themeProgress(state,t.id),placed=state.collectionBook.placed.includes(t.id);
  const recommended=p.missing.includes(goal?.dust.id)?goal.dust.id:p.missing[0],pinned=goal?.pinned&&recommended===goal.dust.id;
  const members=t.members.map(id=>{
   const known=knownDust(state,id),d=getDust(id);
   return `<button data-card-part="action" data-detail="${id}" aria-label="${known||id===recommended?d.name:'미발견 도감 '+d.dexNo} · 수집 단서">${speciesPortrait(id,known)}<small data-card-part="meta">${known||id===recommended?d.name:'?'}</small>${id===recommended?`<small data-card-part="meta" class="theme-recommend-label">${pinned?uiIcon('pin')+tripCopy('목표','Goal'):tripCopy('추천','Next')}</small>`:''}</button>`;
  }).join('');
  const reward=displayCopy(t.reward),ready=p.complete&&!p.claimed;
  let action='';
  if(p.claimed)action=`<button class="button secondary full" data-card-part="action" data-theme-decor="${t.id}">${placed?tripCopy('장식 보관하기','Store decoration'):tripCopy('은하계에 다시 놓기','Place in galaxy')}</button>`;
  else if(ready)action=`<button type="button" class="button secondary full action-large" data-card-part="action" data-claim-theme="${t.id}">${tripCopy('장식 받기','Claim decoration')}</button>`;
  else if(pinned)action=`<div class="theme-goal-actions"><button class="button secondary full" data-card-part="action" data-recipe="${recommended}">${esc(displayCopy(getDust(recommended).name))+' · '+recipeActionLabel(getDust(recommended),tripCopy('재료 채우기','Fill in materials'))}</button><button class="text-button" data-clear-target="${recommended}">${tripCopy('목표 해제','Clear goal')}</button></div>`;
  else action=`<button class="text-button" data-collect-target="${recommended}">${uiIcon('pin')}<span>${esc(getDust(recommended).name)}</span> · <span>${tripCopy('목표 설정','Set goal')}</span></button>`;
  const prize=ready?rewardTicket({title:reward,detail:tripCopy('받으면 은하계에 놓여요.','Placed in your galaxy when claimed.'),action})
   :`<span>${p.claimed?'':tripCopy('보상 · ','Reward · ')}${esc(reward)}</span>${action}`;
  return `<article id="theme-card-${t.id}" tabindex="-1" class="theme-card${p.claimed?' progress-complete':''}${ready?' needs-review':''}" data-card-surface="card" style="--theme-color:${t.color}">
    <div class="theme-card-title">${themeArt(t.id)}<div><h2 data-card-part="title">${t.name}</h2><p data-card-part="description">${t.description}</p></div></div>
    ${collectionProgress(p.found.length+' / '+t.members.length+'종',p.found.length,t.members.length,t.color)}
    <div class="theme-members">${members}</div>
    <div class="theme-prize">${prize}</div></article>`;
 };
 const ready=THEMES.filter(t=>{const p=themeProgress(state,t.id);return p.complete&&!p.claimed;});
 const cards=renderProgressCards(THEMES.filter(t=>!ready.includes(t)),t=>state.collectionBook.claimed.includes(t.id),themeCard);
 return `${ready.length?`<section><h2 data-section-title>${tripCopy('받을 수 있는 보상','Rewards ready')}</h2><div class="theme-grid">${ready.map(themeCard).join('')}</div></section>`:''}
 <section><h2 data-section-title>${tripCopy('테마 수집','Theme collection')} <small data-card-part="meta">${state.collectionBook.claimed.length}/${THEMES.length}</small></h2><p class="collection-intro">완성하면 은하계 장식을 받아요.</p><div class="theme-grid">${cards}</div></section>
 <section class="collection-designs"><h2 data-section-title>${tripCopy('도안과 설치물','Designs and furniture')}</h2>${destinationCards(journal(state))}</section>`;
}
function themeArt(id){const shape=id==='neighbors'?'<rect x="12" y="17" width="76" height="64" rx="6" fill="#f4e6bf" stroke="#b5a477" stroke-width="4"/><g fill="#e4be6c"><circle cx="33" cy="41" r="9"/><circle cx="58" cy="41" r="9"/><circle cx="32" cy="64" r="9"/><circle cx="56" cy="64" r="9"/><circle cx="76" cy="53" r="8"/></g>':id==='forest'?'<path d="M6 18Q50 56 94 18" stroke="#a3b28b" fill="none" stroke-width="3"/><g fill="#acc58d"><ellipse cx="23" cy="38" rx="8" ry="16" transform="rotate(-30 23 38)"/><ellipse cx="50" cy="48" rx="8" ry="16"/><ellipse cx="77" cy="38" rx="8" ry="16" transform="rotate(30 77 38)"/></g>':'<circle cx="50" cy="48" r="36" fill="#e9e2bd" opacity=".3"/><path d="M64 18A32 32 0 1 0 80 66A31 31 0 0 1 64 18" fill="#e7d68f" stroke="#b6a573" stroke-width="2"/><path d="m77 20 3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#cfbdde"/>';return `<svg viewBox="0 0 100 100" aria-hidden="true">${shape}</svg>`;}
function themeDecorations(){return `<div class="theme-room-decor" aria-label="테마 수집으로 받은 장식">${THEMES.filter(t=>state.collectionBook.placed.includes(t.id)).map(t=>`<span class="theme-room-item theme-${t.id}" role="img" aria-label="수집 완성 보상 · ${t.reward}">${themeArt(t.id)}</span>`).join('')}</div>`;}

function readLocal(key){try{return gameStorage().getItem(key);}catch{return null;}}
function persistPreferences(){try{gameStorage().setItem(PREFS_KEY,JSON.stringify(userPrefs));if($('#optionsStatus'))$('#optionsStatus').textContent='설정을 저장했어요.';return true;}catch{if($('#optionsStatus'))$('#optionsStatus').textContent='설정 저장이 어려워요. 이 화면에서만 적용돼요.';return false;}}
function applyPreferences(){applyLanguage(userPrefs.language);document.documentElement.classList.toggle('reduce-motion',reduced.matches);document.documentElement.classList.toggle('simple-effects',!userPrefs.visualEffects);document.querySelectorAll('svg').forEach(svg=>{try{if(reduced.matches||!userPrefs.visualEffects)svg.pauseAnimations?.();else svg.unpauseAnimations?.();}catch{}});}
async function downloadText(text, name, notify = false) {
 const showExported = () => toast('기록 파일을 내보냈어요.', 'journal');
 if (isNativeApp) {
  try {
   const { shareSave } = await import('./native-share-save.mjs');
   if (await shareSave(text, name)) showExported();
  } catch {
   toast('기록 파일을 내보내지 못했어요. 다시 시도해 주세요.');
  }
  return;
 }
 const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
 const link = document.createElement('a');
 link.href = url;
 link.download = name;
 link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1000);
 if (notify) showExported();
}
function quickStart({replay=false,trackFirstEntry=false}={}){
 const progressLabel=(page,count)=>tripCopy(`첫날 안내 ${page} / ${count}`,`Welcome guide ${page} / ${count}`);
 const topics=[
  ['솔라와 첫날','Your first day','heart'],
  ['별 키우기와 조작','Raising stars and controls','heart'],
  ['골드·반짝이·저장','Gold, sparkles and saves','gold'],
  ['은하계의 요정들','Meet the fairies','sparkle'],
  ['탐험·수집·꾸미기','Explore, collect and decorate','planet'],
 ];
 const count=topics.length;
 const progressDots=`<div class="first-day-progress" role="img" aria-label="${progressLabel(1,count)}">
    ${topics.map((_,i)=>`<span class="${i===0?'is-current':''}"></span>`).join('')}
   </div>`;
 const open=replay?settingsPage:modal;
 open(replay?tripCopy('게임 사용법','Welcome guide'):'별과 함께하는 첫날',`
  <div class="first-day${replay?' first-day-replay':''}">
   <section class="first-day-welcome" data-first-day-page>
    <div class="first-day-art" aria-hidden="true">${dustArt('crumb',0)}</div>
    <h3 tabindex="-1">솔라에게 인사해요</h3>
    <p data-star-speech>“${esc(firstGreeting(getDust('crumb')))}”</p>
    <p class="first-day-next-step">${tripCopy("솔라를 눌러 ‘별 상세보기’를 열고, 살살 쓰다듬어 반짝이를 받아요.","Select Sola, open Star profile, and gently pet Sola to earn a sparkle.")}</p>
   </section>
   <section class="first-day-guide" data-first-day-page hidden>
    <h3 tabindex="-1">${tripCopy("별 키우기와 조작","Raising stars and controls")}</h3>
    <p class="first-day-lead">${tripCopy('별을 쓰다듬어 반짝이를 모으고, 같은 종류의 별을 합쳐 키워요.','Pet stars to earn sparkles. Merge two stars of the same species to level up.')}</p>
    <ul class="first-day-list">
     <li><span aria-hidden="true">${uiIcon("heart")}</span><div><b>쓰다듬기</b><p>별을 선택하고 별 상세를 열어 살살 쓰다듬어요.</p></div></li>
     <li><span aria-hidden="true">${uiIcon("move")}</span><div><b>합치기와 이동</b><p>${tripCopy('테두리가 나타날 때까지 길게 누른 뒤 같은 종류의 별 위에 놓으면 합쳐져 레벨이 올라요. 빈 곳에 놓으면 이동해요.','Hold until the outline appears, then drag onto a star of the same species to merge and level up. Drop onto an empty spot to move.')}</p></div></li>
     <li><span aria-hidden="true">${uiIcon("sparkle")}</span><div><b>새 별 만나기</b><p>${tripCopy("은하계 가운데 빛을 누르면 새 별이 태어나요. 둘레의 작은 빛 셋에 재료를 놓으면 원하는 별을 만날 수 있어요.","Tap the light in the middle of your galaxy to meet a new star. Place materials in the three small lights around it to choose which star you meet.")}</p></div></li>
    </ul>
   </section>
   <section class="first-day-guide" data-first-day-page hidden>
    <h3 tabindex="-1">골드 · 반짝이 · 저장</h3>
    <p class="first-day-lead">${tripCopy('별들이 건네는 작은 선물로 은하계를 가꿔요.','Build your galaxy with the little gifts your stars leave.')}</p>
    <ul class="first-day-list first-day-resources">
     <li><span aria-hidden="true">${collectibleGoldArt()}</span><div><b>골드</b><p>${state.tempo?tripCopy('별 위의 동전을 눌러 받아요. 30분 적립, 긴 주기는 한 번까지 쌓여요.','Tap the coin above a star. It stores 30 minutes of gold or one longer cycle.'):tripCopy("별 위의 동전을 눌러 받아요. 설치물 강화 등에 쓸 수 있어요. 최대 30분까지 쌓여요.","Tap the coin above a star. Use gold for furniture upgrades and more. It builds up for up to 30 minutes.")}</p></div></li>
     <li><span aria-hidden="true">${uiIcon('sparkle')}</span><div><b>반짝이</b><p>${tripCopy("바닥의 빛을 눌러 받아요. 별마다 하루에 기본 1개씩 생겨요. 재료와 요정을 만날 때 사용해요.","Tap the light on the ground. Each star drops one by default per day. Use sparkles for materials and fairies.")}</p></div></li>
     <li><span aria-hidden="true">${uiIcon('journal')}</span><div><b>기록</b><p>${tripCopy(`기록은 ${saveLocation}에 저장돼요. 기기를 옮기기 전 설정에서 기록을 내보내 주세요.`,isNativeApp?"Progress is saved on this device. Export your save in Settings before switching devices.":"Progress is saved in this browser. Export your save in Settings before switching devices.")}</p></div></li>
    </ul>
   </section>
   <section class="first-day-guide" data-first-day-page hidden>
    <h3 tabindex="-1">은하계의 요정들</h3>
    <p class="first-day-lead">${tripCopy('길을 잃지 않도록 세 요정이 곁에서 도와줘요.','Three fairies are here to help you find your way.')}</p>
    <ul class="first-day-list">
     <li><span aria-hidden="true">${missionFairyArt()}</span><div><b>별빛 임무지기 나리</b><p>다음 할 일을 알려줘요. 받을 보상이 있으면 빛나요.</p></div></li>
     <li><span aria-hidden="true">${icon('keeper')}</span><div><b>탐험 요정 루미</b><p>별을 탐험에 보내고, 돌아오면 선물을 건네줘요.</p></div></li>
     <li><span aria-hidden="true">${icon('fairy')}</span><div><b>골드 요정 모아</b><p>태양의 작은 불꽃에서 깨어난 요정이에요. 작은 상점에서 데려오면 골드를 한 번에 받아줘요.</p></div></li>
    </ul>
   </section>
   <section class="first-day-guide" data-first-day-page hidden>
    <h3 tabindex="-1">${tripCopy('탐험·수집·꾸미기','Explore, collect and decorate')}</h3>
    <p class="first-day-lead">${tripCopy('별과 함께 새로운 장소와 이야기를 발견해요.','Discover new places and stories with your stars.')}</p>
    <ul class="first-day-list">
     <li><span aria-hidden="true">${icon('keeper')}</span><div><b>${tripCopy('탐험 보내기','Send an expedition')}</b><p>${tripCopy('루미에게 별을 보내고 돌아오면 보상을 받아요. 탐험을 통해 재료와 엽서를 만날 수 있어요.','Send stars exploring with Lumi and collect rewards when they return. Expeditions can bring materials and postcards.')}</p></div></li>
     <li><span aria-hidden="true">${uiIcon('collection')}</span><div><b>${tripCopy('모은 별과 이야기','Stars and stories')}</b><p>${tripCopy('하단 모은 별에서 발견한 별, 조합 기록과 엽서를 다시 봐요.','Open Collection in the bottom menu to revisit stars, recipes and postcards.')}</p></div></li>
     <li><span aria-hidden="true">${uiIcon('planet')}</span><div><b>${tripCopy('은하계 꾸미기','Decorate your galaxy')}</b><p>${tripCopy('나리의 임무에서 설치물 단서를 찾고, 상점에서 제작하거나 강화해요. 배치하기로 위치를 바꿔요.','Find furniture clues in Nari’s Starlight Quests, then craft or upgrade in the shop. Use placement mode to rearrange.')}</p></div></li>
    </ul>
   </section>
   <nav class="first-day-pager" aria-label="${tripCopy('안내 페이지 이동','Guide navigation')}">
    <button type="button" class="button secondary" id="firstDayBack" aria-label="${tripCopy('이전 페이지','Previous page')}" hidden>${uiIcon('pageBack')}</button>
    <div class="first-day-page-status"><span id="firstDayCount" aria-live="polite">1 / ${count}</span>${progressDots}</div>
    <button type="button" class="button secondary" id="firstDayContinue" aria-label="${tripCopy('다음 페이지','Next page')}">${uiIcon('pageNext')}</button>
   </nav>
   ${replay?'':`<div class="first-day-actions"><button type="button" class="button primary" id="beginPlaying">은하계로 가기</button></div>`}
  </div>`,()=>{
   const pages=[...document.querySelectorAll('[data-first-day-page]')];
   const deck=$('.first-day');
   const progress=deck.querySelector('.first-day-progress');
   const introduced=new Set();
   let index=0;
   let swipe=null;

   deck.addEventListener('touchstart',event=>{
    const touch=event.touches[0];
    const onControl=event.target.closest('button, a, summary, input, select, textarea');
    swipe=event.touches.length===1 && !onControl
     ? {id:touch.identifier,x:touch.clientX,y:touch.clientY,axis:null}
     : null;
   },{passive:true});
   deck.addEventListener('touchmove',event=>{
    if(!swipe)return;
    if(event.touches.length!==1){swipe=null;return;}
    if(swipe.axis)return;
    const touch=event.touches[0];
    const dx=Math.abs(touch.clientX-swipe.x);
    const dy=Math.abs(touch.clientY-swipe.y);
    if(Math.max(dx,dy)>=12)swipe.axis=dx>dy*1.4 ? 'x' : 'y';
   },{passive:true});
   deck.addEventListener('touchend',event=>{
    if(!swipe)return;
    const start=swipe;
    swipe=null;
    const touch=Array.from(event.changedTouches).find(item=>item.identifier===start.id);
    if(!touch || event.touches.length || start.axis==='y')return;
    const dx=touch.clientX-start.x;
    const dy=touch.clientY-start.y;
    if(Math.abs(dx)<48 || Math.abs(dx)<Math.abs(dy)*1.4)return;
    showPage(index+(dx<0 ? 1 : -1));
   },{passive:true});
   deck.addEventListener('touchcancel',()=>{swipe=null;},{passive:true});

   function showPage(next){
    if(next<0 || next>=pages.length || next===index)return;
    index=next;
    deck.querySelector("#firstDayCount").textContent=`${index+1} / ${pages.length}`;
    pages.forEach((page,i)=>{page.hidden=i!==index;});
    [...progress.children].forEach((dot,i)=>dot.classList.toggle('is-current',i===index));
    progress.setAttribute('aria-label',progressLabel(index+1,pages.length));
    $('#firstDayBack').hidden=index===0;
    $('#firstDayContinue').hidden=index===pages.length-1;
    if(!replay){
     $('#beginPlaying').textContent=index===0||index===pages.length-1?tripCopy('은하계로 가기','Enter the galaxy'):tripCopy('안내 건너뛰고 시작하기','Skip guide and start');
    }
    for(const art of pages[index].querySelectorAll('svg[data-fairy]'))panelFairy(art,'welcome',undefined,introduced);
    enterSections(pages[index]);
    pages[index].scrollTop=0;
    pages[index].querySelector('h3').focus({preventScroll:true});
   }

   if(!replay){
    $('#beginPlaying').onclick=()=>{
     close();
     if(page!=='room')go('room');
    };
   }
   $('#firstDayContinue').onclick=()=>showPage(index+1);
   $('#firstDayBack').onclick=()=>showPage(index-1);
  });
 introOpen=!replay;
 trackIntroClose=trackFirstEntry;
}
function recoveryNotice(){modal('기존 기록을 보호하고 있어요.',`<p>${migrationBackupFailed?'업데이트 전 백업을 저장하지 못했어요. 원본은 그대로 있어요. 원본을 내보내고 저장 공간을 확보한 뒤 새로고침해 주세요.':'저장된 기록을 읽지 못했어요. 원본을 덮어쓰지 않았어요.<br>원본을 먼저 내려받거나, 내보내 둔 정상 기록을 불러와 주세요.'}</p><button data-card-part="action" class="button primary full" id="rescueOriginal">원본 기록 내보내기</button><button data-card-part="action" class="button secondary full" id="rescueSettings">작은 기록 열기</button>`,()=>{$('#rescueOriginal').onclick=()=>downloadText(damagedRaw,'original-dust-record.json');$('#rescueSettings').onclick=settings;});}
async function previewImportFile(file,settingsBody){if(!file)return;if(file.size>MAX_SAVE_BYTES)return toast('5MB 이하의 기록 파일을 골라 주세요.');try{const raw=await file.text();if(settingsBody.isConnected&&!$('#modal').inert)previewImportText(raw,'파일에서 불러오기');}catch{toast('파일을 읽지 못했어요. 현재 기록은 유지돼요.');}}
function previewImportText(raw,title){let imported;try{imported=decodeSave(raw);if(unifiedDev)imported.state=upgradeDevSave(imported.state);checkEdition(imported.state);imported.state=migrateSky(imported.state,true);}catch(e){return toast(/[가-힣]/.test(e.message)?e.message:'이 게임에서 내보낸 정상 기록을 골라 주세요. 현재 기록은 유지돼요.');}const info=saveSummary(imported.state),prefs=imported.preferences||userPrefs;settingsPage(title,`<p>불러올 기록을 먼저 확인해 주세요.<br>현재 기록을 바꾸기 전에 복구용 기록 한 개를 남겨요.</p><dl class="import-summary"><div><dt>함께한 별</dt><dd>${info.types}종 · ${info.dusts}마리</dd></div><div><dt>은하계와 설치물</dt><dd>은하계 Lv.${info.room} · 설치물 ${info.furniture}종</dd></div><div><dt>읽은 이야기 · 엽서</dt><dd>${info.stories}편 · ${info.postcards}장</dd></div><div><dt>보유 골드</dt><dd>${info.gold}</dd></div></dl><button class="button secondary full" id="exportBeforeImport">${uiIcon('download','action-glyph')}현재 기록 먼저 내보내기</button><button class="button primary full" id="applyImport">${uiIcon('upload','action-glyph')}이 기록으로 불러오기</button><button class="text-button" id="cancelImport">취소 · 현재 기록 유지</button>`,()=>{$('#exportBeforeImport').onclick=()=>downloadText(damagedRaw||encodeSave(state,userPrefs),'before-import-dusts.json');$('#cancelImport').onclick=stepBack;$('#applyImport').onclick=async()=>{try{if(!await replaceProgress(imported.state,prefs))return;}catch{return toast('기록을 저장할 공간이 부족해요. 현재 기록은 유지했어요.');}state=imported.state;userPrefs=prefs;saveBlocked=false;damagedRaw=null;offlineReturn=Date.now()-state.life.lastSeen>=60000;resumeLife(state);applyPreferences();save();close();go('room');toast('기록을 불러왔어요. 이전 기록도 복구할 수 있어요.');};});}

systemReduced.addEventListener?.('change',()=>{applyPreferences();render();});

function openSurvey(){openTrips('survey');}
function deskEntryCard(){
 const run=state.deskRun;
 const star=state.dusts.find(d=>d.uid===run.uid);
 const actions=`<p class="desk-resume-note">${esc(dustName(star))} · ${tripCopy('기존 탐사를 마무리하거나 수집한 재료를 가지고 바로 돌아올 수 있어요.','Finish your existing survey or return now with the materials you collected.')}</p><button class="button primary full" data-desk-resume>${tripCopy('탐사 이어가기','Resume survey')}</button><button class="button secondary full" data-desk-legacy-return>${tripCopy('수집한 재료와 함께 귀환','Return with collected materials')}</button>`;
 return `<section class="desk-entry expedition-entry" data-card-surface="surface">
  <header class="expedition-heading"><span class="expedition-icon" data-card-part="media">${uiIcon('survey')}</span><div><small data-card-part="meta">${tripCopy('직접 탐사','Field survey')}</small><h3 data-section-title>외곽 관측소</h3></div></header>
  <div class="desk-entry-body">${actions}
  </div></section>`;
}
function beginDesk(){return openSurvey();}
function pauseDesk(){save();go('room');toast('탐사 위치와 시료를 저장했어요. 루미의 탐험 수첩에서 이어갈 수 있어요.');}
function renderDesk(){const r=state.deskRun,d=state.dusts.find(d=>d.uid===r.uid);return `<section class="desk-page"><header class="desk-heading"><div><h1>외곽 관측소 <small>${esc(dustName(d))}와 함께</small></h1></div><button class="button secondary" data-desk-pause>나중에 계속</button></header><div class="desk-objectives" aria-label="탐사 진행"><span id="deskGoalPush"></span><span id="deskGoalSecret"></span><span id="deskGoalItems">재료 0 / 3</span><small id="deskSeen">지도 탐사율</small></div><div class="desk-frame"><canvas id="deskCanvas" tabindex="0" aria-label="외곽 관측소 탐사 지도. 클릭하거나 터치한 바닥으로 이동합니다. 방향키로도 이동하고, E키로 화물 상자 밀기, 스페이스 키로 재료 줍기가 가능합니다."></canvas></div><p id="deskMessage" class="desk-message" role="status" aria-live="polite">지도에서 이동할 곳을 눌러요.</p><div class="desk-controls"><button class="button secondary" id="deskPush">화물 상자 밀러 가기</button><button class="button secondary" id="deskPick" disabled>가까운 재료 줍기</button><button class="button secondary" id="deskHome">귀환 지점으로 걷기</button><button class="button primary" id="deskExit">은하계로 귀환</button></div><div class="desk-pouch" data-card-surface="card"><span>수집한 시료 <small>귀환하면 조합 재료로 받아요</small></span><div id="deskPouch"></div></div><details class="desk-help ui-disclosure">${disclosureSummary(tripCopy('탐사 조작 방법','Survey controls'))}<p class="desk-input-note help-text">클릭·터치로 이동 · 반짝이는 재료에 다가가면 주워요 · 화물 상자를 누르면 다가가서 밀어요<br>키보드: 방향키 이동 / E 밀기 / Space 줍기 · ‘나중에 계속’으로 중단해도 이어갈 수 있어요.</p></details></section>`;}
function attachDesk(){const r=state.deskRun,d=state.dusts.find(d=>d.uid===r.uid);deskScene=mountDeskScene({translate:displayCopy,canvas:$('#deskCanvas'),state,onSave:save,onUpdate:updateDesk,onExit:returnDesk,onPause:pauseDesk,reduced:()=>reduced.matches,visuals:()=>userPrefs.visualEffects,sound:kind=>sounds.play(kind),bodyPath:starAppearance(getDust(d.id).shape,stage(d.xp),level(d.xp)).path, growthStage:stage(d.xp),growthLevel:level(d.xp)});}
function updateDeskGoal(selector,done,label){
 const node=$(selector),status=done?tripCopy('완료','Done'):tripCopy('진행 중','In progress');
 const name=label+' · '+status;
 if(node.getAttribute('aria-label')===name)return;
 node.classList.toggle('complete',done);
 node.setAttribute('role','img');
 node.setAttribute('aria-label',name);
 node.innerHTML=uiIcon(done?'check':'incomplete')+esc(label);
}
function updateDesk(p){if(page!=='explore'||!state.deskRun)return;if(p.message)$('#deskMessage').textContent=p.message;const r=state.deskRun,progress=deskProgress(r);
 updateDeskGoal('#deskGoalPush',progress.pushed,tripCopy('화물 상자 밀기','Push the cargo crate'));
 updateDeskGoal('#deskGoalSecret',progress.secret,tripCopy('숨은 통로 발견','Find the hidden passage'));
 updateDeskGoal('#deskGoalItems',progress.picked===progress.total,tripCopy('재료 ','Materials ')+progress.picked+' / '+progress.total);
 $('#deskSeen').textContent='지도 탐사율 '+progress.seen+'%';$('#deskPush').disabled=progress.pushed;$('#deskPush').textContent=progress.pushed?'화물 상자 밀기 완료':p.canPush?'화물 상자 밀기':'화물 상자 밀러 가기';$('#deskPick').disabled=!p.nearItem;$('#deskExit').disabled=!progress.atExit;$('#deskExit').textContent=progress.complete?'재료 챙겨 은하계로 귀환':'은하계로 귀환';const html=r.picked.map(id=>{const i=DESK_ITEMS.find(i=>i.id===id);return `<span>${icon(i.material)}${i.label} ×${i.amount}</span>`;}).join('')||'<small>아직 비어 있어요. 주변의 반짝임을 찾아보세요.</small>';if($('#deskPouch').innerHTML!==html)$('#deskPouch').innerHTML=html;}
async function returnDesk(legacyReturn=false){if(committing||saveConflict)return;const before=structuredClone(state);const result=finishDesk(state,Date.now(),{legacyReturn:legacyReturn===true});if(!result.ok)return toast(result.message);if(!await saveReward(before,result.complete||result.rewards.length?'keeper':null)){render();return;}if(result.complete||result.rewards.length)greetReturningStar(state.dusts.find(d=>d.uid===result.record.uid),result.complete?'complete':undefined);go('room');sounds.play(result.complete?'birth':'gold');modal(result.complete?'외곽 관측소 탐사 완료':'다시 우리 은하계로.',`<div class="desk-return-seal">${uiIcon(result.complete?'check':'home')}</div><p>${result.complete?'화물 상자를 밀고 숨은 길을 찾아,<br>세 가지 재료를 모두 모아 돌아왔어요.':'주머니에 챙긴 재료를 들고 돌아왔어요.<br>루미와 함께 다른 탐험을 이어가요.'}</p><div class="desk-return-loot">${result.rewards.map(i=>`<span>${icon(i.material)}<b>${i.label} ×${i.amount}</b></span>`).join('')||'<p>이번에는 빈손이지만, 다음 걸음은 조금 덜 낯설 거예요.</p>'}</div>${result.sparkles?`<p>혜성 얼음 시료 · ${rewardAmount(uiIcon('sparkle'),'반짝이',result.sparkles,'sparkle')}</p>`:''}<p class="desk-return-story">${result.complete?'“커다란 물건 사이에도 내 몸 하나 지나갈 길이 있었어. 화물 상자가 비켜준 자리에 작은 이슬이 기다리고 있었어.”':tripCopy('“나에게는 멀었던 길이, 은하계에서 보면 작은 궤도 한 바퀴였어.”','“It felt so far out there. From home, it was just one tiny orbit.”')}</p><button class="button primary full" id="deskReturnDone">우리 은하계에서 쉬기</button>`,()=>$('#deskReturnDone').onclick=close);}
function expeditionLog(limit=EXPEDITION_PAGE_SIZE){
 const time=new Intl.DateTimeFormat(userPrefs.language,{timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit'});
 const history=expeditionHistory(state);
 const rows=journalDateGroups(history.slice(0,limit),e=>{
   const kind=({random:tripCopy('랜덤 탐험','Random expedition'),chosen:tripCopy('지정 탐험','Chosen expedition'),seoul:tripCopy('서울 관측 원정','Seoul observing expedition'),distant:tripCopy('먼 하늘 원정','Distant sky expedition'),legacy:tripCopy('모험','Expedition')})[e.kind];
   const skyName=e.skyTarget&&practiceStories.find(s=>s.id===e.skyTarget)?.name;
   const loot=rewardGroup(e.loot.map(expeditionLootChip),tripCopy('획득한 보상','Collected rewards'));
   return notificationRow({title:displayCopy(skyName||e.destination),time:time.format(e.at),label:displayCopy(e.name)+' · '+kind,art:getDust(e.dustId)?speciesPortrait(e.dustId):uiIcon('journal'),body:`<p class="journal-line">${esc(displayCopy(e.result))}</p>${loot}`});
 });
 const count=Math.max(0,state.adventureCount-(state.deskArchive?.clears||0));
 const previous=Math.max(0,count-history.length);
 const prior=previous?`<p data-card-part="description" class="journal-line">${tripCopy('상세 기록은 최근 30개까지 보관해요.','Up to 30 recent expedition records are kept.')}</p>`:'';
 return `<section class="desk-entry expedition-entry survey-journal journal-section" data-card-surface="group"><header class="expedition-heading"><span class="expedition-icon" data-card-part="media">${uiIcon('journal')}</span><div><h3 data-section-title tabindex="-1">${tripCopy('탐험 일지','Expedition log')}</h3><small data-card-part="meta">${tripCopy('탐험 '+count+'회','Expeditions: '+count)}</small></div></header>${prior}${rows||(!previous?'<p data-card-part="description">'+tripCopy('아직 탐험 기록이 없어요.','No expeditions recorded yet.')+'</p>':'')}${history.length>limit?`<button data-card-part="action" class="button secondary full" data-expedition-more="${limit+EXPEDITION_PAGE_SIZE}">${tripCopy('더 보기','Show more')} · ${Math.min(limit,history.length)}/${history.length}</button>`:''}</section>`;
}

document.addEventListener('change',event=>{if(event.target.matches('[data-record-copy]')){const id=event.target.dataset.recordCopy,uid=Number(event.target.value);detail(id,uid);$('#recordCopy')?.focus();}});

function tripDecor(){
 const j=journal(state);
 return destinations.map((d,i)=>{
  if(!j.placed[i]||propZone(state,'trip-'+i)!==currentZone(state))return '';
  const id='trip-'+i,saved=state.roomPositions.furniture[id];
  const p=screenProp(id,saved?toPlanetScreen(saved):{x:[27,67,48][i],y:[68,58,77][i]});
  return `<button class="decor trip-prop" data-room-item="furniture" data-room-id="${id}" data-trip-item="${i}" style="left:${p.x}%;top:${p.y}%;right:auto;bottom:auto;translate:-50% -50%;transform:none" aria-label="${d.furniture} · ${placementMode?'위치 이동':'이야기 읽기'}">${tripFurnitureArt(i,j.levels[i])}</button>`;
 }).join('');
}
function furnitureArt(id,level=1,equipped=selectedVariant(state,id)){
 const base=baseFurnitureArt(id,level);
 return equipped==='new'?base.replace('</svg>',variantLayer(id)+'</svg>'):equipped===true||equipped==='old'?base.replace('</svg>',designLayer(id)+'</svg>'):base;
}
function tripFurnitureArt(index,level=1){
 return furnitureArt(destinations[index].art,level);
}
function ornamentOptions(id){
 const j=journal(state);
 return ['old','new'].map(choice=>{
  const old=choice==='old';
  const item=old?designs[id]:variants[id];
  const owned=!!j[old?'ornaments':'newOrnaments']?.[id];
  const cost=old?designCost(item):item.cost;
  const gold=ornamentGoldCost(choice);
  const stock=j.stock[item.material];
  const name=tripCopy(old?item.name:item.proposal,item.en);
  return {choice,name,owned,cost,gold,stock,material:item.material,available:owned||(stock>=cost&&state.gold>=gold)};
 });
}
function ornamentControls(id,level,detail=false,upgrade='',shelf=false){
 const options=ornamentOptions(id);
 const owned=options.some(option=>option.owned);
 const affordable=options.some(option=>option.available);
 const selected=selectedVariant(state,id);
 const active=options.find(option=>option.choice===selected);
 const hint=level<2?tripCopy('설치물 Lv.2부터 장식을 만들 수 있어요.','Craft ornaments at furniture Lv.2.')
  :active?.name||'';
 const label=owned?tripCopy('장식 변경','Change ornament'):affordable?tripCopy('장식 제작','Craft ornament'):tripCopy('장식 미리보기','Preview ornament');
 const button=level>=2?`<button type="button" class="button secondary ${!owned&&affordable?'action-accent':''} ornament-action" data-card-part="action" data-design="${id}">${uiIcon('edit')}<span>${label}</span></button>`:'';
 if(shelf){
  const message=hint||label;
  return `<section class="shelf-ornament"><h3>${tripCopy('장식','Ornament')}</h3><p>${esc(message)}</p>${button}</section>`;
 }
 const note=hint?clueNote(hint,active?tripCopy('장착 중','Equipped'):tripCopy('장식','Ornament')):'';
 if(detail)return note+(button?`<div class="ornament-controls">${button}</div>`:'');
 const actions=upgrade+button;
 return note+(actions?`<div class="furniture-upgrade-row">${actions}</div>`:'');
}
function ornamentPrice({material,cost,gold,stock}){
 const destination=destinations[material];
 const name=displayCopy(destination.material);
 const materialCost=tripCopy(name+' '+cost+'개',name+' × '+cost);
 const remaining=tripCopy('제작 후 재료 '+(stock-cost)+'개 · '+(state.gold-gold).toLocaleString('ko')+'골드',
  'After crafting · '+(stock-cost)+' left · '+(state.gold-gold).toLocaleString('en')+' gold');
 const missing=[];
 if(stock<cost)missing.push(tripCopy('재료 '+(cost-stock)+'개',(cost-stock)+' more '+name));
 if(state.gold<gold)missing.push(tripCopy((gold-state.gold)+'골드',(gold-state.gold)+' more gold'));
 let hint='';
 if(missing.length){
  hint=tripCopy(missing.join(' · ')+' 부족','Need '+missing.join(' and '));
 }
 if(stock>=cost&&reserveWarning(state,material,cost)){
  if(hint)hint+=' · ';
  hint+=tripCopy('제작 후 '+(stock-cost)+'개 남아요. '+destination.furniture+' 제작에는 3개가 필요해요.',
   (stock-cost)+' left after crafting. '+displayCopy(destination.furniture)+' needs 3.');
 }
 return `<p data-card-part="description">${esc(materialCost)} · ${priceLabel('gold',gold,tripCopy)}</p>
  ${hint?`<p class="ornament-hint">${esc(hint)}</p>`:`<p data-card-part="meta">${esc(remaining)}</p>`}`;
}
function ornamentRow(id,level,selected,option){
 const {choice,name,owned,available}=option;
 const active=choice===selected;
 const label=active?tripCopy('장착 중','Equipped'):owned?tripCopy('무료로 장착','Equip for free'):tripCopy('제작하고 장착','Craft and equip');
 return `<div class="variant-preview" data-card-surface="row">
  ${furnitureArt(id,level,choice)}
  <div id="variant-info-${choice}"><h3 data-card-part="title">${esc(name)}</h3>${owned?'':ornamentPrice(option)}</div>
  <button type="button" class="button secondary full ${available&&!active?'action-accent':''}" data-variant-choice="${choice}" aria-describedby="variant-info-${choice}" aria-label="${esc(name+' · '+label)}" ${active||!available?'disabled':''}>${label}</button>
 </div>`;
}
function showDesign(id){
 const level=designLevel(state,id),v=variants[id];if(level<2||!v)return;
 const selected=selectedVariant(state,id);
 const base={choice:'base',name:tripCopy('기본 모습','Base appearance'),owned:true,available:true};
 const rows=[base,...ornamentOptions(id)].map(option=>ornamentRow(id,level,selected,option));
 const info=tripCopy('장식은 모습만 바꿔요. 한 번 만들면 무료로 다시 장착할 수 있어요.','Ornaments only change the look. Equip crafted ornaments again for free.');
 const body=`<section class="ornament-picker"><p data-card-part="description">${info}</p>${recordGroup(rows,'','divided','group')}</section>`;
 const after=()=>document.querySelectorAll('#modal [data-variant-choice]').forEach(button=>button.onclick=async()=>{
  const snapshot=structuredClone(state);
  const choice=button.dataset.variantChoice;
  const star=giftFirst(state,ornamentOptions(id).find(o=>o.choice===choice));
  if(star&&!button.dataset.confirmCraft){
   const first=document.createElement('button');
   first.type='button';first.className='button secondary full';
   first.textContent=tripCopy(dustName(star)+' 선물 먼저','Gift first · '+dustName(star));
   first.onclick=()=>openStarGift(star.uid);
   const hint=button.closest('.variant-preview').querySelector('p:last-child');
   hint.classList.add('ornament-hint');
   hint.textContent+=' '+tripCopy('마지막 선물 재료예요.','Last favorite material.');
   button.before(first);
   button.dataset.confirmCraft='1';
   button.textContent=tripCopy('그대로 제작','Craft anyway');
   button.removeAttribute('aria-label');
   first.focus({preventScroll:true});
   button.closest('.variant-preview').scrollIntoView({block:'nearest',behavior:'instant'});
   return;
  }
  if(!applyVariant(state,id,choice))return;
  const enabled=document.querySelectorAll('#modal [data-variant-choice]:enabled');
  enabled.forEach(item=>item.disabled=true);
  if(!await save(true)){
   state=snapshot;
   enabled.forEach(item=>item.disabled=false);
   toast(tripCopy('저장하지 못했어요.','Could not save.'));
   return;
  }
  const open=button.isConnected&&!$('#modal').inert;
  render();
  if(!open)return;
  showDesign(id);
  const current=document.querySelector('#modal [data-variant-choice="'+choice+'"]');
  current?.closest('.variant-preview')?.scrollIntoView({block:'nearest'});
 });
 const title=tripCopy(v.name+' 장식 변경','Change ornament · '+displayCopy(v.name));
 storyModal('travel-ornament',()=>showDesign(id),title,body,after);
}
function tripButton(label,attr,enabled=true,compact=false){
 return `<button class="button secondary${compact?' action-compact':''}" data-card-part="action" ${attr} ${enabled?'':'disabled'}>${label}</button>`;
}
function blueprintList(j) {
 return destinations.map((destination, index) => j.crafted[index] ? '' : blueprintCard(destination, {
  index, discovered: j.blueprints[index], stock: j.stock[index], required: recipeQuantity,
  craftLabel:hasFurnitureSpace(state)?tripCopy('제작하고 놓기','Craft and place'):tripCopy('제작 후 보관','Craft and store')
 })).join('') || '<p>탐험 설치물을 모두 제작했어요.</p>';
}
function tripShop(){
 const j=journal(state);
 const materials=destinations.map((d,i)=>`<article class="material-card" data-card-surface="row">${icon(d.materialArt)}<h3 data-card-part="title">${d.material}</h3><p data-card-part="meta">보유 ${j.stock[i]}개</p>${materialPurchase(d.material,d.price,i?'sparkle':'gold',`data-trip-buy="${i}"`)}</article>`).join('');
 return `<section class="shop-materials" data-card-surface="group" aria-labelledby="shop-tab-trip"><div>${materials}</div></section><section class="inventory-shelf"><h2>설치물 제작</h2><div class="furniture-grid">${blueprintList(j)}</div></section>`;

}
function tripShelfCard(i){
 const j=journal(state),d=destinations[i],level=j.levels[i];
 return leveledShelfCard({title:d.furniture,art:tripFurnitureArt(i,level),id:d.art,level,placed:j.placed[i],
  placement:`data-trip-place="${i}"`,effect:tripFurnitureEffect(d,level),next:tripFurnitureEffect(d,level+1),
  unlockHint:level===1?tripCopy('Lv.2부터 '+d.name+' 탐험 골드 +1','From Lv.2 · '+displayCopy(d.name)+' expedition gold +1'):'',
  price:tripUpgradePrice(level),upgrade:`data-trip-upgrade="${i}"`,detail:`data-trip-story="${i}"`});
}
function homecomingShelfCard(placed){
 const positionHint=tripCopy('다시 설치하면 마지막 위치에 걸려요.','The mobile returns to its last position.');
 return `<article class="furniture-card inventory-shelf-card ${placed?'placed':''}" data-card-surface="card">
 ${shelfHeader(tripCopy('귀가의 별모빌','Homecoming Star Mobile'),homecomingMobileArt(),placed,`data-memory-decor data-shelf-mobile data-tooltip="${positionHint}"`)}
 <details class="ui-disclosure">${disclosureSummary(tripCopy('귀환 엽서 힌트','Homecoming postcard hint'))}
   <p>${tripCopy('걸어두고 탐험 귀환 보상을 받으면 별 세 개가 살짝 흔들려요. 처음 한 번은 〈불을 켜 둔 자리〉도 받아요. 모험 엽서 150장과 별도로 간직해요.','Collect expedition rewards while the mobile is hanging to see its three stars sway. The first time, you also receive “A Light Left On,” kept separately from the 150 expedition postcards.')}</p>
 </details><button type="button" class="text-button detail-link card-footer-action" data-card-part="footer" data-room-memory>${tripCopy('작은 쉼터의 기억 다시 읽기','Read shelter memories again')}</button></article>`;
}
function ownedFurnitureShelf(){
 const j=journal(state);
 const installedCards=[], storedCards=[];
 for(const f of FURNITURE){
  if(state.ownedFurniture.includes(f.id)) (installed(state,f.id)?installedCards:storedCards).push(ownedShelfCard(f));
 }
 destinations.forEach((d,i)=>{
  if(!j.crafted[i])return;
  const card=tripShelfCard(i);
  (j.placed[i]?installedCards:storedCards).push(card);
 });
 if(state.roomMemory.claimed){
  const placed=state.roomMemory.placed;
  (placed?installedCards:storedCards).push(homecomingShelfCard(placed));
 }
 function shelf(title,cards){
  return cards.length?`<section class="inventory-shelf"><h2>${title} <small>${cards.length}</small></h2><div class="furniture-grid">${cards.join('')}</div></section>`:'';
 }
 const sections=shelf(tripCopy('보관 중','In storage'),storedCards)
  +shelf(tripCopy('은하계에 설치 중','Placed in the galaxy'),installedCards)
  ||'<section class="inventory-shelf"><p>아직 획득한 설치물이 없어요.</p></section>';
 return `<div class="shelf-head"><p class="help-text shelf-count"><span>${furnitureSpaceText()}</span></p><button type="button" class="text-button detail-link" data-quest-guide="furniture">${tripCopy('설치물 획득 조건','Furniture requirements')}</button></div>${sections}`;
}
function tripOrbit(index,end,traveler){
 const duration=state.starTrips.trip.duration??tripSeconds[index],elapsed=Math.min(duration,Math.max(0,duration-(end-Date.now())/1000));
 const colors=['#c8a48c','#b7d487','#b4bbcb'];
 const landmarks=['<path d="m-11 3 4-10 10-2 8 8-4 8-13 1Z m6-6 3-2"/>','<path d="m-10 2 5-9 10-2 5 7-6 10-11-1Z m5-9 3 8 7-10"/>','<path d="M5-10A11 11 0 1 0 10 7 10 10 0 0 1 5-10Z"/>'];
 return `<div class="trip-orbit" aria-hidden="true" style="--planet-tint:${colors[index]};--flight-time:${duration}s;--elapsed:-${elapsed}s">
 <svg class="trip-sky" viewBox="0 0 240 88"><g fill="currentColor" opacity=".4"><circle cx="23" cy="19" r="1"/><circle cx="205" cy="63" r="1.4"/><circle cx="177" cy="11" r="1"/><circle cx="57" cy="72" r="1"/></g>
 <ellipse cx="120" cy="44" rx="79" ry="26" fill="none" stroke="currentColor" opacity=".35" stroke-dasharray="2 4"/>
 <circle cx="120" cy="44" r="21" fill="var(--planet-tint)" opacity=".17"/><g transform="translate(120 44)" stroke="var(--planet-tint)" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="1.8">${landmarks[index]}</g></svg>
 <div class="trip-pilot">${traveler?dustPortrait(traveler):'✦'}</div></div>`;
}

let windowStoryId='';
function windowStory(id=windowStoryId){
 const day=today(),active=activeStory(state,day);
 const notes=new Set(observingNotebook(state).notes.map(n=>n.name));
 const choices=practiceStories.filter(s=>s.id===active?.id||monthStatus(state,s,day).credits>0||notes.has(s.name));
 const story=choices.find(s=>s.id===id)||active||choices[0];
 const locked=currentRoom(state).theme<1;
 if(locked)return toast(tripCopy('별빛 창가는 은하계 Lv.10에서 열려요.','The starlit window opens at Galaxy Lv.10.'));
 if(!story)return openTrips('sky');
 windowStoryId=story.id;
 const p=monthStatus(state,story,day),figure=constellationFigure(story.name);
 const lit=figure?(isSeoulFigure(story.name)?state.nightSky?.counts?.[story.name]||0:Math.max(notes.has(story.name)?figure[1].length:0,Math.floor(figure[1].length*p.opened/5))):0;
 const options=choices.map(s=>`<option value="${s.id}" ${s.id===story.id?'selected':''}>${esc(displayCopy(s.name))}</option>`).join('');
 const episodes=story.episodes.map(([title],i)=>storyStep(i<p.opened,{title,label:tripCopy((i+1)+'화', 'Episode '+(i+1)),available:i<p.opened,action:`data-month-origin="window" data-month-read="${story.id}-${i}"`})).join('');
 storyModal('window',()=>windowStory(),tripCopy('별빛 창가','Starlit window'),`<section class="window-story"><label for="windowStoryChoice">${tripCopy('관측한 별자리','Observed constellations')}</label><div class="select-field"><select id="windowStoryChoice">${options}</select></div><div class="window-constellation">${figure?art(figure,lit,true):''}</div><h3 data-card-part="title">${esc(displayCopy(story.name))}</h3><p data-card-part="description">${tripCopy('열린 이야기','Stories unlocked')} ${p.opened} / 5</p>${p.opened<5?`<p data-card-part="description">${tripCopy('탐험에서 이 별자리의 별빛을 모으면 다음 이야기가 열려요.','Gather this constellation’s starlight on expeditions to unlock the next story.')}</p>`:''}<ol class="growth-timeline" role="list">${episodes}</ol>${p.cardReady?`<button data-card-part="action" class="button primary full" data-month-origin="window" data-month-card="${story.id}">${tripCopy('완성 엽서 읽기','Read completed postcard')}</button>`:''}</section>`);
}

function skyButton(){
 const day=today();
 const f=sky(day,state.nightSky?.days?.[day]),n=state.nightSky?.counts[f[0]]||0;
 const completed=n>=f[1].length;
 return `<button class="night-figure${completed?' is-complete':''}" data-trip-tab="sky" aria-label="오늘 밤의 ${f[0]} · ${completed?'완성':'별빛 '+n+'/'+f[1].length}">${art(f,n)}<span aria-hidden="true">${f[0]}${completed?' · 완성':''}</span></button>`;
}
let calendarDay='', monthViewId='', skyReaderFocus='';
let skyPlanRegion='seoul',skyPlanExpanded=false,skyPlanLimits={seoul:5,distant:5};
// 탐험 목적지 선택: 'random' 또는 destinations 인덱스. 저장하지 않고 수첩을 여는 동안만 유지한다.

const monthly = monthlyViews({esc,copy:tripCopy});
function chapterRows(chapters, origin) {
 return chapters.map(({story,index,date,fresh})=>storyRow({
  title:story.episodes[index][0],label:[story.name,(index+1)+'화',origin==='collection'?(date||'날짜 기록 없음'):'',fresh?'새 이야기':''].filter(Boolean).join(' · '),
  unread:fresh,action:`id="chapter-${origin}-${story.id}-${index}" data-month-origin="${origin}" data-month-read="${story.id}-${index}"`
 })).join('');
}
let skyShelf='stories';
const shelfPages=new Map();
const shelfPageSize=8;
function shelfPage(key,items,render){
 const last=Math.ceil(items.length/shelfPageSize)-1;
 if(last<1)return render(items);
 const page=Math.min(shelfPages.get(key)||0,last);
 const start=page*shelfPageSize;
 const arrow=(step,label)=>`<button type="button" class="button secondary" data-shelf-page="${page+step}" aria-label="${label}" ${page+step<0||page+step>last?'disabled':''}>${uiIcon(step<0?'pageBack':'pageNext')}</button>`;
 return `<div data-shelf-list="${key}">${render(items.slice(start,start+shelfPageSize))}<nav class="sky-pages" aria-label="${tripCopy('목록 이동','Browse pages')}">${arrow(-1,tripCopy('이전 목록','Previous page'))}<small>${start+1}–${Math.min(items.length,start+shelfPageSize)} / ${items.length}</small>${arrow(1,tripCopy('다음 목록','Next page'))}</nav></div>`;
}
$('#main').addEventListener('click',event=>{
 const button=event.target.closest('[data-shelf-page]');
 if(!button)return;
 const list=button.closest('[data-shelf-list]'),key=list.dataset.shelfList;
 shelfPages.set(key,Number(button.dataset.shelfPage));
 const next=document.createElement('template');
 if(list.closest('.sky-missing'))next.innerHTML=renderMissingSky(false);
 else if(list.closest('.sky-notebook'))next.innerHTML=renderObservingNotebook();
 else next.innerHTML=skyShelfContent();
 const replacement=next.content.querySelector(`[data-shelf-list="${key}"]`);
 if(!replacement)return;
 list.replaceWith(replacement);
 const first=replacement.querySelector('button,summary');
 first.focus({preventScroll:true});
 first.scrollIntoView({block:'start'});
});
function skyShelfContent(){
 if(skyShelf==='notes')return renderObservingNotebook();
 if(skyShelf==='left')return renderMissingSky(false);
 return calendarLead(today(),'collection')+monthly.archive(state,today(),shelfPage);
}
function skyCollection(){
 return `<div id="albumRecords" class="book-back"><button class="text-button detail-link" id="collection-tab-sky" data-collection-tab="stories">${uiIcon('previous')}${tripCopy('책장','Bookshelf')}</button></div>`+skyArchiveContent();
}
function skyArchiveContent(){
 const {notes,total}=observingNotebook(state);
 const choices=[];
 const chapters=collectedChapters(state,today());
 if(chapters.length)choices.push(['stories',tripCopy('이야기','Stories'),chapters.length]);
 if(notes.length)choices.push(['notes',tripCopy('관측 기록','Records'),notes.length+'/'+total]);
 if(notes.length<total)choices.push(['left',tripCopy('남은 별자리','Remaining'),total-notes.length]);
 if(choices.length===1)return notes.length?renderObservingNotebook(true):renderMissingSky();
 if(!choices.some(([id])=>id===skyShelf))skyShelf=choices[0][0];
 const filters=choiceFilters({label:tripCopy('별자리 도감','Sky collection'),className:'collection-filters dust-filters sky-shelves',attribute:'data-sky-shelf',resultsId:'skyShelf',selected:skyShelf,choices});
 return filters+`<div id="skyShelf">${skyShelfContent()}</div>`;
}
function showMonthlyCard(id, origin='calendar') {
 const s=monthly.byId(id);
 if(!s)return;
 const p=monthStatus(state,s,today());
 if(!p.cardReady)return;
 if(!p.cardSeen){state.monthlySky.entries[id].cardSeen=true;save();}

 const recordedStar = getDust(state.monthlySky.entries[id].senderStarId);
 const senderSpecies = recordedStar || DUSTS.find(dust => dust.name === p.sender);
 const portrait = senderSpecies ? speciesPortrait(senderSpecies.id) : '';
 storyModal('sky-postcard',()=>showMonthlyCard(id,origin),'완성 엽서',monthly.postcard(s,p.sender,portrait,recordedStar?.color));
}
function openMonthlyStoryList(id,origin,planning=false){
 const day=origin==='collection'?today():calendarDay||today();
 const reading=origin==='collection'&&!planning;
 const html=monthly.detail(state,today(),id,origin,reading?'':skyPlanDetail(id,day),planning);
 if(!html)return;
 const name=monthly.byId(id).name;
 const saved=origin==='calendar'&&observingNotebook(state).notes.some(note=>note.name===name);
 const record=saved?`<button class="text-button detail-link" data-sky-collection="${esc(name)}">${tripCopy('도감에서 관측 기록 보기','View record in collection')}</button>`:'';
 const calendar=reading&&!monthStatus(state,monthly.byId(id),day).cardReady?skyCalendarLink():'';
 storyModal('sky-detail',()=>openMonthlyStoryList(id,origin,planning),displayCopy(name),html+record+calendar);
}
function openMonthlyEpisode(id,index,origin='calendar'){
 const chapter=monthly.reader(state,today(),id,index,origin);
 if(!chapter)return false;
 {
  monthViewId=id;
  const entry=state.monthlySky?.entries?.[id];
  const first=markChapterRead(state,monthly.byId(id),index,today());
  const final=index===4&&entry?.finalPending;
  if(final)delete entry.finalPending;
  if(first||final){save();if(origin==='collection'&&page==='collection'&&collectionTab==='sky')$('#collectionPanel').innerHTML=skyCollection();}
 }

 storyModal('monthly',()=>openMonthlyEpisode(id,index,origin),chapter.title,chapter.html,null,{key:'sky-detail',origin:'sky-expedition',open:()=>openMonthlyStoryList(id,origin)});
 $('.modal-card').dataset.monthOrigin=origin;
 rememberReading('sky-'+id,index);
 return true;
}
function openMonthlyChoice(id) {
 monthViewId=id;
 openTrips('sky',null,'#monthlyArchive');
}
document.addEventListener('change',e=>{
 if(e.target.id==='windowStoryChoice')return windowStory(e.target.value);
 if(e.target.id==='monthlyArchive')openMonthlyChoice(e.target.value);
});

function selectCalendarDay(day,focusSelector='.sky-five-days [aria-pressed="true"]'){
 calendarDay=day;
 skyPlanLimits={seoul:5,distant:5};
 const panel=$('.sky-calendar');
 if(!panel)return;
 skyPlanExpanded=panel.querySelector('.sky-browse').open;
 const comparing=skyPlanExpanded&&panel.querySelector('.sky-compare-toggle')?.open;
 panel.outerHTML=calendar();
 if(comparing)$('.sky-compare-toggle').open=true;
 $(focusSelector)?.focus({preventScroll:true});
}
function calendarLead(day,origin='calendar'){
 const chapters=unreadStories(state,collectedChapters(state,day));
 const preferred=activeStory(state,day)?.id;
 const story=chapters.find(c=>c.story.id===preferred)?.story||chapters[0]?.story;
 if(!story)return '';
 const first=Math.min(...chapters.filter(c=>c.story.id===story.id).map(c=>c.index));
 const episode=first+1;
 const prefix=origin==='collection'?tripCopy('새 이야기','New')+' · ':'';
 const row=storyRow({title:displayCopy(story.episodes[first][0]),label:prefix+displayCopy(story.name)+' · '+tripCopy(episode+'화 읽기','Read episode '+episode),unread:true,icon:'next',action:`data-month-origin="${origin}" data-month-read="${story.id}-${first}"`});
 if(origin==='collection')return `<section class="sky-unread">${row}</section>`;
 return '<section class="trip-report sky-unread" data-card-surface="surface"><h3 data-card-part="title">'+tripCopy('새로 열린 이야기','Newly unlocked story')+(chapters.length>1?' · '+chapters.length:'')+'</h3>'+row+'</section>';
}
function refreshRecordStory(card){
 const old=card.querySelector('.sky-unread'),html=calendarLead(today());
 if(old){if(html)old.outerHTML=html;else old.remove();}
 else if(html)card.querySelector('.survey-journal')?.insertAdjacentHTML('beforebegin',html);
}
const skyCalendarLink=()=>`<button type="button" class="text-button detail-link" data-trip-tab="sky">${tripCopy('별자리 달력','Sky calendar')}</button>`;
function renderObservingNotebook(standalone=false){
 const {notes,total}=observingNotebook(state);
 // 기록이 없으면 빈 구역 대신 아래의 남은 별자리만 보여 준다.
 if(!notes.length)return '';
 const english=userPrefs.language==='en';
 const row=({date,name,source,observation:chosenObservation})=>{
  const figure=constellationFigure(name), seoul=source==='seoul';
  const origin=seoul?(chosenObservation?tripCopy('서울 선택 관측','Selected Seoul observation'):tripCopy('서울 밤 9시','Seoul at 9 pm')):tripCopy('같은 시각, 다른 하늘','Same time, another sky');
  const stamp=date?date:tripCopy('날짜 기록 없음','Date not recorded');
  const observation=seoul
   ? `<p>${tripCopy('별빛','Starlight')} ${figure[1].length}/${figure[1].length} · ${tripCopy('완성','Complete')}</p>${date?`<p>${chosenObservation?selectedSkyReason(chosenObservation,english):skyReason(date,figure,english,!state.nightSky?.days?.[date]?.figure)}</p>`:''}`
   : `<p>${otherSkyReason(date,figure,english)}</p><p>${otherSkyView(date,figure,english)}</p>`;
  return `<details class="stored-sky-note" data-card-surface="row" data-note-name="${esc(name)}">${storyRow({title:displayCopy(name),label:(seoul?tripCopy('별빛 완성','Starlight complete'):tripCopy('비교 기록에 담음','Saved comparison'))+' · '+stamp,disclosure:true,icon:'next'})}<div class="record-list-content">
   <h3>${tripCopy('관측 기록','Observation')} · ${origin}</h3>${observation}
   <h3>${tripCopy('짧은 이야기','Short story')}</h3><p class="observing-story">${esc(observingStories[name][english?1:0])}</p></div></details>`;
 };
 const heading=standalone?`<div class="section-head"><h2 data-section-title>${tripCopy('별자리 관측 기록','Constellation records')} <small data-card-part="meta">${notes.length}/${total}</small></h2>${skyCalendarLink()}</div>`:'';
 return `<section class="inventory-shelf sky-notebook">${heading}
  ${shelfPage('notes',notes,items=>recordGroup(items.map(row),'sky-notes-group','divided','group'))}${standalone?'':skyCalendarLink()}</section>`;
}
function renderMissingSky(standalone=true){
 const {missingSeoul,missingOther}=observingNotebook(state),left=missingSeoul.length+missingOther.length;
 const english=userPrefs.language==='en';
 const compareNames=(a,b)=>displayCopy(a).localeCompare(displayCopy(b),english?'en':'ko');
 const missingRow=(name,label)=>{
  const story=practiceStories.find(s=>s.name===name);
  return `<li>${storyRow({title:displayCopy(name),label,icon:'next',action:`data-sky-detail="${story.id}" data-missing-sky`})}</li>`;
 };
 const seoulRows=missingSeoul.sort((a,b)=>a.remaining-b.remaining||compareNames(a.name,b.name))
  .map(({name,remaining})=>missingRow(name,tripCopy('별빛 '+remaining+'개 남음',remaining+' starlight left')));
 const otherRows=missingOther.sort(compareNames)
  .map(name=>missingRow(name,null));
 const list=(key,rows)=>shelfPage(key,rows,items=>`<ul>${items.join('')}</ul>`);
 const groups=recordGroup([
  seoulRows.length?`<details class="sky-missing" data-card-surface="row" name="sky-missing-region" data-missing="seoul">${storyRow({title:tripCopy('서울 밤 9시','Seoul at 9 pm'),label:tripCopy('미완성','Unfinished')+' · '+missingSeoul.length,disclosure:true,icon:'next'})}${list('seoul',seoulRows)}</details>`:'',
  otherRows.length?`<details class="sky-missing" data-card-surface="row" name="sky-missing-region" data-missing="other">${storyRow({title:tripCopy('다른 하늘','Other skies'),label:tripCopy('미수집','Not collected')+' · '+missingOther.length,disclosure:true,icon:'next'})}${list('other',otherRows)}</details>`:''
 ],'sky-missing-group','divided','group');
 const heading=standalone?`<div class="section-head"><h2 data-section-title>${tripCopy('남은 별자리','Constellations left')} <small data-card-part="meta">${left}</small></h2>${skyCalendarLink()}</div>`:'';
 return groups?`<section class="inventory-shelf sky-missing-section">${heading}${groups}${standalone?'':skyCalendarLink()}</section>`:'';
}
function skyProgress(story,opened,link=false){
 if(!story)return '';
 const count=opened+'/'+story.episodes.length;
 const label=tripCopy('전체 이야기 진행 ','Story progress ')+count;
 const content=uiIcon('story')+count;
 return link?`<button class="text-button detail-link" aria-label="${label}" data-card-part="action" data-sky-detail="${story.id}">${content}</button>`:
  `<span class="sky-story-count" role="img" aria-label="${label}">${content}</span>`;
}
function renderOtherSky(day,now){
 const {figure,saved}=otherSkyCard(state,day);
 const story=practiceStories.find(item=>item.name===figure[0]);
 const english=userPrefs.language==='en';
 return `<div class="sky-day-summary" id="otherSkyCard" data-card-layout="action">
  <div class="sky-day-figure">${art(figure,figure[1].length)}<div>
  <h4 id="otherSkyTitle" tabindex="-1">${esc(displayCopy(figure[0]))}</h4>
  <p data-card-part="meta">${otherSkyView(day,figure,english)}</p>${story?skyProgress(story,monthStatus(state,story,now).opened):''}</div></div>${observationNote(otherSkyReason(day,figure,english))}
  ${day===now?distantCalendarAction(figure[0],now):''}
  ${saved?`<button data-card-part="action" type="button" class="text-button detail-link card-footer-action" data-sky-collection="${esc(figure[0])}">${tripCopy('담은 기록과 이야기 보기','Read saved observation and story')}</button>`
   :day===now?`<button data-card-part="action" type="button" class="button secondary full" data-other-sky="${day}" data-figure="${esc(figure[0])}">${tripCopy('비교 기록 담기','Save comparison note')}</button>`
   :`<p data-card-part="description">${tripCopy('비교 기록은 당일에만 담을 수 있어요.','Comparison notes can only be saved on the day.')}</p>`}</div>`;
}
function calendarTripAction(story,opened,complete){
 if(journal(state).trip)return skyBusyAction(true);
 const read=state.monthlySky?.entries?.[story?.id]?.read||[];
 const next=story?.episodes.findIndex((_,i)=>i<opened&&!read.includes(i))??-1;
 if(next>=0)return `<button id="skyReadNext" class="button primary full action-large" data-month-origin="calendar" data-month-read="${story.id}-${next}">${uiIcon('story')}${tripCopy(next+1+'화 읽기','Read episode '+(next+1))}</button>`;
 if(complete&&(!story||opened===story.episodes.length))return '';
 const hint=story&&opened<story.episodes.length
  ?tripCopy('랜덤 탐험에서 돌아오면 '+(opened+1)+'화가 열려요.','Return from a random expedition to unlock episode '+(opened+1)+'.')
  :tripCopy('랜덤 탐험으로 남은 별빛을 모아요.','Collect the remaining lights on a random expedition.');
 return `<p class="sky-next-hint" data-card-part="description">${hint}</p>
  <button class="button primary full action-large" data-trip-plan="random">${tripCopy('랜덤 탐험 준비','Plan a random expedition')}</button>`;
}
function distantCalendarAction(name,day){
 const story=practiceStories.find(s=>s.name===name);
 if(!story||monthStatus(state,story,day).credits>=5)return '';
 if(currentRoom(state).theme<1)return `<p data-card-part="meta">${tripCopy('먼 하늘 원정 · 은하계 Lv.10','Distant expedition · Galaxy Lv.10')}</p>`;
 const [item]=skyPlan(state,day,{onlyId:story.id});
 if(!item?.next)return `<p data-card-part="meta">${tripCopy('예정된 원정이 없어요','No upcoming expedition')}</p>`;
 if(!item.option){
  const label=tripCopy('다음 원정','Next expedition');
  return `<button class="button secondary full" data-sky-plan="${story.id}">${label} · ${skyPlanDateLabel(item.next.day)}</button>`;
 }
 return journal(state).trip?'':`<button class="button secondary full" data-distant-plan="${story.id}">${tripCopy('관측 준비','Plan observation')}</button>`;
}
function calendar(){
 const now=today(),day=calendarDay||now,book=state.nightSky,entry=book?.days[day],f=sky(day,entry);
 const n=day===today()?book?.counts[f[0]]||0:entry?.count||0;
 const stamp=Date.parse(day+'T12:00:00Z'), step=86400000;
 const start=Math.max(Date.parse('0001-01-01T12:00:00Z'),Math.min(stamp-2*step,Date.parse('9999-12-27T12:00:00Z')));
 const locale=userPrefs.language==='en'?'en-US':'ko-KR';
 const weekday=new Intl.DateTimeFormat(locale,{weekday:'short',timeZone:'UTC'});
 const chapters=collectedChapters(state,now),events=new Set(chapters.map(c=>c.date).filter(Boolean));
 for(const event of seoulObservationEvents(state)){events.add(event.day);events.add(event.receivedDay);}
 const cells=Array.from({length:5},(_,i)=>{
  const date=new Date(start+i*step), iso=date.toISOString().slice(0,10);
  const recorded=events.has(iso)||book?.days[iso]||state.otherSkyNotes?.[iso];
  const label=iso+(recorded?' · '+tripCopy('기록 있음','Has a record'):'');
  return `<button type="button" data-sky-day="${iso}" aria-label="${label}" aria-pressed="${iso===day}" ${iso===now?'aria-current="date"':''}>
   <small>${weekday.format(date)}</small><strong>${date.getUTCDate()}</strong><i class="${recorded?'has-record':''}" aria-hidden="true"></i></button>`;
 }).join('');
 const story=practiceStories.find(item=>item.name===f[0]);
 const opened=story?monthStatus(state,story,now).opened:0;
 const current=day===now&&activeStory(state,now);
 const complete=n>=f[1].length;
 const action=day===now?calendarTripAction(story,opened,complete):'';
 return `<section class="sky-calendar" data-today="${now}" aria-label="${tripCopy('이날의 별자리','Constellations for this date')}">
 <section class="sky-day-comparison" data-card-surface="group" aria-label="${tripCopy('서울 밤 9시','Seoul at 9 pm')}">
 <div class="sky-day-summary" data-card-layout="action">
  <div class="sky-day-figure sky-feature">
   <h3>${day===now?tripCopy('오늘의 별자리 · ','Tonight · '):day+' · '}${tripCopy('서울 밤 9시','Seoul at 9 pm')}</h3>
   ${art(f,n,true)}
   <h4 data-section-title>${esc(displayCopy(f[0]))}</h4>
   <div class="sky-totals"><span>${tripCopy('별빛','Lights')} ${n}/${f[1].length}${n===f[1].length?' · '+tripCopy('완성','Complete'):''}</span>
    ${skyProgress(story,opened,!!current)}</div>
  </div>
  ${action}
  ${observationNote(skyReason(day,f,userPrefs.language==='en',entry && !entry.figure))}
  ${entry?`<p data-card-part="meta" class="sky-day-record">${tripCopy('함께한 별 · ','Stars · ')}${entry.names.map(n=>esc(displayCopy(n))).join(', ')}${entry.letters?tripCopy(' · 엽서 '+entry.letters+'장',' · Postcards '+entry.letters):''}</p>`:''}
 </div>
 </section>
 <details class="ui-disclosure sky-browse" data-disclosure="card" data-story-section="sky-browse" ${skyPlanExpanded?'open':''}>
 <summary class="ui-disclosure-summary" data-card-surface="card"><span><b>${tripCopy('다른 별자리와 관측 일정','Other constellations and dates')}</b></span>${uiIcon('next')}</summary>
 <div class="sky-browse-body">
 <div class="sky-date-card">
 <div class="sky-date-picker"><div class="sky-date-actions"><button type="button" class="button secondary sky-today-button" data-sky-day="${now}" ${day===now?'disabled':''}>${tripCopy('오늘','Today')}</button><input type="date" aria-label="${tripCopy('관측 날짜 변경','Change observation date')}" min="0001-01-01" max="9999-12-31" value="${day}" id="skyDate"></div></div>
 <div class="sky-five-days" role="group" aria-label="${tripCopy('관측 날짜','Observation date')}">${cells}</div></div>
 ${renderSkyPlanning()}
 <details class="ui-disclosure sky-compare-toggle" data-story-section="sky-compare" data-disclosure="card" data-card-surface="card">
  ${disclosureSummary(tripCopy('같은 시각, 다른 하늘','Same time, another sky'))}
  ${renderOtherSky(day,now)}
 </details>
 <div id="skySelectedRecords">${selectedSkyRecords(day)}</div>
 <button class="text-button detail-link" data-sky-collection="stories">${tripCopy('모은 별자리 이야기','Collected stories')}</button>
 </div>
 </details>
</section>`;
}
document.addEventListener('change',e=>{if(e.target.id==='skyDate'&&/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)){selectCalendarDay(e.target.value,'#skyDate');}});
function skyPlanDateLabel(date){
 if(!date)return tripCopy('1년 내 관측 예정 없음','No upcoming observation within a year');
 const weekday=new Intl.DateTimeFormat(userPrefs.language,{weekday:'short',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
 return date.slice(5).replace('-','/')+' ('+weekday+')';
}
function skyPlanProgress(item){
 return tripCopy('이야기 ','Stories ')+item.chapters+'/5'+(item.seoul?' · '+tripCopy('별점 ','Points ')+item.points+'/'+item.total:'');
}
function skyPlanTime(option){
 if(!option)return '';
 if(option.hour!==undefined)return tripCopy('서울 ','Seoul ')+option.hour+':00';
 return displayCopy(userPrefs.language==='en'?option.city.english:option.city.name);
}
function skyPlanRow(item){
 const next=item.next?.day,now=next===today();
 const name=displayCopy(item.name);
 const label=[name,skyPlanProgress(item),now?tripCopy('오늘 관측 가능','Available today'):skyPlanDateLabel(next)].join(' · ');
 const stat=(symbol,value)=>`<span title="${symbol==='story'?tripCopy('이야기','Stories'):tripCopy('별점','Points')}">${uiIcon(symbol)}${value}</span>`;
 return `<button type="button" class="shared-record-row chapter-list-row sky-plan-row" data-sky-plan="${item.id}" data-card-item aria-label="${esc(label)}">
  <span><b>${esc(name)}</b><small class="sky-plan-stats" aria-hidden="true">${stat('story',item.chapters+'/5')}${item.seoul?stat('skyPoint',item.points+'/'+item.total):''}</small></span>
  ${uiIcon('next')}</button>`;
}
function skyReturnHint(item){
 return item.chapters<5?tripCopy('귀환하면 '+(item.chapters+1)+'화가 열려요.','Return to unlock episode '+(item.chapters+1)+'.'):tripCopy('귀환하면 별점 1개를 얻어요.','Return for one observation point.');
}
function skyPlanDetail(id,shownDay){
 const now=today(),base=shownDay<now?now:shownDay;
 const [item]=skyPlan(state,base,{filter:'all',onlyId:id});
 if(!item||!item.remaining)return '';
 const next=item.next, active=shownDay===now&&next?.day===now;
 const locked=!item.seoul&&currentRoom(state).theme<1,busy=!!journal(state).trip;
 const label=next?skyPlanDateLabel(next.day)+' · '+skyPlanTime(next):skyPlanDateLabel(null);
 let action='';
 if(locked)action=`<p data-card-part="meta">${tripCopy('먼 하늘 원정 · 은하계 Lv.10','Distant expeditions · Galaxy Lv.10')}</p>`;
 else if(active&&busy)action=skyBusyAction();
 else if(active)action=`<button class="button primary full action-large" data-observe-plan="${item.id}" data-region="${item.seoul?'seoul':'distant'}">${tripCopy('관측 준비','Plan observation')}</button>`;
 else if(next&&next.day!==shownDay)action=`<button class="button secondary full" data-sky-next="${next.day}">${tripCopy('관측 예정일 보기','View observation date')}</button>`;
 const timing=item.seoul?tripCopy('실제 접속 시간이나 날씨와 무관해요.','In-game time, independent of weather or login time.'):'';
 const chance=tripCopy('30일 중 '+item.opportunities30+'일 · 60일 중 '+item.opportunities60+'일',item.opportunities30+' of 30 days · '+item.opportunities60+' of 60 days');
 return `<section class="sky-plan-detail trip-report">
  <h3 data-card-part="title">${active?tripCopy('오늘 관측 가능','Available today'):tripCopy('다음 관측 기회','Next observing opportunity')}</h3>
  <p data-card-part="meta">${item.seoul&&next?tripCopy('게임 내 ','In game · '):''}${esc(label)}</p>
  ${active&&!busy&&!locked?`<p data-card-part="description">${skyReturnHint(item)}</p>`:''}
  ${action}
  <details class="ui-disclosure sky-frequency">${disclosureSummary(tripCopy('관측 일정 안내','About this schedule'))}
   <p>${chance}</p>${timing?`<p>${timing}</p>`:''}</details>
 </section>`;
}
function selectedSkyRecords(day){
 const entries=seoulObservationEvents(state).filter(e=>e.day===day||e.receivedDay===day);
 if(!entries.length)return '';
 const groups=new Map();
 for(const e of entries){const key=[e.name,e.day,e.hour,e.receivedDay].join('|'),old=groups.get(key);groups.set(key,{...e,returns:(old?.returns||0)+1});}
 const rows=[...groups.values()].map(e=>{
  const story=practiceStories.find(x=>x.name===e.name);
  const when=e.day+' '+e.hour+':00'+(e.receivedDay!==e.day?' · '+tripCopy('수령 ','Received ')+e.receivedDay:'');
  return storyRow({title:displayCopy(e.name),label:when+' · '+tripCopy('원정 ','Returns ')+e.returns,action:`data-sky-plan="${story.id}"`,icon:'next'});
 });
 return `<section class="trip-report sky-selected-records" data-card-surface="group"><h3 data-section-title>${tripCopy('선택 관측 기록','Selected observation records')}</h3>${recordGroup(rows,'sky-record-rows','divided')}</section>`;
}
function skyBusyAction(primary=false){
 const t=journal(state).trip;
 if(!t)return '';
 const ready=t.end<=Date.now();
 const label=ready?tripCopy('귀환 보상 보기','View return rewards'):tripCopy('탐험 진행 보기','View expedition');
 return `<button class="button ${primary?'primary action-large':'secondary'} full" data-sky-trip>${label}</button>`;
}
function completedSkyAction(day){
 const pet=selected(),j=journal(state);
 const button=(attr,label)=>`<button id="skyCompleteAction" class="button secondary full" ${attr}>${label}</button>`;
 if(pet&&QUESTS.some(q=>routeUnlocked(state,q.id)&&!state.life.postcards.some(p=>p.dustId===pet.id&&p.route===q.id)))
  return button('data-trip-plan="random"',tripCopy('랜덤 탐험 준비','Plan a random expedition'));
 const unread=unreadStories(state,collectedChapters(state,day))[0];
 if(unread)return button(`data-month-origin="calendar" data-month-read="${unread.story.id}-${unread.index}"`,tripCopy('이야기 읽기','Read a story'));
 const i=destinations.findIndex((_,k)=>j.blueprints[k]&&!j.crafted[k]&&j.stock[k]>=recipeQuantity);
 if(i>=0)return button(`data-trip-design="${i}"`,tripCopy('제작 도안 보기','View design'));
 return button('data-sky-collection="stories"',tripCopy('수집 기록 보기','View collection'));
}
function regionSchedule(day){
 return skyPlan(state,day,{filter:'available'}).filter(x=>x.seoul===(skyPlanRegion==='seoul'));
}
function renderSkyPlanning(resultsOnly=false){
 const now=today(),day=calendarDay||now;
 const count=completedSkyCount(state,now),complete=count===practiceStories.length;
 const rows=regionSchedule(day);
 const unlocked=currentRoom(state).theme>=1;
 const first=count===0&&day===now;
 const goal=first&&rows.find(x=>x.id===state.firstSkyGoal);
 const inactiveGoal=first&&state.firstSkyGoal&&!goal&&monthly.byId(state.firstSkyGoal);
 const candidate=first&&!state.firstSkyGoal&&firstSkyCandidate(rows,unlocked);
 const recommended=goal||candidate||rows.find(x=>x.remaining&&(x.seoul||unlocked));
 const group=(key,title,items)=>{
  if(!items.length)return recommended?'':`<p data-card-part="description">${tripCopy('이날 관측할 수 있는 별자리가 없어요.','No constellations available on this date.')}</p>`;
  const limit=skyPlanLimits[key];
  const progress=(limit+(recommended?1:0))+'/'+rows.length;
  return `<section class="sky-plan-region" data-region="${key}">${recordGroup(items.slice(0,limit).map(skyPlanRow),'sky-plan-rows sky-record-rows','divided')}${items.length>limit?`<button type="button" class="button secondary full action-large" data-sky-more="${key}" aria-label="${esc(title)} · ${tripCopy('더 보기','Show more')} ${progress}">${uiIcon('more')}${tripCopy('더 보기','Show more')} <small>${progress}</small></button>`:''}</section>`;
 };
 const remaining=rows.filter(x=>x.id!==recommended?.id);
 const seoul=tripCopy('서울 하늘','Seoul skies'),distant=tripCopy('먼 하늘','Distant skies');
 const results=group(skyPlanRegion,skyPlanRegion==='seoul'?seoul:distant,remaining);
 const busy=day===now&&!!journal(state).trip;
 let card='';
 if(complete){
  card=`<strong>${tripCopy('별자리 88종을 모두 모았어요','All 88 constellations collected')}</strong>${day===now&&!busy?completedSkyAction(now):''}`;
 }else if(recommended){
  const title=goal?tripCopy('내 목표 · 원정 '+goal.remaining+'회 남음','My goal · '+goal.remaining+(goal.remaining===1?' expedition left':' expeditions left')):candidate?tripCopy('첫 수집 추천','Suggested first constellation'):tripCopy('관측 기회가 적은 별자리','Less frequent opportunities');
  card=`<small data-card-part="meta">${title}</small>${skyPlanRow(recommended)}`;
  if(goal)card+=`<button class="text-button" data-first-sky="">${uiIcon('close')}${tripCopy('목표 해제','Clear goal')}</button>`;
  else if(candidate&&!busy)card+=`<button class="button secondary full action-large" data-first-sky="${candidate.id}">${uiIcon('flag')}${tripCopy('목표로 설정','Set goal')}</button>`;
 }

 const clearGoal=inactiveGoal?`<button class="text-button" data-first-sky="">${uiIcon('close')}${esc(displayCopy(inactiveGoal.name))} · ${tripCopy('목표 해제','Clear goal')}</button>`:'';
 const content=`${card?`<div class="sky-plan-recommended sky-record-rows" data-story-list-origin="sky-expedition">${card}</div>`:''}${results}${clearGoal}`;
 if(resultsOnly)return content;
 const title=day===now?tripCopy('오늘 관측할 별자리','Observable today'):tripCopy(skyPlanDateLabel(day)+' 관측','Visible on '+skyPlanDateLabel(day));
 return `<section id="skyPlanner" class="trip-report sky-planner" data-card-surface="group"><h3 data-section-title>${esc(title)}</h3>
 ${choiceFilters({label:tripCopy('관측 지역','Sky region'),className:'sky-regions',attribute:'data-sky-region',resultsId:'skyRegionResults',selected:skyPlanRegion,
  choices:[['seoul',seoul],['distant',distant,unlocked?undefined:'Lv.10']]})}
 <div id="skyRegionResults">${content}</div>
 </section>`;
}
function refreshSkyPlanning(focus){
 const planner=$('#skyPlanner'),records=$('#skySelectedRecords');
 if(!planner)return;
 planner.outerHTML=renderSkyPlanning();
 if(records)records.innerHTML=selectedSkyRecords(calendarDay||today());
 if(focus)$(focus)?.focus({preventScroll:true});
}
document.addEventListener('toggle',e=>{
 if(!e.target.matches?.('.sky-browse')||!e.target.isConnected)return;
 skyPlanExpanded=e.target.open;
 if(!skyPlanExpanded&&calendarDay!==today())selectCalendarDay(today(),'.sky-browse > summary');
},true);
document.addEventListener('toggle',e=>{if(e.target.matches?.('.shop-galaxy-disclosure')){shopGalaxyOpen=e.target.open;syncShopTabs();}},true);
function renderSky(){
 return `<div class="sky-view">${calendar()}</div>`;
}
const tripDiscoveries=[
 '분화구에서 납작한 암석 조각을 골라 왔어요.',
 '바위 그늘에서 암석 조각을 찾아 품에 안고 돌아왔어요.',
 '바위 틈에서 감람석 결정을 발견했어요.',
 '비탈에서 주운 결정에 손전등을 비춰 보았어요.',
 '달의 어두운 평원에서 현무암을 찾아왔어요.',
 '분화구 가장자리에서 납작한 현무암을 골랐어요.'
];
function travelRecords(i){
 const destination=destinations[i],j=journal(state);
 const read=j.storyReads??[];
 const discoveries=destination.quests.map((quest,n)=>({
  key:'trip-'+(2*i+n), title:displayCopy(quest), body:tripCopy(...discoveryScenes[2*i+n]),
  available:j.counts[2*i+n]>0, condition:tripCopy('탐험 · ','Explore · ')+displayCopy(quest)
 }));
 const chapters=travelChapters[destination.art].map(([koTitle,enTitle,koBody,enBody],n)=>({
  key:destination.art+'-'+n,title:tripCopy(koTitle,enTitle),body:tripCopy(koBody,enBody),
  available:j.crafted[i]&&j.levels[i]>=chapterLevels[n],
  condition:tripCopy(destination.furniture+' Lv.','Furniture Lv.')+chapterLevels[n]
 }));
 return [...discoveries,...chapters].map(entry=>({...entry,read:read.includes(entry.key)}));
}
function destinationDiscoveries(i,j){
 const d=destinations[i];
 const found=d.quests.filter((_,n)=>j.counts[2*i+n]>0).length;
 const title=tripCopy('발견 임무','Discovery missions');
 const progress=found+' / '+d.quests.length;
 if(found===d.quests.length)return `<p data-card-part="meta">${esc(title)} · ${progress}</p>`;
 const rows=d.quests.map((quest,n)=>{
  const complete=j.counts[2*i+n]>0;
  const status=complete?tripCopy('발견','Found'):'';
  const design=n===0&&!j.blueprints[i]&&!j.crafted[i]?tripCopy(d.furniture+' 도안',displayCopy(d.furniture)+' design'):'';
  return `<li>${esc(displayCopy(quest))}${status||design?`<small data-card-part="meta">${complete?uiIcon('check'):''}${esc([status,design].filter(Boolean).join(' · '))}</small>`:''}</li>`;
 });
 return `<details class="ui-disclosure trip-discoveries-guide">${disclosureSummary(title,progress)}
  <p data-card-part="description">${tripCopy('무작위로 정해진 임무는 귀환 보상을 받으면 기록돼요.','One mission is picked at random and recorded when you claim the reward.')}</p>
  <ul>${rows.join('')}</ul></details>`;
}
function travelDetail(i){
 const d=destinations[i];if(!d)return;
 const j=journal(state),level=j.levels[i],records=travelRecords(i);
 const notes=[
  tripCopy('분화구 가장자리에 납작한 돌들이 모여 있었어.','I found a whole row of flat stones on the rim of the crater.'),
  tripCopy('바위 틈에 햇살이 들면 연둣빛 점이 보여.','See that little green glint between the rocks? It shows up when the sun hits it.'),
  tripCopy('여기서 바다처럼 보이는 저 자리가 검은 돌로 덮인 평원이래.','From up here, I thought it was a sea. Down there, it’s dark rock as far as you can see.')
 ];
 const open=records.filter(entry=>entry.available).length;
 const name=displayCopy(j.crafted[i]?d.furniture:d.name);
 const unread=records.filter(entry=>entry.available&&!entry.read).length;
 const caption=tripCopy(open+' / '+records.length+'편 열림',open+' / '+records.length+' unlocked')
  +(unread?tripCopy(' · 안 읽음 '+unread+'편',' · '+unread+' unread'):'');
 const discoveries=records.slice(0,d.quests.length).some(entry=>!entry.available)?destinationDiscoveries(i,j):'';
 const ornament=!j.crafted[i]?'':level>=2?ornamentControls(d.art,level,true):
  `<p class="travel-unlock" data-card-part="meta">${uiIcon('lock')}${tripCopy('Lv.2부터 장식 제작 가능','Craft ornaments at Lv.2')}</p>`;
 storyModal('travel-detail',()=>travelDetail(i),esc(name),`
  <div class="travel-origin">
   ${tripFurnitureArt(i,level||1)}
   <div><h3>${esc(displayCopy(j.crafted[i]?d.name:d.furniture))}</h3><p>${notes[i]}</p></div>
  </div>
  ${storyRow({title:displayCopy('함께 쓴 이야기'),label:caption,action:`data-travel-book="${i}"`,icon:'next',artwork:uiIcon('story'),unread:!!unread})}
  <div class="travel-guide">
   <dl>${j.crafted[i]&&level>=2?`<dt>${tripCopy('효과','Effect')}</dt><dd>${esc(tripFurnitureEffect(d,level))}</dd>`:''}
    <dt>${tripCopy('재료','Material')}</dt><dd>${esc(displayCopy(d.material))} · ${tripCopy(j.stock[i]+'개 보유',j.stock[i]+' owned')}</dd>
    <dt>${tripCopy('탐험 조건','Requires')}</dt><dd>${destinationCondition(d)}</dd></dl>
   ${discoveries}
  </div>
  ${ornament}`);
 const title=$('#modalTitle'),identity=title.parentElement;
 identity.classList.add('star-identity');
 const heading=document.createElement('div');
 heading.className='compact-name';
 identity.append(heading);
 heading.append(title);
 if(j.crafted[i]){const badge=document.createElement('b');badge.textContent='Lv.'+level;heading.append(badge);}
 $('.modal-card').classList.add('star-detail');
}
function travelBook(i){
 const d=destinations[i];if(!d)return;
 const records=travelRecords(i),j=journal(state);
 const groups=[[tripCopy('탐험에서 발견한 이야기','Expedition discoveries'),records.slice(0,d.quests.length)],
  [displayCopy(d.furniture),records.slice(d.quests.length)]];
 const sections=groups.map(([title,entries],group)=>`<section class="shared-record-section" aria-labelledby="travel-group-${group}"><header><h3 id="travel-group-${group}">${esc(title)}</h3><small>${entries.filter(e=>e.available).length} / ${entries.length}</small></header><ol class="growth-timeline" role="list">${entries.map(e=>{
  const label=e.available?tripCopy(e.read?'읽은 이야기':'새 이야기',e.read?'Read':'New'):e.condition;
  return storyStep(e.available,{title:e.available?e.title:tripCopy('잠긴 이야기','Locked story'),label,available:e.available,unread:!e.read,action:`data-travel-entry="${i}|${e.key}"`});
 }).join('')}</ol></section>`).join('');
 storyModal('travel-book',()=>travelBook(i),displayCopy('함께 쓴 이야기'),`<header class="shared-book-profile">${tripFurnitureArt(i,j.levels[i]||1)}<div><h3>${esc(displayCopy(d.name))}</h3><p>${tripCopy('읽은 이야기','Stories read')} ${records.filter(e=>e.available&&e.read).length} / ${records.filter(e=>e.available).length}</p></div></header><div class="shared-record-sections">${sections}</div>`);
 $('.modal-card').classList.add('shared-story-dialog');
}
function travelEntry(i,key){
 const d=destinations[i];if(!d)return;
 const entries=travelRecords(i).filter(e=>e.available),index=entries.findIndex(e=>e.key===key);
 if(index<0)return;
 const entry=entries[index],j=journal(state);
 if(!entry.read){(j.storyReads??=[]).push(key);save();}
 const action=e=>e && `data-travel-entry="${i}|${e.key}"`;
 storyModal('travel-entry',()=>travelEntry(i,key),esc(entry.title),`<div class="shared-reader-context"><span>${esc(displayCopy(d.name))} · ${displayCopy('함께 쓴 이야기')}</span></div>${storyParagraph(entry.body,!entry.read,'story-body')}<div class="story-reader-footer"><small class="shared-reader-label">${esc(entry.condition)}</small>${storyNavigation(tripCopy,action(entries[index-1]),action(entries[index+1]),tripCopy('함께 쓴 이야기','Shared stories'),index+1,entries.length)}</div>`,null,{key:'travel-book',open:()=>travelBook(i)});
 $('.modal-card').classList.add('shared-record-reader');
 rememberReading('travel-'+d.art,key);
}
function tripCopy(ko,en){return userPrefs.language==='en'?en:ko;}
function destinationCondition(d){
 return 'Lv.'+d.level+tripCopy(' 이상',' or higher')+(d.essence?tripCopy(' · 이슬 별',' · Dew star'):'');
}
function blueprintClue(d){
 return tripCopy('무작위 임무 〈'+d.quests[0]+'〉에서 도안을 얻어요.','Find the design on the random mission “'+displayCopy(d.quests[0])+'”.');
}
function returnDesignNote(i,stock,known,crafted,first){
 const destination=destinations[i];
 if(crafted)return '';
 const missing=recipeQuantity-stock;
 const name=displayCopy(destination.furniture);
 const status=first?tripCopy('도안 발견','Design found'):'';
 if(!known){
  const clue=tripCopy(name+' 도안 얻는 법','How to get the '+name+' design');
  return `<details class="ui-disclosure return-clue">${disclosureSummary(clue)}<p>${esc(blueprintClue(destination))}</p></details>`;
 }
 if(missing<=0)return `<div class="return-design">${craftTicket(i,{name,status})}</div>`;
 const hint=tripCopy((destination.material==='소행성 암석 조각'?'암석 조각':destination.material)+' '+missing+'개 더 모으면 만들 수 있어요.','Collect '+missing+' more · '+displayCopy(destination.material));
 return `<div class="return-design"><b>${esc(name)}</b>${status?`<small>${status}</small>`:''}<p>${esc(hint)}</p></div>`;
}
function craftTicket(i,{name,status='',result}={}){
 let title=name||result?.placement,detail=result?.message;
 if(!result){
  const material=destinations[i].material;
  const cost=tripCopy((name?material:'재료')+' '+recipeQuantity+'개 사용',(name?displayCopy(material):'Materials')+' × '+recipeQuantity);
  const effect=hasFurnitureSpace(state)?tripCopy('바로 설치','Auto-place'):tripCopy('자리 부족으로 보관','Store (no free slots)');
  title=name||cost;
  detail=name?cost+' · '+effect:effect;
 }
 const action=result?'':`<button type="button" class="button secondary full action-large" data-card-part="action" data-trip-craft="${i}">${tripCopy('제작하기','Craft')}</button>`;
 return rewardTicket({title,detail,status,action,stamp:tripCopy('제작 완료','Crafted')});
}
function rewardTicket({title,detail,status,action,stamp}){
 return `<div class="return-ticket"${action?'':' role="status" tabindex="-1"'}>
  <div><b>${esc(title)}</b>${status?` <small>${esc(status)}</small>`:''}<p>${esc(detail)}</p></div>
  ${action||`<span class="return-stamp"><strong>${uiIcon('check')}${esc(stamp)}</strong></span>`}
 </div>`;
}
function canSendTo(pet,d){
 return !!(pet && d && canVisit(d,level(pet.xp),getDust(pet.id).essence));
}
// A recommendation is a preview, never a reward, purchase or departure.
function returnNextAction(i,traveler,credited,progress,skyTarget){
 const j=journal(state),d=destinations[i];
 const craft=j.blueprints[i]&&!j.crafted[i]&&j.stock[i]>=recipeQuantity;
 const action=(attr,label,icon)=>({attr,label,icon});
 if(credited?.opened&&progress){
  const episode=progress.opened,title=credited.story.episodes?.[episode-1]?.[0];
  const label=title?tripCopy(episode+'화 〈'+title+'〉 읽기','Read episode '+episode+' · '+displayCopy(title)):tripCopy('별자리 이야기 읽기','Read constellation story');
  return {main:action(`data-month-origin="${skyTarget?'window':'calendar'}" data-month-read="${credited.story.id}-${progress.opened-1}"`,label,'story')};
 }
 if(craft)return {materialHint:tripCopy(d.furniture+'를 만들 재료가 모였어요.','You have enough material to make '+displayCopy(d.furniture)+'.')};
 if(!j.blueprints[i])return {main:action(`data-trip-design="${i}"`,tripCopy('도안 단서','Design clue'),'detail')};
 if(!j.crafted[i]){
  const missing=recipeQuantity-j.stock[i];
  const materialHint=tripCopy(d.furniture+' 제작까지 '+d.material+' '+missing+'개 남았어요.',displayCopy(d.furniture)+' needs '+missing+' more '+displayCopy(d.material)+'.');
  if(!j.trip&&!pendingReturns(state)&&roomResidents(state).some(p=>canSendTo(p,d)))return {materialHint,main:action(`data-trip-plan="${i}"`,tripCopy(d.name+' 탐험 준비','Plan an expedition to '+displayCopy(d.name)))};
  return {materialHint,hint:j.trip||pendingReturns(state)?tripCopy('귀환 보상을 먼저 확인해 주세요.','Claim the pending return first.'):tripCopy('다음 탐험 조건 · ','Next expedition requires ')+destinationCondition(d)};
 }
 const ornament=Object.keys(variants).find(id=>designLevel(state,id)>=2&&[
  ['old',designs[id],j.ornaments?.[id],designCost(designs[id])],
  ['new',variants[id],j.newOrnaments?.[id],3]
 ].some(([kind,design,owned,cost])=>!owned&&design.material===i&&j.stock[i]>=cost&&state.gold>=ornamentGoldCost(kind)));
 if(ornament)return {materialHint:tripCopy(variants[ornament].name+' 장식을 만들 수 있어요.','You can craft an ornament for '+displayCopy(variants[ornament].name)+'.'),main:action(`data-design="${ornament}"`,tripCopy(variants[ornament].name+' 장식 살펴보기','Explore ornaments for '+displayCopy(variants[ornament].name)))};
 const residents=roomResidents(state);
 const gift=residents.sort((a,b)=>Number(b.uid===traveler?.uid)-Number(a.uid===traveler?.uid)).find(p=>{const g=giftStatus(state,p.uid);return g.eligible&&!g.done;});
 // Departure copy says when one trip is enough, or when none is needed for today's gifts.
 const giftsDone=!gift&&residents.some(p=>giftStatus(state,p.uid).eligible);
 const restHint=tripCopy('오늘 줄 수 있는 선물은 모두 전했어요. 탐험은 쉬어도 괜찮아요.','Today’s gifts are complete. There’s no need for another expedition.');
 if(j.stock[i]===0){
  const departureHint=gift?tripCopy(d.material+' 보유 0개 · 이번 탐험 한 번이면 '+dustName(gift)+'에게 선물할 수 있어요.','You have no '+displayCopy(d.material)+'. One expedition is enough for a gift to '+displayCopy(dustName(gift))+' today.'):giftsDone?restHint:undefined;
  const refill=tripCopy(d.material+' 보유 0개 · 귀환 보상으로 1개를 모을 수 있어요.','Claim the return reward to collect one '+displayCopy(d.material)+'.');
  return {materialHint:gift?tripCopy(d.material+' 보유 0개 · 귀환 보상을 받으면 '+dustName(gift)+'에게 1개 선물할 수 있어요.','Claim one '+displayCopy(d.material)+' on return to give to '+displayCopy(dustName(gift))+'.'):refill,departureHint};
 }
 if(gift)return {materialHint:tripCopy(dustName(gift)+'에게 '+d.material+' 1개를 선물할 수 있어요.','Give one '+displayCopy(d.material)+' to '+displayCopy(dustName(gift))+'.'),main:action(`data-star-gift="${gift.uid}"`,tripCopy(dustName(gift)+'에게 선물하기','Give a gift to '+displayCopy(dustName(gift))))};
 if(giftsDone){
  const done=tripCopy('오늘 줄 수 있는 선물은 모두 전했어요. 남은 재료는 내일 선물에 쓸 수 있어요.',"Today's gifts are complete. Save your materials for tomorrow’s gifts.");
  return {materialHint:done,hint:done,departureHint:restHint};
 }
 return {};
}
function destinationCards(j){
 const activeCards=[],completedCards=[];
 destinations.forEach((d,i)=>{
  const known=j.blueprints[i],crafted=j.crafted[i];
  const missing=d.quests.filter((q,n)=>!j.counts[2*i+n]&&(known||n!==0));
  const ready=known&&!crafted&&j.stock[i]>=recipeQuantity;
  const done=crafted&&!missing.length;
  const status=ready?tripCopy('제작 가능','Ready to craft'):known?tripCopy('도안 획득','Design found'):tripCopy('도안 미발견','Design undiscovered');
  const bonus=crafted?tripGold(state,i)-d.gold:0;
  const tripEffectCopy=bonus>0?tripCopy('탐험 골드 +','Expedition gold +')+bonus:!j.placed[i]?tripCopy('현재 배치 효과 없음','No active placement bonus'):tripCopy('강화하면 탐험 골드 증가','Upgrade to increase expedition gold');
  const storyLabel=esc(displayCopy(d.furniture)+' · '+tripCopy('탐험 이야기 보기','View expedition stories'));
  const canPrepare=!done&&!ready&&!j.trip&&roomResidents(state).some(p=>canSendTo(p,d));
  const card=`<article id="lumi-place-${i}" tabindex="-1" class="theme-card trip-blueprint${done?' progress-complete':''}" data-card-surface="card" aria-labelledby="design-name-${i}">
   <div class="theme-card-title">${furnitureArt(d.art,1)}<div class="design-heading"><div class="design-name"><h2 data-card-part="title" id="design-name-${i}">${esc(displayCopy(d.furniture))}</h2>
    <button type="button" class="button secondary action-compact action-icon design-story-link" data-trip-story="${i}" aria-label="${storyLabel}" title="${storyLabel}">${uiIcon('journal')}</button></div>${crafted?'':`<p data-card-part="meta">${status}</p>`}</div></div>
   ${!known?`<p data-card-part="description">${esc(blueprintClue(d))}</p>`:''}
   <div class="theme-progress"><b>${esc(displayCopy(d.material))} · ${crafted?tripCopy('보유 '+j.stock[i]+'개','Owned '+j.stock[i]):tripCopy(j.stock[i]+' / '+recipeQuantity+'개',j.stock[i]+' / '+recipeQuantity)}</b></div>
   ${crafted?(missing.length?`<p data-card-part="meta">${tripCopy('남은 탐험 이야기 '+missing.length+'개',missing.length+(missing.length===1?' expedition story left':' expedition stories left'))}</p>`:''):`<div class="material-stamps" aria-hidden="true">${Array.from({length:recipeQuantity},(_,slot)=>slot<j.stock[i]?`<span class="filled">${icon(d.materialArt)}</span>`:'<span></span>').join('')}</div>`}
   ${crafted?craftTicket(i,{result:{placement:j.placed[i]?tripCopy('은하계 배치 중','Placed in galaxy'):tripCopy('보관 중','In storage'),message:tripEffectCopy}}):ready?craftTicket(i):''}
   ${canPrepare?`<div class="theme-prize design-expedition">
   <button type="button" class="button secondary full" data-card-part="action" data-trip-plan="${i}">${esc(tripCopy(d.name+' 탐험 준비','Plan an expedition to '+displayCopy(d.name)))}</button>
   </div>`: !ready&&!done&&!j.trip&&!roomResidents(state).some(p=>canSendTo(p,d))?`<p class="design-condition" data-card-part="description">${destinationCondition(d)}</p>`:''}</article>`;
  (done?completedCards:activeCards).push(card);
 });
 return groupedProgressCards(activeCards,completedCards,rows=>`<div class="theme-grid design-list">${rows.join('')}</div>`);
}
function destinationChoice(value,title,hint,selected,enabled=true){
 return `<button type="button" class="button secondary destination-choice${selected?' action-accent':''}" data-card-part="action" data-trip-plan="${value}" aria-pressed="${selected}"${enabled?'':' disabled'}>
  <span><b>${esc(title)}</b><small>${esc(hint)}</small></span>${selected?uiIcon('check'):enabled?'':uiIcon('lock')}
 </button>`;
}
function longProductionHelp(){
 return tripCopy('보관하거나 이동하는 동안에는 생산이 멈추고 모아 둔 골드는 유지돼요. 일반 탐험은 귀환 예정 시각부터, 긴 탐험은 목적지 도착부터 다시 쌓여요. 귀환 보상을 받은 뒤 골드를 받을 수 있어요.','Storage and travel pause production without losing saved gold. Production resumes at the scheduled return, or on arrival at the destination for long expeditions. Claim expedition rewards before collecting gold.');
}
function fieldTime(n){
 const h=Math.floor(n/3600),m=Math.floor(n/60)%60,s=n%60;
 return [h&&tripCopy(h+'시간',h+'h'),m&&tripCopy(m+'분',m+'m'),s&&tripCopy(s+'초',s+'s')].filter(Boolean).join(' ');
}
function fieldOptions(d,target,seconds){
 if(!d||!canPlanLong(state))return '';
 return `<details class="ui-disclosure lumi-options"><summary>${tripCopy('긴 탐험 · 30분부터 8시간까지','Long expedition · 30 min to 8 hr')}</summary>
 <p data-card-part="description">${tripCopy('화면을 꺼도 괜찮아요. '+seconds+'초 뒤부터 골드가 쌓여요. 귀환 보상을 받기 전에는 다른 탐험을 보낼 수 없어요.','You can close the game. Gold resumes after '+seconds+'s. Claim the return before starting another expedition.')}</p>
 <p data-card-part="meta">${displayCopy(d.name)} · ${tripGold(state,target)} ${tripCopy('골드','gold')}</p>
 <div class="destination-list">${longMinutes.map(m=>`<button class="button secondary destination-choice" aria-pressed="false" data-field="${m}"><b>${fieldTime(m*60)}</b><span>${displayCopy(d.material)} ×${longMaterials(m)}</span></button>`).join('')}</div>
 <button class="button primary full action-large" data-trip-start="${target}" style="margin-block-start:var(--space-related)" data-long-start disabled>${tripCopy('시간을 골라 주세요','Choose a duration')}</button></details>`;
}
function departureOptions(pet,target){
 const d=destinations[target];
 const menu=d?destinations.map((place,i)=>{
  const available=canSendTo(pet,place);
  const hint=available?displayCopy(place.material):destinationCondition(place);
  return destinationChoice(i,displayCopy(place.name),hint,target===i,available);
 }).join(''):'';
 const j=d?journal(state):null;
 const next=d&&d.quests.every((_,n)=>j.counts[2*target+n]>0)?returnNextAction(target,pet):{};
 const materialHint=next.departureHint??next.materialHint;
 const seconds=d?Math.round(tripDuration(state,target)*1000)/1000:null;
 return `${d?`<div class="lumi-options"><div class="destination-list">${menu}</div></div>
  ${destinationDiscoveries(target,j)}${materialHint?`<p data-card-part="description">${esc(materialHint)}</p>`:''}`:''}
  <div class="trip-destination-summary">
  ${d?`<span data-card-part="meta">${tripCopy('소요 시간 '+seconds+'초','Duration: '+seconds+' s')}</span>`:''}
  <p data-card-part="description">${d?tripCopy('지정 탐험에서는 엽서와 별빛을 얻을 수 없어요.','No postcards or starlight on chosen expeditions.'):tripCopy('오늘의 별빛을 모으고 엽서도 발견할 수 있어요.','Collect today’s starlight and look for postcards.')}</p>
  ${departureRewards(pet,target)}${d&&canPlanLong(state)?'<small>'+tripCopy('이동하는 동안 골드 생산이 멈춰요.','Gold pauses during travel.')+'</small>':''}</div>
  ${d&&canPlanLong(state)?'':goldPauseNotice()}
  <button data-card-part="action" class="button primary full action-large" data-trip-start="${d?target:''}">${d?tripCopy(d.name+' 탐험 시작','Set out for '+displayCopy(d.name)):tripCopy('탐험 보내기','Start expedition')}</button>
 ${fieldOptions(d,target,seconds)}`;
}
function goldPauseNotice(){
 return state.dusts.length===1?'<p data-card-part="meta">'+tripCopy('귀환 예정 시각까지 골드 생산이 멈춰요.','Gold production pauses until the scheduled return.')+'</p>':'';
}
function departureRewards(pet,target,observing=false){
 const d=destinations[target];
 const pool=d?[target]:destinations.flatMap((place,i)=>canSendTo(pet,place)?[i]:[]);
 const gold=pool.map(i=>tripGold(state,i)),low=Math.min(...gold),high=Math.max(...gold);
 const material=pool.length===1?destinations[pool[0]]:null;
 return rewardGroup([
  rewardAmount(material?icon(material.materialArt):uiIcon('recipe'),material?displayCopy(material.material):tripCopy('탐험 재료','Trip material'),1),
  rewardAmount(uiIcon('gold'),tripCopy('골드','Gold'),low===high?low:low+'–'+high,'gold')
 ],tripCopy('예상 귀환 보상','Expected return rewards'))+expeditionBonusPreview({postcard:!d&&!observing,includeBase:true,essenceId:material?.rewardEssence});
}
function tripReach(pet,kind){
 const open=destinations.flatMap((d,i)=>canSendTo(pet,d)?[{d,i}]:[]);
 const times=open.map(({i})=>kind==='distant'?distantSeconds(tripDuration(state,i)):tripDuration(state,i));
 const low=Math.min(...times),high=Math.max(...times);
 const places=open.map(({d})=>displayCopy(d.name)).join(', ');
 return {count:open.length,label:kind==='chosen'?places:places+' · '+low+(high>low?'\u2060–\u2060'+high:'')+tripCopy('초','\u00a0s')};
}
function tripStarRow(kind){
 const pet=selected();
 if(!pet)return '';
 const name=displayCopy(dustName(pet)),title=name+' · Lv.'+level(pet.xp),reach=tripReach(pet,kind).label;
 const row=roomResidents(state).length>1
  ?storyRow({title,label:reach,artwork:dustPortrait(pet),icon:'next',action:`data-trip-who="${kind}" aria-label="${esc(tripCopy('보낼 별 바꾸기, 지금은 ','Change the star to send. Now: ')+title+', '+reach)}"`})
  :`<div class="shared-record-row chapter-list-row" data-card-item><span class="record-art" aria-hidden="true">${dustPortrait(pet)}</span><span><b>${esc(title)}</b><small>${esc(reach)}</small></span></div>`;
 return `<div class="trip-star-choice"><small data-card-part="meta">${tripCopy('보낼 별','Star to send')}</small>${row}</div>`;
}
function openTripStars(kind){
 const now=selected()?.uid;
 const stars=roomResidents(state).map(p=>({p,reach:tripReach(p,kind)})).sort((a,b)=>(b.p.uid===now)-(a.p.uid===now)||b.reach.count-a.reach.count);
 storyModal('trip-who',()=>openTripStars(kind),tripCopy('보낼 별 고르기','Choose a star to send'),`<section class="trip-star-list">${recordGroup(stars.map(({p,reach})=>storyRow({title:displayCopy(dustName(p))+' · Lv.'+level(p.xp),label:reach.label,artwork:dustPortrait(p),icon:p.uid===now?'check':'next',action:`data-trip-who-pick="${p.uid}" data-trip-kind="${kind}"${p.uid===now?' aria-current="true"':''}`})),'','divided')}</section>`);
}
function distantTargets(){
 const day=today(),turn=Math.floor(Date.parse(day)/864e5);
 const all=distantSkyOptions(day).map(({name,city})=>({story:practiceStories.find(s=>s.name===name),city})).filter(x=>x.story)
  .map(x=>({...x,credits:monthStatus(state,x.story,day).credits})).filter(x=>x.credits<5);
 // Stories already begun come first; the rest take turns from day to day.
 const fresh=all.filter(x=>!x.credits),from=fresh.length?turn*3%fresh.length:0;
 return [...all.filter(x=>x.credits).sort((a,b)=>b.credits-a.credits),...fresh.slice(from),...fresh.slice(0,from)];
}
// The shared art starts at the left edge; crop to the drawn stars so narrow shapes sit in the middle.
function distantFigure(name){
 const svg=art(constellationFigure(name),99),at=key=>[...svg.matchAll(new RegExp(key+'="([\\d.]+)"','g'))].map(m=>Number(m[1]));
 const mid=list=>(Math.min(...list)+Math.max(...list))/2;
 return svg.replace('viewBox="0 0 100 64"',`viewBox="${(mid(at('cx'))-50).toFixed(1)} ${(mid(at('cy'))-32).toFixed(1)} 100 64"`);
}
const distantCity=city=>userPrefs.language==='en'?city.english:city.name;
function observationTargets(region){
 if(region==='distant')return currentRoom(state).theme>=1?distantTargets():[];
 const day=today();
 return seoulSkyOptions(day).flatMap(({name,hour})=>{
  const story=practiceStories.find(s=>s.name===name),needs=seoulNeeds(state,story,day);
  return needs?.remaining?[{story,hour,day,credits:needs.chapters,...needs}]:[];
 }).sort((a,b)=>Number(b.story.id===state.firstSkyGoal)-Number(a.story.id===state.firstSkyGoal)||a.remaining-b.remaining||a.story.name.localeCompare(b.story.name,'ko'));
}
function distantTile({story,city,credits},on){
 const place=city?distantCity(city):tripCopy('서울','Seoul');
 return `<button type="button" class="distant-tile" data-distant-pick="${story.id}" aria-pressed="${on}" aria-label="${esc(displayCopy(story.name)+', '+place+', '+tripCopy('이야기 ','Stories ')+credits+'/5')}">${distantFigure(story.name)}<b>${esc(displayCopy(story.name))}</b><small>${credits}/5</small></button>`;
}
function observationPicker(pet,region,id){
 const distant=region==='distant',locked=currentRoom(state).theme<1;
 const regions=choiceFilters({label:tripCopy('관측 지역','Sky region'),className:'sky-regions',attribute:'data-trip-region',resultsId:'tripSkies',selected:region,
  choices:[['seoul',tripCopy('서울 하늘','Seoul')],['distant',tripCopy('먼 하늘','Distant skies'),locked?'Lv.10':undefined]]});
 const all=observationTargets(region);
 const pick=id?all.find(x=>x.story.id===id):all[0];
 const three=all.slice(0,3);
 if(pick&&!three.includes(pick))three[2]=pick;
 const tiles=three.map(x=>distantTile(x,x===pick)).join('');
 const empty=distant&&locked?tripCopy('은하계 Lv.10에서 열려요.','Opens at Galaxy Lv.10.'):tripCopy('오늘 관측할 미완성 별자리가 없어요.','No unfinished constellations to observe today.');
 const action=pick?`<div class="trip-destination-summary">
  <p data-card-part="description">${esc(distant?distantCity(pick.city):tripCopy('게임 내 ','In game · ')+skyPlanTime(pick))} · ${distant?tripCopy('이야기 별빛 +1','Story starlight +1'):skyReturnHint(pick)}</p>
  ${departureRewards(pet,null,true)}</div>${goldPauseNotice()}
  <button class="button primary full action-large" data-card-part="action" ${distant?`data-distant-start="${pick.story.id}" data-observation-day="${today()}"`:`data-seoul-start="${pick.story.id}" data-observation-day="${pick.day}" data-observation-hour="${pick.hour}"`}>${tripCopy('관측 보내기','Start observation')}</button>`:'';
 return `${regions}<div id="tripSkies"><div class="distant-chooser" id="lumi-${region}">
  ${tiles?`<div class="distant-tiles">${tiles}</div>`:`<p>${empty}</p>`}
  ${all.length>3?`<button type="button" class="text-button detail-link distant-more" data-distant-all>${tripCopy('다른 별자리 보기','More constellations')} · ${all.length}</button>`:''}
  ${!pick&&tiles?`<p>${tripCopy('관측 날짜가 바뀌었어요. 다시 골라 주세요.','The observing date changed. Choose again.')}</p>`:''}
  ${action}</div></div>`;
}
function openDistantSkies(region,id){
 const all=observationTargets(region);
 storyModal('distant-skies',()=>openDistantSkies(region,id),tripCopy('오늘 관측할 별자리','Observable today'),`<div class="distant-tiles distant-grid" data-region="${region}">${all.map(x=>distantTile(x,x.story.id===id)).join('')}</div>`);
}
function departureCard(pet,target,pick=''){
 const observing=target==='seoul'||target==='distant';
 const mode=observing?'observe':Number.isInteger(target)?'chosen':'random';
 const modes=choiceFilters({label:tripCopy('탐험 방식','Expedition type'),className:'sky-regions trip-modes',attribute:'data-trip-mode',resultsId:'tripOptions',selected:mode,
  choices:[['random',tripCopy('랜덤 탐험','Random')],['chosen',tripCopy('지정 탐험','Choose place')],['observe',tripCopy('별자리 관측','Observe')]]});
 return `<section class="expedition-entry departure-card" data-card-surface="card" data-target="${target??'random'}">
  ${tripStarRow(observing?target:mode)}
  ${modes}
  <div id="tripOptions">${observing?observationPicker(pet,target,pick):departureOptions(pet,target)}</div>
 </section>`;
}
function updateDeparture(target,focus,pick=''){
 const card=$('.departure-card'),pet=selected();
 if(!card||!pet||journal(state).trip||pendingReturns(state))return openAdventures();
 if(Number.isInteger(target)&&!canSendTo(pet,destinations[target]))target=destinations.findIndex(d=>canSendTo(pet,d));
 card.outerHTML=departureCard(pet,target,pick);
 $(focus)?.focus({preventScroll:true});
}
function openTrips(tab='trip',target=null,focusSelector='',pick=''){

 const j=journal(state),t=j.trip,pet=selected();
 if(tab==='survey-history')tab='discover';
 if(tab==='survey'&&!state.deskRun)tab='trip';
 const surveyPage=tab==='survey';
 const now=Date.now(), ready=pendingReturns(state,now), tripReady=!!t&&t.end<=now;
 if(tab==='work'||tab==='log')tab='discover';
 if(Number.isInteger(target)&&!canSendTo(pet,destinations[target]))target=null;
 const tabs=[['trip',tripCopy('탐험','Explore')],['sky',tripCopy('별자리','Constellations')],['discover',tripCopy('기록','Records')]].map(([key,name])=>`<button class="trip-tab" aria-controls="tripBookContent" data-trip-tab="${key}" aria-pressed="${key===(surveyPage?'trip':tab)}">${name}${key==='discover'?` <span class="lumi-reward-count" ${ready?'':'hidden'}>${ready}</span>`:''}</button>`).join('');
 let body='';
 if(tab==='survey'){body=deskEntryCard();}else if(tab==='sky'){body=renderSky();}else if(t&&(tab==='trip'||tab==='discover'&&tripReady)){
  const d=destinations[Math.floor(t.q/2)],traveler=state.dusts.find(dust=>dust.uid===t.uid);
  const seconds=Math.max(0,Math.ceil(((t.end??0)-Date.now())/1000));
  body=`<section class="trip-report${seconds?'':' needs-review'}" data-card-surface="surface"><div class="trip-heading">${traveler?`<span class="trip-avatar ${seconds?'':'trip-homecoming'}">${dustPortrait(traveler)}</span>`:''}<div><small data-card-part="meta">${traveler?esc(dustName(traveler)):'별'} · ${seconds?'탐험 중':'귀환 완료'}</small><h3 data-card-part="title">${t.skyTarget?esc(displayCopy(practiceStories.find(s=>s.id===t.skyTarget)?.name||d.name)):d.name}</h3></div></div>${t.seoulObservation?`<p data-card-part="meta">${esc(selectedSkyReason(t.seoulObservation,userPrefs.language==='en'))}</p>`:''}${seconds?`<p data-card-part="description">${d.quests[t.q%2]}</p>`: ''}${seconds&&t.arrival?`<p data-card-part="meta">${tripCopy('긴 탐험 · 귀환 예정 ','Long expedition · Due ')}${new Date(t.end).toLocaleTimeString(userPrefs.language==='en'?'en-US':'ko-KR',{hour:'2-digit',minute:'2-digit'})} · ${displayCopy(d.material)} ×${tripMaterials(t)}</p>`:''}${seconds?`${tripOrbit(Math.floor(t.q/2),t.end,traveler)}<progress aria-label="탐험 진행률" max="${t.duration??tripSeconds[Math.floor(t.q/2)]}" value="${(t.duration??tripSeconds[Math.floor(t.q/2)])-seconds}"></progress><small data-card-part="meta" id="tripClock">${t.arrival?tripCopy(fieldTime(seconds)+" 뒤 돌아와요","Returns in "+fieldTime(seconds)):seconds+"초 뒤 돌아와요"}</small>`:`<p data-card-part="meta">${tripCopy('골드 생산 중 · 보상을 받으면 다시 떠날 수 있어요.','Producing gold · Claim to depart again.')}</p>${storyParagraph(tripDiscoveries[t.q],true)}${expeditionBonusPreview({postcard:!t.chosen&&t.postcardStop!==null,includeBase:true,now,essenceId:d.rewardEssence})}<button data-card-part="action" class="button reward full action-large" data-trip-collect>${tripGold(state,Math.floor(t.q/2))} 골드와 ${d.material} ${tripMaterials(t)}개 받기</button>`}</section>`;
 }else if(tab==='trip'){
  body=pet?departureCard(pet,target,pick):`<section class="expedition-entry" data-card-surface="surface">
   <h3 data-section-title>${tripCopy('탐험할 별이 필요해요','Choose a star to explore')}</h3>
   ${state.dusts.some(d=>d.stored)?tripButton(tripCopy('보관함에서 별 데려오기','Bring a star from storage'),'data-page="storage"'):state.dusts.length?`<p>${tripCopy('별이 돌아오면 함께 떠날 수 있어요.','You can explore when a star returns.')}</p>`:(remainingSpecies(state).length?tripButton(tripCopy('새 별 만나기','Meet a star'),'data-page="mix"'):tripButton(tripCopy('도감에서 별 다시 초대하기','Invite a star from the catalog'),'data-page="collection"'))}</section>`;
 }
 if(tab==='trip'){
  const survey=state.deskRun?`<button class="button secondary full" data-trip-tab="survey">${uiIcon('survey','action-glyph')}${tripCopy('직접 탐사 이어가기','Resume field survey')}</button>`:'';
  const legacy=legacyTravelers(state.adventures.filter(q=>q.end>now));
  if(tripReady)body=`<section class="trip-report" data-card-surface="surface"><h3 data-card-part="title">${tripCopy('별이 돌아왔어요','A star has returned')}</h3><button data-card-part="action" class="button secondary action-accent full" data-trip-tab="discover">${tripCopy('귀환 보상 보기','View return rewards')}</button></section>`;
  body=(state.deskRun&&!ready?survey:'')+body+(state.deskRun&&ready?survey:'')+legacy;
 }else if(tab==='discover'){
  const rewards=(tripReady?body:'')+legacyTravelers(state.adventures.filter(q=>q.end<=now));
  body=(ready?`<h3 class="lumi-section-title">${tripCopy('받을 수 있는 보상','Rewards to claim')}</h3>`+rewards:'')+calendarLead(today())+expeditionLog();

 }
 const panel=surveyPage?'survey':'trips';
 // Finished returns are not a place to go back to.
 if($('#modal :is(.trip-return,.desk-return-seal)')){storyParents.length=0;storyPanel=panel;}
 storyModal(panel,null,'루미의 탐험 수첩',`<div class="trip-book"><nav class="page-tabs" aria-label="탐험 수첩 보기">${tabs}</nav><div class="trip-book-content" id="tripBookContent" data-trip-panel="${tab}">${body}</div></div>`,undefined,null,{keepSeen:!!document.querySelector("#modal:not(.hidden) .trip-book")});
 $('.modal-card').classList.add('trip-book-dialog');
 const nav=$('.trip-book > nav');
 if(tab==='sky')nav.scrollLeft=0;
 if(tab==='sky'&&focusSelector&&$(focusSelector)?.closest('.sky-browse'))$('.sky-browse').open=true;
 if(tab==='sky'&&focusSelector==='#otherSkyTitle')$('.sky-compare-toggle').open=true;
 if(focusSelector)($(focusSelector)||$('.departure-card [aria-pressed=true]')||$('#skyDate'))?.focus();
 if((tab==='trip'||tab==='discover')&&state.adventures.length){adventureDialogOpen=true;updateAdventureUI();}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const a=b.dataset,j=journal(state);
 if(a.bundle){
  if(committing||saveConflict)return;
  const before=structuredClone(state);
  if(!buyBundle(state,selection,a.bundle))return refreshMix();
  b.disabled=true;
  if(await saveReward(before))render();
  return refreshMix('placeMix');
 }
 if(a.starGift)return openStarGift(Number(a.starGift));
 if(a.expeditionMore){
  const section=b.closest('.survey-journal'),limit=Number(a.expeditionMore);
  if(!section||!Number.isSafeInteger(limit)||limit<EXPEDITION_PAGE_SIZE)return;
  const parent=section.parentElement,scroller=section.closest('.trip-book-content'),top=scroller?.scrollTop;
  const displayed=section.querySelectorAll('.notification-row').length;
  section.outerHTML=expeditionLog(limit);
  const updated=parent.querySelector('.survey-journal');
  const next=updated.querySelectorAll('.notification-row')[displayed];
  if(next){next.tabIndex=-1;next.focus({preventScroll:true});}
  else updated.querySelector('h3')?.focus({preventScroll:true});
  if(scroller)scroller.scrollTop=top;
  return;
 }
 if('starlightWindow' in a)return windowStory();
 if(a.skyRegion){
  if(a.skyRegion===skyPlanRegion)return;
  skyPlanRegion=a.skyRegion;
  skyPlanExpanded=true;
  for(const option of b.closest('.selection-filters').querySelectorAll('.filter-choice'))
   option.setAttribute('aria-pressed',String(option===b));
  $('#skyRegionResults').innerHTML=renderSkyPlanning(true);
  return;
 }
 if(a.skyMore){if(!Object.hasOwn(skyPlanLimits,a.skyMore))return;skyPlanLimits[a.skyMore]+=5;skyPlanExpanded=true;return refreshSkyPlanning(`.sky-plan-region[data-region="${a.skyMore}"] [data-sky-plan]:nth-child(${skyPlanLimits[a.skyMore]-4})`);}
 if('skyTrip' in a)return openTrips(j.trip&&j.trip.end<=Date.now()?'discover':'trip');
 if('firstSky' in a){
  const day=today(),old=state.firstSkyGoal;
  if(committing||saveConflict)return;
  if(a.firstSky){
   const candidate=firstSkyCandidate(regionSchedule(day),currentRoom(state).theme>=1);
   if(candidate?.id!==a.firstSky||completedSkyCount(state,day)||(calendarDay&&calendarDay!==day))return openTrips('sky');
   state.firstSkyGoal=a.firstSky;
  }else delete state.firstSkyGoal;
  if(!await save(true)){
   if(old)state.firstSkyGoal=old;else delete state.firstSkyGoal;
   return toast(tripCopy('목표를 저장하지 못했어요','Could not save the goal'));
  }
  return refreshSkyPlanning('[data-first-sky]');
 }
 if(a.skyPlan){
  skyReaderFocus=b.closest('#otherSkyCard')?'#otherSkyTitle':`#skyPlanner [data-sky-plan="${a.skyPlan}"]`;
  return openMonthlyStoryList(a.skyPlan,'calendar',true);
 }
 if(a.skyNext){calendarDay=a.skyNext;return openTrips('sky',null,'#skyDate');}
 if(a.observePlan||a.distantPlan){
  if(pendingReturns(state))return openTrips('discover');
  const id=a.observePlan||a.distantPlan;
  return openTrips('trip',a.region||'distant',`[data-distant-pick="${id}"]`,id);
 }
 if(a.field){
  const panel=b.closest('details'),start=panel.querySelector('[data-long-start]');
  for(const item of panel.querySelectorAll('[data-field]')){
   item.setAttribute('aria-pressed',String(b===item));
   item.classList.toggle('action-accent',b===item);
  }
  start.dataset.minutes=a.field;
  start.disabled=false;
  const span=fieldTime(Number(a.field)*60);
  start.textContent=tripCopy(span+' 긴 탐험 시작','Start long expedition · '+span);
  start.scrollIntoView({block:'nearest'});
  return;
 }
 if(a.tripMode){
  const target=a.tripMode==='observe'?'seoul':a.tripMode==='chosen'?destinations.findIndex(d=>canSendTo(selected(),d)):null;
  if(b.getAttribute('aria-pressed')!=='true')updateDeparture(target,`[data-trip-mode="${a.tripMode}"]`);
  return;
 }
 if(a.tripRegion){
  if(b.getAttribute('aria-pressed')!=='true')updateDeparture(a.tripRegion,`[data-trip-region="${a.tripRegion}"]`);
  return;
 }
 if('distantAll' in a)return openDistantSkies(b.closest('.departure-card').dataset.target,$('.departure-card .distant-tile[aria-pressed=true]')?.dataset.distantPick);
 if(a.distantPick){
  const grid=b.closest('.distant-grid'),region=grid?.dataset.region||b.closest('.departure-card').dataset.target;
  if(grid)stepBack();
  return updateDeparture(region,`[data-distant-pick="${a.distantPick}"]`,a.distantPick);
 }
 if(a.tripWho)return openTripStars(a.tripWho);
 if(a.tripWhoPick){
  if(!selectDust(state,Number(a.tripWhoPick)))return stepBack();
  save();render();stepBack();
  const card=$('.departure-card');
  if(!card)return;
  const target=card.dataset.target;
  return updateDeparture(target==='random'?null:a.tripKind==='chosen'?Number(target):target,'[data-trip-who]',card.querySelector('.distant-tile[aria-pressed=true]')?.dataset.distantPick);
 }
 if(a.seoulStart||a.distantStart){
  if(committing||saveConflict)return;
  if(a.observationDay!==today()){
   const region=a.seoulStart?'seoul':'distant';
   openTrips('trip',region,`[data-trip-region="${region}"]`);
   toast(tripCopy('날짜가 바뀌었어요. 별자리를 다시 골라 주세요.','The date changed. Choose a constellation again.'));
   return;
  }
 }
 if(a.seoulStart){
  const p=selected(),snapshot=structuredClone(state);
  if(p&&departSeoul(state,p,level(p.xp),getDust(p.id).essence,a.seoulStart,a.observationDay,Number(a.observationHour))){
   if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));return;}
   render();openTrips('trip');
  }
  return;
 }

 if(a.distantStart){
  const p=selected(),story=practiceStories.find(s=>s.id===a.distantStart);
  if(currentRoom(state).theme<1||!p||!story||monthStatus(state,story,today()).credits>=5||!distantSkyOptions(today()).some(x=>x.name===story.name))return;
  const snapshot=structuredClone(state);
  if(depart(state,p,level(p.xp),getDust(p.id).essence)){
   j.trip.skyTarget=story.id;j.trip.chosen=true;j.trip.postcardStop=null;
   j.trip.duration=distantSeconds(j.trip.duration);j.trip.end=Date.now()+Math.round(j.trip.duration*1000);
   if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));return;}
   render();openTrips('trip');
  }
  return;
 }
 if(a.design)return showDesign(a.design);
 if(a.applyDesign){
  const snapshot=structuredClone(state);if(applyVariant(state,a.applyDesign,a.equip==='1'?'old':'base')){if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요.','Could not save.'));return;}render();if(storyPanel==='travel-ornament')stepBack();else close();}
  return;
 }
 if('tripStory' in a)return travelDetail(Number(a.tripStory));
 if('travelBook' in a)return travelBook(Number(a.travelBook));
 if(a.travelEntry){const [i,key]=a.travelEntry.split('|');return travelEntry(Number(i),key);}

 if(a.otherSky){
  const now=today();
  if(collectOtherSky(state,a.otherSky,a.figure,now) && !await save(true)){
   delete state.otherSkyNotes[now];
   toast(tripCopy('관측 노트를 저장하지 못했어요. 다시 시도해 주세요.','Could not save the observing note. Please try again.'));
  }
  if(page==='collection'&&collectionTab==='sky')$('#collectionPanel').innerHTML=skyCollection();
  return openTrips('sky',null,'#otherSkyTitle');
 }
 if('skyCollection' in a){
  collectionTab='sky';
  skyShelf=a.skyCollection==='stories'?'stories':'notes';
  const index=observingNotebook(state).notes.findIndex(n=>n.name===a.skyCollection);
  if(index>=0)shelfPages.set('notes',Math.floor(index/shelfPageSize));
  go('collection');
  const note=a.skyCollection && document.querySelector(`details[data-note-name="${CSS.escape(a.skyCollection)}"]`);
  if(a.skyCollection==='stories'){
   const section=$('#skyMonthly')||$('#collectionPanel .sky-notebook')||$('#collectionPanel .sky-missing-section');
   section?.scrollIntoView({block:'start'});
   (section?.querySelector('button,summary')||$('#collection-tab-sky'))?.focus({preventScroll:true});
  }
  else if(note){note.open=true;note.querySelector('summary').focus();}
  else $('#collection-tab-sky')?.focus();
  return;
 }
 if(a.monthTrip){
  if(selectStory(state,monthly.byId(a.monthTrip),today()))save();
  monthViewId=a.monthTrip;
  return openTrips('trip');
 }
 if('monthTarget' in a){if(selectStory(state,monthly.byId(a.monthTarget),today()))save();return openMonthlyChoice(a.monthTarget);}
 if(a.skyDetail){
  return openMonthlyStoryList(a.skyDetail,b.closest('#collectionPanel')?'collection':'calendar','missingSky' in a);
 }
 if(a.monthCard){
  if(b.closest('#skyMonthly'))skyReaderFocus='#skyMonthly [data-month-card]';
  return showMonthlyCard(a.monthCard,b.closest('#postcardKindPanel')?'postcards':a.monthOrigin||b.closest('.modal-card')?.dataset.monthOrigin);
 }
 if(a.monthRead){
  if(b.closest('.sky-view'))skyReaderFocus=b.id?'#'+b.id:b.closest('.story-lead')?'#skyDate':`#skyMonthly [data-month-read="${a.monthRead}"]`;
  else if(!b.closest('.month-reader, [data-reader-controls]'))skyReaderFocus='';
  const [id,index]=a.monthRead.split('-');
  const read=()=>openMonthlyEpisode(id,Number(index),a.monthOrigin||b.closest('.modal-card')?.dataset.monthOrigin||'calendar');
  if(b.id==='skyReadNext')return readFromStoryRow(b,read);
  if(b.closest('.sky-unread, .trip-return, .sky-plan-recommended'))readFromStoryRow(b,read);else read();
  return;
 }
 if(a.skyDay)return selectCalendarDay(a.skyDay);
 if(a.tripTab==='sky'){calendarDay=today();skyPlanExpanded=false;skyPlanRegion='seoul';skyPlanLimits={seoul:5,distant:5};}
 if(a.tripStar){
  const [uid,index]=a.tripStar.split(':').map(Number),d=destinations[index];
  const pet=roomResidents(state).find(p=>p.uid===uid);
  if(pendingReturns(state))return openTrips('discover');
  if(j.trip||!canSendTo(pet,d))return openTrips('trip');
  if(selectDust(state,uid)){save();return openTrips('trip',index);}
  return;
 }
 if('tripPlan' in a){
  if(pendingReturns(state))return openTrips('discover');
  const i=a.tripPlan==='random'?null:Number(a.tripPlan),d=destinations[i];
  if(b.closest('.departure-card'))return updateDeparture(i,`[data-trip-plan="${i}"]`);
  if(i===null||j.trip||canSendTo(selected(),d))return openTrips('trip',i);
  if(!d)return openTrips('trip');
  const eligible=roomResidents(state).filter(p=>canSendTo(p,d));
  return storyModal('trip-star',null,tripCopy('탐험할 별 선택','Choose an exploring star'),`<section class="trip-report" data-card-surface="surface"><h3 data-card-part="title">${esc(displayCopy(d.name))}</h3><p data-card-part="description">${destinationCondition(d)}</p>${eligible.length?eligible.map(p=>`<button class="button secondary full" data-trip-star="${p.uid}:${i}">${esc(dustName(p))} · Lv.${level(p.xp)}</button>`).join(''):`<p data-card-part="description">${tripCopy('지금 탐험할 수 있는 별이 없어요.','No eligible star is available right now.')}</p>`}<button class="button secondary full" data-trip-tab="trip">${tripCopy('탐험으로','Back to exploration')}</button></section>`);
 }
 if('tripDesign' in a){
  collectionTab='themes';
  go('collection');
  document.getElementById('lumi-place-'+a.tripDesign)?.focus();
  return;
 }
 if(a.tripTab==='trip'&&b.matches('.trip-tab[aria-pressed=true]')&&$('.departure-card'))return;
 if('tripUi' in a||a.tripTab)return openTrips(a.tripTab);
 let ok=false;
 const snapshot=('tripStart' in a || 'tripCollect' in a) ? structuredClone(state) : null;
 if('tripStart' in a){const p=selected();if(p)ok=depart(state,p,level(p.xp),getDust(p.id).essence,Math.random,Date.now(),a.tripStart===''?null:Number(a.tripStart),Number(a.minutes||0));}
 else if('tripCollect' in a){
  if(!j.trip)return;
  const quest=j.trip.q,i=Math.floor(quest/2),first=quest%2===0&&!j.blueprints[i];
  const destination=destinations[i];
  const essenceId=destination.rewardEssence;
  const before={gold:state.gold,material:j.stock[i],sparkles:state.sparkles,essence:state.materials.essence[essenceId]};
  const previous=state.life.postcards.length;
  const traveler=state.dusts.find(d=>d.uid===j.trip.uid);
  const skyTarget=j.trip.skyTarget;
  const selectedObservation=Boolean(j.trip.seoulObservation);
  const chosenTrip=!!j.trip.chosen;
  const collected=collectTrip(state);if(!collected)return;
  if(traveler)rememberFairyVisit(state,'keeper');
  // Include the letter in the save, but wait for success before signaling Lumi.
  prepareHomecoming(traveler);
  const letter=state.life.postcards.length>previous?state.life.postcards[0]:null;
  const day=today(), sender=traveler?dustName(traveler):'별';
  // 지정 탐험은 별자리 달력과 월간 별빛을 채우지 않는다.
  const finishedSky=selectedObservation?collected.seoulObservation?.finishedSky:!chosenTrip && light(state,sender,!!letter,day);
  const credited=selectedObservation?collected.seoulObservation?.credited:skyTarget?creditReturn(state,sender,day,traveler?.id,skyTarget):chosenTrip?null:creditReturn(state,sender,day,traveler?.id);
  clearFinishedGoal(state,day);
  if(credited)monthViewId=credited.story.id;
  if(traveler&&pendingEmotionReturn?.uid===traveler.uid&&(credited?.opened||letter))pendingEmotionReturn.discovery=true;
  const story=credited?.story||(selectedObservation?practiceStories.find(x=>x.id===skyTarget):null);
  const progress=(!chosenTrip||skyTarget)&&story&&monthStatus(state,story,day);
  const firstReturn=snapshot.adventureCount===0;
  // A new episode or the last observation point alone may not complete the constellation.
  const completedSky=completedSkyCount(state,day)>completedSkyCount(snapshot,day);
  const showLumi=!!traveler&&(firstReturn||first||completedSky);
  const goldGain=state.gold-before.gold;
  const sparkleGain=state.sparkles-before.sparkles;
  const essenceGain=state.materials.essence[essenceId]-before.essence;
  const rewards=[
   rewardAmount(uiIcon('gold'),'골드',state.gold-before.gold,'gold'),
   rewardAmount(icon(destination.materialArt),destination.material,j.stock[i]-before.material),
   sparkleGain?rewardAmount(uiIcon('sparkle'),'반짝이',sparkleGain,'sparkle'):'',
   essenceGain?rewardAmount(icon(essenceId),ESSENCES.find(item=>item.id===essenceId).name,essenceGain):''
  ].filter(Boolean);
  const reaction=letter||first||credited?.opened?'find':finishedSky?'complete':undefined;
  const friend=returnFriend(state,traveler);
  let greeted=false;
  const result=()=>{
   const next=returnNextAction(i,traveler,credited,progress,selectedObservation?null:skyTarget);
   const place=displayCopy(selectedObservation?practiceStories.find(x=>x.id===skyTarget)?.name||destination.name:destination.name);
   const who=traveler?traveler.nickname||displayCopy(sender):'';
   const heading=who?tripCopy(who+'의 '+place+(selectedObservation?' 관측':' 탐험'),who+' · '+place):place;
   modal('별이 돌아왔어요',`<section class="trip-report trip-return">
    <div class="trip-return-card" data-card-surface="row" data-card-layout="related">
     <header class="trip-heading">
      ${traveler?`<span class="trip-avatar trip-homecoming">${dustPortrait(traveler)}</span>`:''}
      ${friend?`<span class="trip-avatar return-friend">${dustPortrait(friend)}</span>`:''}
      <div><h3 data-card-part="title">${esc(heading)}</h3>${friend?`<small data-card-part="meta">${esc(tripCopy('마중 나온 친구 · ','Welcomed by ')+(friend.nickname||visitorName(friend,tripCopy,displayCopy)))}</small>`:''}</div>
      ${showLumi?icon('keeper','return-guide'):''}
     </header>
     ${selectedObservation&&collected.seoulObservation?.event?`<p data-card-part="meta">${esc(selectedSkyReason(collected.seoulObservation.event,userPrefs.language==='en'))}</p>`:''}
     ${storyParagraph(tripDiscoveries[quest],true,'return-story')}
     ${rewardGroup(rewards,tripCopy('획득한 보상','Collected rewards'))}
     ${finishedSky?`<p class="return-observation">${esc(displayCopy(finishedSky))} · ${tripCopy('관측 완료','Observation complete')} · ${tripCopy('기록과 이야기를 보관함에 담았어요.','Record and story saved in storage.')}</p>`:''}
     ${returnDesignNote(i,j.stock[i],j.blueprints[i],j.crafted[i],first)}
    </div>
    ${progress?`<div class="trip-return-card trip-return-progress" data-card-surface="row" data-card-layout="related">
     <div>${selectedObservation?'':`<h3 data-card-part="title">${esc(story.name)}</h3>`}<span data-card-part="meta">${tripCopy('이야기 ','Stories ')}${progress.credits}/5</span>${selectedObservation&&collected.seoulObservation?.event?`<p data-card-part="meta">${tripCopy('관측 별점 ','Observation points ')}${collected.seoulObservation.event.count}/${constellationFigure(story.name)[1].length}</p>`:''}</div>
     <progress aria-label="${tripCopy('이야기 진행률','Story progress')}" max="5" value="${progress.credits}"></progress>
    </div>`:''}
    ${next.main||next.hint?`<div class="trip-return-actions" data-card-part="actions" data-story-list-origin="sky-expedition">
     ${next.main?`<button class="button primary full action-large" data-card-part="action" ${next.main.attr}>${next.main.icon?uiIcon(next.main.icon):''}${esc(next.main.label)}</button>`:''}
     ${next.hint?`<p data-card-part="description">${esc(next.hint)}</p>`:''}
    </div>`:''}
   </section>`,()=>{
    if(showLumi)panelFairy($('#modal .return-guide'),'return',completedSky?'complete':reaction);
    if(friend&&!greeted&&!reduced.matches&&!userPrefs.motionReduced&&userPrefs.visualEffects){
     greeted=true;
     greetReturn($('#modal .trip-homecoming'),$('#modal .return-friend'),traveler,friend,motionMs(getComputedStyle($('#modal')),'guide-welcome'));
    }
   });
  };
  if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));return;}
  if(traveler)guides.signal('return',performance.now(),reaction);
  render();
  if(letter){
   modal('새 엽서가 도착했어요',`${postcardPaper(letter,true)}<button class="button primary full" data-close-modal>${tripCopy('귀환 결과 보기','View return results')}</button>`,undefined,{compact:true});
   returnFromPostcard=result;
  }else result();
  if(firstReturn)celebrateQuest(uiIcon('gold'),tripCopy('첫 탐험 완료','First expedition complete'),tripCopy(`골드 +${goldGain}`,`+${goldGain} gold`),displayCopy(destination.material)+' +1');
  return;
 }
 else {const action=['buy','craft','place','upgrade'].find(k=>b.hasAttribute('data-trip-'+k));if(!action)return;if(action==='place'&&!journal(state).placed[Number(a.tripPlace)]&&!hasFurnitureSpace(state))return fullFurnitureNotice();const snapshot=structuredClone(state);ok=workshop(state,action,Number(b.getAttribute('data-trip-'+action)));if(ok){if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));if(b.dataset&&b.closest('.return-design'))b.dataset.failureToast=String(toastRevision);return;}if(action==='upgrade'){
  refreshFurnitureUpgrade(b);
  const index=Number(a.tripUpgrade),trip=journal(state);
  const bonus=trip.levels[index]-1;
  const label=trip.placed[index]?tripCopy('적용 중','Active'):tripCopy('설치 시','When placed');
  toast(label+' · '+displayCopy(destinations[index].name+' 탐험 골드 +'+bonus),'check');
 }else render();
 if(action==='place')followShelfMove('[data-trip-place="'+a.tripPlace+'"]');
 if(action==='craft'&&b.closest('.trip-return')){
  const index=Number(a.tripCraft),placed=journal(state).placed[index];
  const design=b.closest('.return-design');
  if(b.dataset.failureToast===String(toastRevision))dismissToast();
  const message=placed?tripCopy('은하계에 놓았어요.','Placed in your galaxy.'):tripCopy('보관함에 넣었어요.','Saved in storage.');
  design.innerHTML=craftTicket(index,{name:displayCopy(destinations[index].furniture),result:{message}});
  design.querySelector('[role="status"]').focus({preventScroll:true});
  return;
 }
 if(action==='craft'){if(b.closest('.trip-blueprint'))document.getElementById('lumi-place-'+a.tripCraft)?.focus();toast(journal(state).placed[Number(a.tripCraft)]?tripCopy('제작·설치 완료 · 보관함 → 보유 설치물에서 관리해요.','Crafted and placed. See Storage → Your furniture.'):tripCopy('자리 부족 · 보관함 → 보유 설치물에 보관했어요.','No free slots. Stored in Storage → Your furniture.'),'check');}}return;}
 if(ok){if(!await save(true)){state=snapshot;toast(tripCopy('저장하지 못했어요. 다시 시도해 주세요.','Could not save. Please try again.'));return;}render();openTrips('trip');}
});

function sceneMenuTitle(){return tripCopy('DEV 모드','DEV mode');}
async function switchPracticeMode(next){
 if(!practiceAllowed)return;
 if(next===previewEnabled)return;
 if(!saveBlocked && !await save(true)){if($('#practiceMode'))$('#practiceMode').checked=previewEnabled;return;}
 try{
  if(next){
   if(!sessionStorage.getItem(PREFS_KEY)) sessionStorage.setItem(PREFS_KEY,JSON.stringify({...userPrefs,introSeen:true}));
   sessionStorage.setItem(practiceFlag,'on');
  }else sessionStorage.removeItem(practiceFlag);
 }catch{
  if($('#practiceMode'))$('#practiceMode').checked=previewEnabled;
  return toast(tripCopy('이 탭에 연습 기록을 저장할 수 없어요.','Practice storage is unavailable in this tab.'));
 }
 const url=new URL(location.href);url.hash='dev-mode';history.replaceState(null,'',url);
 location.reload();
}
const DEV_SCENE_EN={tripStar:'Choose who to send · Galaxy Lv.10',moaGestures:'Moa · 8 gestures',lumiGestures:'Lumi · 8 gestures',nariGestures:'Nari · 8 gestures',greetings:'Greetings · 6 Solas',lightPlay:'Pass a light',reunion:'Two stars reunite',returnFriend:'A friend welcomes a star back',furniturePlay:'Furniture play · 23 props',storageLong:'Storage · 67 stars',storagePair:'Storage · First story',skyPlanner:'Constellations · Observation planner',bondDaily:'Bonding · Everyday memories',bondGrowth:'Bonding · Growth stage',denseLife:'Bond performance · 50 stars',denseRewards:'Direct pickups · 50 stars',growthPair:'Growth goal · merge pair',growthObserve:'Growth goal · final observation',stockEmpty:'Discovery · no material',stockGiftDone:'Discovery · no material after gift',afterShort:'Discovery · one material short',afterOrnament:'Discovery · ornament ready',afterGift:'Discovery · gifts complete',shelterStart:'Tutorial · start',shelterReady:'Tutorial · before final memory',galaxy:'Galaxy level comparison',zones:'Galaxy zones · Lv.20',guest:'Today’s visitor · Lv.30',books:'Bookshelf · 20 books',album:'Postcards',friends:'Two stars together',studio:'Starlight Studio · Lv.10',skyEnd:'Growth map · Lv.100',companions:'Companions after final observation',farewellReady:'Ready for a companion farewell',expansion:'Galaxy expansion payments',empty:'No stars',stored:'All stars in storage',detail:'Star profile',story:'Story preview',merge:'Ready to merge',ornaments:'Furniture ornaments',farewell:'Ready for farewell',newCard:'First postcard return',repeatCard:'Repeat postcard return',returnFinal:'Expedition · fifth story',returnGift:'Expedition · gift recommendation',returnAlternate:'Expedition · choose another star'};
// The toolbar shares the picker's English names; word-by-word fallback mixed the two languages.
function devSceneLabel(scene){
 const ko=dev.sceneLabel(scene);
 if(!scene||!DEV_SCENE_EN[scene.mode])return ko;
 const name=displayCopy(getDust(scene.star).name),mode=DEV_SCENE_EN[scene.mode];
 let en=mode;
 if(['detail','merge','bondGrowth'].includes(scene.mode))en=name+' Lv.'+scene.rank+' · '+mode;
 else if(['farewell','newCard','repeatCard'].includes(scene.mode))en=name+' · '+mode;
 else if(scene.mode==='story'){const entry=dev.storyEntries(scene.star).find(e=>e.id===scene.entry)?.name||'',whole=displayCopy(entry);en=name+' · '+(/[가-힣]/.test(whole)?entry.split(' · ').map(displayCopy).join(' · '):whole);}
 return tripCopy(ko,en);
}
const gestureScenes={moaGestures:'fairy',lumiGestures:'keeper',nariGestures:'nari'};
const gestureChoices=[
 ['wave','인사','Wave'],['joy','기쁨','Joy'],['eager','설렘','Excited'],['surprise','놀람','Surprise'],
 ['shy','수줍음','Shy'],['sleep','졸림','Sleepy'],['bored','심심함','Bored'],['proud','뿌듯함','Proud']
];
function devToolbar(){
 const isGalaxy=activeScene?.mode==='galaxy';
 const label=activeScene?.mode==='bondDaily'?esc(displayCopy(getDust(activeScene.star).name)+' Lv.'+activeScene.rank+' · '+tripCopy('일상과 기억','Everyday memories')):isGalaxy?tripCopy('시작 Lv.','Start Lv.')+dev.galaxySceneLevel(activeScene):activeScene?.mode==='skyEnd'?tripCopy('마지막 성장 지도 · Lv.100','Growth map · Lv.100'):activeScene?.mode==='zones'?tripCopy('은하계 공간 · Lv.20','Galaxy zones · Lv.20'):esc(devSceneLabel(activeScene));
 return `<nav class="dev-toolbar" aria-label="DEV 도구">
  <span class="dev-context"><b>DEV</b><span>${label}</span></span>
  <button type="button" data-dev-scenes>${tripCopy('장면 선택','Choose scene')}</button>
  ${isGalaxy?`<button type="button" class="text-button" data-card-part="action" data-dev-compare>${tripCopy('비교','Compare')} Lv.${activeScene.view==='before'?activeScene.afterLevel:activeScene.beforeLevel}</button><button type="button" class="text-button" data-card-part="action" data-dev-map>${tripCopy('성장 지도','Growth map')}</button>`:''}
  ${gestureScenes[activeScene?.mode]?`<select aria-label="${tripCopy('요정 몸짓','Fairy gesture')}" data-moa-choice>${gestureChoices.map(([key,ko,en])=>`<option value="${key}">${tripCopy(ko,en)}</option>`).join('')}</select><button type="button" data-moa-play>${tripCopy('재생','Play')}</button>`:''}
  ${activeScene&&!gestureScenes[activeScene.mode]?`<button type="button" data-dev-restart>${tripCopy('다시 시작','Restart scene')}</button>`:''}</nav>`;
}
function updateDevHome(){
 const bar=$('#devHomeTools');
 if(bar)bar.innerHTML=devToolbar();
}
function sceneField(id,label,items,value){
 const options=items.map(item=>`<option value="${esc(item.id)}" ${String(item.id)===String(value)?'selected':''}>${esc(item.name)}</option>`).join('');
 return `<label class="dev-field"><span>${label}</span><select id="${id}">${options}</select></label>`;
}
function openSceneMenu(){
 if(!practiceAllowed)return;
 const toggle=settingsSwitch('practiceMode',sceneMenuTitle(),tripCopy('켜면 이 탭에서 원하는 장면을 연습할 수 있어요.','Turn on to practice a scene in this tab.'),previewEnabled);
 const openPicker=(content='',bindScenes)=>storyModal('practice-menu',openSceneMenu,sceneMenuTitle(),`<div class="player-options" data-card-surface="group">${toggle}</div>${content}`,()=>{
  $('.modal-card').classList.add('settings-dialog');
  $('#practiceMode').onchange=e=>switchPracticeMode(e.target.checked);
  bindScenes?.();
 });
 if(!previewEnabled)return openPicker();
 const pick=activeScene||dev.normalizeScene({mode:'detail',star:'lemon'});
 const modes=Object.entries(dev.sceneNames).map(([id,name])=>({id,name:tripCopy(name,DEV_SCENE_EN[id])}));
 openPicker(`<div class="dev-picker">
  <p>${tripCopy('확인할 장면에서 바로 시작해요. 연습 기록은 이 탭에 따로 저장돼요.','Jump to a scene. Practice progress is saved separately in this tab.')}</p>
  <section><h3>${tripCopy('두 번째 손길','Second touch')}</h3><div class="dev-shortcuts"><button class="button secondary" data-dev-touch="lemon">헬리아</button><button class="button secondary" data-dev-touch="cocoa">유로파</button></div></section>
  <button type="button" class="button secondary full" data-dev-final>${tripCopy('마지막 관측 엽서 미리보기','Preview final observation postcards')}</button>
  <form id="devSceneForm">
   ${sceneField('devSceneType',tripCopy('테스트 장면','Scene'),modes,pick.mode)}
   ${sceneField('devSceneStar',tripCopy('별','Star'),DUSTS,pick.star)}
   <div id="devRankField"></div><div id="devEntryField"></div>
   <div id="devGalaxyFields" hidden></div>
   <button id="devOpenScene" class="button primary full" type="submit">${tripCopy('장면 열기','Open scene')}</button>
  </form><button class="button secondary" data-dev-library>${tripCopy('별자리 원고와 엽서 미리보기','Preview constellation stories and postcards')}</button>
 </div>`,()=>{
  const form=$('#devSceneForm'),mode=$('#devSceneType'),star=$('#devSceneStar');
  const rankField=$('#devRankField'),entryField=$('#devEntryField'),galaxyFields=$('#devGalaxyFields');
  let before=pick.beforeLevel??1,after=pick.afterLevel??10;
  const galaxyLevels=ROOMS.map(r=>({id:r.level,name:'Lv.'+r.level}));
  const drawCompare=()=>{
   before=Number($('#devGalaxyBefore').value);after=Number($('#devGalaxyAfter').value);
   $('#devGalaxySummary').innerHTML=dev.galaxyCompareTable(before,after,tripCopy,displayCopy);
  };
  const updateFields=()=>{
   const rank=$('#devSceneRank')?.value||pick.rank;
   const entry=$('#devSceneEntry')?.value||pick.entry;
   star.closest('label').hidden=[...Object.keys(gestureScenes),'books','greetings','tripStar','furniturePlay','storageLong','storagePair','skyPlanner','denseLife','denseRewards','empty','expansion','studio','skyEnd','guest','zones','galaxy','shelterStart','shelterReady','returnFinal','returnGift','returnAlternate','afterShort','afterOrnament','afterGift','stockEmpty','stockGiftDone','growthPair','growthObserve'].includes(mode.value);
   const showRank=['detail','merge','bondGrowth','bondDaily'].includes(mode.value);
   const levels=Array.from({length:mode.value==='merge'?5:6},(_,i)=>({id:i+1,name:'Lv.'+(i+1)+' · '+growthName(i+1)}));
   rankField.innerHTML=showRank?sceneField('devSceneRank',tripCopy('시작 레벨','Starting level'),levels,Math.min(rank,levels.length)):'';
   entryField.innerHTML=mode.value==='returnFriend'?sceneField('devSceneEntry',tripCopy('마중 나올 별','Star at the door'),DUSTS,getDust(entry)?entry:'soot'):mode.value==='reunion'?sceneField('devSceneEntry',tripCopy('처음 반겨 준 별','First to say hello'),DUSTS,getDust(entry)?entry:'soot'):mode.value==='lightPlay'?sceneField('devSceneEntry',tripCopy('빛을 돌려줄 별','Star returning the light'),DUSTS,getDust(entry)?entry:'soot'):mode.value==='story'?sceneField('devSceneEntry',tripCopy('읽을 이야기','Story entry'),dev.storyEntries(star.value),entry):mode.value==='bondDaily'?sceneField('devSceneEntry',tripCopy('교감 상황','Bonding situation'),dev.bondDailyEntries.map(x=>({id:x.id,name:tripCopy(x.ko,x.en)})),entry):'';
   const isGalaxy=mode.value==='galaxy';
   galaxyFields.hidden=!isGalaxy;
   $('#devOpenScene').hidden=isGalaxy;
   if(isGalaxy){
    galaxyFields.innerHTML=`<div class="dev-shortcuts" data-card-layout="related">
     ${sceneField('devGalaxyBefore',tripCopy('기준 레벨','Base level'),galaxyLevels,before)}
     ${sceneField('devGalaxyAfter',tripCopy('비교 레벨','Comparison level'),galaxyLevels,after)}
    </div>
    <p data-card-part="description">${tripCopy('예시 별과 설치물로 시작해요. 장면을 바꾸면 현재 DEV 연습 기록만 새로 시작하며 일반 기록은 유지돼요.','Start with sample stars and furniture. Switching scenes resets only this DEV rehearsal, not normal progress.')}</p>
    <div class="dev-shortcuts" data-card-part="actions">
     <button class="button secondary" type="submit" value="before" data-card-part="action">${tripCopy('기준 장면 열기','Open base')}</button>
     <button class="button primary" type="submit" value="after" data-card-part="action">${tripCopy('비교 장면 열기','Open comparison')}</button>
    </div><div id="devGalaxySummary" aria-live="polite"></div>`;
    $('#devGalaxyBefore').onchange=drawCompare;$('#devGalaxyAfter').onchange=drawCompare;
    drawCompare();
   }else galaxyFields.innerHTML='';
  };
  mode.onchange=()=>{
   if(['lightPlay','reunion','returnFriend'].includes(mode.value)&&pick.mode!==mode.value)star.value='crumb';
   updateFields();
  };
  star.onchange=updateFields;updateFields();
  form.onsubmit=e=>{
   e.preventDefault();
   if(mode.value==='galaxy'){
    startScene({mode:'galaxy',beforeLevel:before,afterLevel:after,view:e.submitter?.value==='before'?'before':'after'});
   }else startScene({mode:mode.value,star:star.value,rank:$('#devSceneRank')?.value,entry:$('#devSceneEntry')?.value});
  };
 });
}
function startScene(input){
 if(!previewEnabled)return;
 const scene=dev.normalizeScene(input);
 if(!scene)return;
 close();
 dismissToast();
 clearTimeout(happyTimer);
 happyUid=null;
 if(scene.mode!=='story')state=migrateSky(dev.sceneState(scene),true);
 if(gestureScenes[scene.mode]||scene.mode==='greetings'||scene.mode==='tripStar'||scene.mode==='lightPlay'||scene.mode==='reunion'||scene.mode==='furniturePlay'||scene.mode==='galaxy'||scene.mode==='denseLife'||scene.mode==='denseRewards'||scene.mode==='bondGrowth'||scene.mode==='bondDaily'){placementMode=false;hidePlacementStars=false;}
 activeScene=scene;
 saveBlocked=false;damagedRaw=null;migrationBackupFailed=false;offlineReturn=false;
 selection={group:'',rarity:'',essence:''};
 monthViewId='';calendarDay='';
 save();go('room');updateDevHome();
 history.replaceState(null,'','#scene');
 showActiveScene();
}
function showActiveScene(){
 const scene=activeScene;
 if(!scene)return openSceneMenu();
 const d=state.dusts.find(d=>d.id===scene.star);
 switch(scene.mode){
  case 'moaGestures':case 'lumiGestures':case 'nariGestures':case 'bondDaily':case 'bondGrowth':case 'denseLife':case 'denseRewards':case 'greetings':case 'lightPlay':case 'reunion':case 'furniturePlay':case 'galaxy':case 'zones':case 'guest':case 'shelterStart':case 'shelterReady':break;
  case 'books':postcardBook('stories');break;
  case 'album':postcardBook();break;
  case 'friends':if(d)sharedStoryBook(d.uid);break;
  case 'studio':openStudio();break;
  case 'skyEnd':openRooms();break;
  case 'expansion':openQuestGuide('progress');break;
  case 'farewellReady':case 'companions':{
   const pet=state.dusts.find(d=>remainingCompanion(state,d));
   if(pet)detail(pet.id,pet.uid);else openFinalArchive(scene.star);
   break;
  }
  case 'farewell': if(d)completedSpecies(state,d.id)?openFinalArchive(d.id):openFinalObservation(d.uid);break;
  case 'detail': if(d)detail(d.id,d.uid);break;
  case 'merge':
   if(d&&mergeCandidates(state,d.uid).length)openMerge(d.uid);
   else if(d)detail(d.id,d.uid);
   break;
  case 'growthPair':case 'growthObserve':openQuestGuide('today');break;
  case 'storageLong':case 'storagePair':openQuestGuide('today');break;
  case 'skyPlanner':calendarDay=today();skyPlanRegion='seoul';skyPlanExpanded=false;openTrips('sky');break;
  case 'tripStar':openTrips('trip','distant');break;
  case 'stockEmpty':case 'stockGiftDone':case 'afterShort':case 'afterOrnament':case 'afterGift':case 'newCard':case 'repeatCard':case 'returnFriend':case 'returnFinal':case 'returnGift':case 'returnAlternate':openTrips();break;
  case 'story':showSceneStory(scene);break;
 }
}
function showSceneStory(scene){
 const content=dev.sceneStory(scene);
 const entries=dev.storyEntries(scene.star),idx=entries.findIndex(item=>item.id===scene.entry);
 const move=entry=>entry && `data-dev-entry="${esc(entry.id)}"`;
 const nav=storyNavigation(tripCopy,move(entries[idx-1]),move(entries[idx+1]),tripCopy('원고 미리보기','Story preview'),idx+1,entries.length);
 const d={id:scene.star,xp:content.topic?(Number(scene.entry)+1)*2:0,readStories:[]};
 let body;
 if(content.greeting)body=`<div class="star-greeting">${dustPortrait(d)}<p data-star-speech>“${esc(content.greeting)}”</p></div>`;
 else if(content.change)body=`${dustPortrait(d)}${storyParagraph(content.body,true,'story-body')}<aside class="afterword-change"><b>은하계에 남은 변화</b><p>${esc(content.change)}</p></aside>`;
 else body=growthReaderBody(d,content,Number(scene.entry),true);
 storyModal('scene',()=>showSceneStory(scene),content.title,body+`<div class="story-reader-footer">${content.topic?growthReaderNote(content):''}${nav}</div>`);
}
document.addEventListener('click',e=>{
 if(!previewEnabled)return;
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 if(b.hasAttribute('data-moa-play')&&gestureScenes[activeScene?.mode]){
  const action=b.closest('.dev-toolbar').querySelector('[data-moa-choice]').value;
  if(!$('#modal').classList.contains('hidden'))close();
  if(page!=='room')go('room');
  const now=performance.now();
  guides.rehearse(action,now,gestureScenes[activeScene.mode]);
  updateFairies(document,guides,now,!reduced.matches&&userPrefs.visualEffects);
 }
 else if(b.hasAttribute('data-dev-scenes'))openSceneMenu();
 else if(b.hasAttribute('data-dev-final'))openPracticeFinal();
 else if(b.hasAttribute('data-dev-library'))openPracticeLibrary();
 else if(b.hasAttribute('data-dev-restart'))startScene(activeScene);
 else if(b.hasAttribute('data-dev-compare')&&activeScene?.mode==='galaxy')startScene({...activeScene,view:activeScene.view==='before'?'after':'before'});
 else if(b.hasAttribute('data-dev-map')&&activeScene?.mode==='galaxy')openRooms();
 else if(b.dataset.devTouch)startScene({mode:'detail',star:b.dataset.devTouch,rank:1});
 else if(b.hasAttribute('data-dev-entry')&&activeScene?.mode==='story'){
  activeScene=dev.normalizeScene({...activeScene,entry:b.dataset.devEntry});
  save();updateDevHome();showActiveScene();
 }
});

function openPracticeFinal(){
 if(!previewEnabled)return;
 const label=tripCopy('마지막 관측 엽서 미리보기','Preview final observation postcards');
 storyModal('dev-final',openPracticeFinal,label,'<section class="final-letters dev-picker" translate="no"><div data-dev-controls></div><div data-dev-final-sheet></div></section>',()=>{
  const controls=$('[data-dev-controls]'),sheet=$('[data-dev-final-sheet]');
  let id=activeScene?.star || 'crumb',lang=userPrefs.language;
  function draw(){
   const english=lang==='en';
   controls.innerHTML=sceneField('practiceLetterStar',english?'Star':'별 선택',DUSTS.map(d=>({id:d.id,name:finalLetters[d.id][lang].name})),id)+
    sceneField('practiceLetterLang',english?'Reading language':'원고 언어',[{id:'ko',name:'한국어'},{id:'en',name:'English'}],lang);
   mountFinalPostcard(sheet,{star:getDust(id),art:dustArt,esc,language:lang});
  }
  controls.onchange=e=>{
   if(e.target.id==='practiceLetterStar')id=e.target.value;else lang=e.target.value;
   const focus=e.target.id;draw();document.getElementById(focus).focus({preventScroll:true});
  };
  draw();
 });
}
function openPracticeLibrary(){
 if(!previewEnabled)return;
 const title=tripCopy('별자리 원고와 엽서 미리보기','Constellation stories and postcards');
 storyModal('dev-library',openPracticeLibrary,title,`<div class="dev-picker">
 ${sceneField('practiceMonth',tripCopy('별자리','Constellation'),practiceStories,practiceStories[0].id)}
 <button class="button secondary full" id="practiceReadMonth">${tripCopy('별자리 원고 읽기','Read constellation story')}</button>
 <button class="button secondary full" id="practiceMonthCard">${tripCopy('완성 엽서 보기','Preview completed postcard')}</button>
 ${sceneField('practiceSender',tripCopy('보낸 별','Sender'),DUSTS,DUSTS[0].id)}
 ${sceneField('practiceRoute',tripCopy('탐험 장소','Destination'),QUESTS,QUESTS[0].id)}
 <button class="button secondary full" id="practiceRouteCard">${tripCopy('모험 엽서 보기','Preview expedition postcard')}</button></div>`,()=>{
  $('#practiceReadMonth').onclick=()=>readPracticeMonth(monthly.byId($('#practiceMonth').value),0);
  $('#practiceMonthCard').onclick=()=>{
   const story=monthly.byId($('#practiceMonth').value);
   storyModal('dev-month-card',null,story.name,monthly.postcard(story,tripCopy('미리보기','Preview'),''));
  };
  $('#practiceRouteCard').onclick=()=>{
   const draft=createState();draft.dusts[0].id=$('#practiceSender').value;
   const {postcard}=keepPostcard(draft,draft.dusts[0],$('#practiceRoute').value);
   storyModal('dev-trip-card',null,tripCopy('모험 엽서 미리보기','Expedition postcard preview'),postcardPaper(postcard));
  };
 });
}
function readPracticeMonth(s,index){
 if(!previewEnabled||!s?.episodes[index])return;
 const [title,body,note]=s.episodes[index];
 const nav=storyNavigation(tripCopy,index>0&&'data-prev-proof',index+1<s.episodes.length&&'data-next-proof',tripCopy('별자리 원고','Constellation preview'),index+1,s.episodes.length);
 storyModal('dev-month',()=>readPracticeMonth(s,index),title,storyParagraph(body,true,'story-body')+observationNote(note)+nav,()=>{
  const prev=$('[data-prev-proof]'),next=$('[data-next-proof]');
  if(prev)prev.onclick=()=>readPracticeMonth(s,index-1);
  if(next)next.onclick=()=>readPracticeMonth(s,index+1);
 });
}

function openLinkedStoryCalendar(){
 if(location.hash==="#monthly-stories") openTrips("sky");
}
window.addEventListener("hashchange", openLinkedStoryCalendar);
if(previewEnabled){
 document.title='DEV · '+document.title;
 const tools=document.createElement('div');tools.id='devHomeTools';
 $('#main').before(tools);updateDevHome();
}
if(practiceAllowed&&location.hash==='#dev-mode'){
 history.replaceState(null,'',location.pathname+location.search);
 settings();
 openSceneMenu();
}else if(previewEnabled){
 if(activeScene && location.hash==='#scene')showActiveScene();else openSceneMenu();
}else {openLinkedStoryCalendar();maybeShowReturnBook();}
requestAnimationFrame(()=>document.documentElement.classList.remove("booting"));
