import { useState, useRef, useEffect } from "react";
import { drawLens } from "./lens.js";

import { instrument } from "./instrument.js";
const labels=["Camera","Robot","Brain"];
const presets=[[78,53,44],[65,37,56],[65,43,56]];
export default function Optics(){
  const [model,setModel]=useState(0), [auto,setAuto]=useState(false), [visible,setVisible]=useState(false);
  function select(i:number){
    setGap(presets[i][0]);setAngle(presets[i][1]);setIris(presets[i][2]);setModel(i);
  }
  useEffect(()=>{
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const check=()=>setAuto(!reduce.matches);
    check();reduce.addEventListener('change',check);
    let inView=false;
    const update=()=>setVisible(inView&&!document.hidden);
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update()},{threshold:.15});
    if(ref.current)observer.observe(ref.current);
    document.addEventListener('visibilitychange',update);
    return ()=>{observer.disconnect();reduce.removeEventListener('change',check);document.removeEventListener('visibilitychange',update)};
  },[]);
  useEffect(()=>{
    if(!auto||!visible)return;
    const timer=window.setTimeout(()=>select((model+1)%3),9000);
    return ()=>window.clearTimeout(timer);
  },[auto,visible,model]);
  const [gap,setGap]=useState(78),[angle,setAngle]=useState(53),[iris,setIris]=useState(44);
  const ref=useRef<HTMLCanvasElement>(null),drag=useRef<{x:number,a:number}|null>(null);
  useEffect(()=>{
    const id=requestAnimationFrame(()=>{
      if(ref.current && ref.current.getContext('2d') && typeof Path2D !== 'undefined' && Path2D.prototype.roundRect){
        if(model)instrument(ref.current,model,gap/100,angle,iris/100);
        else drawLens(ref.current,gap/100,angle,-20,iris/100);
        ref.current.dataset.ready="true";
      }
    });
    return ()=>cancelAnimationFrame(id);
  },[gap,angle,iris,model]);
  return <div className="op-unit">
    <div className="op-object"
      onPointerDown={e=>{if(e.button!==0)return;setAuto(false);drag.current={x:e.clientX,a:angle};e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerMove={e=>{if(drag.current)setAngle(Math.min(63,Math.max(11,Math.round(drag.current.a+(e.clientX-drag.current.x)*.27))))}}
      onLostPointerCapture={()=>{drag.current=null}}>
      <canvas ref={ref} className={"rotor-"+model} width="1440" height="1136" role="img" aria-label={["Camera lens, iris, rear optics and sensor","Industrial robot with articulated joints and a gripper","Illustrated neural connections across two hemispheres"][model]} style={{backgroundImage:'url('+import.meta.env.BASE_URL+'lens.webp)'}}/>
    </div>
    <div className="op-lower">
      <div className="rotor-nav" role="group" aria-label="Choose a model">
        {labels.map((label,i)=><button key={label} type="button" aria-pressed={i===model} onClick={()=>{setAuto(false);select(i)}}>{label}</button>)}
        <button type="button" onClick={()=>setAuto(!auto)}>{auto?'Pause':'Play'}</button>
      </div>
      <div className="op-cap"><span>{['Camera assembly','Robotic arm','Neural activity'][model]}</span><span>Drag to turn</span></div>
      <div className="op-controls" onPointerDown={()=>setAuto(false)} onKeyDown={()=>setAuto(false)}>
        <label>{model===1?'Reach':'Separation'} <input type="range" min="0" max="100" value={gap} onChange={e=>setGap(+e.currentTarget.value)}/></label>
        <label>Angle <input type="range" min="11" max="63" value={angle} onChange={e=>setAngle(+e.currentTarget.value)}/></label>
        <label>{['Aperture','Gripper','Activity'][model]} <input type="range" min="1" max="100" value={iris} onChange={e=>{setIris(+e.currentTarget.value);if(!model&&gap<64)setGap(78)}}/></label>
        <button type="button" title="Reset model" aria-label="Reset model" onClick={()=>{setAuto(false);select(model)}}>↺</button>
      </div>
    </div>
  </div>
}
