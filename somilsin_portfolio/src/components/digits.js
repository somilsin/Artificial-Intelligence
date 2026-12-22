export function registerDigits() {
if(typeof window==='undefined'||customElements.get('study-digits'))return;
const KIND='digits';
const MARKUP="<style>:host{display:block;color-scheme:dark;font:16px/1.5 \"DM Sans\",\"Segoe UI\",sans-serif;letter-spacing:normal;text-transform:none;text-align:left;container-type:inline-size}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nsection{--accent:#ffc090;color:#f8eee5;background:radial-gradient(ellipse at 18% 0%,#34251f,transparent 58%),#111012;border:1px solid #ffffff25;border-radius:18px;display:grid;grid-template-columns:43% 57%;align-items:center;overflow:hidden;isolation:isolate}\n.copy{padding:clamp(22px,3.6cqw,54px);padding-right:2cqw;z-index:1}\nsmall{display:block;letter-spacing:.16em;font:600 11px/1.6 Consolas,monospace;letter-spacing:.15em;color:var(--accent)}\nh2{font:500 clamp(32px,4.2cqw,64px)/1.04 \"Space Grotesk\",\"Segoe UI\",sans-serif;letter-spacing:-.05em;margin:.42em 0}\np{color:#d7d2ce;max-width:48ch;margin:14px 0;font-size:clamp(15px,1.46cqw,18px);line-height:1.5}\nnav{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 14px}\nbutton{cursor:pointer;min-height:44px;min-width:44px;border:1px solid #ffffff40;border-radius:24px;background:#ffffff05;color:inherit;font:600 14px \"Segoe UI\",sans-serif;padding:9px 16px}\nbutton:hover{border-color:var(--accent)}\nbutton[aria-pressed=true],.reveal{background:var(--accent);color:#141414;border-color:transparent}\nbutton:disabled{cursor:default;opacity:.56}\na{color:var(--accent);text-underline-offset:5px;display:inline-block;padding:8px 0;margin-right:18px;font-size:15px}\na:focus-visible,button:focus-visible{outline:3px solid white;outline-offset:3px}\nfigure{position:relative;margin:0;min-width:0}\nimg,canvas{display:block;width:100%;height:auto;aspect-ratio:8/5}\ncanvas{position:absolute;inset:0;pointer-events:none}\n.visual{position:relative}\n.digits .visual{cursor:pointer}\n.digits figure,.carts figure{mask-image:linear-gradient(to right,transparent,#000 10%)}\n.digits .visual,.carts .visual{mask-image:linear-gradient(transparent,#000 9%,#000 94%,transparent)}\n.digits .desc{min-height:5em}\n.caption{font:12px/1.55 \"Segoe UI\",sans-serif;color:#b9b2aa;margin:10px 0 0}\n.carts{--accent:#efce85;background:radial-gradient(ellipse at 22% 0%,#202a34,transparent 60%),#0b1016;border-radius:6px}\n.carts h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:400;letter-spacing:-.04em}\n.carts nav{margin:12px 0}\n.carts .desc{min-height:3.2em;color:#fcf3df}\n.carts button{border-radius:6px}\n.carts button[data-step=\"1\"][aria-pressed=true]{background:#8bddef}\n.infinity{--accent:#ffd493;background:#061323;border:none;border-radius:6px;display:block;height:100%}\n.infinity nav{justify-content:center;align-items:center;gap:12px;margin:0;padding:14px 8px 18px;background:linear-gradient(#030d1c,#071529)}\n.infinity button{font-size:19px;padding:6px 12px}\n.infinity button.reset{font-size:14px}\n.infinity .visual{cursor:grab;touch-action:pan-y pinch-zoom}\n.infinity img{user-select:none;-webkit-user-drag:none}\n.infinity .visual:active{cursor:grabbing}\n@container (max-width:820px){\n section{grid-template-columns:1fr}\n .copy{padding:22px 24px}\n .digits figure,.carts figure{mask-image:none;grid-row:1;background:#101114}\n .visual{max-width:600px;margin:auto}\n p{max-width:64ch}\n .digits .desc,.carts .desc{min-height:0}\n nav{margin:16px 0 10px}\n}\n@container (max-width:420px){\n .copy{padding:20px 16px}button{padding:9px 12px;font-size:13px}nav{gap:5px}\n}\n@media (prefers-reduced-motion:reduce),(max-width:700px){\n .infinity .visual{cursor:default;touch-action:auto}\n .infinity nav{display:none}\n}\n</style><section class=\"digits\"><div class=\"copy\">\n<small>01 &nbsp; / &nbsp; MACHINE LEARNING</small>\n<h2>How does a VAE remember a 7?</h2>\n<nav aria-label=\"Inspect the VAE\"><button data-step=\"0\" aria-pressed=\"true\">Input</button><button data-step=\"1\" aria-pressed=\"false\">Sampling</button><button data-step=\"2\" aria-pressed=\"false\">Output</button></nav>\n<p class=\"desc\" aria-live=\"polite\">I start with the pixels of a handwritten 7. Which details will the encoder keep?</p>\n<a class=\"resource\" href=\"https://thesomilsingh.substack.com/p/how-vaes-learn-to-generate-new-images\" target=\"_blank\" rel=\"noopener\">See the encoder ↗</a>\n<p class=\"caption\">Illustrated example · Select any stage to explore it.</p></div><figure><div class=\"visual\"><img loading=\"lazy\" width=\"1280\" height=\"800\"><canvas width=\"1120\" height=\"700\" hidden aria-hidden=\"true\"></canvas></div></figure></section>";
function paint(canvas,mode=0,angle=0){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,S=w/800;
  c.setTransform(S,0,0,S,0,0);
  const {PI,sin,cos,pow,abs,exp,sqrt}=Math;
  let seed=128;
  const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
  function fill(color,x=0,y=0,a=800,b=500){c.fillStyle=color;c.fillRect(x,y,a,b)}
  function glow(x,y,r,col){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,'transparent');fill(g,x-r,y-r,r*2,r*2)
  }
  function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=color;c.fill()}
  function line(points,col,width=1,solid=false){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(solid){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=width;c.stroke()}
  }
  function label(t,x,y,color,size=16){
    c.fillStyle=color;c.textAlign='center';c.font=size+'px Consolas,monospace';c.fillText(t,x,y)
  }
  function sky(stops){
    let g=c.createLinearGradient(0,0,0,500);
    stops.forEach(([n,k])=>g.addColorStop(n,k));fill(g)
  }
  sky([[0,'#141315'],[1,'#08090b']]);
  glow(400,215,337,'#77392074');glow(670,245,236,'#313b5366');
  for(let i=0;i<880;i++)dot(rnd()*800,rnd()*500,.72,'#ffecdd30');
  function project(x,y,z){
    let a=.34+angle, X=x*cos(a)-z*sin(a),Z=x*sin(a)+z*cos(a),f=1250/(1250-Z);
    return [393+X*f,231+(y+.18*Z)*f,Z]
  }
  for(let j=-22;j<=22;j++){
    line([project(j*34,151,-710),project(j*34,151,620)],'#f0cfab12');
    line([project(-880,151,j*34),project(880,151,j*34)],'#f0cfab12')
  }
  const pos=[-262,0,253];
  for(let i=0;i<48;i++){
    let y=rnd()*180-90,z=rnd()*90-45;
    line([project(-239,y,z),project(0,y*.34,z*.5),project(229,y,z)],'#ffbb8240',.7)
  }
  function plate(id){
    let x=pos[id],bright=id===mode;
    let at=(u,v,d=0)=>project(x+u*.79+d,v,u*.74-d);
    for(let d of [-27,-15,0]){
      let p=[at(-89,-112,d),at(89,-112,d),at(89,112,d),at(-89,112,d)];
      line(p,d?'#47393180':'#211f21',1,true);
      line([...p,p[0]],bright?'#ffc297':'#b8998066',d?1:1.9)
    }
    let glyph=['00000000000','01111111110','01111111110','00000001110','00000011100','00000011000','00000111000','00001110000','00001100000','00011100000','00011000000','00111000000','00110000000','00000000000'];
    for(let i=0;i<14;i++)for(let j=0;j<11;j++){
      let u=j*15-82,v=i*15-105,on=+glyph[i][j];
      let val=id===0?on:on*.68+.12*Number(glyph[i][j-1]||0)+.1*Number(glyph[i][j+1]||0)+.1*Number(glyph[i-1]?.[j]||0);
      line([at(u,v),at(u+13,v),at(u+13,v+13),at(u,v+13)],val?'rgba(255,197,141,'+val+')':'#393538',1,true)
    }
  }
  plate(0);
  let cloud=[];
  for(let i=0;i<950;i++){
    let n=()=>rnd()+rnd()+rnd()-1.5;
    cloud.push(project(n()*75,n()*105,n()*77))
  }
  glow(393,231,109,'#ff8f4d50');
  cloud.sort((a,b)=>a[2]-b[2]).forEach(([x,y,z])=>dot(x,y,1.65+z*.009,z>10?'#ffe5c2':'#ff995bb5'));
  for(let i=0;i<4;i++){
    let ring=[];
    for(let j=0;j<=100;j++){
      let t=j*.02*PI;ring.push(project(82*cos(t)*cos(i*.8),116*sin(t),82*cos(t)*sin(i*.8)))
    }
    line(ring,mode===1?'#ffdec4bf':'#ffc49855',1.1)
  }
  plate(2);
  pos.forEach((x,i)=>{
    let [X,Y]=project(x,153,0);
    dot(X,Y,11,'#191519');dot(X,Y,i===mode?7:4,i===mode?'#ffbd87':'#9e9085');
    label(['01   INPUT','02   LATENT','03   OUTPUT'][i],X,Y+36,i===mode?'#ffc597':'#c2b9b1',17)
  });
}

