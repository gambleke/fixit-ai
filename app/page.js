"use client";
import {useState,useRef,useEffect} from "react";

export default function Home(){
  const [messages,setMessages]=useState([]);
  const [draft,setDraft]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  
  const end=useRef(null);
  const input=useRef(null);
  useEffect(()=>{
    if(messages.length) end.current?.scrollIntoView({block:"nearest"});
    if(!busy && messages.length) input.current?.focus();
  },[messages,busy]);
  async function send(text){
    if(busy || !text.trim()) return;
    const next=[...messages,{role:"user",text:text.trim()}];
    setMessages(next); setBusy(true); setDraft(""); setError("");
    try{
      const res=await fetch("/api/diagnose",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({messages:(next.length>21?[next[0],next[1],...next.slice(-19)]:next).map(({role,text})=>({role,text}))})});
      const data=await res.json();
      if(!res.ok || !data.reply) throw Error(data.error);
      setMessages([...next,{role:"assistant",text:data.reply,mode:data.mode,events:data.events}]);
    }catch(err){
      setMessages(messages); setDraft(text); setError(err.message || "Couldn’t get a reply. Please try again.");
    }finally{setBusy(false)}
  }
  const [topic,setTopic]=useState("Popular");
  const chat=messages.length>0;
  return <main id="top" className={chat?"chat":""}>
    <header><strong><i>✦</i> FixIt <em>AI</em></strong>
    {chat?<button disabled={busy} onClick={()=>{setMessages([]);setError("");setDraft("")}}>＋ New issue</button>:<a href="#questions">Browse questions ↓</a>}</header>
    {!chat && <section className="hero">
      <div><small>AI TECH SUPPORT</small>
      <h1>Let’s fix your tech<br/><em>together.</em></h1>
      <p>Tell FixIt AI what’s going wrong. It explains likely causes and walks you through one check at a time. Tell it what happened, and it’ll adjust the next step.</p></div>
      <Illustration/>
    </section>}
    {chat && <section className="thread" aria-live="polite">
      {messages.map((m,i)=><div key={i} className={m.role}>{m.mode && <small>✦ FixIt AI · {m.mode}</small>}{m.text.split(/(\*\*[^*]+\*\*)/g).map((part,j)=>j%2?<b key={j}>{part.slice(2,-2)}</b>:part)}
        {m.role==="assistant" && m.events?.length>0 && (
          <details className="handoff">
            <summary>Agent details</summary>
            <ol>{m.events.map((e,index)=>(
              <li key={index}><b>{e.agent}</b> · {e.action.replaceAll("_"," ")} ({e.status})<br/>{e.summary}</li>
            ))}</ol>
          </details>
        )}
      </div>)}
      {busy && <p>Checking your issue…</p>}

      <span ref={end}/>
    </section>}
    <footer>
    {error && <p role="alert">{error}</p>}
    <form onSubmit={e=>{e.preventDefault();send(draft)}}>
      <textarea ref={input} aria-label="Describe your technical issue" maxLength={3000} disabled={busy} rows={2} value={draft} onChange={e=>setDraft(e.target.value)} placeholder={chat?"What happened when you tried that?":"What’s going wrong? Include your device and any error message…"} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send(draft)}}}/>
      <button disabled={busy||!draft.trim()}>{chat?"Send":"Start chat"} ↑</button>
    </form>Messages go to Gemini. Leave out passwords, keys and personal details. Chat clears on refresh.</footer>
    {!chat && <section id="questions"><h2>Try a common question</h2>
    <nav aria-label="Question topics">{Object.keys(topics).map(t=><button key={t} aria-pressed={t===topic} onClick={()=>setTopic(t)}>{t}</button>)}</nav>
    <div className="grid">{topics[topic].map(([icon,q])=><button key={q} onClick={()=>send(q)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]}/></svg>{q}<span>↗</span></button>)}</div></section>}
    {!chat && <section className="about">
      <h2>How FixIt AI helps</h2>
      <div><article><b>01 · Describe the problem</b><p>Start with your device, what you expected and what happened instead. Mention anything you’ve already tried.</p></article>
      <article><b>02 · Try one check</b><p>FixIt AI explains what to look for and why. You stay in control. It can’t see your screen or change your settings.</p></article>
      <article><b>03 · Share the result</b><p>Even “that didn’t work” helps. Reply in the same chat so FixIt AI can narrow down the cause and suggest another step.</p></article></div>
      <a href="#top">Ask your question ↑</a>
    </section>}
  </main>
}

const icons=[
"M2 8Q12 0 22 8M5 12Q12 6 19 12M8 16Q12 12 16 16M12 20h.1",
"M3 4h18v13H3zM8 21h8M12 17v4",
"M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
"M3 7h16v11H3zM22 11v3M6 10v5M9 10v5",
"M4 9h4l5-5v16l-5-5H4zM17 9q3 3 0 6M20 6q5 6 0 12",
"M4 3h16v18H4zM4 8h16M8 5.5h.1M9 12l6 6M15 12l-6 6"
];
const topics={
Popular:[[0,"Why am I connected to Wi-Fi but can’t get online?"],[1,"Why is my laptop so slow when it starts up?"],[2,"Why does my printer say it’s offline?"],[3,"Why does my phone battery drain so fast?"],[4,"Why can’t anyone hear me on video calls?"],[5,"How do I fix an app that keeps crashing?"]],
"Internet":[[0,"Why does my Wi-Fi drop every few minutes?"],[0,"Why is my connection slow in just one room?"],[0,"Why does one website refuse to load?"],[0,"How can I tell if my router is the problem?"]],
"Computers":[[1,"Why is my second monitor blank?"],[1,"What can I safely do to free up disk space?"],[1,"Why won’t Windows finish updating?"],[1,"Why does my Mac freeze when I open a browser?"]],
"Phones":[[3,"Why won’t my phone charge past 80%?"],[3,"Why does my Android keep restarting?"],[3,"Why aren’t my iPhone notifications showing up?"],[3,"How can I check what’s using my phone storage?"]],
"Accessories":[[4,"Why is sound only coming from one earbud?"],[2,"Why are my printouts streaky?"],[4,"Why won’t my Bluetooth headphones pair?"],[1,"Why does my wireless mouse keep freezing?"]],
"Apps":[[5,"Why is my email stuck in the outbox?"],[5,"Why won’t my browser download files?"],[5,"Why won’t my camera work in Teams?"],[5,"What does a sync error in OneDrive mean?"]]
};

