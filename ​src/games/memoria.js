import {Game,C,near,cell} from './base.js';
const COL=['#e23d5b','#0b9e6a','#4b7bff','#e8a400'],SYM=['▲','●','■','★'];
export default class extends Game{
  init(){this.seq=Array.from({length:3+this.level},()=>this.int(4));this.i=0;this.ready=this.seq.length*.6}
  tap(p){for(let k=0;k<4;k++){const q=cell(k);if(near(p,q.x,q.y+60,70)){if(k!==this.seq[this.i])return this.done(false);this.lit=k;this.at=this.t;if(++this.i===this.seq.length)this.done(true)}}}
  draw(g){const show=this.t<this.ready,lit=show?(this.t%.6<.42?this.seq[Math.floor(this.t/.6)]:-1):(this.t-this.at<.18?this.lit:-1);g.text(show?'Mira':'Tu turno',180,100,32);
    COL.forEach((c,k)=>{const q=cell(k),on=k===lit;g.x.globalAlpha=on?1:.4;g.circle(q.x,q.y+60,on?72:64,c);g.x.globalAlpha=1;g.text(SYM[k],q.x,q.y+60,40,'#fff')})}
}
