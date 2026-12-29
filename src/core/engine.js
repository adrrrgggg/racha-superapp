import {fx} from './fx.js'; import {C,pen} from './draw.js'; import {sfx} from './audio.js'; import {S,save,stat} from './store.js';
export class Engine{
  constructor(canvas,onOver){
    this.cv=canvas;this.g=pen(canvas.getContext('2d'));this.onOver=onOver;
    const send=type=>e=>{
      if(this.state!=='play')return;
      const b=canvas.getBoundingClientRect(),k=Math.min(b.width/360,b.height/520);
      if(type==='down'){canvas.setPointerCapture(e.pointerId);this.react??=Math.max(0,this.game.t-this.game.ready);sfx.tap()}
      this.game.handleInput({type,x:(e.clientX-b.left-(b.width-360*k)/2)/k,y:(e.clientY-b.top-(b.height-520*k)/2)/k});
    };
    for(const t of['down','move','up'])canvas.addEventListener('pointer'+t,send(t));
    canvas.addEventListener('pointercancel',send('up'));
  }
  start(run){this.stopLoop();this.run=run;fx.parts=[];this.next();this.last=performance.now();this.raf=requestAnimationFrame(t=>this.loop(t))}
  stopLoop(){cancelAnimationFrame(this.raf);this.state='idle'}
  quit(){if(this.meta){stat(this.meta.id).quits++;save()}this.stopLoop()}
  next(){
    const r=this.run,meta=this.meta=r.pick(),level=Math.min(3,Math.floor(r.n/(r.daily?2:6))),speed=1+Math.min(r.n,24)*.03;
    this.game=meta.create();this.game.start({level,speed,time:Math.max(5,meta.time/speed),rand:r.rand});
    this.state='intro';this.wait=.7;this.react=null;this.tick=1.5;
  }
  finish(win){
    const r=this.run,s=stat(this.meta.id);s.played++;
    if(this.react!=null){s.react+=this.react;s.nReact++}
    this.game.end();
    r.streak=win?r.streak+1:0;r.top=Math.max(r.top,r.streak);
    const mult=Math.min(5,1+Math.floor(r.streak/3));
    this.gain=win?this.game.getScore()*mult:0;r.score+=this.gain;r.n++;
    if(win)s.wins++;else if(!r.daily&&!--r.lives)s.deaths++;
    save();fx.impact(win,win?C.ok:C.no);win?sfx.win(mult):sfx.fail();
    if(S.vib)navigator.vibrate?.(win?25:120);
    this.won=win;this.state='outro';this.wait=.65;
  }
  loop(now){
    let dt=Math.min((now-this.last)/1000,.05);this.last=now;
    if(fx.stop>0){fx.stop-=dt;dt=0}
    fx.update(dt);
    if(this.state==='intro'&&(this.wait-=dt)<=0)this.state='play';
    else if(this.state==='play'){
      const res=this.game.update(dt),left=this.game.left;
      if(!res&&left<=this.tick&&left>0){sfx.tick();this.tick-=.3}
      if(res)this.finish(res==='win');
    }else if(this.state==='outro'&&(this.wait-=dt)<=0){
      const r=this.run;
      if(r.daily?r.n>=5:r.lives<=0){this.stopLoop();this.onOver(r);return}
      this.next();
    }
    this.draw();this.raf=requestAnimationFrame(t=>this.loop(t));
  }
  draw(){
    const g=this.g,x=g.x,r=this.run,m=Math.min(5,1+Math.floor(r.streak/3));
    x.clearRect(0,0,360,520);x.save();
    x.translate((Math.random()-.5)*fx.shake,(Math.random()-.5)*fx.shake);
    g.rect(0,0,360,520,C.card,20);
    this.game.draw(g);
    if(this.state==='intro'){
      const k=1-Math.pow(Math.max(0,this.wait-.4)/.3,3);
      g.rect(0,0,360,520,C.card,20);g.text(this.meta.verb,180-(1-k)*300,240,64,C.a);g.text(this.game.help??this.meta.help,180+(1-k)*300,310,17);
    }
    if(this.state==='outro'){
      const k=Math.min(1,(.65-this.wait)*7);
      g.rect(30,200,300,120*k,this.won?C.ok:C.no,18);
      if(k>.8){g.text(this.won?'¡Bien!':'Fallaste',180,240,40,'#fff');g.text(this.won?'+'+this.gain:r.daily?'Sigue':'Una vida menos',180,285,22,'#fff')}
    }
    fx.draw(g);
    g.rect(12,8,336*Math.max(0,this.game.left/this.game.limit),6,this.game.left<1.5?C.no:C.a,3);
    g.text(r.daily?`${r.n}/5`:'♥'.repeat(r.lives),45,32,18,C.no);g.text(r.score,180,32,22);g.text('x'+m,320,32,20+m*2,m>1?C.hi:C.ink);
    g.rect(270,50,78,5,C.bg,2);g.rect(270,50,m===5?78:78*(r.streak%3)/3,5,C.hi,2);
    x.restore();
  }
}
