'use server';

/**
 * @fileOverview Estimates calories and nutrients from a food photo.
 *
 * - estimateCaloriesFromPhoto - Estimates calories and nutrients from a food photo.
 * - CalorieEstimationFromPhotoInput - The input type for the estimateCaloriesFromPhoto function.
 * - CalorieEstimationFromPhotoOutput - The return type for the estimateCaloriesFromPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalorieEstimationFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of a meal, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});

export type CalorieEstimationFromPhotoInput = z.infer<typeof CalorieEstimationFromPhotoInputSchema>;

const CalorieEstimationFromPhotoOutputSchema = z.object({
  estimatedCalories: z
    .number()
    .describe('The estimated number of calories in the meal.'),
  estimatedNutrients: z
    .string()
    .describe('A description of the estimated nutrients in the meal.'),
});

export type CalorieEstimationFromPhotoOutput = z.infer<typeof CalorieEstimationFromPhotoOutputSchema>;

export async function estimateCaloriesFromPhoto(
  input: CalorieEstimationFromPhotoInput
): Promise<CalorieEstimationFromPhotoOutput> {
  return calorieEstimationFromPhotoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calorieEstimationFromPhotoPrompt',
  input: {schema: CalorieEstimationFromPhotoInputSchema},
  output: {schema: CalorieEstimationFromPhotoOutputSchema},
  prompt: `You are a nutrition expert. You will estimate the calories and nutrients of a meal based on a photo.

  Photo: {{media url=photoDataUri}}

  Respond with the estimated number of calories and a description of the estimated nutrients in the meal.
  Format your response as a JSON object with \"estimatedCalories\" and \"estimatedNutrients\" fields.`,
});

const calorieEstimationFromPhotoFlow = ai.defineFlow(
  {
    name: 'calorieEstimationFromPhotoFlow',
    inputSchema: CalorieEstimationFromPhotoInputSchema,
    outputSchema: CalorieEstimationFromPhotoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