function Illustration(){
  return <svg viewBox="0 0 420 300" aria-hidden="true" className="art">
    <defs>
      <linearGradient id="face" x2="1" y2="1"><stop stopColor="#306dbd"/><stop offset=".45" stopColor="#133877"/><stop offset="1" stopColor="#111a51"/></linearGradient>
      <linearGradient id="edge"><stop stopColor="#93fbff"/><stop offset=".52" stopColor="#408aff"/><stop offset="1" stopColor="#9769ff"/></linearGradient>
      <radialGradient id="halo"><stop stopColor="#146aff" stopOpacity=".65"/><stop offset="1" stopColor="#225aff" stopOpacity="0"/></radialGradient>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#79beff" opacity=".34"/></pattern>
      <filter id="light" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
      <path id="plate" d="M-102 -5 Q-111 0 -102 5 L-9 57 Q0 62 9 57 L102 5 Q111 0 102 -5 L9 -57 Q0 -62 -9 -57Z"/>
    </defs>
    <ellipse cx="210" cy="154" rx="205" ry="144" fill="url(#dots)"/>
    <ellipse cx="210" cy="154" rx="210" ry="146" fill="url(#halo)"/>
    <g transform="translate(210 162)">
      {[1,-1].map(x=>[1,-1].map(y=><g key={x+":"+y} transform={`scale(${x} ${y})`} stroke="#3d88ef" strokeWidth="1.3" fill="none">
        <path d="M20 27L119 82H154M47 18L163 82M67 10L148 55H184M85 0L150 36H170L198 20M5 40L74 79V101L110 121" opacity=".65"/>
        {[[154,82],[184,55],[198,20],[110,121]].map(([a,b])=><circle key={a} cx={a} cy={b} r="2.7" fill="#91ebff"/>)}
      </g>))}
      {[36,14,-10,-34].map(y=><g key={y} transform={`translate(0 ${y})`}>
        <use href="#plate" y="9" fill="#08193f" stroke="url(#edge)" strokeWidth="2"/>
        <use href="#plate" fill="url(#face)" stroke="#427dff" strokeWidth="7" filter="url(#light)"/>
        <use href="#plate" fill="url(#face)" stroke="url(#edge)" strokeWidth="2"/>
      </g>)}
      <g transform="translate(0 -34)">
        <use href="#plate" transform="scale(.85)" fill="none" stroke="#83caff" opacity=".5"/>
        <g transform="matrix(1 .54 -.94 .58 0 1)" fill="white" fontWeight="800" fontSize="56" textAnchor="middle">
          <text y="19" filter="url(#light)" fill="#69eaff">AI</text><text y="19">AI</text>
        </g>
      </g>
    </g>
    <g id="desktop-silhouette" transform="translate(15 27)" strokeLinejoin="round">
      <rect x="1" y="1" width="114" height="74" rx="8" fill="#1265da" filter="url(#light)"/>
      <path d="M48 71H68L72 90H86Q90 90 90 95H26Q26 90 30 90H44Z" fill="#102753" stroke="url(#edge)" strokeWidth="2"/>
      <rect width="116" height="77" rx="8" fill="#050f26" stroke="url(#edge)" strokeWidth="2.8"/>
      <rect x="7" y="7" width="102" height="56" rx="3" fill="url(#face)"/>
      <path d="M8 8H75L20 62H8Z" fill="#9bdcff" opacity=".08"/>
      <path d="M25 25L36 35L25 45M43 45H60" fill="none" stroke="#8ceaff" strokeWidth="3.5" strokeLinecap="round"/>
      <circle cx="58" cy="70" r="2" fill="#7df6ff"/>
    </g>
    <g id="repair-wrench" transform="translate(302 172) scale(1.04)" strokeLinejoin="round">
      <defs>
        <path id="spanner" fillRule="evenodd" d="M65 5A28 28 0 0 0 39 42L4 77A13 13 0 0 0 23 96L58 61A28 28 0 0 0 95 30L77 48L59 43L54 25L73 6Q69 5 65 5ZM14 81A5 5 0 1 0 14 91A5 5 0 1 0 14 81Z"/>
      </defs>
      <use href="#spanner" fill="#426bff" stroke="#347dff" strokeWidth="6" filter="url(#light)"/>
      <use href="#spanner" y="4" fill="#152e76" stroke="#6f6efa" strokeWidth="2"/>
      <use href="#spanner" fill="url(#edge)" stroke="#bcf4ff" strokeWidth="2"/>
      <path d="M24 76L49 51" stroke="#204a98" strokeWidth="5" strokeLinecap="round"/>
    </g>
  </svg>
}

