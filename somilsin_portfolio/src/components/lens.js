export function drawLens(canvas, expansion=.78, yaw=53, roll=-20, aperture=.44) {
 const c=canvas.getContext('2d'), {sin,cos,PI,abs}=Math;
 const tau=PI*2, a=PI*yaw/180, sn=sin(a), cs=cos(a), E=expansion;
 const scale=canvas.width/900;
 c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,900,710);
 c.translate(445,346);c.rotate(roll*PI/180);
 const f=(z)=>-sn*z;
 function paint(p,fill,edge,width=1){if(fill){c.fillStyle=fill;c.fill(p)}if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(p)}}
 const path=()=>new Path2D();
 function oval(z,r,k=1){let p=path();p.ellipse(f(z),0,cs*r*k,r,0,0,tau);return p}
 function disc(z,r,fill,edge,width){paint(oval(z,r),fill,edge,width)}
 function line(x,y,X,Y,color,w=1){let p=path();p.moveTo(x,y);p.lineTo(X,Y);paint(p,null,color,w)}
 function stops(g,list){list.forEach(([pos,col])=>g.addColorStop(pos,col));return g}
 function metal(r,kind){
  let cols=kind==='gold'?['#ffe2ba','#ab5728','#ffbb72','#89421b','#441f15','#f88a44','#71331d','#ffda9c']:
    kind==='silver'?['#f9fbff','#778495','#d8e1e9','#58697c','#192430','#99aebd','#1b222e','#6b8aab']:
    ['#899aab','#242c37','#63717e','#151a21','#07090f','#303843','#04060c','#364760'];
  return stops(c.createLinearGradient(0,-r,0,r),[0,.11,.27,.52,.69,.84,.95,1].map((v,i)=>[v,cols[i]]))
 }
 function rim(z,r,kind='silver',w=1){disc(z,r,null,metal(r,kind),w)}
 function band(z,w,r,kind='black',flutes=0){
  let x=f(z),X=f(z+w),p=path();p.moveTo(X,-r);p.lineTo(x,-r);p.ellipse(x,0,r*cs,r,0,-PI/2,PI/2);p.lineTo(X,r);p.closePath();
  paint(p,metal(r,kind),'#03060a',.85);
  if(flutes)for(let j=0;j<flutes;j++){
   let t=(j+.35)*PI/flutes-PI/2,y=sin(t)*r,l=cos(t)*r*cs;
   line(X+l,y,x+l,y,'#000b',2.65*cos(t));line(X+l,y-1.4,x+l,y-1.4,'#fff5',.9*cos(t))
  }
  disc(z+w,r,'#111721',metal(r,kind),1.65);
 }
 function face(z,r,outer,mid,inner){
  let g=stops(c.createLinearGradient(f(z)-cs*r*.5,-r,f(z)+cs*r*.65,r),[[0,outer],[.45,mid],[.7,inner],[1,mid]]);
  disc(z,r,g,'#778695',.9)
 }
 function ticks(z,r,qty,length,red=false){
  let x=f(z);for(let i=0;i<qty;i++){
   let t=i*tau/qty,u=cs*cos(t),v=sin(t),k=r-(i%5===0?length:length*.44);
   line(x+u*r,v*r,x+u*k,v*k,i===0&&red?'#ff8b37':i%5===0?'#eff5fbcc':'#e0f1ff68',i%5===0?1.6:.7)
  }
 }
 function glass(z,r,hue,opacity=1){
  c.save();c.translate(f(z),0);c.scale(cs,1);c.globalAlpha=opacity;
  let p=path();p.arc(0,0,r,0,tau);c.clip(p);
  let g=stops(c.createRadialGradient(-.13*r,.1*r,0,0,0,r),[[0,'#030610'],[.34,'#0a101d'],[.62,hue],[.82,'#081322'],[.95,'#263b53'],[1,'#94cded']]);
  paint(p,g);
  for(let i=0;i<7;i++){
    c.rotate(.59);let q=path();q.ellipse(0,0,r*(.94-i*.089),r*(.94-i*.089),0,.37,4);
    paint(q,null,i%2?'#60ecff40':'#f4d0ad4c',1.3)
  }
  c.rotate(-.59*7);
  for(const [x,y,w,h,angle,col] of [[-.24,-.62,.86,.19,-.28,'#ceedff99'],[-.27,-.71,.73,.043,-.28,'#fff8'],[.35,.73,.59,.1,-.37,'#ff9f564f'],[-.68,.2,.13,.44,.12,'#7489ff45'],[.68,-.2,.12,.47,-.14,'#55dbff39']]){
    const t=path();t.ellipse(x*r,y*r,w*r,h*r,angle,0,tau);paint(t,col)
  }
  c.restore();rim(z,r,'silver',1.5)
 }
 function box(z,w,h,fill,stroke,lw=1){
  const p=path();p.roundRect(f(z)-w*cs/2,-h/2,w*cs,h,8);paint(p,fill,stroke,lw)
 }
 // Sensor, mount and a ray diagram.
 const back=-175-197*E, body=-124-70*E, iris=17+7*E,front=114+138*E;
 c.setLineDash([5,9]);line(-485,0,482,0,'#92cbe84d',1);c.setLineDash([]);
 for(let i=-2;i<=2;i++)line(f(front),i*52,f(back),-i*29,'#64c7f329',1.25);
 box(back-12,234,250,'#121a24','#546b82',2);box(back,234,250,'#23303e','#adbdcb');
 box(back,209,219,'#060c15','#516173',4);
 let s=stops(c.createLinearGradient(f(back)-48,-90,f(back)+59,94),[[0,'#a7e1eb'],[.15,'#4363b0'],[.45,'#392765'],[.68,'#156582'],[1,'#7ee1bf']]);
 box(back,170,169,s,'#ffbd7f',3);
 for(let j=-39;j<40;j++){line(f(back)+j*2*cs,-82,f(back)+j*2*cs,82,'#0006',.56);line(f(back)-80*cs,j*2,f(back)+80*cs,j*2,'#1116',.55)}
 for(let x of [-1,1])for(let y of [-1,1]){let p=path();p.ellipse(f(back)+x*101*cs,111*y,4*cs,4,0,0,tau);paint(p,'#070a13','#a5b0b6')}
 band(body-42,13,127,'silver');band(body-29,29,124);band(body,18,155);band(body+18,5,155,'gold');band(body+23,27,156,'black',100);
 face(body+50,154,'#49525c','#151920','#080c12');rim(body+50,139);rim(body+50,129,'black',6);
 glass(body+51,112,'#18395b');
 // Aperture blades
 band(iris-20,20,148,'black');rim(iris,146);rim(iris,141,'gold',2.7);disc(iris,133,'#131a22');ticks(iris,131,60,9);
 disc(iris,115,'#040912');let open=24+aperture*57;
 for(let j=0;j<10;j++){
  let p=path(),q=j*tau/10,u=(t,r)=>[f(iris)+cos(t)*r*cs,sin(t)*r];
  p.moveTo(...u(q,open));p.lineTo(...u(q+.628,open));p.lineTo(...u(q+1.4,114));p.lineTo(...u(q+.772,114));p.closePath();
  paint(p,metal(130,j%3?'black':'silver'),'#0b0d11',1.6)
 }
 rim(iris,115,'black',4);
 // Front housing and focusing ring
 let z=front;
 band(z-50,31,151);band(z-19,10,165,'silver');band(z-9,21,170);band(z+12,5,171,'gold');band(z+17,9,171);
 band(z+26,65,179,'black',114);band(z+91,11,177);band(z+102,3,177,'silver');
 band(z+105,18,179);band(z+123,4,179,'gold');
 let t=z+127;
 face(t,178,'#495563','#1f2832','#0b1015');rim(t,175,'silver',1.6);ticks(t,169,120,9,true);
 for(let r of [156,153,150,140,137,134,131,128])rim(t,r,'black',2.1);
 disc(t,126,'#040812','#849daa',1.3);
 glass(t+3,122,'#183e5b');
 disc(t+3,46,'#090e1d','#6d83a8',2);
 glass(t+5,43,'#1b3567',.94);
 let b=path();b.ellipse(f(t+5)-6,-6,cs*17,17,0,0,tau);paint(b,'#000415cc','#409fa3',.6);
 for(let i=0;i<3;i++){let p=path();p.arc(f(t+5)-13+i*3,-16-i*6,4-i,0,tau);paint(p,'#c5f8efaa')}
}
