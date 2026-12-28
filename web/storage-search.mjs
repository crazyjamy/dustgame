const fold=value=>String(value??'').normalize('NFKC').trim().toLowerCase();

export function matchesStoredStar(query,star,name,localized){
 const text=fold(query);
 if(!text)return true;
 const number=text.match(/^#?\s*(\d+)$/);
 if(number&&Number(number[1])===star.uid)return true;
 if(number)return !text.startsWith('#')&&fold(star.nickname)===text;
 return [name,localized,star.nickname].some(label=>fold(label).includes(text));
}

export function storageSearchField(count,t,icon){
 if(count<5)return '';
 const label=t('보관한 별 찾기','Find a stored star');
 return `<div class="stored-search" role="search" aria-label="${label}">
  <input type="search" id="storedSearch" autocomplete="off" enterkeyhint="search" aria-label="${label}" placeholder="${t('이름, 별명, 번호로 찾기','Name, nickname or #')}" aria-controls="storedList">
  <button class="text-button" type="button" aria-label="${t('검색어 지우기','Clear search')}" hidden>${icon('close')}</button>
 </div><p class="stored-result" role="status" aria-atomic="true"></p>`;
}

// Keep the original cards and their actions. The bookmark belongs to this view only.
export function bindStorageSearch(main,stars,getDust,display,t,previous){
 const input=main.querySelector('#storedSearch');
 if(!input)return null;
 const clear=input.nextElementSibling, status=input.parentElement.nextElementSibling;
 const list=main.querySelector('.storage-row-group');
 list.id='storedList';
 const rows=Array.from(list.children,row=>{
  const star=stars.find(d=>d.uid===Number(row.querySelector('[data-detail-uid]').dataset.detailUid));
  const name=getDust(star.id).name;
  return {row,star,name,localized:display(name)};
 });
 const view=previous??{query:'',top:0};
 function filter(initial=false){
  const active=!!input.value.trim(),wasActive=!!view.query.trim();
  if(active&&!wasActive)view.top=window.scrollY;
  view.query=input.value;
  clear.hidden=!input.value;
  let count=0;
  for(const {row,star,name,localized} of rows){
   row.hidden=!matchesStoredStar(view.query,star,name,localized);
   if(!row.hidden)count++;
  }
  list.hidden=!count;
  status.textContent=!active?'':count?t(`검색 결과 ${count}마리`,`${count} ${count===1?'match':'matches'}`):t('찾는 별이 없어요.','No matching stars.');
  if(initial)return;
  if(active){
   const bar=input.parentElement.getBoundingClientRect();
   const gap=status.getBoundingClientRect().top-bar.bottom;
   if(gap<0)window.scrollBy({top:gap,behavior:'instant'});
  }
  if(!active&&wasActive)window.scrollTo({top:view.top,behavior:'instant'});
 }
 input.value=view.query;
 input.oninput=()=>filter();
 input.onkeydown=e=>{
  if(e.isComposing)return;
  if(e.key==='Escape'&&input.value){e.preventDefault();clear.click();}
  if(e.key==='Enter')input.blur();
 };
 clear.onclick=()=>{input.value='';input.focus({preventScroll:true});filter();};
 if(view.query)filter(true);
 return view;
}
