import {S} from './store.js';
let ctx;
function tone(f,d=.1,type='triangle',delay=0,end=f,gain=.25){
  if(S.mute||!S.volume)return;
  ctx??=new AudioContext(); if(ctx.state==='suspended')ctx.resume();
  const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);
  g.gain.setValueAtTime(gain*S.volume,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d);
}
export const sfx={
  win:m=>[1,1.25,1.5,2].slice(0,1+Math.min(m,3)).forEach((k,i)=>tone(440*k,.16,'triangle',i*.045)),
  fail:()=>tone(150,.35,'sawtooth',0,45,.4),
  tick:()=>tone(1500,.04,'square',0,1500,.1),
  tap:()=>tone(620,.05,'sine')
};
document.addEventListener('visibilitychange',()=>ctx?.[document.hidden?'suspend':'resume']());
