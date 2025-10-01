'use server';

/**
 * @fileOverview Generates healthy recipe suggestions based on available ingredients and dietary preferences.
 *
 * - suggestRecipes - A function that generates recipe suggestions.
 * - RecipeSuggestionInput - The input type for the suggestRecipes function.
 * - RecipeSuggestionOutput - The return type for the suggestRecipes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeSuggestionInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients available at home.'),
  dietaryPreferences: z
    .string()
    .describe(
      'Dietary preferences such as vegetarian, vegan, gluten-free, etc.'
    ),
});
export type RecipeSuggestionInput = z.infer<typeof RecipeSuggestionInputSchema>;

const RecipeSuggestionOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of suggested recipe names based on the input.'),
});
export type RecipeSuggestionOutput = z.infer<typeof RecipeSuggestionOutputSchema>;

export async function suggestRecipes(
  input: RecipeSuggestionInput
): Promise<RecipeSuggestionOutput> {
  return recipeSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recipeSuggestionPrompt',
  input: {schema: RecipeSuggestionInputSchema},
  output: {schema: RecipeSuggestionOutputSchema},
  prompt: `You are a personal diet chef. A user will provide you a list of ingredients that they have available at home, as well as their dietary preferences. You will provide a list of recipe suggestions they can cook with the provided ingredients.\n\nIngredients: {{{ingredients}}}\nDietary Preferences: {{{dietaryPreferences}}}\n\nRecipes:`,
});

const recipeSuggestionFlow = ai.defineFlow(
  {
    name: 'recipeSuggestionFlow',
    inputSchema: RecipeSuggestionInputSchema,
    outputSchema: RecipeSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
