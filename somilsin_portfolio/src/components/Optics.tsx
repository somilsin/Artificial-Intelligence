import { useState, useRef, useEffect } from "react";
import { drawLens } from "./lens.js";

export default function Optics(){
  const [gap,setGap]=useState(78),[angle,setAngle]=useState(53),[iris,setIris]=useState(44);
  const ref=useRef<HTMLCanvasElement>(null),drag=useRef<{x:number,a:number}|null>(null);
  useEffect(()=>{
    const id=requestAnimationFrame(()=>{
      if(ref.current && ref.current.getContext('2d') && typeof Path2D !== 'undefined' && Path2D.prototype.roundRect){
        drawLens(ref.current,gap/100,angle,-20,iris/100);
        ref.current.dataset.ready="true";
      }
    });
    return ()=>cancelAnimationFrame(id);
  },[gap,angle,iris]);
  return <div className="op-unit">
    <div className="op-object"
      onPointerDown={e=>{if(e.button!==0)return;drag.current={x:e.clientX,a:angle};e.currentTarget.setPointerCapture(e.pointerId)}}
      onPointerMove={e=>{if(drag.current)setAngle(Math.min(63,Math.max(11,Math.round(drag.current.a+(e.clientX-drag.current.x)*.27))))}}
      onLostPointerCapture={()=>{drag.current=null}}>
      <canvas ref={ref} width="1440" height="1136" role="img" aria-label="Illustrated camera assembly with a front lens, iris, rear optics and sensor" style={{backgroundImage:'url('+import.meta.env.BASE_URL+'lens.webp)'}}/>
    </div>
    <div className="op-lower">
      <div className="op-cap"><span>Camera assembly</span><span>Drag to turn</span></div>
      <div className="op-controls">
        <label>Separation <input type="range" min="0" max="100" value={gap} onChange={e=>setGap(+e.currentTarget.value)}/></label>
        <label>Angle <input type="range" min="11" max="63" value={angle} onChange={e=>setAngle(+e.currentTarget.value)}/></label>
        <label>Aperture <input type="range" min="1" max="100" value={iris} onChange={e=>{setIris(+e.currentTarget.value);if(gap<64)setGap(78)}}/></label>
        <button type="button" title="Reset the lens" aria-label="Reset the lens" onClick={()=>{setGap(78);setAngle(53);setIris(44)}}>↺</button>
      </div>
    </div>
  </div>
}
