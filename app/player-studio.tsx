"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls, RoundedBox } from "@react-three/drei";
import { Activity, ChevronDown, CircleHelp, Download, Eye, Palette, RotateCcw, Save, Shirt, SlidersHorizontal, Sparkles, UserRound, WandSparkles } from "lucide-react";
import * as THREE from "three";

type Player = {
  name: string; position: string; number: string; skin: string; kit: string; shorts: string;
  hair: string; hairColor: string; boots: string; height: number; build: number;
  pace: number; shooting: number; passing: number; dribbling: number; defending: number; physical: number;
};
const initial: Player = {
  name: "YOUR PLAYER", position: "ST", number: "09", skin: "#b97855", kit: "#e8e8e4", shorts: "#20252d",
  hair: "short", hairColor: "#201a18", boots: "#e6e7e8", height: 1, build: 1,
  pace: 82, shooting: 79, passing: 74, dribbling: 86, defending: 38, physical: 72
};
const skinTones = ["#f0cfb5", "#dca987", "#b97855", "#925b42", "#684332"];
const hairColors = ["#171514", "#39251d", "#765035", "#c5a16d", "#a9adb2"];
const kitColors = ["#e8e8e4", "#151a22", "#b82f3c", "#214d91", "#267454", "#e0b63f", "#653f86"];
const hairStyles = ["short", "fade", "curly", "long"];
const statKeys = ["pace", "shooting", "passing", "dribbling", "defending", "physical"] as const;

