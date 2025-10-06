
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const GenerateMotivationalTipInputSchema = z.object({
  name: z.string().describe("The user's name."),
  goals: z.array(z.string()).describe("The user's fitness goals."),
  fitnessLevel: z.string().describe("The user's fitness level."),
});
export type GenerateMotivationalTipInput = z.infer<
  typeof GenerateMotivationalTipInputSchema
>;

export const GenerateMotivationalTipOutputSchema = z.object({
  tip: z
    .string()
    .describe('A short, personalized, and encouraging motivational tip.'),
});
export type GenerateMotivationalTipOutput = z.infer<
  typeof GenerateMotivationalTipOutputSchema
>;

const generateMotivationalTipFlow = ai.defineFlow(
  {
    name: 'generateMotivationalTipFlow',
    inputSchema: GenerateMotivationalTipInputSchema,
    outputSchema: GenerateMotivationalTipOutputSchema,
  },
  async (input: GenerateMotivationalTipInput) => {
    const prompt = `Generate a short, personalized motivational tip for ${
      input.name
    }. Their fitness level is ${
      input.fitnessLevel
    } and their goals are: ${input.goals.join(
      ', '
    )}. Make it encouraging and specific to their context.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: GenerateMotivationalTipOutputSchema,
      },
      config: {
        temperature: 0.9,
      },
    });
    return llmResponse.output()!;
  }
);

export async function generateMotivationalTip(
  input: GenerateMotivationalTipInput
): Promise<GenerateMotivationalTipOutput> {
  return await generateMotivationalTipFlow(input);
}

export async function POST(request: Request) {
  const {name, goals, fitnessLevel} = await request.json();

  try {
    const result = await generateMotivationalTip({name, goals, fitnessLevel});
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to generate motivational tip'},
      {status: 500}
    );
  }
}
