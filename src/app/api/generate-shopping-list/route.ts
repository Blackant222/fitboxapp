
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const GenerateShoppingListInputSchema = z.object({
  recipes: z.array(
    z.object({
      name: z.string(),
      ingredients: z.array(z.string()),
    })
  ),
  dietaryPreferences: z.array(z.string()).optional(),
});

export type GenerateShoppingListInput = z.infer<
  typeof GenerateShoppingListInputSchema
>;

export const GenerateShoppingListOutputSchema = z.object({
  items: z.array(z.string()).describe('A consolidated shopping list of items.'),
});
export type GenerateShoppingListOutput = z.infer<
  typeof GenerateShoppingListOutputSchema
>;

const generateShoppingListFlow = ai.defineFlow(
  {
    name: 'generateShoppingListFlow',
    inputSchema: GenerateShoppingListInputSchema,
    outputSchema: GenerateShoppingListOutputSchema,
  },
  async (input: GenerateShoppingListInput) => {
    const allIngredients = input.recipes.flatMap(r => r.ingredients);
    const uniqueIngredients = [...new Set(allIngredients)];

    const prompt = `You are a helpful shopping assistant. Create a consolidated shopping list from the following ingredients. Remove any basic pantry items that a user is likely to have (like salt, pepper, oil).

Ingredients: ${uniqueIngredients.join(', ')}
${
  input.dietaryPreferences && input.dietaryPreferences.length > 0
    ? `Remember the user's preferences: ${input.dietaryPreferences.join(
        ', '
      )}`
    : ''
}
`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: GenerateShoppingListOutputSchema,
      },
      config: {
        temperature: 0.1,
      },
    });

    return llmResponse.output()!;
  }
);

export async function generateShoppingList(
  input: GenerateShoppingListInput
): Promise<GenerateShoppingListOutput> {
  return await generateShoppingListFlow(input);
}

export async function POST(request: Request) {
  const body = await request.json();

  try {
    const shoppingList = await generateShoppingList(body);
    return NextResponse.json(shoppingList);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to generate shopping list'},
      {status: 500}
    );
  }
}
