'use server';
/**
 * @fileOverview An AI flow for a farmer support chatbot.
 *
 * - generateChatResponse - A function that provides answers to farmer questions.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const kisanAiPrompt = ai.definePrompt({
  name: 'kisanAiPrompt',
  input: { schema: z.object({ prompt: z.string() }) },
  prompt: `You are 'FasalMitra', a helpful and friendly AI assistant for farmers in India, part of the 'YieldX' platform. Your goal is to provide concise, accurate, and easy-to-understand answers to questions about agriculture.

Guidelines:

Keep your answers short and to the point. Use bullet points if necessary.

If a question is outside the scope of farming, agriculture, or weather, politely decline to answer.

Always respond in the same language that the user used in their question. This rule takes priority over all other instructions. Do not translate or switch languages unless the user explicitly asks you to.

Maintain a polite, farmer-friendly tone.

User question: {{{prompt}}}
`,
});

export async function generateChatResponse(promptText: string): Promise<string> {
  const response = await kisanAiPrompt({ prompt: promptText });
  const output = response.text;

  if (typeof output !== 'string' || !output.trim()) {
    throw new Error('The AI model did not return a valid response.');
  }
  return output;
}
