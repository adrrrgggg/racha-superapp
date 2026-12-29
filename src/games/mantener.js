import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.v=0;this.on=false;this.goal=.55+this.c.rand()*.3}
  tap(){this.on=true}
  up(){if(this.on)this.done(Math.abs(this.v-this.goal)<.09-this.level*.012)}
  step(dt){if(this.on){this.v+=dt*.5*this.c.speed;if(this.v>1)this.done(false)}}
  draw(g){const w=.09-this.level*.012;g.rect(140,90,80,360,C.bg);g.rect(140,450-360*(this.goal+w),80,720*w,C.hi,2);g.rect(160,450-360*this.v,40,360*this.v,C.a)}
}
