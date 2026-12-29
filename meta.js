import {C,pen} from './draw.js';
export const MEDALS=[[3,'Chispa'],[6,'Bronce'],[10,'Plata'],[15,'Oro'],[25,'Leyenda']];
export const rank=n=>MEDALS.findLast(m=>n>=m[0])?.[1]??'Aprendiz';
export function card(run,date){
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');x.scale(3,3);const g=pen(x);
  g.rect(0,0,360,450,C.card,0);g.rect(0,0,360,90,C.a,0);g.text(run.code?'Reto '+run.code:run.daily?'Reto del día':'Racha',180,48,34,'#fff');
  g.text(date,180,125,18);g.text(run.score,180,210,84,C.a);g.text('puntos',180,265,20);
  g.text(`Mejor racha: ${run.top}`,180,330,24);g.text(`Rango: ${rank(run.top)}`,180,375,24);g.text('¿Puedes superarlo?',180,420,18);
  return c;
}
