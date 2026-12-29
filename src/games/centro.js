import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.r=170;this.goal=80}
  step(){this.r=170-((this.t*80*this.c.speed)%140);if(this.level>1)this.goal=80+Math.sin(this.t*3)*20}
  tap(){this.done(Math.abs(this.r-this.goal)<14-this.level)}
  draw(g){g.circle(180,280,this.goal,C.hi,18);g.circle(180,280,this.r,C.a,6)}
}
