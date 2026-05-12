'use server';
/**
 * @fileOverview An AI flow to diagnose crop health from an image.
 *
 * - diagnoseCrop - A function that analyzes a crop image.
 * - DiagnoseCropInput - The input type for the diagnoseCrop function.
 * - DiagnoseCropOutput - The return type for the diagnoseCrop function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DiagnoseCropInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DiagnoseCropInput = z.infer<typeof DiagnoseCropInputSchema>;

const DiagnoseCropOutputSchema = z.object({
  cropName: z.string().describe('The common name of the identified crop.'),
  isHealthy: z.boolean().describe('Whether the crop appears to be healthy.'),
  disease: z.string().optional().describe('The name of the disease if the plant is not healthy, otherwise empty.'),
  confidence: z.number().min(0).max(1).describe('The confidence score of the diagnosis, from 0 to 1.'),
});
export type DiagnoseCropOutput = z.infer<typeof DiagnoseCropOutputSchema>;

export async function diagnoseCrop(input: DiagnoseCropInput): Promise<DiagnoseCropOutput> {
  return diagnoseCropFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseCropPrompt',
  input: { schema: DiagnoseCropInputSchema },
  output: { schema: DiagnoseCropOutputSchema },
  prompt: `You are an expert agricultural botanist specializing in plant pathology.

Analyze the provided image of a crop.

1.  Identify the crop's common name.
2.  Determine if the crop is healthy or if it shows signs of disease.
3.  If a disease is present, identify the specific disease. If it's healthy, leave the disease field empty.
4.  Provide a confidence score for your overall analysis.

Image to analyze: {{media url=imageDataUri}}`,
});

const diagnoseCropFlow = ai.defineFlow(
  {
    name: 'diagnoseCropFlow',
    inputSchema: DiagnoseCropInputSchema,
    outputSchema: DiagnoseCropOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid diagnosis.");
    }
    return output;
  }
);
