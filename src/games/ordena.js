import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){const s=new Set();while(s.size<4+this.level)s.add(this.int(99)+1);this.n=[...s];this.q=[...s].sort((a,b)=>a-b)}
  pos(i){return{x:100+(i%2)*160,y:110+Math.floor(i/2)*115}}
  tap(p){this.n.forEach((v,i)=>{const q=this.pos(i);if(near(p,q.x,q.y,55)&&this.q.includes(v)){if(v!==this.q[0])return this.done(false);this.q.shift();if(!this.q.length)this.done(true)}})}
  draw(g){this.n.forEach((v,i)=>{const q=this.pos(i),on=this.q.includes(v);g.circle(q.x,q.y,50,on?C.bg:C.ok);g.text(v,q.x,q.y,30)})}
}
