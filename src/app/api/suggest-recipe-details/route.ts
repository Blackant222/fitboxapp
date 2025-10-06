
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const SuggestRecipeDetailsInputSchema = z.object({
  recipeName: z.string().describe('The name of the recipe.'),
  ingredients: z.array(z.string()).describe('The list of ingredients.'),
});
export type SuggestRecipeDetailsInput = z.infer<
  typeof SuggestRecipeDetailsInputSchema
>;

export const SuggestRecipeDetailsOutputSchema = z.object({
  instructions: z.string().describe('The cooking instructions.'),
  nutrients: z
    .string()
    .describe('A brief summary of the estimated nutritional value.'),
});
export type SuggestRecipeDetailsOutput = z.infer<
  typeof SuggestRecipeDetailsOutputSchema
>;

const suggestRecipeDetailsFlow = ai.defineFlow(
  {
    name: 'suggestRecipeDetailsFlow',
    inputSchema: SuggestRecipeDetailsInputSchema,
    outputSchema: SuggestRecipeDetailsOutputSchema,
  },
  async (input: SuggestRecipeDetailsInput) => {
    const prompt = `Generate simple cooking instructions and a brief nutritional summary for the recipe "${
      input.recipeName
    }" which uses the following ingredients: ${input.ingredients.join(
      ', '
    )}.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: SuggestRecipeDetailsOutputSchema,
      },
      config: {
        temperature: 0.5,
      },
    });

    return llmResponse.output()!;
  }
);

export async function suggestRecipeDetails(
  input: SuggestRecipeDetailsInput
): Promise<SuggestRecipeDetailsOutput> {
  return await suggestRecipeDetailsFlow(input);
}

export async function POST(request: Request) {
  const {recipeName, ingredients} = await request.json();

  try {
    const details = await suggestRecipeDetails({recipeName, ingredients});
    return NextResponse.json(details);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to suggest recipe details'},
      {status: 500}
    );
  }
}
