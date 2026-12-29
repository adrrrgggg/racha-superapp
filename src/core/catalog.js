import data from '../data/catalog.json'; import games from '../games/index.js'; import {S} from './store.js';
export const MODES=data.modes;
export const CATALOG=data.games.map(m=>({...m,create:()=>new games[m.id]()}));
for(const m of [...CATALOG,...Object.values(MODES)])if(m.killSwitchUrl)fetch(m.killSwitchUrl,{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j.enabled===false)m.enabled=false}).catch(()=>{});
export const active=()=>CATALOG.filter(m=>m.enabled&&!S.off[m.id]);
export function weighted(items,rand){let r=rand()*items.reduce((a,m)=>a+m.weight,0);return items.find(m=>(r-=m.weight)<0)??items[0]}
