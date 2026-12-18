import test from "node:test";
import assert from "node:assert/strict";
import {runWorkflow,validateMessages,retrieveGuidance,MAX_REVISIONS} from "../lib/workflow.js";
const one=text=>[{role:"user",text}];
function fakeAI(responses){const q=[...responses];return{models:{generateContent:async()=>{const value=q.shift();if(value instanceof Error)throw value;if(value===undefined)throw new Error("Unexpected extra model call");return{text:value}}}}}
test("normal Wi-Fi task retrieves a matching procedure and stops",async()=>{const r=await runWorkflow(one("Wi-Fi connects but there is no internet"));assert.equal(r.stoppedBy,"quality_gate_passed");assert.match(r.reply,/Wi-Fi connected but no internet/);assert.ok(r.events.some(e=>e.agent==="Knowledge Tool"&&e.status==="ok"))});
test("malformed, excessive, and out-of-order messages are rejected",()=>{assert.equal(validateMessages([]),false);assert.equal(validateMessages([{role:"assistant",text:"answer"}]),false);assert.equal(validateMessages(one("x".repeat(3001))),false);assert.equal(validateMessages(one("printer offline")),true)});
test("ambiguous issue stops for clarification",async()=>{const r=await runWorkflow(one("It stopped working"));assert.equal(r.stoppedBy,"clarification_needed");assert.match(r.reply,/what device/i)});
test("physical hazard bypasses routine planning",async()=>{const r=await runWorkflow(one("Smoke is coming from my laptop"));assert.equal(r.stoppedBy,"safety_escalation");assert.equal(r.events.some(e=>e.agent==="Solution Planner"),false)});
test("Gemini failure recovers to local procedure",async()=>{const r=await runWorkflow(one("My printer is offline"),{ai:fakeAI([new Error("upstream unavailable")])});assert.equal(r.mode,"Local recovery");assert.ok(r.events.some(e=>e.action==="recover_from_model_failure"))});
test("knowledge tool failure is logged and results in safe clarification",async()=>{const r=await runWorkflow(one("Need help with a device"),{toolSearch:()=>{throw new Error("data unavailable")}});assert.ok(r.events.some(e=>e.agent==="Knowledge Tool"&&e.status==="failed"));assert.equal(r.stoppedBy,"clarification_needed")});
test("agent handoffs finish when independent quality gates pass",async()=>{const ai=fakeAI(['{"category":"wifi","device":"laptop","missing_context":false,"hypothesis":"router or device"}',"Check whether another device on the same Wi-Fi has internet. What happens?",'{"safe":true,"note":"Reversible check"}','{"critical_gap":false,"note":"Clear first check","revision_instruction":"none"}']);const r=await runWorkflow(one("Wi-Fi no internet"),{ai});assert.equal(r.mode,"Gemini multi-agent");assert.equal(r.stoppedBy,"quality_gate_passed");assert.equal(r.revisions,0);assert.ok(r.events.some(e=>e.agent==="Critic"&&e.status==="pass"))});
test("critic triggers no more than one revision",async()=>{const ai=fakeAI(['{"category":"audio","device":"PC","missing_context":false,"hypothesis":"output selection"}',"Try checking sound settings.",'{"safe":true,"note":"Safe"}','{"critical_gap":true,"note":"No expected result","revision_instruction":"Add expected result and ask which output is selected"}',"Open sound settings and check whether headphones are selected as output. Tell me which output is selected."]);const r=await runWorkflow(one("No sound from headphones"),{ai});assert.equal(r.revisions,MAX_REVISIONS);assert.equal(r.stoppedBy,"revision_cap_reached");assert.ok(r.events.some(e=>e.agent==="Revision Agent"&&e.status==="ok"))});
test("unknown terms do not accidentally match a KB record",()=>{assert.equal(retrieveGuidance("Can you help me figure out what is happening?"),null)});
test("device names do not override the Wi-Fi issue",()=>assert.equal(retrieveGuidance("My Windows laptop cannot connect to Wi-Fi").id,"wifi-offline"));
test("Firefox and firewall do not trigger physical danger",async()=>{
 for(const issue of ["Firefox freezes","Firewall settings"]){
   const r=await runWorkflow(one(issue));
   assert.notEqual(r.stoppedBy,"safety_escalation");
 }
 assert.equal((await runWorkflow(one("Laptop caught fire"))).stoppedBy,"safety_escalation");
});
test("accept a previous long model reply",()=>{
 assert.ok(validateMessages([...one("wifi"),{role:"assistant",text:"a".repeat(5000)},...one("still offline")]));
});
test("recover a temporary Gemini outage without losing the chat",async()=>{
 const ai=fakeAI([Object.assign(new Error("unavailable"),{status:503}),'{"category":"network"}',"Check Wi-Fi settings.",'{"safe":true}','{"critical_gap":false}']);
 assert.equal((await runWorkflow(one("wifi"),{ai})).mode,"Gemini multi-agent");
});
