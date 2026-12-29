import {Game,C,near,cell} from './base.js';
export default class extends Game{
  init(){this.go=1+this.c.rand()*2.5}
  step(){if(this.t>this.go+.9/this.c.speed)this.done(false)}
  tap(){this.done(this.t>=this.go)}
  draw(g){const on=this.t>=this.go,fake=this.level>1&&!on&&this.t>this.go*.4&&this.t<this.go*.6;g.circle(180,280,120,on?C.ok:fake?C.hi:C.no);g.text(on?'¡Ya!':'Espera',180,280,40,'#fff')}
}
