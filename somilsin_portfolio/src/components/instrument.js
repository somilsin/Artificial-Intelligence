export function instrument(canvas,model,sep=.65,az=37,amount=.56){
 const g=canvas.getContext('2d'),{cos,sin,sqrt,PI,hypot}=Math,k=canvas.width/900,ta=PI*2;
 g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,900,710);g.translate(450,358);
 const gold='#ffb876',ice='#8bd6ff',pale='#d2e4f3',black='#090f19';
 function line(a,b,w,c){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(...a.slice(0,2));g.lineTo(...b.slice(0,2));g.stroke()}
 function circle(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,ta);g.fill()}
 function metal(x,y,X,Y,colors){let f=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f}
 const silver=['#304257','#95adc0','#eaf4f9','#8096aa','#4a6079','#293d54','#111b2d'],steel=['#0c1526','#617b95','#20334a','#101b2d','#060b13'];
 function spot(x,y,r,c){let f=g.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c+'b3');f.addColorStop(1,c+'00');circle(x,y,r,f)}
 const rot=(az-25)*PI/180;
 let T=model===1?.29:.36;
 function project(x,y,z){let h=x*sin(rot)+z*cos(rot);return [x*cos(rot)-z*sin(rot),y*cos(T)+h*sin(T),h*cos(T)-y*sin(T)]}
 g.lineCap='round';
 if(model===1){
   for(let j=-4;j<=4;j++){line(project(-330,242,j*43),project(330,242,j*43),.7,'#8dc9ff38');line(project(j*74,242,-170),project(j*74,242,170),.7,'#8dc9ff38')}
   const arm=(p,q,r,palette)=>{
      let dx=q[0]-p[0],dy=q[1]-p[1],len=hypot(dx,dy);g.save();g.translate(p[0],p[1]);g.rotate(Math.atan2(dy,dx));g.beginPath();g.roundRect(0,-r,len,2*r,Math.min(r*.45,len/2));g.fillStyle=metal(0,-r,0,r,palette);g.fill();g.lineWidth=1;g.strokeStyle='#a6c7df99';g.stroke();g.restore()
   };
   function hub(p,r){
     g.save();g.translate(p[0],p[1]);g.rotate(.23);g.scale(1-.27*Math.abs(sin(rot)),1);
     for(let [a,c] of [[1,steel],[.95,silver],[.88,steel],[.78,steel],[.74,[gold,'#654028',gold]],[.71,steel],[.55,silver],[.41,steel],[.23,steel],[.12,[ice,'#176cab']]])circle(0,0,a*r,metal(-r*a,-r*a,r*a,r*a,c));
     for(let i=0;i<32;i++){let a=i*ta/32;line([r*.88*cos(a),r*.88*sin(a)],[r*.92*cos(a),r*.92*sin(a)],1.2,black)}
     for(let i=0;i<8;i++)circle(r*.64*cos(i*ta/8),r*.64*sin(i*ta/8),r*.039,'#9aafc3');
     spot(0,0,r*.34,ice);g.restore();
   }
   let s=sep*83;
   let base=project(-145,241,0),a=project(-145,133,0),b=project(-73-s,-143-s*.55,0),c=project(115+s,-126+s*.4,0),d=project(191+s,-10+s*.45,0);
   g.save();g.translate(...base.slice(0,2));
   for(let [h,r,y,p] of [[40,138,0,steel],[13,136,-25,silver],[6,124,-39,[gold,'#613a26',gold]],[48,115,-44,steel],[18,100,-76,silver]]){
     let f=metal(-r,0,r,0,p);g.fillStyle=f;g.fillRect(-r,y-h,r*2,h);g.beginPath();g.ellipse(0,y,r,r*.21,0,0,ta);g.fill();g.beginPath();g.ellipse(0,y-h,r,r*.21,0,0,ta);g.fillStyle='#253951';g.fill();g.strokeStyle='#8da9b9';g.lineWidth=1;g.stroke()
   }g.restore();
   const offset=(p,x,y)=>[p[0]+x,p[1]+y],mix=(p,q,v)=>[p[0]*(1-v)+q[0]*v,p[1]*(1-v)+q[1]*v];
   g.beginPath();g.moveTo(...a.slice(0,2));g.bezierCurveTo(a[0]-182,a[1]-93,b[0]-138,b[1]-146,b[0],b[1]);g.bezierCurveTo(b[0]+90,b[1]-85,c[0]-63,c[1]-85,c[0],c[1]);
   for(let [w,col] of [[17,black],[7,'#495f74'],[2,gold]]){g.lineWidth=w;g.strokeStyle=col;g.stroke()}
   for(let [v,w,R] of [[a,b,56],[b,c,44],[c,d,31]]){
     arm(v,w,R,steel);arm(mix(v,w,.12),mix(v,w,.88),R*.92,silver);arm(mix(v,w,.24),mix(v,w,.76),R*.42,steel);
     let e=mix(v,w,.33),f=mix(v,w,.67);line(e,f,2.2,ice);
     for(let i=0;i<=8;i++){let p=mix(e,f,i/8);circle(...p,2,pale)}
   }
   for(let [p,r] of [[a,87],[b,76],[c,60],[d,41]])hub(p,r);
   let wrist=offset(d,0,59);arm(offset(d,0,28),wrist,31,steel);arm(offset(wrist,-53,6),offset(wrist,53,6),14,silver);
   for(let sign of [-1,1]){
     let e=offset(wrist,sign*39,7),f=offset(wrist,sign*(30+amount*54),55),h=offset(wrist,sign*(10+amount*53),111);
     arm(e,f,13,steel);arm(f,h,11,silver);hub(e,15);hub(f,14);line(h,offset(h,0,-16),6,gold)
   }
   return
 }
 let seed=9157;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const pts=[],cells=[],traces=[];
 function node(side,u,v){
   let x=cos(u)*sin(v),y=-cos(v),z=sin(u)*sin(v);
   let gyri=1+.048*cos(15*u+4*sin(v*6)+1.4*cos(7*u))*sin(v)**2+.046*sin(19*v+3*sin(5*u)*sin(v))+.021*sin(36*u+18*v)*sin(v);
   let X=side*(12+sep*82+111*(1+gyri*x)),Y=(y*205-50)*gyri+19*z+36*Math.max(-z,0)**2-18*Math.abs(x),Z=z*270*gyri;
   return project(X,Y,Z)
 }
 for(let s of [-1,1]){
  for(let j=1;j<43;j++)for(let i=0;i<87;i++){
    let u=ta*i/87,v=PI*j/43,p=node(s,u,v),q=node(s,u+ta/87,v),n=node(s,u,v+.073);
    let glow=rand()<amount*.054;
    cells.push([p,q,n,glow,rand(),s])
  }
  for(let j=0;j<23;j++){
    let v=PI*(.12+rand()*.76),phase=rand()*ta,prev;
    for(let i=0;i<85;i++){
      let u=i*ta/84,p=node(s,u,v+.067*cos(u*6+phase)+.03*sin(11*u+phase));
      if(prev)traces.push([prev,p,j%7===0]);prev=p
    }
  }
  for(let j=0;j<25;j++){
    let prev;
    for(let i=0;i<46;i++){
     let t=i/45,p=project(s*((127+sep*82)*Math.pow(1-t,2)+rand()*4+15*cos(j*.6)),45+235*t+13*cos(j),80-174*t+31*sin(j));
     if(prev)line(prev,p,1,j%6===0?'#ffb876bf':'#91cffc80');prev=p
    }
  }
 }
 for(let j=0;j<Math.round(26*amount);j++){
  let v=rand()*1.4+.7,u=PI+(rand()-.5)*1.2,p=node(-1,u,v),q=node(1,u,v);
  line(p,q,1,'#ffbb7457');let t=rand(),x=p[0]*(1-t)+q[0]*t,y=p[1]*(1-t)+q[1]*t;spot(x,y,11,gold);circle(x,y,2,gold)
 }
 cells.sort((a,b)=>a[0][2]-b[0][2]);
 for(let [p,q,n,glow,t,s] of cells){
   let depth=Math.min(1,Math.max(.09,(p[2]+260)/525)),col=s<0?'#96d7ff':'#74bde9';
   g.globalAlpha=depth*.29;line(p,q,.86,col);line(p,n,.96,col);
   g.globalAlpha=depth*.92;circle(p[0],p[1],.6+depth*(.4+t*1.22),t>.88?'#e3f5ff':col);
   if(glow){spot(p[0],p[1],15,gold);circle(p[0],p[1],2+amount*1.8,gold)}
 }
 for(let [p,q,a] of traces){g.globalAlpha=Math.min(.85,Math.max(.035,(p[2]+140)/500));line(p,q,a?2:1.4,a?gold:'#c2efff')}
 g.globalAlpha=1
}
