import {CATALOG} from '../core/catalog.js';
// Código: SEMILLA-JUEGOS-PUNTOS. El índice de cada juego es su posición en catalog.json: agrega nuevos solo al final.
export function parse(text){
  const m=String(text).toUpperCase().match(/([0-9A-Z]{4})-([0-9A-Z]{3,5})(?:-(\d{1,6}))?\s*$/);
  if(!m)return null;
  const games=[...m[2]].map(c=>CATALOG[parseInt(c,36)]);
  return games.every(g=>g?.enabled)?{seed:m[1],ids:m[2],games,target:+m[3]||0,code:`${m[1]}-${m[2]}`}:null;
}
export function create(size){
  const pool=CATALOG.map((g,i)=>[Math.random(),i,g]).filter(a=>a[2].enabled).sort((a,b)=>a[0]-b[0]).slice(0,size);
  if(pool.length<3)return null;
  const seed=Math.floor(Math.random()*36**4).toString(36).padStart(4,'0');
  return parse(`${seed}-${pool.map(a=>a[1].toString(36)).join('')}`);
}
export function open({screen,btn,home,play}){
  const go=c=>c?play(c):(document.querySelector('#msg').textContent='Ese código no es válido o usa un reto desactivado.');
  screen(`<h2>Retos entre amigos</h2><p id="msg">Crea un combo o pega un código.</p>${btn('n3','Combo de 3',1)}${btn('n4','Combo de 4')}${btn('n5','Combo de 5')}<input id="code" placeholder="Código o enlace" aria-label="Código o enlace" value="${parse(location.search)?.code??''}">${btn('use','Jugar código')}${btn('home','Menú')}`,{
    n3:()=>go(create(3)),n4:()=>go(create(4)),n5:()=>go(create(5)),use:()=>go(parse(document.querySelector('#code').value)),home});
}
