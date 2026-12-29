import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.total=0;this.rounds=this.level>1?3:2;this.ask()}
  ask(){const n=[3+this.int(17),3+this.int(17)];if(this.level>1)n.push(2+this.int(9));this.q=n.join(' + ');this.sum=n.reduce((a,b)=>a+b);const k=this.int(4);this.o=[0,1,2,3].map(i=>this.sum+[0,1,2,10][(i+k)%4]-(k%2))}
  tap(p){this.o.forEach((v,i)=>{const q=cell(i);if(near(p,q.x,q.y+60,62)){if(v!==this.sum)return this.done(false);++this.total<this.rounds?this.ask():this.done(true)}})}
  draw(g){g.text(this.q,180,100,46);g.text(`${this.total+1} de ${this.rounds}`,180,145,16);this.o.forEach((v,i)=>{const q=cell(i);g.circle(q.x,q.y+60,58,C.bg);g.text(v,q.x,q.y+60,34)})}
}
