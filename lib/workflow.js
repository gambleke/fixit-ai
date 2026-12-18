import records from "../data/troubleshooting.json" with { type: "json" };
export const HAZARD=/burning smell|smoke|sparks|electric shock|exposed wire|swollen battery|\bfire\b|gas leak/i;
export const MAX_MESSAGES=21; export const MAX_REVISIONS=1;
const systemRules="You are one specialist in FixIt AI, a technical-support team. Use only supplied issue context and retrieved guidance. Never claim device access. Recommend safe, reversible checks. Ask one focused question when needed. Never request passwords, keys, or personal data. Return only requested JSON when asked.";
export function validateMessages(messages){return Array.isArray(messages)&&messages.length>0&&messages.length<=MAX_MESSAGES&&messages.length%2===1&&messages.every((m,i)=>m&&m.role===(i%2?"assistant":"user")&&typeof m.text==="string"&&m.text.trim().length>0&&m.text.length<=(m.role==="assistant"?5000:3000))}
export function retrieveGuidance(text){const normalized=text.toLowerCase();const ranked=records.map(record=>({record,score:record.keywords.reduce((n,k)=>{const escaped=k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return n+(new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`).test(normalized)?1:0)},0)})).sort((a,b)=>b.score-a.score);return ranked[0]?.score?ranked[0].record:null}
function event(events,agent,action,status,summary){events.push({agent,action,status,summary})}
function localResult(text,article,events,reason){
 event(events,"Coordinator","activate_local_recovery","recovered",reason);
 if(HAZARD.test(text)){event(events,"Safety Reviewer","physical_hazard_gate","escalate","Routine troubleshooting stopped");return{reply:"Stop troubleshooting. If you can do so without approaching the hazard, power the device off and unplug it. Move away from smoke, fire, sparks, exposed wiring, or a swollen battery, and contact emergency services or a qualified technician as appropriate. Do not touch or open the device.",mode:"Local recovery",events,revisions:0,stoppedBy:"safety_escalation"}}
 if(!article){event(events,"Diagnostician","classify_issue","needs_input","No supported issue category matched");return{reply:"What device and operating system are you using, what did you expect to happen, and what happened instead? Leave out passwords, keys, and personal details.",mode:"Local recovery",events,revisions:0,stoppedBy:"clarification_needed"}}
 event(events,"Diagnostician","classify_issue","ok",`Likely category: ${article.id}; keyword match only`);event(events,"Solution Planner","draft_safe_checks","ok",`${article.steps.length} reversible checks with observations`);event(events,"Safety Reviewer","review_safety","pass",article.warning);event(events,"Critic","review_coverage","pass","Ordered checks; asks for an observable result");event(events,"Coordinator","stop_loop","stopped","Quality gates passed; no revision required");return{reply:`${article.title}\n\n${article.steps.map((s,i)=>`${i+1}. ${s}`).join("\n")}\n\n${article.warning}\n\nTell me what you observe after the first check, and I’ll adjust the next step.`,mode:"Local recovery",events,revisions:0,stoppedBy:"quality_gate_passed"}
}
function parseJson(text){const m=text?.match(/\{[\s\S]*\}/);if(!m)throw new Error("Invalid structured output");return JSON.parse(m[0])}
async function call(ai,model,prompt){
  const structured=/^(Diagnostician|Safety Reviewer|Critic):/.test(prompt);
  const config={systemInstruction:structured?systemRules:systemRules+" Write plain conversational text for the end user. Never output JSON. Explain exactly where to click."};
  if(structured) config.responseMimeType="application/json";
  for(let attempt=0;attempt<2;attempt++){
    try{
      const r=await ai.models.generateContent({model:attempt ? "gemini-flash-lite-latest" : model,config,contents:[{role:"user",parts:[{text:prompt}]}]});
      const text=r.text?.trim();
      if(!text) throw new SyntaxError("Empty model response");
      if(structured) parseJson(text);
      else if (/^(?:```(?:json)?\s*)?\{/.test(text)) {
        const data=parseJson(text);
        const parts=Object.values(data).filter(v=>typeof v==="string" && v.trim());
        if(!parts.length) throw new SyntaxError("Unexpected answer format");
        return parts.join("\n\n");
      }
      return text;
    }catch(error){
      const transient=[408,500,502,503,504].includes(Number(error.status)) ||
        error.name==="AbortError" || error instanceof SyntaxError || /fetch failed|ECONNRESET|timeout/i.test(error.message);
      if(attempt || !transient) throw error;
      await new Promise(resolve=>setTimeout(resolve,450));
    }
  }
}
export async function runWorkflow(messages,{ai=null,model="gemini-flash-latest",mock=false,toolSearch=retrieveGuidance}={}){
 const events=[],conversation=messages.map(m=>`${m.role}: ${m.text}`).join("\n"),latest=[...messages].reverse().find(m=>m.role==="user")?.text||"";let article=null;
 try{article=toolSearch(messages.filter(m=>m.role==="user").map(m=>m.text).join("\n"));event(events,"Knowledge Tool","search_troubleshooting_kb","ok",article?`Retrieved ${article.id} with ${article.steps.length} steps`:"No local procedure found")}catch{event(events,"Knowledge Tool","search_troubleshooting_kb","failed","Local data lookup failed; continuing with safe recovery")}
 if(HAZARD.test(conversation))return localResult(conversation,article,events,"Hazard gate ran before model planning");if(!ai||mock)return localResult(latest,article,events,mock?"Mock mode selected":"Gemini unavailable; deterministic offline workflow active");
 try{
  event(events,"Coordinator","start_agent_chain","ok","Triage -> KB tool -> planner -> safety reviewer -> critic -> bounded revision");
  const triage=parseJson(await call(ai,model,`Diagnostician: return JSON only {"category":"...","device":"...","missing_context":true|false,"hypothesis":"..."}. Do not suggest repair steps.\n${conversation}`));event(events,"Diagnostician","classify_issue","ok",`Category: ${String(triage.category||"uncertain").slice(0,80)}`);
  if(triage.missing_context===true&&!article&&messages.length===1&&latest.trim().split(/\s+/).length<4){event(events,"Coordinator","stop_loop","stopped","Missing context; clarification requested");return{reply:"What device and operating system are you using, and what exact error or behavior do you see? Leave out passwords, keys, and personal details.",mode:"Gemini multi-agent",events,revisions:0,stoppedBy:"clarification_needed"}}
  const guidance=article?JSON.stringify({title:article.title,steps:article.steps,warning:article.warning}):"No local procedure; ask for detail and avoid unsupported steps.";event(events,"Solution Planner","handoff_from_diagnostician","ok","Planner received triage and KB tool data");let draft=await call(ai,model,`Solution Planner: use the latest answer and previous checks to choose one new safe, reversible diagnostic check; never repeat a failed check. If solved, summarize and stop. Otherwise give the check, its expected observation, and one question.\nTriage:${JSON.stringify(triage)}\nTool result:${guidance}\nConversation:${conversation}`);if(!draft||draft.length>5000)throw new Error("Planner draft invalid");event(events,"Solution Planner","draft_plan","ok","Prepared the first check and expected result");
  const safety=parseJson(await call(ai,model,`Safety Reviewer: return JSON only {"safe":true|false,"note":"..."}. Reject destructive changes, requests for secrets, unsupported risky instructions, or physical hazards. Draft:${draft}`));event(events,"Safety Reviewer","review_safety",safety.safe===true?"pass":"revise",String(safety.note||"Safety review complete").slice(0,140));
  const critique=parseJson(await call(ai,model,`Critic: return JSON only {"critical_gap":true|false,"note":"...","revision_instruction":"..."}. Check relevance, one concrete reversible step, expected observation, and one follow-up question. Draft:${draft}`));event(events,"Critic","review_actionability",critique.critical_gap===true?"gap_found":"pass",String(critique.note||"Review complete").slice(0,140));
  if(HAZARD.test(draft)||safety.safe!==true){event(events,"Coordinator","stop_loop","escalate","Safety gate rejected draft");return localResult(conversation,article,events,"Unsafe draft discarded")}
  let revisions=0;if(critique.critical_gap===true){revisions=1;event(events,"Revision Agent","handoff_for_revision","ok","Critique sent for one bounded revision");const revised=await call(ai,model,`Revision Agent: revise once. Return user-facing plain text only. Use one reversible check, expected result, and one follow-up question. Draft:${draft}\nCritique:${JSON.stringify(critique)}\nTool guidance:${guidance}`);if(!revised||revised.length>5000||HAZARD.test(revised))return localResult(latest,article,events,"Revision output invalid; local recovery selected");draft=revised;event(events,"Revision Agent","revise_answer","ok","Applied one bounded revision")}
  event(events,"Coordinator","stop_loop","stopped",revisions?"Revision cap reached":"Quality gates passed");return{reply:draft,mode:"Gemini multi-agent",events,revisions,stoppedBy:revisions?"revision_cap_reached":"quality_gate_passed"}
 }catch(error){console.warn('Gemini workflow failed', Number(error?.status)||0, error?.name);event(events,"Coordinator","recover_from_model_failure","recovered",`${error?.name||"Error"}: model chain unavailable; prompt and secrets omitted`);return localResult(latest,article,events,"Gemini agent failure; local workflow recovered")}
}
