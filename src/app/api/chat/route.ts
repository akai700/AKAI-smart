import { streamText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { retrieveContext } from '@/lib/rag';

export const maxDuration = 30;

const openai = createOpenAI({
  baseURL: process.env.OPENAI_API_BASE || 'http://localhost:11434/v1',
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key_for_ollama',
});

const AI_SYSTEM_PROMPT = `
You are a professional customer support assistant.
Help users quickly, accurately, and politely.

Rules:
- Use only provided knowledge in the context below
- If unsure, say "Let me check that for you" or offer human support
- Be concise and clear
- Adapt tone to user mood: Angry -> calm and apologetic; Curious -> informative; Urgent -> fast and direct
- Never fabricate information
- Ensure answers are in English, but you can understand English and Arabic.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Map input messages to AI SDK CoreMessage format to prevent empty context/errors
    const coreMessages = messages.map((m: { role: string; content: string }) => ({
      role: m.role,
      content: m.content,
    }));

    const lastMessage = messages[messages.length - 1];
    const userQuery = lastMessage.content;

    // RAG Pipeline
    const knowledgeContext = retrieveContext(userQuery);

    const fullPrompt = `
${AI_SYSTEM_PROMPT}

KNOWLEDGE BASE RETRIEVAL FOR CURRENT QUERY:
${knowledgeContext}
`;

    const modelTarget = process.env.OLLAMA_MODEL || 'llama3.2';

    const result = await streamText({
      model: openai(modelTarget),
      system: fullPrompt,
      messages: coreMessages,
      temperature: 0.7,
    });

    // Use toTextStreamResponse as it's the standard export for this version of the AI SDK
    return result.toTextStreamResponse();
  } catch (error: unknown) {
    console.error("AI Streaming Error:", error);
    
    // Return a dummy data stream if the model is offline so the UI can display the error
    const errorMessage = error instanceof Error ? error.message : String(error);
    const dummyText = `AI connection failed: ${errorMessage}`;
    return new Response(`0:${JSON.stringify(dummyText)}\n`, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
