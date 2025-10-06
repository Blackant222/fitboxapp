
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const AnalyzeProductLabelInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product's nutrition label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeProductLabelInput = z.infer<
  typeof AnalyzeProductLabelInputSchema
>;

export const AnalyzeProductLabelOutputSchema = z.object({
  nutritionalInformation: z
    .string()
    .describe(
      'A summary of the key nutritional facts like calories, protein, carbs, and fat.'
    ),
  healthWarnings: z
    .string()
    .describe(
      'Any potential health warnings, such as high sugar, sodium, or saturated fat content. If none, state that no specific warnings were identified.'
    ),
});
export type AnalyzeProductLabelOutput = z.infer<
  typeof AnalyzeProductLabelOutputSchema
>;

const analyzeProductLabelFlow = ai.defineFlow(
  {
    name: 'analyzeProductLabelFlow',
    inputSchema: AnalyzeProductLabelInputSchema,
    outputSchema: AnalyzeProductLabelOutputSchema,
  },
  async (input: AnalyzeProductLabelInput) => {
    const prompt = `Analyze the following nutrition label from a product. Extract key nutritional information (calories, protein, carbs, fat per serving) and identify any potential health warnings (e.g., high in sugar, sodium, allergens). Provide a concise summary.

Photo: {{media url=photoDataUri}}`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: AnalyzeProductLabelOutputSchema,
      },
      config: {
        temperature: 0.3,
      },
    });
    return llmResponse.output()!;
  }
);

export async function analyzeProductLabel(
  input: AnalyzeProductLabelInput
): Promise<AnalyzeProductLabelOutput> {
  return await analyzeProductLabelFlow(input);
}

export async function POST(request: Request) {
  const {photoDataUri} = await request.json();

  try {
    const analysis = await analyzeProductLabel({photoDataUri});
    return NextResponse.json(analysis);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to analyze product label'},
      {status: 500}
    );
  }
}
