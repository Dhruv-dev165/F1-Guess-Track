import React,{useEffect,useMemo,useRef,useState} from 'react';
import{createRoot}from'react-dom/client';
import'./style.css';

const tracks=[
['Bahrain International Circuit','Sakhir','Easy','bahrain-1'],
['Silverstone Circuit','United Kingdom','Easy','silverstone-8'],
['Monza','Italy','Easy','monza-7'],
['Circuit de Monaco','Monaco','Easy','monaco-6'],
['Suzuka International Racing Course','Japan','Easy','suzuka-2'],
['Circuit de Spa-Francorchamps','Belgium','Easy','spa-francorchamps-4'],
['Albert Park Grand Prix Circuit','Australia','Medium','melbourne-2'],
['Circuit Gilles-Villeneuve','Canada','Medium','montreal-6'],
['Circuit de Barcelona-Catalunya','Spain','Medium','catalunya-6'],
['Red Bull Ring','Austria','Medium','spielberg-3'],
['Hungaroring','Hungary','Medium','hungaroring-3'],
['Zandvoort','Netherlands','Medium','zandvoort-5'],
['Marina Bay Street Circuit','Singapore','Hard','marina-bay-4'],
['Baku City Circuit','Azerbaijan','Hard','baku-1'],
['Circuit of The Americas','United States','Hard','austin-1'],
['Autódromo José Carlos Pace','Brazil','Hard','interlagos-2'],
['Autódromo Hermanos Rodríguez','Mexico','Hard','mexico-city-3'],
['Yas Marina Circuit','Abu Dhabi','Hard','yas-marina-2'],
['Jeddah Corniche Circuit','Saudi Arabia','Expert','jeddah-1'],
['Shanghai International Circuit','China','Expert','shanghai-1'],
['Miami International Autodrome','United States','Expert','miami-1'],
['Lusail International Circuit','Qatar','Expert','lusail-1'],
['Las Vegas Strip Circuit','United States','Expert','las-vegas-1'],
['Istanbul Park','Türkiye','Expert','istanbul-1'],
['Sepang International Circuit','Malaysia','Impossible','sepang-1'],
['Nürburgring GP-Strecke','Germany','Impossible','nurburgring-4'],
['Hockenheimring','Germany','Impossible','hockenheimring-4'],
['Autódromo Internacional do Algarve','Portugal','Impossible','portimao-1'],
['Mugello Circuit','Italy','Impossible','mugello-1'],
['Imola — Autodromo Enzo e Dino Ferrari','Italy','Impossible','imola-3']
];

