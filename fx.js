const calm=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const fx={parts:[],shake:0,stop:0,
  burst(x,y,c,n=22){for(let i=0;i<n;i++){const a=Math.random()*7,v=60+Math.random()*220;this.parts.push({x,y,c,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.6})}},
  impact(win,c){this.stop=win?.04:.06;this.shake=calm?0:win?4:10;this.burst(180,270,c,win?26:18)},
  update(dt){this.shake*=Math.pow(.002,dt);for(const p of this.parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=400*dt}this.parts=this.parts.filter(p=>p.l>0)},
  draw(g){for(const p of this.parts)g.rect(p.x,p.y,7,7,p.c,2)}
};
