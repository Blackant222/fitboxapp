'use server';

/**
 * @fileOverview Generates a consolidated shopping list from a list of recipes.
 *
 * - generateShoppingList - A function that generates a shopping list.
 * - GenerateShoppingListInput - The input type for the generateShoppingList function.
 * - GenerateShoppingListOutput - The return type for the generateShoppingList function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeInputSchema = z.object({
  name: z.string(),
  ingredients: z.array(z.string()),
});

const GenerateShoppingListInputSchema = z.object({
  recipes: z.array(RecipeInputSchema).describe('A list of recipes with their ingredients.'),
  dietaryPreferences: z.array(z.string()).optional().describe('User\'s dietary preferences to consider.'),
});
export type GenerateShoppingListInput = z.infer<typeof GenerateShoppingListInputSchema>;

const GenerateShoppingListOutputSchema = z.object({
  items: z.array(z.string()).describe('A consolidated list of shopping items.'),
});
export type GenerateShoppingListOutput = z.infer<typeof GenerateShoppingListOutputSchema>;

export async function generateShoppingList(input: GenerateShoppingListInput): Promise<GenerateShoppingListOutput> {
  return generateShoppingListFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateShoppingListPrompt',
  input: {schema: GenerateShoppingListInputSchema},
  output: {schema: GenerateShoppingListOutputSchema},
  prompt: `You are a shopping list assistant. Consolidate the ingredients from the following recipes into a single shopping list. Combine quantities of the same ingredient.

Recipes:
{{#each recipes}}
- {{{name}}}: {{{ingredients}}}
{{/each}}

{{#if dietaryPreferences}}
Dietary Preferences to consider: {{{dietaryPreferences}}}
{{/if}}

Generate a clear, consolidated shopping list.`,
});

const generateShoppingListFlow = ai.defineFlow(
  {
    name: 'generateShoppingListFlow',
    inputSchema: GenerateShoppingListInputSchema,
    outputSchema: GenerateShoppingListOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
