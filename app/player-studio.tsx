"use client";
import {useEffect,useState} from "react";
import {Canvas} from "@react-three/fiber";
import {ContactShadows,Environment,OrbitControls} from "@react-three/drei";
import {Save,Shirt,UserRound,Activity,RotateCcw} from "lucide-react";
import * as THREE from "three";

type Player={name:string;position:string;number:string;skin:string;kit:string;shorts:string};
const initial:Player={name:"NEW PLAYER",position:"ST",number:"09",skin:"#c98e69",kit:"#202733",shorts:"#171b22"};
function Athlete({p}:{p:Player}){
 return <group position={[0,-1.25,0]}>
  <mesh position={[0,2.85,0]} castShadow><sphereGeometry args={[.27,32,32]}/><meshStandardMaterial color={p.skin}/></mesh>
  <mesh position={[0,2.55,0]}><cylinderGeometry args={[.1,.12,.22,20]}/><meshStandardMaterial color={p.skin}/></mesh>
  <mesh position={[0,2,0]} castShadow><capsuleGeometry args={[.43,.75,8,24]}/><meshStandardMaterial color={p.kit}/></mesh>
  <mesh position={[-.51,2,0]} castShadow><capsuleGeometry args={[.14,.7,8,16]}/><meshStandardMaterial color={p.skin}/></mesh>
  <mesh position={[.51,2,0]} castShadow><capsuleGeometry args={[.14,.7,8,16]}/><meshStandardMaterial color={p.skin}/></mesh>
  <mesh position={[0,1.32,0]}><boxGeometry args={[.78,.38,.4]}/><meshStandardMaterial color={p.shorts}/></mesh>
  {[-.2,.2].map(x=><group key={x}><mesh position={[x,.68,0]} castShadow><capsuleGeometry args={[.18,.84,8,16]}/><meshStandardMaterial color={p.skin}/></mesh><mesh position={[x,.03,.1]}><boxGeometry args={[.24,.15,.42]}/><meshStandardMaterial color="#11151b"/></mesh></group>)}
 </group>
}
export default function PlayerStudio(){
 const [p,setP]=useState<Player>(initial); const [tab,setTab]=useState("appearance"); const [saved,setSaved]=useState(false); const [library,setLibrary]=useState<Player[]>([]);
 useEffect(()=>{try{setLibrary(JSON.parse(localStorage.getItem("fs-players")||"[]"))}catch{}},[]);
 function update<K extends keyof Player>(k:K,v:Player[K]){setP(old=>({...old,[k]:v}));setSaved(false)}
 function save(){const next=[...library.filter(x=>x.name!==p.name),p];setLibrary(next);localStorage.setItem("fs-players",JSON.stringify(next));setSaved(true)}
 return <main className="shell">
 <header><div className="brand"><b>FS</b><span>FOOTBALLER <i>STUDIO</i><small>PLAYER LAB / 01</small></span></div><nav>PLAYER CREATOR　　MY PLAYERS　　CAREER HUB</nav><label className="online">● LOCAL PROJECT</label></header>
 <section className="hero"><div><small>THE PLAYER LAB / CREATE YOUR IDENTITY</small><h1>Build your <em>legacy.</em></h1><p>Every detail tells your story. Shape the player you want to become.</p></div><div className="steps">01　—　02　—　03 <small>CREATE / CUSTOMIZE / CONFIRM</small></div></section>
 <section className="work">
 <aside><small className="eyebrow">PLAYER IDENTITY　/　01</small><label>PLAYER NAME</label><input value={p.name} maxLength={22} onChange={e=>update("name",e.target.value.toUpperCase())}/><div className="twocol"><div><label>POSITION</label><select value={p.position} onChange={e=>update("position",e.target.value)}>{["ST","LW","RW","CAM","CM","CDM","LB","CB","RB","GK"].map(x=><option key={x}>{x}</option>)}</select></div><div><label>NUMBER</label><input value={p.number} onChange={e=>update("number",e.target.value.replace(/\D/g,"").slice(0,2))}/></div></div>
 <hr/><small className="eyebrow">CUSTOMIZATION　/　02</small><div className="tabs"><button className={tab==="appearance"?"on":""} onClick={()=>setTab("appearance")}><UserRound size={14}/> Appearance</button><button className={tab==="kit"?"on":""} onClick={()=>setTab("kit")}><Shirt size={14}/> Kit</button><button className={tab==="stats"?"on":""} onClick={()=>setTab("stats")}><Activity size={14}/> Stats</button></div>
 {tab==="appearance"? <><label>SKIN TONE</label><div className="swatches">{["#edcbb5","#c98e69","#a96f4e","#70452f"].map(c=><button key={c} style={{background:c}} className={p.skin===c?"chosen":""} onClick={()=>update("skin",c)}/>)}</div><p className="note">Face presets, hairstyles and body morphs are planned for the advanced character module.</p></>:tab==="kit"?<><label>JERSEY COLOR</label><div className="swatches">{["#202733","#e7e5df","#a82b36","#274d9b","#24624b","#59458b"].map(c=><button key={c} style={{background:c}} className={p.kit===c?"chosen":""} onClick={()=>update("kit",c)}/>)}</div><label className="gap">SHORTS COLOR</label><div className="swatches">{["#171b22","#e7e5df","#a82b36"].map(c=><button key={c} style={{background:c}} className={p.shorts===c?"chosen":""} onClick={()=>update("shorts",c)}/>)}</div></>:<div className="stats">{[["PACE",78],["SHOOTING",76],["PASSING",72],["DRIBBLING",79],["DEFENDING",42],["PHYSICAL",74]].map(([n,v])=><div key={n}><span>{n}</span><i><b style={{width:v+"%"}}/></i><strong>{v}</strong></div>)}</div>}
 <div className="savearea"><button className="save" onClick={save}><Save size={15}/>{saved?"SAVED TO MY PLAYERS":"SAVE PLAYER"}</button><small>{saved?"Stored on this device.":"Your player profile stays in this browser."}</small></div>
 </aside>
 <article className="preview"><div className="previewtop"><span>● LIVE PREVIEW　/　3D CHARACTER</span><span>DRAG TO ROTATE　 ↻</span></div><div className="scene"><Canvas camera={{position:[0,1.5,6.7],fov:34}} shadows dpr={[1,1.7]}><color attach="background" args={["#111720"]}/><ambientLight intensity={1.2}/><spotLight position={[4,7,5]} angle={.45} penumbra={1} intensity={75} castShadow/><pointLight position={[-4,3,-2]} intensity={16} color="#8ca4c7"/><Athlete p={p}/><mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.28,0]}><circleGeometry args={[2.5,64]}/><meshStandardMaterial color="#202833"/></mesh><ContactShadows position={[0,-1.26,0]} opacity={.45} scale={4} blur={2.4}/><Environment preset="city"/><OrbitControls enablePan={false} minDistance={4.4} maxDistance={9} minPolarAngle={.55} maxPolarAngle={2.2}/></Canvas><div className="plate"><small>PLAYER / 001</small><b>{p.name||"NEW PLAYER"}</b><span>{p.position}　·　#{p.number||"00"}</span></div><div className="scenefoot">MODEL LOADED　　360° ORBIT ENABLED　　REAL-TIME RENDER</div></div><div className="previewfoot"><span>ATHLETE / BASE MODEL</span><span>STUDIO QUALITY　<strong>HIGH ●</strong></span></div>
 <div className="library"><div><b>MY PLAYERS</b><small>{library.length} SAVED PROFILE{library.length===1?"":"S"}</small></div>{library.length?library.map((x,i)=><button key={i} onClick={()=>{setP(x);setSaved(true)}}>{x.name} <span>{x.position} #{x.number}</span></button>):<p>No saved players yet. Save your first player to build your roster.</p>}</div>
 </article></section><footer>FOOTBALLER STUDIO © 2026 <span>CREATE WITHOUT LIMITS ✳</span><span>BUILD 1.1.0</span></footer></main>
}
