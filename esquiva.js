import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.x=180;this.b=[];this.gap=0}
  tap(e){this.x=e.x} drag(e){this.x=e.x}
  step(dt){if((this.gap-=dt)<0){this.gap=.55-this.level*.07;this.b.push({x:30+this.int(300),y:60})}
    for(const b of this.b){b.y+=230*this.c.speed*dt;if(near(b,this.x,440,38))this.done(false)}}
  timeout(){this.done(true)}
  draw(g){for(const b of this.b)g.rect(b.x-20,b.y-20,40,40,C.no);g.circle(this.x,440,22,C.a)}
}
