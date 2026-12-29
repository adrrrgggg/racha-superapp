import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){const s=new Set();while(s.size<4)s.add(this.int(99)+1);this.n=[...s];this.low=this.level>0&&this.c.rand()<.5;this.help=this.low?'Toca el número MENOR':'Toca el número mayor'}
  tap(p){this.n.forEach((v,i)=>{const q=cell(i);if(near(p,q.x,q.y+40,62))this.done(v===Math[this.low?'min':'max'](...this.n))})}
  draw(g){g.text(this.low?'Menor':'Mayor',180,90,32);this.n.forEach((v,i)=>{const q=cell(i);g.circle(q.x,q.y+40,60,C.bg);g.text(v,q.x,q.y+40,36)})}
}
