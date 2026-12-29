export const C={};
export function theme(neon){const s=getComputedStyle(document.documentElement);for(const k of['bg','ink','card','a','hi','ok','no'])C[k]=s.getPropertyValue('--'+k).trim();if(neon)Object.assign(C,{a:'#00c2d1',hi:'#ff5fd2'})}
export function pen(x){return{
  x,
  text(t,px,py,size=28,c=C.ink){x.fillStyle=c;x.font=`800 ${size}px system-ui`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,px,py)},
  circle(px,py,r,c,line){x.beginPath();x.arc(px,py,Math.max(0,r),0,7);if(line){x.strokeStyle=c;x.lineWidth=line;x.stroke()}else{x.fillStyle=c;x.fill()}},
  rect(px,py,w,h,c,r=8){x.fillStyle=c;x.beginPath();x.roundRect(px,py,w,h,Math.min(r,w/2,h/2));x.fill()}
}}
