
'use server';
import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const CalorieEstimationFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a meal, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CalorieEstimationFromPhotoInput = z.infer<
  typeof CalorieEstimationFromPhotoInputSchema
>;

export const CalorieEstimationFromPhotoOutputSchema = z.object({
  estimatedCalories: z.number().describe('The estimated calorie count.'),
  estimatedNutrients: z
    .string()
    .describe(
      'A brief summary of estimated macronutrients (e.g., "High in protein, moderate carbs").'
    ),
});
export type CalorieEstimationFromPhotoOutput = z.infer<
  typeof CalorieEstimationFromPhotoOutputSchema
>;

const estimateCaloriesFromPhotoFlow = ai.defineFlow(
  {
    name: 'estimateCaloriesFromPhotoFlow',
    inputSchema: CalorieEstimationFromPhotoInputSchema,
    outputSchema: CalorieEstimationFromPhotoOutputSchema,
  },
  async (input: CalorieEstimationFromPhotoInput) => {
    const prompt = `You are a nutrition expert. Estimate the calorie count and provide a brief nutrient summary for the meal in the photo.

Photo: {{media url=photoDataUri}}`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: CalorieEstimationFromPhotoOutputSchema,
      },
      config: {
        temperature: 0.5,
      },
    });

    return llmResponse.output()!;
  }
);

export async function estimateCaloriesFromPhoto(
  input: CalorieEstimationFromPhotoInput
): Promise<CalorieEstimationFromPhotoOutput> {
  return await estimateCaloriesFromPhotoFlow(input);
}

export async function POST(request: Request) {
  const {photoDataUri} = await request.json();

  try {
    const estimation = await estimateCaloriesFromPhoto({photoDataUri});
    return NextResponse.json(estimation);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to estimate calories from photo'},
      {status: 500}
    );
  }
}
