const KEY='racha.v2';
let data={best:0,daily:{},volume:.6,mute:false,vib:true,off:{},stats:{},medals:{},neon:false,ads:{day:'',games:0,last:0}};
try{data={...data,...JSON.parse(localStorage.getItem(KEY))}}catch{}
export const S=data;
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
export const today=()=>new Date().toLocaleDateString('sv');
export const stat=id=>S.stats[id]??={played:0,wins:0,react:0,nReact:0,quits:0,deaths:0};

// Economía compartida entre modos
for(const [k,v] of Object.entries({coins:0,xp:0,topStreak:0,unlocked:{},days:{last:'',n:0},missions:{},modes:{}}))S[k]??=v;
export const MISSIONS=[['d','round',5,'Juega 5 rondas',20],['d','story',1,'Termina 1 historia',15],['d','util',1,'Usa 1 utilidad',5],['w','win',40,'Gana 40 rondas',100],['w','challenge',2,'Completa 2 retos con código',50],['w','story',3,'Termina 3 historias',40]];
export function mission([p,ev,goal]){
  const d=new Date();if(p==='w')d.setDate(d.getDate()-(d.getDay()+6)%7);
  const k=p+ev,date=d.toLocaleDateString('sv');
  if(S.missions[k]?.date!==date)S.missions[k]={date,n:0};
  return S.missions[k];
}
export function earn(coins,xp=coins){
  S.coins+=coins;S.xp+=xp;
  if(S.days.last!==today()){const y=new Date();y.setDate(y.getDate()-1);S.days={last:today(),n:S.days.last===y.toLocaleDateString('sv')?S.days.n+1:1}}
  save();
}
export function track(ev,n=1){
  for(const m of MISSIONS)if(m[1]===ev){const s=mission(m),was=s.n;s.n=Math.min(m[2],s.n+n);if(was<m[2]&&s.n>=m[2])earn(m[4])}
  save();
}
export function mode(id,k){(S.modes[id]??={open:0,done:0})[k]++;save()}