class ModelStudy extends HTMLElement{
  connectedCallback(){
    if(this.shadowRoot)return;
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=MARKUP;
    const poster=root.querySelector('img');
    poster.alt="Illustration of a pixelated seven, a cloud of possible latent points and a reconstructed seven.";
    poster.src=this.getAttribute('poster');
    const find=s=>root.querySelector(s),canvas=find('canvas'),visual=find('.visual');
    const buttons=[...root.querySelectorAll('[data-step]')];
    const desc=find('.desc'),reveal=find('.reveal'),resource=find('.resource');
    let angle=0,mode=0,queued=false;
    function draw(){
      queued=false;
      try{
        paint(canvas,mode,angle);
        canvas.hidden=false
      }catch(err){canvas.hidden=true;console.error(err)}
    }
    function update(){
      if(!queued){queued=true;requestAnimationFrame(draw)}
    }
    if(KIND==='digits'){
      const notes=[
        ['I start with the pixels of a handwritten 7. Which details will the encoder keep?', 'See the encoder','https://thesomilsingh.substack.com/p/how-vaes-learn-to-generate-new-images'],
        ['The encoder gives me a mean and a spread for each latent dimension. I sample one point from that distribution.', 'Explore the maths','https://thesomilsingh.substack.com/p/why-a-vae-needs-kl-divergence-variational'],
        ['The decoder turns that sample back into pixels. The 7 is still there, but look at the softer edges.', 'Watch my VAE demo','https://www.youtube.com/watch?v=Dd-k03EHi2s']
      ];
      function select(i){
        mode=i;
        buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        const [text,title,href]=notes[i];
        desc.textContent=text;resource.textContent=title+' ↗';resource.href=href;
        update()
      }
      buttons.forEach((b,i)=>b.onclick=()=>select(i));
      visual.onclick=e=>{
        let box=visual.getBoundingClientRect(),x=(e.clientX-box.left)/box.width;
        select(x<.32?0:x<.66?1:2)
      }
    }
    if(KIND==='carts'){
      function select(n){
        mode=n;
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(n===Number(b.dataset.step))));
        reveal.disabled=false;
        desc.textContent=n<0?'Cart A is moving left at 1 m/s. Where will it be one second later?':'Cart B is moving right at 1 m/s. Where will it be one second later?';
        update()
      }
      buttons.forEach(b=>b.onclick=()=>select(Number(b.dataset.step)));
      reveal.onclick=()=>{
        if(Math.abs(mode)!==1)return;
        mode*=2;reveal.disabled=true;
        desc.textContent=mode<0?'A ends at −1 m. The cart kept moving left even without a push.':'B ends at +1 m. Same start, same action. The velocity changed the answer.';
        update()
      };
      find('.reset').onclick=()=>{
        mode=0;buttons.forEach(b=>b.setAttribute('aria-pressed','false'));
        reveal.disabled=true;desc.textContent='Pick a cart to see what its velocity tells us.';update()
      }
    }
    if(KIND==='infinity'){
      const still=matchMedia('(prefers-reduced-motion:reduce), (max-width:700px)');
      let drag=null;
      function turn(a){
        if(still.matches)return;
        angle=a;update()
      }
      still.onchange=()=>{angle=0;drag=null;canvas.hidden=true};
      visual.onpointerdown=e=>{
        if(still.matches||e.button!==0)return;
        visual.setPointerCapture(e.pointerId);drag=[e.clientX,angle]
      };
      visual.onpointermove=e=>{if(drag)turn(drag[1]+(e.clientX-drag[0])*.009)};
      visual.onlostpointercapture=()=>{drag=null};
      find('.left').onclick=()=>turn(angle-.35);
      find('.right').onclick=()=>turn(angle+.35);
      find('.reset').onclick=()=>turn(0)
    }
  }
}
customElements.define('study-'+KIND,ModelStudy);

}
