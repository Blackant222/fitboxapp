'use server';

/**
 * @fileOverview Generates healthy recipe suggestions based on available ingredients and dietary preferences.
 *
 * - generateRecipesFromIngredients - A function that generates recipe suggestions.
 * - GenerateRecipesInput - The input type for the generateRecipesFromIngredients function.
 * - GenerateRecipesOutput - The return type for the generateRecipesFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipesInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients available at home.'),
  dietaryPreferences: z
    .string()
    .describe(
      'Dietary preferences such as vegetarian, vegan, gluten-free, etc.'
    ),
});
export type GenerateRecipesInput = z.infer<typeof GenerateRecipesInputSchema>;

const GenerateRecipesOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of suggested recipe names based on the input.'),
});
export type GenerateRecipesOutput = z.infer<typeof GenerateRecipesOutputSchema>;

export async function generateRecipesFromIngredients(
  input: GenerateRecipesInput
): Promise<GenerateRecipesOutput> {
  return generateRecipesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipesPrompt',
  input: {schema: GenerateRecipesInputSchema},
  output: {schema: GenerateRecipesOutputSchema},
  prompt: `You are a personal diet chef. A user will provide you a list of ingredients that they have available at home, as well as their dietary preferences. You will provide a list of recipe suggestions they can cook with the provided ingredients.

Ingredients: {{{ingredients}}}
Dietary Preferences: {{{dietaryPreferences}}}

Recipes:`,
});

const generateRecipesFlow = ai.defineFlow(
  {
    name: 'generateRecipesFlow',
    inputSchema: GenerateRecipesInputSchema,
    outputSchema: GenerateRecipesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
