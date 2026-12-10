"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./HeroPourPreview.css";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

export default function HeroPourPreview() {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const clock = useRef(0);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let previous = 0;
    const tick = (now: number) => {
      if (previous) clock.current += Math.min(now - previous, 50);
      previous = now;
      const p = Math.min(clock.current / 12000, 1);
      setProgress(p);
      if (p < 1) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);
  const turn = ease((progress - .15) / .28);
  const returning = ease((progress - .82) / .15);
  const angle = -112 * turn * (1 - returning);
  const mouthX = 350 - 50 * turn * (1 - returning);
  const mouthY = 80 + 145 * turn * (1 - returning);
  const stream = ease((progress - .44) / .035) * (1 - ease((progress - .77) / .035));
  const fill = ease((progress - .46) / .32);
  const surfaceY = 588 - fill * 144;
  const glass = ease((progress - .22) / .16);
  const replay = () => { clock.current = 0; setProgress(0); setPlaying(true); };
  return <section className="pour-preview">
    <header className="pour-nav"><Link href="/" aria-label="Nandi Farms home"><img src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" /></Link><nav aria-label="Main navigation"><Link href="/shop">Shop</Link><Link href="/categories">Category</Link><Link href="/about">About Us</Link><Link href="/contact">Contact Us</Link></nav><Link className="pour-basket" href="/checkout">Your basket ↗</Link></header>
    <div className="pour-layout"><div className="pour-copy"><p className="pour-kicker">FROM OUR FARM, WITH CARE</p><h1>Goodness.<br /><em>In every pour.</em></h1><p>It started with our family.<br />Now, a little part of your every day.</p><div className="pour-links"><Link href="/shop">Shop the farm ↗</Link><Link href="/about">Our story</Link></div></div>
    <svg className="pour-scene" viewBox="0 0 700 650" role="img" aria-label="Milk bottle rotates, tilts and pours a stream into a filling glass">
      <defs><linearGradient id="pour-milk"><stop stopColor="#dcd4be"/><stop offset=".4" stopColor="#fffdf3"/><stop offset=".7" stopColor="#f7f3e7"/><stop offset="1" stopColor="#ded7c5"/></linearGradient><linearGradient id="pour-glass"><stop stopColor="#fff" stopOpacity=".65"/><stop offset=".2" stopColor="#fff" stopOpacity=".05"/><stop offset=".8" stopColor="#fff" stopOpacity=".1"/><stop offset="1" stopColor="#fff" stopOpacity=".65"/></linearGradient><clipPath id="pour-inside"><path d="M222 406 Q300 385 378 406 L360 584 Q300 607 240 584Z"/></clipPath><radialGradient id="pour-shadow"><stop stopColor="#364934" stopOpacity=".18"/><stop offset="1" stopColor="#364934" stopOpacity="0"/></radialGradient></defs>
      <ellipse cx="330" cy="610" rx="180" ry="24" fill="url(#pour-shadow)"/>
      <g opacity={glass}>
        <ellipse cx="300" cy="406" rx="80" ry="16" fill="#fff" fillOpacity=".1" stroke="#8f9c94" strokeOpacity=".55"/>
        <g clipPath="url(#pour-inside)"><rect x="218" y={surfaceY} width="165" height={610-surfaceY} fill="url(#pour-milk)"/><ellipse cx="300" cy={surfaceY} rx="76" ry="12" fill="#fffdf5"/><ellipse cx="300" cy={surfaceY} rx={14+Math.sin(progress*150)*5} ry="4" fill="none" stroke="#d7cebb" opacity={stream}/></g>
      </g>
      <g opacity={stream}><path d={`M ${mouthX-3} ${mouthY+4} C ${mouthX-13} ${mouthY+50}, 300 330, 300 ${surfaceY}`} fill="none" stroke="url(#pour-milk)" strokeWidth="13" strokeLinecap="round"/><path d={`M ${mouthX-4} ${mouthY+8} Q 294 330 298 ${surfaceY}`} fill="none" stroke="#fffef9" strokeOpacity=".7" strokeWidth="3"/></g>
      <g opacity={glass}><path d="M220 406 L239 585 Q300 612 361 585 L380 406" fill="url(#pour-glass)" stroke="#a8b4ad" strokeWidth="2"/><path d="M220 406 Q300 435 380 406" fill="none" stroke="#fff" strokeWidth="3"/><path d="M235 428 L251 574 M366 428 L351 574" stroke="#fff" strokeOpacity=".7" strokeWidth="4"/><path d="M240 583 Q300 605 360 583" fill="none" stroke="#fff" strokeWidth="5"/></g>
      <g transform={`translate(${mouthX} ${mouthY}) rotate(${angle}) translate(-115 -12)`}>
        <image href="/nandi-motion/photos/milk-full.png" width="230" height="345" opacity={progress>.19 && progress<.96?1:0}/>
        <image href="/images/milk-full-capped.png" width="230" height="345" opacity={progress>.19 && progress<.96?0:1}/>
      </g>
    </svg></div>
    <div className="pour-controls"><span>Motion preview</span><button onClick={()=>progress===1?replay():setPlaying(!playing)}>{playing?"Pause":"Play"}</button><button onClick={replay}>Replay ↻</button><label>Sequence<input aria-label="Animation progress" type="range" min="0" max="1000" value={Math.round(progress*1000)} onChange={e=>{setPlaying(false);clock.current=Number(e.target.value)*12;setProgress(Number(e.target.value)/1000);}}/></label><span>{progress<.2?"01 / Bottle":progress<.44?"02 / Rotate":progress<.82?"03 / Pour":"04 / Settle"}</span></div>
  </section>;
}
