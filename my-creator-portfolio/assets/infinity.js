(() => {
if(typeof window==='undefined'||customElements.get('study-infinity'))return;
const KIND='infinity';
const MARKUP="<style>:host{display:block;color-scheme:dark;font:16px/1.5 \"DM Sans\",\"Segoe UI\",sans-serif;letter-spacing:normal;text-transform:none;text-align:left;container-type:inline-size}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nsection{--accent:#ffc090;color:#f8eee5;background:radial-gradient(ellipse at 18% 0%,#34251f,transparent 58%),#111012;border:1px solid #ffffff25;border-radius:18px;display:grid;grid-template-columns:43% 57%;align-items:center;overflow:hidden;isolation:isolate}\n.copy{padding:clamp(22px,3.6cqw,54px);padding-right:2cqw;z-index:1}\nsmall{display:block;letter-spacing:.16em;font:600 11px/1.6 Consolas,monospace;letter-spacing:.15em;color:var(--accent)}\nh2{font:500 clamp(32px,4.2cqw,64px)/1.04 \"Space Grotesk\",\"Segoe UI\",sans-serif;letter-spacing:-.05em;margin:.42em 0}\np{color:#d7d2ce;max-width:48ch;margin:14px 0;font-size:clamp(15px,1.46cqw,18px);line-height:1.5}\nnav{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 14px}\nbutton{cursor:pointer;min-height:44px;min-width:44px;border:1px solid #ffffff40;border-radius:24px;background:#ffffff05;color:inherit;font:600 14px \"Segoe UI\",sans-serif;padding:9px 16px}\nbutton:hover{border-color:var(--accent)}\nbutton[aria-pressed=true],.reveal{background:var(--accent);color:#141414;border-color:transparent}\nbutton:disabled{cursor:default;opacity:.56}\na{color:var(--accent);text-underline-offset:5px;display:inline-block;padding:8px 0;margin-right:18px;font-size:15px}\na:focus-visible,button:focus-visible{outline:3px solid white;outline-offset:3px}\nfigure{position:relative;margin:0;min-width:0}\nimg,canvas{display:block;width:100%;height:auto;aspect-ratio:8/5}\ncanvas{position:absolute;inset:0;pointer-events:none}\n.visual{position:relative}\n.digits .visual{cursor:pointer}\n.digits figure,.carts figure{mask-image:linear-gradient(to right,transparent,#000 10%)}\n.digits .visual,.carts .visual{mask-image:linear-gradient(transparent,#000 9%,#000 94%,transparent)}\n.digits .desc{min-height:5em}\n.caption{font:12px/1.55 \"Segoe UI\",sans-serif;color:#b9b2aa;margin:10px 0 0}\n.carts{--accent:#efce85;background:radial-gradient(ellipse at 22% 0%,#202a34,transparent 60%),#0b1016;border-radius:6px}\n.carts h2{font-family:\"Cormorant Garamond\",Georgia,serif;font-weight:400;letter-spacing:-.04em}\n.carts nav{margin:12px 0}\n.carts .desc{min-height:3.2em;color:#fcf3df}\n.carts button{border-radius:6px}\n.carts button[data-step=\"1\"][aria-pressed=true]{background:#8bddef}\n.infinity{--accent:#ffd493;background:#061323;border:none;border-radius:6px;display:block;height:100%}\n.infinity nav{justify-content:center;align-items:center;gap:12px;margin:0;padding:14px 8px 18px;background:linear-gradient(#030d1c,#071529)}\n.infinity button{font-size:19px;padding:6px 12px}\n.infinity button.reset{font-size:14px}\n.infinity .visual{cursor:grab;touch-action:pan-y pinch-zoom}\n.infinity img{user-select:none;-webkit-user-drag:none}\n.infinity .visual:active{cursor:grabbing}\n@container (max-width:820px){\n section{grid-template-columns:1fr}\n .copy{padding:22px 24px}\n .digits figure,.carts figure{mask-image:none;grid-row:1;background:#101114}\n .visual{max-width:600px;margin:auto}\n p{max-width:64ch}\n .digits .desc,.carts .desc{min-height:0}\n nav{margin:16px 0 10px}\n}\n@container (max-width:420px){\n .copy{padding:20px 16px}button{padding:9px 12px;font-size:13px}nav{gap:5px}\n}\n@media (prefers-reduced-motion:reduce),(max-width:700px){\n .infinity .visual{cursor:default;touch-action:auto}\n .infinity nav{display:none}\n}\n</style><section class=\"infinity\"><figure><div class=\"visual\"><img loading=\"lazy\" width=\"1280\" height=\"800\"><canvas width=\"1120\" height=\"700\" hidden aria-hidden=\"true\"></canvas></div><nav aria-label=\"Rotate the sculpture\"><button class=\"left\" aria-label=\"Rotate left\">↶</button><button class=\"reset\">Reset view</button><button class=\"right\" aria-label=\"Rotate right\">↷</button></nav></figure></section>";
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
  sky([[0,'#020914'],[.36,'#072245'],[.66,'#245485'],[.729,'#92a9bd'],[.73,'#09182a'],[.75,'#365371'],[1,'#030d1c']]);
  glow(405,358,243,'#ffc39865');
  for(let i=0;i<1900;i++){
    let x=rnd()*800,y=rnd()*335,r=pow(rnd(),6)*1.2+.15;
    c.globalAlpha=(.22+.78*rnd())*(1-y/350);
    dot(x,y,r,'#d6e8ff');if(r>1.21)glow(x,y,6,'#a1ccff94')
  }
  c.globalAlpha=1;
  for(let i=0;i<1600;i++){
    let x=rnd()*800,y=368+rnd()*132;
    fill(rnd()>.6?'#a3d5ff15':'#030e1c30',x,y,2+36*rnd(),rnd()*1.6)
  }
  // Closed tube around a spatial figure eight. Project each cross section into the camera.
  const orbit=t=>[247*cos(t),108*sin(2*t),86*sin(t)];
  function turn([x,y,z]){
    let a=angle+.19,b=-.16;
    let X=x*cos(a)-z*sin(a),Z=x*sin(a)+z*cos(a);
    return [X,y*cos(b)-Z*sin(b),Z*cos(b)+y*sin(b)]
  }
  function project(p){let [x,y,z]=turn(p),f=1350/(1350-z);return [400+x*f,189+y*f,z]}
  function unit(p){let n=Math.hypot(...p);return p.map(x=>x/n)}
  function cross([a,b,d],[x,y,z]){return [b*z-d*y,d*x-a*z,a*y-b*x]}
  const N=264,M=46,rows=[],faces=[];
  for(let i=0;i<N;i++){
    let t=i*PI*2/N,p=orbit(t),T=unit([-247*sin(t),216*cos(2*t),86*cos(t)]),
      A=unit(cross(T,[0,0,1])),B=cross(T,A),row=[];
    for(let j=0;j<M;j++){
      let v=j*2*PI/M;
      let normal=A.map((a,k)=>a*cos(v)+B[k]*sin(v));
      let point=p.map((a,k)=>a+(21+4*cos(2*t))*normal[k]);
      row.push([project(point),turn(normal)])
    }
    rows.push(row)
  }
  let path=rows.map((_,i)=>project(orbit(i*2*PI/N)));
  path.push(path[0]);c.save();c.filter='blur('+(S*22)+'px)';line(path,'#ff982966',44);c.restore();
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
    let l=(i+1)%N,k=(j+1)%M;
    let verts=[rows[i][j],rows[i][k],rows[l][k],rows[l][j]];
    let [x,y,z]=unit([0,1,2].map(d=>verts.reduce((r,v)=>r+v[1][d],0)));
    if(z<-.25)continue;
    let r=2*y*z,u=2*x*z;
    let f=.38-.23*y+.13*sin(7*r+u)+.14*cos(10*u-7*r);
    let stripe=(d,width)=>exp(-pow(d/width,2));
    let key=stripe(r+.64-u*.3,.24)+.65*stripe(r-.86,.11)+.67*stripe(u+.82,.12);
    let edge=pow(1-abs(z),3),hot=stripe(z-.34,.18)+stripe(z-.9,.065);
    let color='rgb('+[184*f+190*key+213*edge+225*hot,86*f+145*key+141*edge+157*hot,36*f+125*key+81*edge+117*hot].map(Math.round).join(',')+')';
    faces.push([verts.reduce((a,v)=>a+v[0][2],0),verts.map(v=>v[0]),color])
  }
  faces.sort((a,b)=>a[0]-b[0]);
  c.lineJoin='round';
  for(let [,p,k] of faces){line(p,k,1,true);line([...p,p[0]],k,.86)}
  for(let i of [9,91,146,204]){
    let [x,y]=path[i]; glow(x,y,43,'#ffab5a66');glow(x,y,9,'#fff1adad')
  }
  for(let i=0;i<620;i++){
    let [x,y]=path[Math.floor(rnd()*N)];
    c.globalAlpha=.04+.28*rnd();fill('#ffb779',x+rnd()*43-24,368+(353-y)*.43+rnd()*16,2+rnd()*22,.4+rnd())
  }
  c.globalAlpha=1;
}

class ModelStudy extends HTMLElement{
  connectedCallback(){
    if(this.shadowRoot)return;
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=MARKUP;
    const poster=root.querySelector('img');
    poster.alt="A polished gold infinity loop suspended above water under a starry night sky.";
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

})();
