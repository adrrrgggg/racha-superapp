import {C} from '../core/draw.js';
export {C};
export class Game{
  ready=0;
  start(c){Object.assign(this,{c,level:c.level,t:0,res:null,score:0});this.init(c);this.limit=this.left=c.time+this.ready}
  init(){} step(){} tap(){} drag(){} up(){}
  handleInput(e){if(this.res||this.t<this.ready)return;e.type==='down'?this.tap(e):e.type==='move'?this.drag(e):this.up(e)}
  update(dt){if(this.res||!dt)return this.res;this.t+=dt;this.left-=dt;this.step(dt);if(!this.res&&this.left<=0)this.timeout();return this.res}
  timeout(){this.done(false)}
  done(win){if(this.res)return;this.res=win?'win':'lose';this.score=win?100+Math.round(Math.max(0,this.left)*10):0}
  end(){} getScore(){return this.score}
  int(n){return Math.floor(this.c.rand()*n)}
}
export const near=(p,x,y,r)=>Math.hypot(p.x-x,p.y-y)<=r;
export const cell=i=>({x:100+(i%2)*160,y:150+Math.floor(i/2)*150});
