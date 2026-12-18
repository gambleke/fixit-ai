import { NextResponse } from "next/server";
import { runWorkflow, validateMessages } from "../../../lib/workflow.js";
export const runtime="nodejs";
export async function GET(){return NextResponse.json({status:"ok",agentBackend:true,modelConfigured:Boolean(process.env.GEMINI_API_KEY||process.env.GOOGLE_API_KEY),fallbackAvailable:true})}
export async function POST(request){
 const body=await request.json().catch(()=>null);const messages=body?.messages??(typeof body?.problem==="string"?[{role:"user",text:body.problem}]:null);
 if(!validateMessages(messages))return NextResponse.json({error:"Send an odd-numbered conversation of up to 21 messages; each must be 1-3,000 characters."},{status:400});
 let ai=null;const key=process.env.GEMINI_API_KEY||process.env.GOOGLE_API_KEY;
 if(key&&process.env.FIXIT_MOCK_AI!=="1"){try{const {GoogleGenAI}=await import("@google/genai");ai=new GoogleGenAI({apiKey:key,httpOptions:{timeout:12000}})}catch{ai=null}}
 return NextResponse.json(await runWorkflow(messages,{ai,model:process.env.GEMINI_MODEL||"gemini-flash-lite-latest",mock:process.env.FIXIT_MOCK_AI==="1"}));
}
