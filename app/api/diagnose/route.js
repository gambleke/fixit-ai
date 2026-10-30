
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  vertexai: false,
});
const tools = [
  {
    functionDeclarations: [
      {
        name: "classify_issue",
        description: "Classify the user's IT problem by category and severity.",
        parameters: {
          type: "OBJECT",
          properties: {
            category: { type: "STRING" },
            severity: { type: "STRING" },
          },
          required: ["category", "severity"],
        },
      },
      {
        name: "troubleshooting_guide",
        description: "Create practical troubleshooting steps.",
        parameters: {
          type: "OBJECT",
          properties: {
            steps: {
              type: "ARRAY",
              items: { type: "STRING" },
            },
          },
          required: ["steps"],
        },
      },
    ],
  },
];

// Actual tool execution
function executeTool(name, args) {
  if (name === "classify_issue") {
    return {
      category: args.category,
      severity: args.severity,
      status: "Issue successfully classified",
    };
  }

  if (name === "troubleshooting_guide") {
    return {
      steps: args.steps,
      status: "Troubleshooting guide generated",
    };
  }

  return { error: "Unknown tool" };
}

export async function POST(request) {
  try {
    const { problem } = await request.json();

    if (!problem || !problem.trim()) {
      return Response.json(
        { error: "Please describe your IT problem." },
        { status: 400 }
      );
    }

    // Ask Gemini to analyze the problem and select tools
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: `
        You are FixIt AI, an intelligent IT support agent.

        Analyze this problem: ${problem}

        You MUST use classify_issue and
        troubleshooting_guide.

        Choose an appropriate category and severity.
        Generate safe, practical troubleshooting steps.
      `,
      config: {
        tools,
        toolConfig: {
          functionCallingConfig: {
            mode: "ANY",
          },
        },
      },
    });

    const functionCalls = response.functionCalls || [];

    if (functionCalls.length === 0) {
      throw new Error("The agent did not select any tools.");
    }

    // Execute the tools selected by Gemini
    const toolResults = functionCalls.map((call) => ({
      name: call.name,
      args: call.args,
      result: executeTool(call.name, call.args),
    }));

    // Send tool execution results back to Gemini
    const finalResponse = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: `Diagnose this IT problem: ${problem}` }],
        },
        response.candidates[0].content,
        {
          role: "user",
          parts: toolResults.map((tool) => ({
            functionResponse: {
              name: tool.name,
              response: tool.result,
            },
          })),
        },
      ],
      config: { tools },
    });

    return Response.json({
      success: true,
      explanation: finalResponse.text,
      toolsUsed: toolResults,
    });

  } catch (error) {
    console.error("Agent error:", error);

    return Response.json(
      { error: "The AI agent encountered an error. Please try again." },
      { status: 500 }
    );
  }
}
3