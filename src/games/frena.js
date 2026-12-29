import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.x=0;this.zone=180}
  step(){const k=(this.t*.7*this.c.speed)%2;this.x=30+300*(k<1?k:2-k);if(this.level)this.zone=180+Math.sin(this.t*2)*70}
  tap(){this.done(Math.abs(this.x-this.zone)<34-this.level*4)}
  draw(g){const w=34-this.level*4;g.rect(30,260,300,40,C.bg);if(this.level>1)g.rect(this.zone>180?50:250,260,50,40,C.no);g.rect(this.zone-w,260,w*2,40,C.hi);g.rect(this.x-4,235,8,90,C.ink,3)}
}
