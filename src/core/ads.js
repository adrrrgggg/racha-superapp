import {S,save,today} from './store.js';
// Para AdMob: AdBridge.provider = {rewarded: async evento => bool, interstitial: async () => {}}
export const AdBridge={
  provider:{
    rewarded:async()=>confirmFake('Anuncio recompensado (simulado)'),
    interstitial:async()=>confirmFake('Intersticial (simulado)')
  },
  // Colocaciones: reward_revive | reward_double | reward_pack
  // Aunque compartan un ID de AdMob, cada una se cuenta por separado.
  async rewarded(placement,source){
    const key=source?`${placement}:${source}`:placement;
    const m=(S.ads.placements??={})[key]??={requested:0,completed:0};
    m.requested++;save();
    let ok=false;
    try{ok=await this.provider.rewarded(placement)}catch(e){console.warn('ads',placement,e)}
    if(ok){m.completed++;S.ads.last=Date.now()} // evita un intersticial pegado al recompensado
    save();return ok;
  },
  async between(){
    const a=S.ads; if(a.day!==today())Object.assign(a,{day:today(),games:0});
    a.games++;
    if(a.games>3&&Date.now()-a.last>120000){a.last=Date.now();save();S.ads.shown=(S.ads.shown??0)+1;try{await this.provider.interstitial()}catch(e){console.warn('ads interstitial',e)}}
    save();
  }
};
function confirmFake(text){
  return new Promise(res=>{
    const d=document.createElement('div');d.id='ui';d.style.zIndex=9;
    d.innerHTML=`<p>${text}</p><button class="p">Completar</button><button>Cancelar</button>`;
    d.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{d.remove();res(!i)});
    document.querySelector('#stage').append(d);
  });
}
