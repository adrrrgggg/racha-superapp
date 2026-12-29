import list from '../data/stories.json';
import {S,save,track,mode} from '../core/store.js'; import {AdBridge} from '../core/ads.js'; import {sfx} from '../core/audio.js';
export function open(ui){
  const {screen,btn,home}=ui, acts={home}, has=s=>S.topStreak>=s.need||S.unlocked[s.id];
  list.forEach(s=>acts[s.id]=async()=>{
    if(!has(s)){if(!await AdBridge.rewarded('reward_pack','story'))return;S.unlocked[s.id]=true;save();return open(ui)}
    mode('stories','open');node(s,s.start);
  });
  function node(s,key){
    const n=s.nodes[key],a={back:()=>open(ui)};
    n.o.forEach(([,to],i)=>a['o'+i]=()=>{sfx.tap();node(s,to)});
    if(!n.o.length){sfx.win(2);mode('stories','done');track('story')}
    screen(`<h2>${s.title}</h2><p>${n.t}</p>${n.o.map(([t],i)=>btn('o'+i,t,1)).join('')}${btn('back',n.o.length?'Salir':'Fin, volver')}`,a);
  }
  screen(`<h2>Historias</h2>${list.map(s=>btn(s.id,has(s)?s.title:`${s.title}: racha de ${s.need} o anuncio`,has(s))).join('')}${btn('home','Menú')}`,acts);
}
