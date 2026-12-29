import {track,mode} from '../core/store.js'; import {sfx} from '../core/audio.js';
const ASK=['¿Cuál fue tu logro de la semana?','Di una canción que no te saques de la cabeza','Explica tu trabajo en 5 palabras','¿Playa, montaña o sofá?','Recomienda algo en 10 segundos'];
export function open(ui){
  const {screen,btn,home}=ui; let timer;
  const stop=()=>clearInterval(timer), used=()=>{mode('utils','done');track('util');sfx.win(1)};
  const out=t=>{const o=document.querySelector('#out');if(o)o.textContent=t;else stop();};
  const items=()=>document.querySelector('#list').value.split('\n').map(s=>s.trim()).filter(Boolean);
  const count=sec=>{stop();const end=Date.now()+sec*1000;timer=setInterval(()=>{const l=Math.max(0,(end-Date.now())/1000);out(l.toFixed(1));if(!l){stop();used()}},100)};
  mode('utils','open');
  screen(`<h2 id="out" aria-live="polite">Listo</h2><textarea id="list" rows="4" aria-label="Opciones, una por línea">Ana\nLuis\nMarta</textarea>${btn('spin','Girar ruleta',1)}${btn('order','Sortear turnos')}${btn('ask','Pregunta para la reunión')}${btn('c5','Contar 5 s')}${btn('c30','Contar 30 s')}${btn('watch','Cronómetro: iniciar o parar')}${btn('home','Menú')}`,{
    spin:()=>{stop();const l=items();if(!l.length)return;let n=12+Math.floor(Math.random()*l.length),i=0;timer=setInterval(()=>{out(l[i++%l.length]);sfx.tick();if(!--n){stop();used()}},100)},
    order:()=>{stop();out(items().map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map((a,i)=>`${i+1}. ${a[1]}`).join('  '));used()},
    ask:()=>{stop();out(ASK[Math.floor(Math.random()*ASK.length)]);used()},
    c5:()=>count(5), c30:()=>count(30),
    watch:()=>{if(ui.watching){stop();ui.watching=false;return used()}stop();ui.watching=true;const t=Date.now();timer=setInterval(()=>out(((Date.now()-t)/1000).toFixed(1)),100)},
    home:()=>{stop();ui.watching=false;home()}});
}