function Athlete({ p, motion }: { p: Player; motion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (root.current) {
      root.current.position.y = -1.34 + (motion ? Math.sin(t * 2.1) * 0.025 : 0);
      root.current.rotation.y = motion ? Math.sin(t * 0.45) * 0.035 : 0;
    }
    if (head.current) head.current.rotation.y = motion ? Math.sin(t * 0.7) * 0.035 : 0;
  });
  const skin = useMemo(() => new THREE.MeshStandardMaterial({ color: p.skin, roughness: 0.72 }), [p.skin]);
  const fabric = useMemo(() => new THREE.MeshStandardMaterial({ color: p.kit, roughness: 0.86 }), [p.kit]);
  const shorts = useMemo(() => new THREE.MeshStandardMaterial({ color: p.shorts, roughness: 0.9 }), [p.shorts]);
  const hair = useMemo(() => new THREE.MeshStandardMaterial({ color: p.hairColor, roughness: 0.95 }), [p.hairColor]);
  const boots = useMemo(() => new THREE.MeshStandardMaterial({ color: p.boots, roughness: 0.6 }), [p.boots]);
  return <group ref={root} position={[0, -1.34, 0]} scale={[p.build, p.height, p.build]}>
    {/* connected, layered athletic silhouette */}
    <mesh position={[0, 2.66, 0]} castShadow material={skin}><capsuleGeometry args={[0.105, 0.24, 8, 20]} /></mesh>
    <group ref={head} position={[0, 3.08, 0]}>
      <mesh castShadow material={skin}><sphereGeometry args={[0.255, 40, 32]} /></mesh>
      <mesh position={[0, -0.045, 0.205]} material={skin}><sphereGeometry args={[0.07, 20, 16]} /></mesh>
      <mesh position={[-0.09, 0.025, 0.226]}><sphereGeometry args={[0.018, 12, 12]} /><meshStandardMaterial color="#211b19" /></mesh>
      <mesh position={[0.09, 0.025, 0.226]}><sphereGeometry args={[0.018, 12, 12]} /><meshStandardMaterial color="#211b19" /></mesh>
      <mesh position={[0, -0.065, 0.238]}><boxGeometry args={[0.065, 0.012, 0.012]} /><meshStandardMaterial color="#633b32" /></mesh>
      {p.hair !== "long" && <mesh position={[0, 0.13, -0.005]} scale={[1.02, 0.64, 1.02]} material={hair}><sphereGeometry args={[0.25, 32, 24]} /></mesh>}
      {p.hair === "fade" && <mesh position={[0, 0.075, 0]} scale={[1.01, 0.18, 1.01]} material={hair}><sphereGeometry args={[0.252, 32, 16]} /></mesh>}
      {p.hair === "curly" && Array.from({ length: 13 }, (_, i) => {
        const a = (i / 13) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * 0.16, 0.17 + Math.sin(a) * 0.035, Math.sin(a) * 0.14]} material={hair}><sphereGeometry args={[0.09, 14, 12]} /></mesh>;
      })}
      {p.hair === "long" && <><mesh position={[0, 0.14, -0.01]} scale={[1.02, 0.6, 1.02]} material={hair}><sphereGeometry args={[0.25, 32, 24]} /></mesh><mesh position={[0, -0.09, -0.12]} material={hair}><capsuleGeometry args={[0.22, 0.45, 8, 16]} /></mesh></>}
    </group>
    {/* chest and shoulders */}
    <mesh position={[0, 2.28, 0]} scale={[1, 1.05, 0.78]} castShadow material={fabric}><capsuleGeometry args={[0.39, 0.58, 12, 32]} /></mesh>
    <mesh position={[0, 2.61, 0]} scale={[1.22, 0.65, 0.86]} material={fabric}><sphereGeometry args={[0.36, 32, 24]} /></mesh>
    {/* sleeves, arms, elbows and hands overlap to avoid detached parts */}
    {[-1, 1].map(side => <group key={side} position={[side * 0.42, 2.47, 0]}>
      <mesh rotation={[0, 0, side * -0.12]} position={[side * 0.1, -0.18, 0]} castShadow material={fabric}><capsuleGeometry args={[0.145, 0.28, 8, 20]} /></mesh>
      <mesh rotation={[0, 0, side * -0.1]} position={[side * 0.16, -0.53, 0.005]} castShadow material={skin}><capsuleGeometry args={[0.105, 0.43, 8, 20]} /></mesh>
      <mesh position={[side * 0.17, -0.83, 0.025]} castShadow material={skin}><sphereGeometry args={[0.105, 20, 16]} /></mesh>
    </group>)}
    <mesh position={[0, 1.68, 0]} castShadow material={shorts}><capsuleGeometry args={[0.34, 0.22, 8, 24]} /></mesh>
    {[-1, 1].map(side => <group key={side} position={[side * 0.19, 1.52, 0]}>
      <mesh position={[side * 0.035, -0.23, 0]} castShadow material={shorts}><capsuleGeometry args={[0.17, 0.3, 8, 20]} /></mesh>
      <mesh position={[side * 0.045, -0.72, 0]} castShadow material={skin}><capsuleGeometry args={[0.125, 0.72, 10, 24]} /></mesh>
      <mesh position={[side * 0.045, -1.2, 0.055]} castShadow material={boots}><capsuleGeometry args={[0.13, 0.22, 8, 20]} /></mesh>
      <mesh position={[side * 0.045, -1.27, 0.14]} material={boots}><boxGeometry args={[0.2, 0.07, 0.25]} /></mesh>
    </group>)}
    <mesh position={[0, 2.27, 0.31]}><boxGeometry args={[0.24, 0.08, 0.012]} /><meshStandardMaterial color={p.shorts} /></mesh>
  </group>;
}

