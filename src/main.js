import {Engine} from './core/engine.js'; import {CATALOG,MODES,active,weighted} from './core/catalog.js';
import {S,save,today,stat,earn,track,mode,mission,MISSIONS} from './core/store.js'; import {AdBridge} from './core/ads.js';
import {theme} from './core/draw.js'; import {MEDALS,rank,card} from './core/meta.js';
const $=s=>document.querySelector(s),ui=$('#ui'),quit=$('#quit'),nav=$('#nav'),title=$('#title');
const engine=new Engine($('#cv'),over);
function screen(html,acts){
  ui.hidden=false;ui.innerHTML=html;
  ui.querySelectorAll('[data-a]').forEach(b=>{let busy=false;b.onclick=async()=>{if(busy)return;busy=true;await acts[b.dataset.a]();busy=false}});
}
const btn=(a,t,p)=>`<button data-a="${a}"${p?' class="p"':''}>${t}</button>`;
function seeded(s){return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
const on=id=>MODES[id].enabled;
const total=k=>CATALOG.reduce((a,m)=>a+stat(m.id)[k],0);
const api={screen,btn,home:()=>go('racha'),play:c=>begin('challenge',c)};
const lazy={stories:()=>import('./modes/stories.js'),challenge:()=>import('./modes/social.js'),utils:()=>import('./modes/utils.js')};
const openMode=async id=>{if(on(id))(await lazy[id]()).open(api)};
// --- Shell de la Súper App: solo navegación. El juego sigue en core/engine.js sobre el canvas. ---
const ICON={racha:'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',daily:'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',stories:'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z',challenge:'M9 4 7 20M17 4l-2 16M4 9h16M3 15h16',utils:'M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01',more:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6'};
const TABS=[['racha','Racha','Racha'],['daily','Diario','Reto del día'],['stories','Historias','Historias'],['challenge','Retos','Retos por código'],['utils','Útiles','Utilidades'],['more','Ajustes','Métricas y ajustes']];
const shown=id=>id==='more'||id==='racha'||on(id);
let tab='racha';
// view: 'tabs' muestra la barra inferior; 'run' la oculta (partida, resultados y tarjeta).
function view(v){document.body.dataset.view=v}
function paintNav(){
  nav.innerHTML=TABS.filter(t=>shown(t[0])).map(([id,short,long])=>`<button data-t="${id}" aria-label="${long}"${id===tab?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[id]}"/></svg><span>${short}</span></button>`).join('');
  nav.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>go(b.dataset.t));
  title.textContent=TABS.find(t=>t[0]===tab)[2];
}
const PAGES={racha:menu,daily:dailyHome,more,stories:()=>openMode('stories'),challenge:()=>openMode('challenge'),utils:()=>openMode('utils')};
function go(id){
  if(!shown(id))id='racha';
  engine.stopLoop();quit.hidden=true;theme(S.neon);api.watching=false;
  tab=id;view('tabs');paintNav();PAGES[id]();
}
function menu(){
  if(tab!=='racha'||document.body.dataset.view!=='tabs')return go('racha');
  const acts={racha:()=>begin('racha'),medals,missions,
    pack:async()=>{if(!S.neon&&await AdBridge.rewarded('reward_pack','theme')){S.neon=true;save();menu()}},
    buy:()=>{if(!S.neon&&S.coins>=100){S.coins-=100;S.neon=true;save();menu()}}};
  screen(`<h1>Racha</h1><p>${S.coins} fichas, ${S.xp} XP, ${S.days.n} días seguidos<br>Récord: ${S.best}</p>${on('racha')?btn('racha','Jugar racha',1):''}${btn('missions','Misiones')}${btn('medals','Medallas')}${S.neon?'':btn('pack','Tema neón con anuncio')+(S.coins>=100?btn('buy','Tema neón por 100 fichas'):'')}`,acts);
}
function dailyHome(){
  const mine=S.daily[today()];
  screen(`<h2>Reto del día</h2><p>5 retos, los mismos para todos hoy.</p>${mine==null?'':`<p>Tu marca de hoy: <b>${mine}</b></p>`}${btn('daily',mine==null?'Jugar reto del día':'Jugar otra vez',1)}`,{daily:()=>begin('daily')});
}
function more(){screen(`<h2>Métricas y ajustes</h2>${btn('stats','Métricas',1)}${btn('cfg','Ajustes')}`,{stats,cfg})}
function missions(){screen(`<h2>Misiones</h2>${MISSIONS.map(m=>`<p>${m[0]==='d'?'Hoy':'Semana'}: ${m[3]} (${mission(m).n}/${m[2]}, ${m[4]} fichas)</p>`).join('')}${btn('back','Volver',1)}`,{back:menu})}
let base;
function begin(kind,ch){
  if(!on(kind))return go('racha');
  if(kind!=='challenge'&&!active().length){tab='more';view('tabs');paintNav();return cfg()}
  const daily=kind==='daily',dayRand=daily?seeded(+today().replaceAll('-','')):Math.random;
  const run={kind,daily,rand:dayRand,n:0,score:0,streak:0,top:0,paid:0,lives:3};
  let prev,set;
  if(ch){
    Object.assign(run,{code:ch.code,ch});
    // El motor termina cuando lives llega a 0: aquí depende solo de cuántos juegos quedan.
    Object.defineProperty(run,'lives',{get:()=>run.n>=ch.games.length?0:1.5,set(){}});
  }
  if(daily){const all=active().map(m=>[dayRand(),m]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);set=Array.from({length:5},(_,i)=>all[i%all.length])}
  run.pick=()=>{
    if(ch){run.rand=seeded(parseInt(ch.seed,36)*31+run.n*7919);return ch.games[run.n]}
    if(set)return set[run.n];const l=active(),o=l.filter(m=>m!==prev);return prev=weighted(o.length?o:l,dayRand)};
  mode(kind,'open');base={p:total('played'),w:total('wins')};
  view('run');ui.hidden=true;quit.hidden=false;theme(S.neon);engine.start(run);
}
function over(run){
  quit.hidden=true;
  if(run.daily)S.daily[today()]??=run.score;else if(!run.code)S.best=Math.max(S.best,run.score);
  const wins=total('wins')-base.w,rounds=total('played')-base.p;base={p:total('played'),w:total('wins')};
  earn(wins*2,wins*10);track('round',rounds);track('win',wins);S.topStreak=Math.max(S.topStreak,run.top);
  if(!run.done){run.done=true;mode(run.kind,'done');if(run.code)track('challenge')}
  for(const [n,name] of MEDALS)if(run.top>=n)S.medals[name]=true;
  save();results(run);
}
function results(run){
  const solo=run.kind==='racha',revive=solo&&!run.revived,dbl=solo&&!run.doubled&&run.score>0;
  const reto=run.code?`<p>${run.ch.target?(run.score>run.ch.target?'Superaste':'No superaste')+` la marca de ${run.ch.target}.<br>`:''}Envía este código:<br><b style="user-select:all">${run.code}-${run.score}</b>${location.hostname==='localhost'?'':`<br><small style="user-select:all">${location.origin}${location.pathname}?reto=${run.code}-${run.score}</small>`}</p>`:'';
  const leave=async next=>{await AdBridge.between();next()};
  screen(`<h1>${run.score}</h1><p>Rango ${rank(run.top)}, mejor racha ${run.top}</p>${reto}${revive?btn('revive','Ver anuncio y seguir',1):''}${dbl?btn('dbl','Ver anuncio: puntos x2'):''}${btn('share','Tarjeta para compartir')}${btn('again','Reintentar',!revive)}${btn('home','Menú')}`,{
    revive:async()=>{if(await AdBridge.rewarded('reward_revive')){run.revived=true;run.lives=1;ui.hidden=true;quit.hidden=false;engine.start(run)}},
    dbl:async()=>{if(await AdBridge.rewarded('reward_double')){run.doubled=true;run.score*=2;S.best=Math.max(S.best,run.score);save();results(run)}},
    share:()=>share(run),again:()=>leave(()=>begin(run.kind,run.ch)),home:()=>leave(()=>go(run.kind))});
}
const SHOT='Haz una captura de pantalla de la tarjeta para compartirla.';
function share(run){
  const c=card(run,today()),url=c.toDataURL();
  // La tarjeta siempre queda visible: si Compartir no existe o falla, se avisa que se use la captura.
  screen(`<img src="${url}" alt="Resumen: ${run.score} puntos"><p id="shot" role="status">${navigator.share?'':SHOT}</p>${navigator.share?btn('send','Compartir',1):''}${btn('back','Volver')}`,{
    back:()=>results(run),
    send:async()=>{
      const tell=t=>{const o=$('#shot');if(o)o.textContent=t};
      try{
        const b=await(await fetch(url)).blob(),files=[new File([b],'racha.png',{type:'image/png'})];
        if(navigator.canShare&&!navigator.canShare({files}))throw new Error('files');
        await navigator.share({files});
      }catch(e){tell(e?.name==='AbortError'?'Compartir cancelado. '+SHOT:'No se pudo compartir. '+SHOT)}
    }});
}
function medals(){screen(`<p>Se ganan con tu mejor racha</p>${MEDALS.map(([n,m])=>`<p>${S.medals[m]?'🏅':'🔒'} ${m}: ${n} seguidas</p>`).join('')}${btn('back','Volver',1)}`,{back:menu})}
function stats(){
  screen(`<h2>Métricas</h2><table><tr><th>Reto<th>Jugadas<th>Acierto<th>Reacción<th>Abandono<th>Fin de partida</tr>${CATALOG.map(m=>{const s=stat(m.id),tries=s.played+s.quits;return`<tr><td>${m.verb}<td>${s.played}<td>${s.played?Math.round(100*s.wins/s.played)+'%':'-'}<td>${s.nReact?(s.react/s.nReact).toFixed(2)+' s':'-'}<td>${tries?Math.round(100*s.quits/tries)+'%':'-'}<td>${s.deaths}`}).join('')}</table><table><tr><th>Modo<th>Inicios<th>Completados</tr>${Object.entries(S.modes).map(([k,v])=>`<tr><td>${k}<td>${v.open}<td>${v.done}`).join('')}</table><table><tr><th>Anuncio<th>Pedidos<th>Completados</tr>${Object.entries(S.ads.placements??{}).map(([k,v])=>`<tr><td>${k}<td>${v.requested}<td>${Math.round(100*v.completed/v.requested)}%`).join('')}</table><p>Intersticiales mostrados: ${S.ads.shown??0}</p>${btn('back','Volver',1)}`,{back:more});
}
function cfg(){
  screen(`<h2>Ajustes</h2><p>Volumen <input id="vol" aria-label="Volumen" type="range" min="0" max="1" step=".1" value="${S.volume}"></p>${btn('mute',S.mute?'Silencio: sí':'Silencio: no')}${btn('vib',S.vib?'Vibración: sí':'Vibración: no')}${CATALOG.map(m=>`<label><input type="checkbox" data-g="${m.id}"${S.off[m.id]?'':' checked'}> ${m.verb} (${m.pack})</label>`).join('')}${btn('back','Volver',1)}`,{
    mute:()=>{S.mute=!S.mute;save();cfg()},vib:()=>{S.vib=!S.vib;save();cfg()},back:more});
  $('#vol').oninput=e=>{S.volume=+e.target.value;save()};
  ui.querySelectorAll('[data-g]').forEach(i=>i.onchange=()=>{S.off[i.dataset.g]=!i.checked;save()});
}
quit.onclick=()=>{engine.quit();go(tab)};

// --- Teclado móvil: la app se ajusta al área visible y el campo activo queda a la vista. ---
const root=document.documentElement,vv=window.visualViewport;
const isField=el=>!!el?.matches?.('textarea,input:not([type=range]):not([type=checkbox])');
const reveal=()=>{const el=document.activeElement;if(isField(el))el.scrollIntoView({block:'center'})};
function fit(){
  root.style.setProperty('--vh',(vv?vv.height:innerHeight)+'px');
  root.style.setProperty('--vt',(vv?vv.offsetTop:0)+'px');
  reveal();
}
vv?.addEventListener('resize',fit);vv?.addEventListener('scroll',fit);addEventListener('resize',fit);
document.addEventListener('focusin',e=>{if(isField(e.target)){document.body.classList.add('typing');setTimeout(reveal,250)}});
document.addEventListener('focusout',()=>setTimeout(()=>document.body.classList.toggle('typing',isField(document.activeElement)),0));
fit();

go(new URLSearchParams(location.search).has('reto')?'challenge':'racha');
