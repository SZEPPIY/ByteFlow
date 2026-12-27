const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const svg={
 home:"M4 3h5a1 1 0 0 1 1 1v6H3V4a1 1 0 0 1 1-1ZM14 3h6a1 1 0 0 1 1 1v6h-7ZM3 14h7v7H4a1 1 0 0 1-1-1ZM14 14h7v6a1 1 0 0 1-1 1h-6Z",
 clean:"M10 3Q11 11 19 12Q11 13 10 21Q9 13 1.5 12Q9 11 10 3ZM19 2v6m-3-3h6m-3 12v5m-2.5-2.5h5",
 drive:"M3 13 5 5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 8M4 12h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2ZM6 16h.1m3.9 0h.1",
 deep:"M10.5 3A9 9 0 1 0 21 13.5H10.5V3ZM14 2v8h8a9 9 0 0 0-8-8Z",
 large:"M13 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v3M19 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-1 3 4 3",
 history:"M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2",
 settings:"M10 2h4l.6 2.4 2 .9 2.1-1.1 2.9 3-1.1 2.1.8 2L23 12v2l-2.1.8-.9 2 1 2-2.9 2.6-2.1-1.1-2 .7-.5 1h-3l-.7-1.9-2.2-.8-2 1-2.7-2.7 1-2.1-.8-2L1 13v-3l2.2-.6.9-2-1-2L6 3l2 .9 1.6-.6ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
 refresh:"M21 4v6h-6M3 20v-6h6m12-4a9 9 0 0 0-17-2m-1 6a9 9 0 0 0 17 2",
 right:"m9 6 6 6-6 6",down:"m6 9 6 6 6-6",arrow:"M4 12h16m-6-6 6 6-6 6",
 ok:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 12l3 3 5-6",close:"m6 6 12 12M6 18 18 6",
 graphics:"M7 6h10q3 0 4 5l1 6q0 5-4 2l-3-3H9l-3 3q-4 3-4-2l1-6q1-5 4-5Zm0 4v4m-2-2h4m6-1h.2M18 13h.2",
 temp:"M5 8v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M3 5h18M9 5V3h6v2M10 10v7m4-7v7",
 browser:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
 apps:"M4 3h5v6H3V4a1 1 0 0 1 1-1Zm11 0h5a1 1 0 0 1 1 1v5h-6ZM3 15h6v6H4a1 1 0 0 1-1-1Zm12 0h6v5a1 1 0 0 1-1 1h-5Z",
 dev:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",up:"M12 20V4m-6 6 6-6 6 6",
 folder:"M3 6a2 2 0 0 1 2-2h5l2.5 3H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6ZM3 10h18",
 out:"M14 3h7v7m-1-6-10 10M9 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5",
 file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h6",
 info:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.3",
 scan:"M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M3 12h18"
};
const icon=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${svg[k]}"/></svg>`;
const tile=k=>`<span class="tile ${k}">${icon(k,22)}</span>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(x,n=0)=>x.toLocaleString('hu-HU',{minimumFractionDigits:n,maximumFractionDigits:n}).replace(/^(\d)(\d{3})(?=,|$)/,'$1 $2');
function size(x,big=false){let i=0;while(x>=1024&&i<5){x/=1024;i++}return fmt(x,i?2:0)+(big?' <span>':' ')+['B','KB','MB','GB','TB','PB'][i]+(big?'</span>':'')}
const sum=(list,k='Size')=>list.reduce((s,x)=>s+x[k],0);
const names={home:'Áttekintés',clean:'Gyors tisztítás',deep:'Tárhelyelemző',large:'Nagy fájlok',history:'Előzmények',settings:'Beállítások'};
const kinds={graphics:['Grafikus gyorsítótár','Az első játékindításkor a shaderek újraépülhetnek.'],browser:['Böngészők gyorsítótára','Csak az alapértelmezett profil webes gyorsítótára. A jelszavak és a sütik megmaradnak.'],temp:['Ideiglenes fájlok','Csak a Temp mappában lévő .tmp fájlok. Zárd be a futó programokat és telepítőket.'],apps:['Alkalmazások gyorsítótára','A helyi gyorsítótár szükség esetén újraépül.'],dev:['Fejlesztői gyorsítótár','A csomagok újratelepítése ismételt letöltést igényelhet.']};
let v,tab='home',chosen=new Set(),expanded=new Set(),busy=false,toastTimer,query='',order='size',pageNo=0;
const modal=$('dialog'),root=$('#app');
const nav=k=>`<button data-go="${k}" title="${names[k]}" aria-label="${names[k]}">${icon(k)}<span>${names[k]}</span></button>`;
$('nav').innerHTML=Object.keys(names).slice(0,5).map(nav).join('');
$('#prefs').innerHTML=nav('settings');
$('footer').innerHTML=`<span><i class="dot"></i>${demo?'Demó mód':'Helyi mód'}</span><small>v1.0.0</small>`;
let sources=()=>v.Sources||[];
function groups(all=false){
 return Object.keys(kinds).map(k=>{
  let rows=sources().map((x,i)=>({...x,i})).filter(x=>x.Kind===k);
  return {k,rows,Size:sum(rows),Count:sum(rows,'Count')}
 }).filter(g=>all||g.rows.length).sort((a,b)=>b.Size-a.Size)
}
const selected=()=>sources().filter((_,i)=>chosen.has(i));
const active=()=>v.Disks.find(d=>d.Root===v.Root);
const btn=(a,t,ic='',cls='btn')=>`<button class="${cls}" data-act="${a}">${ic?icon(ic,18):''}${t}</button>`;
const ib=(a,t,ic)=>`<button class="iconbtn" data-act="${a}" title="${t}" aria-label="${t}">${icon(ic,18)}</button>`;
const empty=(ic,t,msg,action='')=>`<div class="empty">${tile(ic)}<h2>${t}</h2><p>${msg}</p>${action}</div>`;
function header(){
 let deep=['deep','large'].includes(tab),quick=['home','clean'].includes(tab);
 let sub=quick?(v.When?`${icon('ok',16)}Elemzés kész <i></i> ${esc(v.When.slice(-5))}`:'Még nem történt elemzés'):{deep:'Mappák mérete a kiválasztott helyen',large:'A 200 legnagyobb fájl a vizsgált mappában és almappáiban',history:'Az utolsó 50 tisztítás ezen a gépen',settings:'A vizsgálat és a megjelenés beállításai'}[tab];
 return `<header><div><h1>${names[tab]}</h1><div class="status">${sub}</div></div>${deep||quick?`<div class="actions"><label class="select">${icon('drive',18)}Helyi lemez (${esc(v.Root.slice(0,2))}) ${icon('down',15)}<select id="drive" aria-label="Meghajtó">${v.Disks.map((d,i)=>`<option value="${i}" ${d.Root===v.Root?'selected':''}>Helyi lemez (${esc(d.Root.slice(0,2))})</option>`).join('')}</select></label>${btn(deep?'rescan':'quick','Új elemzés','refresh')}</div>`:''}</header>`
}
function disk(){
 let d=active();if(!d)return empty('info','A meghajtó nem érhető el','Válassz másik meghajtót.');
 let p=(1-d.Free/d.Total)*100,used=d.Total-d.Free;
 return `<div class="heading"><h2>Tárhelyhasználat</h2>${ib('deep','Tárhelyelemző','out')}</div>
 <div class="disk"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="arc" x1="0" x2="1" y1=".1" y2=".8"><stop stop-color="#aa71ff"/><stop offset=".46" stop-color="#605dff"/><stop offset="1" stop-color="#39b3ff"/></linearGradient></defs>
 <circle cx="100" cy="100" r="89" fill="none" stroke="#2b3042" stroke-width="15"/>
 <circle cx="100" cy="100" r="89" stroke="url(#arc)" fill="none" stroke-linecap="round" stroke-width="15" pathLength="100" stroke-dasharray="${Math.max(.01,p-2.6)} 100" transform="rotate(-85.2 100 100)" opacity="${p>0?1:0}"/>
 <circle cx="100" cy="100" r="73" fill="none" stroke="#41475e" stroke-width="4" pathLength="100" stroke-dasharray=".22 1.78"/></svg><div><strong>${fmt(p,1)}%</strong><small>Foglalt</small></div></div>
 <div class="legends">${[['Foglalt',used],['Szabad',d.Free],['Teljes kapacitás',d.Total]].map(([k,x],i)=>`<div class="legend"><span>${i<2?'<i></i>':''}${k}</span><b>${size(x)}</b></div>`).join('')}</div>`
}
function home(){
 let list=groups(),s=sources(),found=!!list.length;
 return `<div class="hero"><div class="eyebrow">${icon('clean',21)} Becsült felszabadítható hely</div>
 <div class="number">${v.When?size(sum(s),true):'—'}</div>
 <p>${found?fmt(sum(s,'Count'))+' fájl · '+list.length+' kategória':v.When?'Nincs törlésre javasolt fájl':'Indíts gyors elemzést a méréshez'}</p>
 ${found?`<button class="primary" data-go="clean">Tisztítás áttekintése ${icon('arrow',18)}</button>`:btn('quick','Gyors elemzés','scan','primary')}</div>
 <div class="cards"><section class="panel">${disk()}</section>
 <section class="panel"><div class="heading"><h2>Tisztítási javaslatok</h2>${found?`<button class="link" data-go="clean">Összes ${icon('right',15)}</button>`:''}</div>
 ${found?`<div class="cats" style="grid-template-rows:repeat(5,minmax(56px,1fr))">${groups(true).map(g=>`<button class="row" data-group="${g.k}" ${g.Count?"":"disabled"}>${tile(g.k)}<span class="fill"><span class="name">${kinds[g.k][0]}</span><small>${g.Count?fmt(g.Count)+" fájl":"Nincs javasolt fájl"}</small></span><strong>${g.Count?size(g.Size):"—"}</strong>${icon('right',17)}</button>`).join('')}</div>`:empty('scan',v.When?'Nincs találat':'Elemzésre vár',v.When?'Ezen a meghajtón nincs a szűrőnek megfelelő gyorsítótár. A nagy fájlokat külön is megkeresheted.':'A gyors elemzés az ismert gyorsítótárakat ellenőrzi.',btn('deep','Tárhelyelemző','deep'))}</section></div>`
}
function review(){
 if(!sources().length)return `<section class="panel">${empty('clean',v.When?'Nincs javasolt fájl':'Kezdj egy gyors elemzéssel','Az elemzés csak az ismert helyeken keres. A törléshez külön megerősítés szükséges.',btn('quick','Gyors elemzés','scan','primary'))}</section>`
 return `<div class="spread toolbar"><p class="sub">Legalább ${v.Settings.Days} napja nem módosított fájlok. Nyisd le a kategóriát, majd a fájlok számára kattintva nézd át a listát.</p>${btn('all',chosen.size===sources().length?'Kijelölés törlése':'Összes kijelölése','','link')}</div><div class="panel listing">${groups().map(({k,rows,Count,Size})=>`<section><div class="group"><input type="checkbox" aria-label="${kinds[k][0]}" data-kind="${k}" ${rows.every(x=>chosen.has(x.i))?'checked':''}>
 <button class="fill" data-expand="${k}" aria-expanded="${expanded.has(k)}">${tile(k)}<span class="fill"><h3>${kinds[k][0]}</h3><small>${fmt(Count)} fájl · ${rows.length} forrás</small></span><strong>${size(Size)}</strong>${icon(expanded.has(k)?'down':'right',18)}</button></div>
 ${expanded.has(k)?`<div class="paths"><p class="note">${kinds[k][1]}</p>${rows.map(x=>`<div class="row"><label><input type="checkbox" data-id="${x.i}" ${chosen.has(x.i)?'checked':''}><span>${esc(x.Name)}<small class="clip" style="white-space:normal">${esc(x.Path)}</small></span></label><b>${size(x.Size)}</b>${btn('preview:'+x.i+':0',fmt(x.Count)+' fájl','','link')}</div>`).join('')}</div>`:''}</section>`).join('')}</div>
 <div class="bar spread"><div><small>${fmt(sum(selected(),'Count'))} fájl kijelölve</small><br><b>${size(sum(selected()))}</b></div><button class="primary" data-act="confirm" ${chosen.size?'':'disabled'}>${icon('clean',18)}Kijelölés átnézése</button></div>`
}
const advice={system:['Védett rendszerterület','red'],update:['Windows-frissítés · Gépház','yellow'],dev:['Fejlesztői adatok','blue'],game:['Játékadatok · átnézendő','yellow'],shader:['Grafikus gyorsítótár','blue'],review:['Átnézendő','yellow']};
function badge(item){
 let state=advice[item.Level];
 return state?`<span class="tag ${state[1]}">${state[0]}</span>`:''
}
function crumb(d){
 return d.Crumbs?d.Crumbs.map((x,i)=>i===d.Crumbs.length-1?esc(x):`<button class="link" data-act="crumb:${i}">${esc(x)}</button> ${icon('right',13)}`).join(""):esc(d.Path)
}
function delta(r){
 return typeof r.Delta==='number'?'Szabad hely változása  '+(r.Delta<0?'−':'+')+size(Math.abs(r.Delta)):''
}
function explorer(){
 let d=v.Deep;
 if(!d)return `<section class="panel">${empty(tab,tab==='deep'?'Mi foglalja a helyet?':'Nagy fájlok keresése',`A vizsgálat bejárja a ${esc(v.Root.slice(0,2))} meghajtót. A mappák méretét és a legalább ${v.Settings.Min} MB-os fájlokat mutatja. Ez több percig tarthat.`,btn('scan','Elemzés indítása','scan','primary'))}</section>`;
 let files=tab==='large';
 return `<div class="panel"><div class="flex">${d.Path!==v.Root?ib('parent','Egy szinttel feljebb','up'):tile('drive')}<div class="fill"><h3 class="data crumbs">${crumb(d)}</h3><small>${fmt(d.Count)} fájl · ${size(d.Size)} · ${fmt(d.Skipped)} kihagyva</small></div>${ib('open:here:0','Megnyitás a Fájlkezelőben','out')}</div></div>
 <div class="spread toolbar"><input type="search" id="query" placeholder="Keresés a találatokban" aria-label="Keresés" value="${esc(query)}"><select id="sort" aria-label="Rendezés"><option value="size">Méret szerint</option><option value="name" ${order==='name'?'selected':''}>Név szerint</option></select>
 <button class="link" data-go="${files?'deep':'large'}">${files?'Mappák':'Nagy fájlok'} ${icon('arrow',16)}</button></div>
 <div class="panel"><div class="sub">${files?'Legalább '+v.Settings.Min+' MB · A fájlokat a Fájlkezelőben tudod átnézni.':'Kattints egy mappára a tartalmának megtekintéséhez.'}</div><div id="results"></div></div>`
}
function results(){
 if(!$('#results'))return;
 let d=v.Deep,files=tab==='large',list=(files?d.Files:d.Dirs)||[];
 let rows=list.map((x,i)=>({...x,i,name:x.Path.split('\\').pop()})).filter(x=>x.Path.toLowerCase().includes(query.toLowerCase()));
 if(order==='name')rows.sort((a,b)=>a.name.localeCompare(b.name,'hu'));
 let off=pageNo*30;
 $('#results').innerHTML=`<div class="result">${rows.slice(off,off+30).map(x=>`<div class="row">${tile(files?'file':'folder')}<button class="fill" style="text-align:left;display:block" data-act="${files?'open:file:':'dir:'}${x.i}" title="${esc(x.Path)}"><span class="name clip">${esc(x.name)}</span>${badge(x)}${files?`<small class="clip">${esc(x.Date)} · ${esc(x.Path)}</small>`:`<span class="mini"><i style="width:${100*x.Size/(d.Size||1)}%"></i></span>`}</button><strong>${size(x.Size)}</strong>${ib('open:'+(files?'file:':'dir:')+x.i,'Megnyitás a Fájlkezelőben','out')}</div>`).join('')||empty(tab,'Nincs találat',files?'Próbálj kisebb mérethatárt a Beállításokban.':'Nincs a keresésnek megfelelő almappa.')}</div>${paging(pageNo,rows.length,30,'page:')}`
}
function paging(n,len,step,a){
 if(len<=step)return '';
 return `<div class="spread page"><button class="btn" data-act="${a}${n-1}" ${n?'':'disabled'}>Előző</button><small>${n+1} / ${Math.ceil(len/step)}</small><button class="btn" data-act="${a}${n+1}" ${(n+1)*step>=len?'disabled':''}>Következő</button></div>`
}
function historyView(){
 return `<section class="panel">${(v.History||[]).map(r=>`<div class="row">${tile('clean')}<div class="fill"><h3>${esc(r.Date)} · ${esc(r.Drive)}</h3><small>${fmt(r.Count)} törölt fájl · ${fmt(r.Failed)} kihagyva<br>${delta(r)}</small></div><strong>${size(r.Size)}</strong></div>`).join('')||empty('history','Még nincs tisztítás','Az első tisztítás után itt látod a törölt fájlok számát és összméretét.')}</section>`
}
function settings(){
 const option=(id,t,msg,choices)=>`<label class="row"><span class="fill"><h3>${t}</h3><small>${msg}</small></span><select id="${id}">${choices.map(x=>`<option value="${x}" ${v.Settings[id]===x?'selected':''}>${x} ${id==='Days'?'nap':'MB'}</option>`).join('')}</select></label>`;
 return `<section class="panel options">${option('Days','Fájlok minimális kora','A gyors tisztítás ennél frissebb fájlokat nem ajánl fel.',[7,14,30])}${option('Min','Nagy fájlok mérethatára','A részletes elemzés alsó mérethatára.',[20,100,500,1024])}
 <label class="row"><span class="fill"><h3>Kevesebb animáció</h3><small>A felületi átmenetek kikapcsolása.</small></span><input id="Still" type="checkbox" ${v.Settings.Still?'checked':''}></label>
 <div class="row"><p class="sub fill">A szűrők módosítása után futtasd újra az érintett elemzést.</p>${btn('save','Mentés','','primary')}</div></section>
 <section class="panel"><h2>ByteFlow 1.0</h2><p class="note">${demo?'A demó mintaadatokat használ. A módosítások csak az oldal újratöltéséig élnek.':'A vizsgálat helyben fut. A beállítások és a tisztítási összesítések a saját felhasználói mappádba kerülnek. A napló nem tárol fájlneveket.'}</p>
 <p class="sub">A program 1024-es váltószámot használ. A fájlméretek összege eltérhet a ténylegesen felszabaduló helytől. A részletes nézet kihagyja az átirányításokat, az offline fájlokat és egyes védett helyeket.</p></section>`
}
function render(){
 document.body.classList.toggle('still',v.Settings.Still);
 $$('aside button').forEach(el=>{el.classList.toggle('current',el.dataset.go===tab);if(el.dataset.go===tab)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 root.innerHTML=header()+({home,clean:review,history:historyView,settings,deep:explorer,large:explorer}[tab])()+((tab==='home'||tab==='clean')&&v.Missed?`<div class="note">${fmt(v.Missed)} elem kimaradt az ellenőrzésből.</div>`:'');
 if(tab==='clean')groups().forEach(g=>{const el=$('[data-kind="'+g.k+'"]');if(el)el.indeterminate=!el.checked&&g.rows.some(x=>chosen.has(x.i))});
 results()
}
function go(k){tab=k;pageNo=0;query='';render();scrollTo(0,0)}
function toast(t){clearTimeout(toastTimer);$('#toast').textContent=t;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4100)}
function show(title,content,actions='',wide=false,lock=false){
 modal.className=wide?'wide':'';
 modal.innerHTML=`<div class="heading"><h2>${title}</h2>${lock?'':ib('dismiss','Bezárás','close')}</div>${content}${actions?'<div class="actions">'+actions+'</div>':''}`;
 if(!modal.open)modal.showModal()
}
modal.addEventListener('cancel',e=>{if(busy){e.preventDefault();stop()}});
function confirmClean(){
 if(!chosen.size)return;
 let s=selected();
 show(demo?'Tisztítás szimulálása':'Végleges törlés',`<p>${fmt(sum(s,'Count'))} fájl · <b>${size(sum(s))}</b></p><div class="scroll">${s.map(x=>`<div class="row"><div class="fill data">${esc(x.Name)}<br><small>${esc(x.Path)}</small></div><b>${size(x.Size)}</b></div>`).join('')}</div><p class="alert">${demo?'Ez a demó nem fér hozzá a fájljaidhoz.':'A fájlok nem kerülnek a Lomtárba. A törlés nem vonható vissza. Zárd be az érintett programokat.'}</p>`,btn('dismiss','Mégse')+btn('erase',demo?'Szimulálás':'Végleges törlés','temp','danger'))
}
const delay=t=>new Promise(r=>setTimeout(r,t));
const api=(Action,opts={})=>(demo?mock:window.studioRPC)(key,{Action,Revision:v?.Revision||0,...opts});
let task='';
async function stop(){if(task&&task!=='clean'){let el=$('[data-act="stop"]');if(el){el.disabled=true;el.textContent='Leállítás…'}await api('stop')}}
async function run(action,opts={}){
 if(busy)return;
 busy=true;
 try{
  let res=await api(action,opts);
  if(res.Busy){
   task=res.Busy;
   show({clean:'Tisztítás folyamatban',quick:'Gyors elemzés',deep:'Tárhely elemzése'}[task],'<div class="loading"></div><p id="count"></p>',task==='clean'?'':btn('stop','Leállítás'),false,true);
   while(res.Busy){
    $('#count').textContent=fmt(res.Progress)+' fájl feldolgozva';
    await delay(240);res=await api('status')
   }
  }
  modal.close();let prev=v;v=res.Data;
  if(!v)throw Error('Nem érkezett eredmény.');
  if(['quick','clean','settings'].includes(action)){chosen.clear();expanded.clear()}
  if(action==='deep'||v.Root!==prev?.Root){pageNo=0;query='';scrollTo(0,0)}
  render();
  if(action==='quick'&&tab==='home'&&v.When&&!v.Settings.Still&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const el=$('.number'),total=sum(sources()),started=performance.now();
   if(total&&el){
    const tick=t=>{if(!el.isConnected)return;let p=Math.min(1,(t-started)/450);el.innerHTML=size(total*(1-(1-p)**3),true);if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick)
   }
  }
  if(v.Notice)toast(v.Notice);else if(action==='settings')toast('Beállítások mentve.');
  if(action==='clean'&&v.Last){
   let r=v.Last;
   show(demo?'Szimuláció kész':'Tisztítás befejezve',`<p>${fmt(r.Count)} törölt fájl · ${size(r.Size)}<br>${fmt(r.Failed)} fájl kimaradt.<br>${delta(r)}</p><p class="sub">${r.Failed?'A használatban lévő, már módosult vagy nem elérhető fájlokat kihagytuk. ':''}A folytatáshoz frissítsd az elemzést.</p>`,btn('dismiss','Bezárás')+btn('quick','Új elemzés','refresh','primary'))
  }
 }catch(e){modal.close();show('Nem sikerült a művelet',`<p>${esc(e.message||e)}</p>`,btn('dismiss','Bezárás'))}
 finally{busy=false;task=''}
}
async function preview(i,n){
 let s=sources()[i],items=await api('preview',{Index:i,Page:n});
 show(esc(s.Name),`<p>${fmt(s.Count)} fájl · ${size(s.Size)}</p><div class="scroll">${items.map(x=>`<div class="row"><div class="data fill">${esc(x.Path)}<br><small>${esc(x.Date)}</small></div><b>${size(x.Size)}</b></div>`).join('')}</div>${paging(n,s.Count,50,'preview:'+i+':')}`,'',true)
}
document.addEventListener('click',async e=>{
 let el=e.target.closest('button');if(!el||el.disabled)return;
 let {act,group,go:dest,expand}=el.dataset;
 if(act==='stop')return stop();
 if(busy)return;
 if(dest)return go(dest);
 if(group){expanded=new Set([group]);go('clean');$('[data-expand="'+group+'"]')?.scrollIntoView({block:'center'});return}
 if(expand){expanded.has(expand)?expanded.delete(expand):expanded.add(expand);return render()}
 if(!act)return;
 let [a,b,c]=act.split(':');
 try{switch(a){
 case 'dismiss':modal.close();break;
 case 'quick':await run('quick',{Root:v.Root});break;
 case 'deep':go('deep');break;
 case 'rescan':case 'scan':case 'parent':case 'dir':case 'crumb':await run('deep',{List:a==='rescan'?(v.Deep?'here':''):a==='scan'?'':a,Index:Number(b||0)});break;
 case 'open':await api('open',{List:b,Index:Number(c)});break;
 case 'all':chosen=chosen.size===sources().length?new Set():new Set(sources().map((x,i)=>i));render();break;
 case 'preview':await preview(+b,+c);break;
 case 'confirm':confirmClean();break;
 case 'erase':if(modal.open&&chosen.size)await run('clean',{Pick:[...chosen],Confirmed:true});break;
 case 'save':await run('settings',{Settings:{Days:+$('#Days').value,Min:+$('#Min').value,Still:$('#Still').checked}});break;
 case 'page':pageNo=+b;results();scrollTo(0,0);break
 }}catch(err){toast(String(err))}
});
document.addEventListener('change',e=>{
 let el=e.target;if(busy)return;
 if(el.id==='drive')return run('quick',{Root:v.Disks[+el.value].Root});
 if(el.id==='sort'){order=el.value;pageNo=0;return results()}
 if(el.dataset.id!=null||el.dataset.kind){
  sources().forEach((x,i)=>{if(x.Kind===el.dataset.kind||i===Number(el.dataset.id))el.checked?chosen.add(i):chosen.delete(i)});
  let sel=el.dataset.kind?'[data-kind="'+el.dataset.kind+'"]':'[data-id="'+el.dataset.id+'"]';render();$(sel)?.focus({preventScroll:true})
 }
});
document.addEventListener('input',e=>{if(e.target.id==='query'){query=e.target.value;pageNo=0;results()}});
for(let type of ['dragover','drop'])window.addEventListener(type,e=>e.preventDefault());
window.addEventListener('keydown',e=>{if(e.key==='F5'||(e.ctrlKey&&['r','p','o','s'].includes(e.key.toLowerCase())))e.preventDefault()});
(async()=>{
 if(!demo){
  for(let i=0;i<60&&!window.studioRPC;i++)await delay(50);
  if(!window.studioRPC){show('Kapcsolódási hiba','Az alkalmazás nem érte el a helyi elemzőt. Indítsd újra a programot.');return}
 }
 await run('status');if(v&&!v.When)await run('quick',{Root:v.Root})
})();