const colors=['#ff3154','#ff6b35','#ffc857','#4ecdc4','#8b7cff'];
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const circuitMapUrl=id=>`https://raw.githubusercontent.com/f1db/f1-circuits-svg/main/circuits/minimal/white-outline/${id}.svg`;
const musicalScales=[[0,3,5,7,10,12,10,7],[0,2,4,7,9,12,9,7],[0,4,5,7,11,12,11,7],[0,2,5,7,9,14,12,9],[0,3,5,8,10,12,15,12]];
function playTone(ctx,frequency,duration,type='triangle',volume=.035){
 const osc=ctx.createOscillator(),gain=ctx.createGain();
 osc.type=type;osc.frequency.setValueAtTime(frequency,ctx.currentTime);
 gain.gain.setValueAtTime(.0001,ctx.currentTime);
 gain.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+.025);
 gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);
 osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+duration+.03);
}
function App(){
const [idx,setIdx]=useState(0),[score,setScore]=useState(0),[selected,setSelected]=useState(''),[done,setDone]=useState(false),[time,setTime]=useState(0),[started,setStarted]=useState(false),[best,setBest]=useState(()=>Number(localStorage.getItem('f1-best')||0)),[sound,setSound]=useState(false);\nconst [coins,setCoins]=useState(()=>Number(localStorage.getItem('f1-demo-coins')||0));\nconst [coinHistory,setCoinHistory]=useState(()=>{try{return JSON.parse(localStorage.getItem('f1-demo-history')||'[]')}catch{return[]}});\nconst [redeemMessage,setRedeemMessage]=useState('');
const audioRef=useRef(null),musicTimer=useRef(null),beatRef=useRef(0);
const track=tracks[idx];
const options=useMemo(()=>{if(!track)return[];return shuffle([track[0],...shuffle(tracks.filter(t=>t[0]!==track[0]).map(t=>t[0])).slice(0,3)])},[idx]);
useEffect(()=>{if(!started||done)return;const t=setInterval(()=>setTime(x=>x+1),1000);return()=>clearInterval(t)},[started,done]);
useEffect(()=>{
 if(!sound||!audioRef.current)return;
 if(musicTimer.current)clearInterval(musicTimer.current);
 beatRef.current=0;
 const scale=musicalScales[idx%musicalScales.length],root=196+((idx*7)%9)*5;
 const tempo=390+(idx%4)*35;
 const playBeat=()=>{
  const beat=beatRef.current++,step=beat%8;
  const semitones=scale[step];
  playTone(audioRef.current,root*Math.pow(2,semitones/12),.31,'triangle',.028);
  if(beat%4===0)playTone(audioRef.current,root/2,.42,'sine',.055);
  if(beat%2===1)playTone(audioRef.current,root*Math.pow(2,(scale[(step+2)%8]+12)/12),.16,'sine',.012);
 };
 playBeat();musicTimer.current=setInterval(playBeat,tempo);
 return()=>{if(musicTimer.current)clearInterval(musicTimer.current)};
},[idx,sound]);
useEffect(()=>()=>{if(musicTimer.current)clearInterval(musicTimer.current);if(audioRef.current)audioRef.current.close()},[]);
function toggleSound(){
 if(sound){setSound(false);if(musicTimer.current)clearInterval(musicTimer.current);return}
 const AudioContextClass=window.AudioContext||window.webkitAudioContext;
 if(!AudioContextClass)return;
 if(!audioRef.current)audioRef.current=new AudioContextClass();
 audioRef.current.resume();setSound(true);
}
const difficulty=track?.[2]||'Complete';
function choose(name){if(selected||done)return;setStarted(true);setSelected(name);if(name===track[0]){setScore(s=>s+100+(difficulty==='Impossible'?100:difficulty==='Expert'?60:difficulty==='Hard'?40:difficulty==='Medium'?20:0));const nextCoins=coins+1;setCoins(nextCoins);localStorage.setItem('f1-demo-coins',String(nextCoins));const entry={id:Date.now(),label:track[0],amount:'+1 coin'};const nextHistory=[entry,...coinHistory].slice(0,12);setCoinHistory(nextHistory);localStorage.setItem('f1-demo-history',JSON.stringify(nextHistory));}}\nfunction tryDemoRedeem(){if(coins<10){setRedeemMessage('Demo redemption unlocks at 10 coins.');return}setRedeemMessage('Demo test successful: request preview created. No real money was sent and no coins were deducted.');}
function next(){if(idx===29){setDone(true);const b=Math.max(best,score);setBest(b);localStorage.setItem('f1-best',String(b));return}setIdx(i=>i+1);setSelected('')}
function restart(){setIdx(0);setScore(0);setSelected('');setDone(false);setTime(0);setStarted(false)}
const mins=String(Math.floor(time/60)).padStart(2,'0'),secs=String(time%60).padStart(2,'0');

return <main>
<header><a className="brand" href="#"><span className="flag">▰</span> GRID<span className="red">GUESS</span></a><div className="header-right"><span className="season">THE CIRCUIT CHALLENGE</span><button className="sound" onClick={toggleSound} aria-label={sound?'Turn original circuit music off':'Turn original circuit music on'} title={sound?'Original circuit music on':'Original circuit music off'}>{sound?'♫ ON':'♫ OFF'}</button></div></header>
{done?<section className="finish panel"><div className="eyebrow">CHEQUERED FLAG</div><h1>SESSION <em>COMPLETE.</em></h1><p>You made it through all 30 circuits.</p><div className="result-grid"><div><b>{score}</b><small>FINAL SCORE</small></div><div><b>{mins}:{secs}</b><small>TIME</small></div><div><b>{best}</b><small>PERSONAL BEST</small></div></div><button className="primary" onClick={restart}>RACE AGAIN ↗</button></section>:<>
<section className="hero"><div><div className="eyebrow"><span className="live-dot"/> 30 CIRCUITS. ONE GRID. HOW FAR CAN YOU GO?</div><h1>NAME THAT<br/><em>TRACK.</em></h1><p>Real Grand Prix circuit layouts.<br/>Can you recognize every racing line?</p></div><div className="hero-mark">F<span>1</span></div></section>
<section className="stats"><div><small>ROUND</small><b>{String(idx+1).padStart(2,'0')} <i>/ 30</i></b></div><div><small>YOUR SCORE</small><b>{score.toLocaleString()}</b></div><div><small>TIME ELAPSED</small><b>{mins}:{secs}</b></div><div><small>PERSONAL BEST</small><b>{best.toLocaleString()}</b></div></section>\n<section className="panel" style={{margin:'18px 0',padding:'18px 22px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:'18px',alignItems:'center'}}>\n <div><div className="eyebrow">F1 REWARDS · DEMO WALLET</div><div style={{fontSize:'30px',fontWeight:800,color:'#ffc857',marginTop:'5px'}}>🪙 {coins} <span style={{fontSize:'13px',color:'var(--muted)',fontWeight:500}}>COINS</span></div><small style={{color:'var(--muted)'}}>+1 coin for every correct answer</small></div>\n <div><div className="eyebrow">DEMO REDEMPTION</div><button className="next" style={{marginTop:'9px'}} onClick={tryDemoRedeem}>TEST REDEEM · 10 COINS</button><small style={{display:'block',color:'var(--muted)',marginTop:'7px'}}>Preview only — no UPI payment</small>{redeemMessage&&<small style={{display:'block',marginTop:'7px',color:'#ffc857'}}>{redeemMessage}</small>}</div>\n <div><div className="eyebrow">RECENT COIN ACTIVITY</div>{coinHistory.length?coinHistory.slice(0,3).map(item=><div key={item.id} style={{display:'flex',justifyContent:'space-between',gap:'10px',fontSize:'12px',paddingTop:'6px'}}><span>{item.label}</span><b style={{color:'#ffc857',whiteSpace:'nowrap'}}>{item.amount}</b></div>):<small style={{display:'block',color:'var(--muted)',marginTop:'8px'}}>Correct answers will appear here.</small>}</div>\n</section>
<div className="progress"><div style={{width:((idx)/30*100)+'%'}}/></div>
<section className="game-grid">
<div className="track-panel panel">
<div className="panel-top"><span className="eyebrow">01 / IDENTIFY THE CIRCUIT</span><span className={'difficulty '+difficulty.toLowerCase()}>{difficulty}</span></div>
<div className="track-art">
<div className="art-label">REAL GRAND PRIX CIRCUIT MAP <span>NO. {String(idx+1).padStart(2,'0')}</span></div>
<img className="real-track-map" src={circuitMapUrl(track[3])} alt={`Real track layout: ${track[0]}`} />
<div className="art-footer"><span>TRACK OUTLINE · {track[3].toUpperCase()}</span><span>F1DB MAP DATA · CC BY 4.0</span></div>
</div>
<div className="question"><h2>Which circuit are we racing?</h2><p>Choose the correct Grand Prix venue from the options.</p></div>
<div className="answers">{options.map((o,i)=><button key={o} onClick={()=>choose(o)} disabled={!!selected} className={'answer '+(selected&&o===track[0]?'correct':selected===o?'wrong':'')}><span>{String.fromCharCode(65+i)}</span>{o}{selected&&o===track[0]&&<b>✓</b>}</button>)}</div>
{selected&&<div className={'feedback '+(selected===track[0]?'good':'bad')}><b>{selected===track[0]?'CORRECT — GREAT LAP!':'NOT QUITE — KEEP YOUR EYES ON THE TRACK.'}</b><span>{track[0]} · {track[1]}</span></div>}
<div className="panel-bottom"><span>+{difficulty==='Impossible'?200:difficulty==='Expert'?160:difficulty==='Hard'?140:difficulty==='Medium'?120:100} PTS FOR A CORRECT ANSWER</span><button onClick={next} disabled={!selected} className="next"> {idx===29?'FINISH SESSION':'NEXT CIRCUIT'} ↗</button></div>
</div>
<aside className="side"><div className="side-card panel"><div className="eyebrow">THE GRID</div><h3>DIFFICULTY<br/>IS RAMPING UP.</h3><div className="levels">{['Easy','Medium','Hard','Expert','Impossible'].map((d,i)=><div className={d===difficulty?'active':''} key={d}><span className="level-dot" style={{background:colors[i]}}/><span>{d}</span><small>{i*6+1}–{i*6+6}</small></div>)}</div></div><div className="side-card tip"><span>✳ RACE TIP</span><p>Study the real circuit silhouette. Famous corners and long straights can help narrow it down.</p></div><div className="side-card panel mini"><div className="eyebrow">YOUR MISSION</div><b>30</b><span>TRACKS TO MASTER</span><div className="mini-track">{tracks.slice(0,idx+1).map((_,i)=><i key={i}/>)}</div></div></aside>
</section></>}
<footer><span>GRIDGUESS © 2026</span><span>UNOFFICIAL F1-INSPIRED FAN GAME · NOT AFFILIATED WITH FORMULA 1</span><a href="https://github.com/f1db/f1-circuits-svg" target="_blank" rel="noreferrer">CIRCUIT MAPS: F1DB / F1 CIRCUITS SVG · CC BY 4.0 ↗</a></footer>
</main>
}
createRoot(document.getElementById('root')).render(<App/>);