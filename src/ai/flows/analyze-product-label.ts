'use server';

/**
 * @fileOverview A product label analysis AI agent.
 *
 * - analyzeProductLabel - A function that handles the product label analysis process.
 * - AnalyzeProductLabelInput - The input type for the analyzeProductLabel function.
 * - AnalyzeProductLabelOutput - The return type for the analyzeProductLabel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeProductLabelInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeProductLabelInput = z.infer<typeof AnalyzeProductLabelInputSchema>;

const AnalyzeProductLabelOutputSchema = z.object({
  nutritionalInformation: z.string().describe('The nutritional information extracted from the product label.'),
  healthWarnings: z.string().describe('Any relevant health warnings associated with the product.'),
});
export type AnalyzeProductLabelOutput = z.infer<typeof AnalyzeProductLabelOutputSchema>;

export async function analyzeProductLabel(input: AnalyzeProductLabelInput): Promise<AnalyzeProductLabelOutput> {
  return analyzeProductLabelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeProductLabelPrompt',
  input: {schema: AnalyzeProductLabelInputSchema},
  output: {schema: AnalyzeProductLabelOutputSchema},
  prompt: `You are a nutritional expert. Analyze the product label provided in the image and extract the nutritional information and identify any health warnings.

Product Label: {{media url=photoDataUri}}`,
});

const analyzeProductLabelFlow = ai.defineFlow(
  {
    name: 'analyzeProductLabelFlow',
    inputSchema: AnalyzeProductLabelInputSchema,
    outputSchema: AnalyzeProductLabelOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