function Range({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  return <div className="range-row"><div><span>{label}</span><b>{value}</b></div><input type="range" min="1" max="99" value={value} onChange={e => onChange(Number(e.target.value))} /></div>;
}

export default function PlayerStudio() {
  const [p, setP] = useState<Player>(initial);
  const [tab, setTab] = useState("appearance");
  const [saved, setSaved] = useState(false);
  const [motion, setMotion] = useState(true);
  const [library, setLibrary] = useState<Player[]>([]);
  useEffect(() => { try { setLibrary(JSON.parse(localStorage.getItem("footballer-studio-roster") || "[]")); } catch {} }, []);
  const update = <K extends keyof Player>(key: K, value: Player[K]) => { setP(old => ({ ...old, [key]: value })); setSaved(false); };
  const overall = Math.round(statKeys.reduce((s, k) => s + p[k], 0) / statKeys.length);
  const save = () => {
    const next = [...library.filter(x => x.name !== p.name), p];
    setLibrary(next); localStorage.setItem("footballer-studio-roster", JSON.stringify(next)); setSaved(true);
  };
  const reset = () => { setP(initial); setSaved(false); };
  return <main className="studio">
    <header className="topbar">
      <a className="wordmark" href="#"><span className="mark">F<span>S</span></span><span>FOOTBALLER <i>STUDIO</i><small>PLAYER CREATION SYSTEM</small></span></a>
      <nav><a className="active" href="#creator">CREATE PLAYER</a><a href="#roster">MY ROSTER</a><a href="#attributes">ATTRIBUTES</a></nav>
      <div className="top-actions"><span className="live-dot">STUDIO ONLINE</span><button className="icon-btn" aria-label="Help"><CircleHelp size={17}/></button></div>
    </header>
    <section className="intro"><div><div className="kicker"><Sparkles size={13}/> NEXT-GEN PLAYER CREATOR <span>•</span> SEASON 01</div><h1>CREATE YOUR <em>LEGACY.</em></h1><p>Build your player. Define your identity. Own the pitch.</p></div><div className="intro-right"><span>01 / 03</span><b>IDENTITY <i>—</i> APPEARANCE <i>—</i> ATTRIBUTES</b></div></section>
    <section className="creator-layout" id="creator">
      <aside className="control-panel">
        <div className="panel-heading"><div><small>PLAYER PROFILE</small><h2>Player identity</h2></div><span className="step-number">01</span></div>
        <label className="field-label">PLAYER NAME</label><input className="text-field" value={p.name} maxLength={22} onChange={e => update("name", e.target.value.toUpperCase())}/>
        <div className="field-grid"><div><label className="field-label">POSITION</label><select className="text-field" value={p.position} onChange={e => update("position", e.target.value)}>{["ST","CF","LW","RW","CAM","CM","CDM","LB","CB","RB","GK"].map(x => <option key={x}>{x}</option>)}</select></div><div><label className="field-label">SHIRT NO.</label><input className="text-field" value={p.number} onChange={e => update("number", e.target.value.replace(/\D/g,"").slice(0,2))}/></div></div>
        <div className="panel-divider"/>
        <div className="tabs">{[{id:"appearance",label:"LOOKS",icon:<UserRound size={15}/>},{id:"kit",label:"KIT",icon:<Shirt size={15}/>},{id:"body",label:"BODY",icon:<SlidersHorizontal size={15}/>},{id:"stats",label:"STATS",icon:<Activity size={15}/>}].map(t => <button key={t.id} className={tab===t.id?"selected":""} onClick={() => setTab(t.id)}>{t.icon}{t.label}</button>)}</div>
        {tab === "appearance" && <div className="tab-content"><label className="field-label">SKIN TONE</label><div className="swatches">{skinTones.map(c => <button key={c} title={c} className={p.skin===c?"picked":""} style={{background:c}} onClick={() => update("skin",c)}/>)}</div><label className="field-label">HAIRSTYLE</label><div className="choice-grid">{hairStyles.map(h => <button key={h} className={p.hair===h?"chosen":""} onClick={() => update("hair",h)}>{h.toUpperCase()}</button>)}</div><label className="field-label spaced">HAIR COLOR</label><div className="swatches">{hairColors.map(c => <button key={c} title={c} className={p.hairColor===c?"picked":""} style={{background:c}} onClick={() => update("hairColor",c)}/>)}</div></div>}
        {tab === "kit" && <div className="tab-content"><label className="field-label">JERSEY COLOR</label><div className="swatches">{kitColors.map(c => <button key={c} title={c} className={p.kit===c?"picked":""} style={{background:c}} onClick={() => update("kit",c)}/>)}</div><label className="field-label spaced">SHORTS COLOR</label><div className="swatches">{["#20252d","#e8e8e4","#b82f3c","#214d91"].map(c => <button key={c} className={p.shorts===c?"picked":""} style={{background:c}} onClick={() => update("shorts",c)}/>)}</div><label className="field-label spaced">BOOT COLOR</label><div className="swatches">{["#e6e7e8","#171717","#d5b63d","#d04444"].map(c => <button key={c} className={p.boots===c?"picked":""} style={{background:c}} onClick={() => update("boots",c)}/>)}</div></div>}
        {tab === "body" && <div className="tab-content"><div className="body-control"><div><span>HEIGHT</span><b>{(1.65 + (p.height-0.9)*1.5).toFixed(2)} m</b></div><input type="range" min=".9" max="1.1" step=".01" value={p.height} onChange={e => update("height",Number(e.target.value))}/></div><div className="body-control"><div><span>BODY BUILD</span><b>{p.build < .97 ? "LEAN" : p.build > 1.03 ? "POWERFUL" : "ATHLETIC"}</b></div><input type="range" min=".9" max="1.1" step=".01" value={p.build} onChange={e => update("build",Number(e.target.value))}/></div><p className="hint">Adjust proportions and rotate the preview to inspect your player from every angle.</p></div>}
        {tab === "stats" && <div className="tab-content" id="attributes">{statKeys.map(k => <Range key={k} label={k.toUpperCase()} value={p[k]} onChange={v => update(k,v)}/>)}</div>}
        <div className="save-block"><button className="primary-btn" onClick={save}><Save size={16}/>{saved?"SAVED TO ROSTER":"SAVE PLAYER"}</button><button className="reset-btn" onClick={reset}><RotateCcw size={14}/> RESET</button><small>{saved?"Player profile saved on this device.":"Your roster is saved in this browser."}</small></div>
      </aside>
      <section className="viewport-panel">
        <div className="viewport-toolbar"><div><span className="live-dot"/> <b>LIVE CHARACTER VIEW</b><small> • REAL-TIME 3D</small></div><div className="view-tools"><button onClick={() => setMotion(!motion)}><WandSparkles size={14}/>{motion?"IDLE ON":"IDLE OFF"}</button><span>DRAG TO ORBIT</span></div></div>
        <div className="viewport"><Canvas camera={{position:[0,1.55,6.5],fov:33}} shadows dpr={[1,1.6]} gl={{antialias:true, alpha:false}}><color attach="background" args={["#101722"]}/><fog attach="fog" args={["#101722",8,18]}/><ambientLight intensity={1.05}/><spotLight position={[4,7,5]} angle={0.42} penumbra={0.9} intensity={85} castShadow shadow-mapSize={[1024,1024]}/><pointLight position={[-4,3,-3]} intensity={20} color="#6c9fda"/><pointLight position={[0,3,4]} intensity={8} color="#ffffff"/><Athlete p={p} motion={motion}/><mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.35,0]}><circleGeometry args={[2.35,64]}/><meshStandardMaterial color="#1a2633" roughness={0.85}/></mesh><ContactShadows position={[0,-1.33,0]} opacity={0.52} scale={4.2} blur={2.6}/><Environment preset="studio"/><OrbitControls enablePan={false} minDistance={4.4} maxDistance={8.5} minPolarAngle={0.55} maxPolarAngle={2.35} target={[0,1.2,0]}/></Canvas>
          <div className="player-card"><small>PROSPECT / 001</small><h3>{p.name || "YOUR PLAYER"}</h3><span>{p.position} <i>•</i> #{p.number || "00"}</span></div>
          <div className="overall-card"><small>OVERALL</small><b>{overall}</b><span>RATING</span></div>
          <div className="viewport-bottom"><span><Eye size={13}/> 360° INSPECTION</span><span>MODEL PREVIEW <b>●</b></span></div>
        </div>
        <div className="player-summary"><div><small>PLAYER PROFILE</small><b>{p.position} / #{p.number || "00"}</b></div><div><small>HEIGHT</small><b>{(1.65 + (p.height-0.9)*1.5).toFixed(2)} M</b></div><div><small>OVERALL</small><b>{overall} <i>OVR</i></b></div><button onClick={() => setTab("stats")}>EDIT ATTRIBUTES <ChevronDown size={14}/></button></div>
        <div className="roster-panel" id="roster"><div className="roster-heading"><div><small>YOUR COLLECTION</small><h3>My roster <span>{library.length.toString().padStart(2,"0")}</span></h3></div><button onClick={save}><Save size={14}/> SAVE CURRENT</button></div>{library.length ? <div className="roster-list">{library.map((x,i)=><button key={i} onClick={() => {setP(x);setSaved(true);}}><span className="roster-avatar">{x.position}</span><span><b>{x.name}</b><small>#{x.number} · {Math.round(statKeys.reduce((s,k)=>s+x[k],0)/6)} OVR</small></span><span className="roster-load">LOAD ↗</span></button>)}</div>:<p>Your player collection is empty. Create your first footballer and save the profile here.</p>}</div>
      </section>
    </section>
    <footer><span>FOOTBALLER STUDIO <i>© 2026</i></span><span>PLAYER LAB <b>V2.0</b></span><span>BUILT FOR THE NEXT GENERATION.</span></footer>
  </main>;
}
