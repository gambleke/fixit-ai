import {writeFile} from "node:fs/promises";
import {runWorkflow} from "../lib/workflow.js";
const fakeAI=responses=>{const q=[...responses];return{models:{generateContent:async()=>({text:q.shift()})}}};
const messages=[{role:"user",text:"Wi-Fi connects, but there is no internet."}];
const scripted=fakeAI(['{"category":"network connectivity","device":"laptop","missing_context":false,"hypothesis":"router or device path"}',"Check whether another device on the same Wi-Fi reaches the internet. What happens?",'{"safe":true,"note":"Only a reversible comparison check."}','{"critical_gap":false,"note":"Concrete check, expected observation, and follow-up are present.","revision_instruction":"none"}']);
const results=[];
for(const [caseId,options] of [["offline_fallback",{}],["scripted_agent_chain",{ai:scripted}]]){
 const result=await runWorkflow(messages,options);
 results.push({caseId,mode:result.mode,stoppedBy:result.stoppedBy,revisions:result.revisions,events:result.events});
}
await writeFile(new URL("../logs/sanitized-agent-trace.json",import.meta.url),JSON.stringify({generatedAt:new Date().toISOString(),disclosure:"Scripted test harness; no live user content or credentials. The Gemini-role branch uses deterministic fake responses.",results},null,2));
