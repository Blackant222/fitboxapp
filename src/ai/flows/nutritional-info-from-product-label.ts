'use server';

/**
 * @fileOverview A product label analysis AI agent.
 *
 * - nutritionalInfoFromProductLabel - A function that handles the product label analysis process.
 * - NutritionalInfoFromProductLabelInput - The input type for the nutritionalInfoFromProductLabel function.
 * - NutritionalInfoFromProductLabelOutput - The return type for the nutritionalInfoFromProductLabel function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NutritionalInfoFromProductLabelInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type NutritionalInfoFromProductLabelInput = z.infer<typeof NutritionalInfoFromProductLabelInputSchema>;

const NutritionalInfoFromProductLabelOutputSchema = z.object({
  nutritionalInformation: z.string().describe('The nutritional information extracted from the product label.'),
  healthWarnings: z.string().describe('Any relevant health warnings associated with the product.'),
});
export type NutritionalInfoFromProductLabelOutput = z.infer<typeof NutritionalInfoFromProductLabelOutputSchema>;

export async function nutritionalInfoFromProductLabel(input: NutritionalInfoFromProductLabelInput): Promise<NutritionalInfoFromProductLabelOutput> {
  return nutritionalInfoFromProductLabelFlow(input);
}

const prompt = ai.definePrompt({
  name: 'nutritionalInfoFromProductLabelPrompt',
  input: {schema: NutritionalInfoFromProductLabelInputSchema},
  output: {schema: NutritionalInfoFromProductLabelOutputSchema},
  prompt: `You are a nutritional expert. Analyze the product label provided in the image and extract the nutritional information and identify any health warnings.\n\nProduct Label: {{media url=photoDataUri}}`,
});

const nutritionalInfoFromProductLabelFlow = ai.defineFlow(
  {
    name: 'nutritionalInfoFromProductLabelFlow',
    inputSchema: NutritionalInfoFromProductLabelInputSchema,
    outputSchema: NutritionalInfoFromProductLabelOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
