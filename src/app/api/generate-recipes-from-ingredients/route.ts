
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const GenerateRecipesInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated string of ingredients the user has.'),
  dietaryPreferences: z
    .string()
    .optional()
    .describe('Any dietary preferences, like "vegetarian" or "gluten-free".'),
});
export type GenerateRecipesInput = z.infer<typeof GenerateRecipesInputSchema>;

export const GenerateRecipesOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe(
      'A list of 2-3 recipe names that can be made with the ingredients.'
    ),
});
export type GenerateRecipesOutput = z.infer<typeof GenerateRecipesOutputSchema>;

const generateRecipesFromIngredientsFlow = ai.defineFlow(
  {
    name: 'generateRecipesFromIngredientsFlow',
    inputSchema: GenerateRecipesInputSchema,
    outputSchema: GenerateRecipesOutputSchema,
  },
  async (input: GenerateRecipesInput) => {
    const prompt = `You are a creative chef. Generate 2-3 simple and healthy recipe ideas based on the following ingredients: ${input.ingredients}.
${
  input.dietaryPreferences
    ? `Please adhere to the following dietary preference: ${input.dietaryPreferences}.`
    : ''
}
Just provide the names of the recipes.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: GenerateRecipesOutputSchema,
      },
      config: {
        temperature: 0.7,
      },
    });

    return llmResponse.output()!;
  }
);

export async function generateRecipesFromIngredients(
  input: GenerateRecipesInput
): Promise<GenerateRecipesOutput> {
  return await generateRecipesFromIngredientsFlow(input);
}

export async function POST(request: Request) {
  const {ingredients, dietaryPreferences} = await request.json();

  try {
    const recipes = await generateRecipesFromIngredients({
      ingredients,
      dietaryPreferences,
    });
    return NextResponse.json(recipes);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to generate recipes'},
      {status: 500}
    );
  }
}
