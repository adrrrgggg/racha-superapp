import {Game,C,near,cell} from './base.js';
const DIR=[['→',1,0],['←',-1,0],['↑',0,-1],['↓',0,1]];
export default class extends Game{
  init(){this.n=0;this.ask()}
  ask(){this.d=DIR[this.int(4)];this.inv=this.level>0&&this.c.rand()<.4}
  tap(p){this.from=p}
  up(p){if(!this.from)return;const x=p.x-this.from.x,y=p.y-this.from.y;this.from=null;if(Math.hypot(x,y)<40)return;const s=this.inv?-1:1;
    const ok=(x*this.d[1]+y*this.d[2])*s>Math.hypot(x,y)*.7;if(!ok)return this.done(false);++this.n<3+this.level?this.ask():this.done(true)}
  draw(g){g.text(this.inv?'¡Al revés!':'Desliza',180,110,32,this.inv?C.no:C.ink);g.text(this.d[0],180,280,170,this.inv?C.no:C.a);g.text(`${this.n}/${3+this.level}`,180,440,24)}
}
