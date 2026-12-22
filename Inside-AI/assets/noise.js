(()=>{
function plot(canvas,noise=.28,azimuth=.47,focus=-1) {
 const c=canvas.getContext('2d'),{cos,sin,sqrt,log,PI}=Math,S=canvas.width/900;
 c.setTransform(S,0,0,S,0,0);c.clearRect(0,0,900,710);
 const colors=['#fcaa61','#a5ebdb','#c0afff','#88c6ff'];
 let seed=231;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const n=()=>sqrt(-2*log(rnd()))*cos(2*PI*rnd());
 function project(x,y,z){
   let X=x*cos(azimuth)-z*sin(azimuth),Z=z*cos(azimuth)+x*sin(azimuth);
   let depth=Z*.9-y*.435,f=815/(1020-depth);return [450+X*f,335+(y*.9+Z*.435)*f,f]
 }
 function line(p,q,k){c.strokeStyle=k;c.beginPath();c.moveTo(...p.slice(0,2));c.lineTo(...q.slice(0,2));c.stroke()}
 for(let i=-12;i<=12;i++){
   let k=i===0?'#a0b0cb77':'#a0b0cb25';line(project(i*26,192,-312),project(i*26,192,312),k);line(project(-312,192,i*26),project(312,192,i*26),k)
 }
 let pts=[];
 for(let j=0;j<4;j++){
   let center=[j&1?160:-160,j&2?130:-130,j===1||j===2?-78:78];
   for(let i=0;i<470;i++){
     let p=center.map(u=>u+26*n()),a=sqrt(1-noise),v=sqrt(noise);
     let coords=p.map(u=>a*u+v*n()*112);
     let [x,y,f]=project(...coords);
     pts.push({x,y,f,j});
   }
 }
 c.globalCompositeOperation='lighter';
 for(let {x,y,f,j} of pts.sort((p,q)=>p.f-q.f)){
   if(x<14||x>886||y<9||y>682)continue;
   c.fillStyle=colors[j];let strength=focus===-1||focus===j?1:.085;
   c.globalAlpha=.05*strength;c.beginPath();c.arc(x,y,8*f,0,PI*2);c.fill();
   c.globalAlpha=Math.min(.94,.77*f)*strength;c.beginPath();c.arc(x,y,2.65*f,0,PI*2);c.fill()
 }
 c.globalAlpha=1;c.globalCompositeOperation='source-over'
}

const find=s=>document.querySelector(s);
const canvas=find('.noise-exhibit canvas'),level=find('#lab-noise'),pills=[...document.querySelectorAll('.lab-pills button')];
let selected=-1,rotation=.47,drag=null,busy=false;
function draw(){
 busy=false;
 if(canvas.getContext('2d')){plot(canvas,+level.value/100,rotation,selected);canvas.classList.add('drawn')}
}
function update(){
 find('#lab-level').textContent=level.value+'%';
 pills.forEach((p,i)=>p.setAttribute('aria-pressed',String(i===selected+1)));
 find('.lab-caption').textContent=selected>=0?'Group '+pills[selected+1].textContent+' is highlighted. Change the noise level to follow the same points.':
 +level.value===100?'Only noise remains. The colours still tell you where the points began.':
 +level.value===0?'The original four groups. Select one and add noise to follow it.':'Colour marks the starting group. Drag the cloud to rotate.';
 if(!busy){busy=true;requestAnimationFrame(draw)}
}
pills.forEach((p,i)=>p.onclick=()=>{selected=i-1;update()});
level.oninput=update;
find('#lab-turn').onclick=()=>{rotation+=Math.PI/6;update()};
find('#lab-reset').onclick=()=>{rotation=.47;selected=-1;level.value='28';update()};
canvas.onpointerdown=e=>{if(e.button!==0)return;canvas.setPointerCapture(e.pointerId);drag=[rotation,e.clientX]};
canvas.onpointermove=e=>{if(drag){rotation=drag[0]+(e.clientX-drag[1])*.012;update()}};
canvas.onlostpointercapture=()=>{drag=null};
update();

})();