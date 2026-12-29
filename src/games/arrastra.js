import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.p={x:60+this.int(240),y:440};this.to={x:60+this.int(240),y:110};this.held=false}
  tap(e){this.held=near(e,this.p.x,this.p.y,55)}
  wall(){return{x:this.level?180+Math.sin(this.t*2*this.c.speed)*120:-99,y:270}}
  drag(e){if(!this.held)return;this.p={x:e.x,y:e.y};if(near(this.p,this.to.x,this.to.y,28))this.done(true)}
  up(){this.held=false}
  step(){const w=this.wall();if(this.held&&near(this.p,w.x,w.y,55))this.done(false)}
  draw(g){const w=this.wall();g.circle(this.to.x,this.to.y,40,C.hi,8);g.circle(w.x,w.y,34,C.no);g.circle(this.p.x,this.p.y,30,C.a)}
}
