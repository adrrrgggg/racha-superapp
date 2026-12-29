import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.n=5+this.level;this.move()}
  move(){this.x=60+this.int(240);this.y=110+this.int(340);this.bad={x:60+this.int(240),y:110+this.int(340)}}
  get decoy(){return this.level>1&&!near(this.bad,this.x,this.y,90)}
  tap(p){if(near(p,this.x,this.y,48)){--this.n?this.move():this.done(true)}else if(this.decoy&&near(p,this.bad.x,this.bad.y,40))this.done(false)}
  draw(g){if(this.decoy)g.circle(this.bad.x,this.bad.y,34,C.no);g.circle(this.x,this.y,42-this.level*3,C.a);g.text(this.n,this.x,this.y,28,C.card)}
}
