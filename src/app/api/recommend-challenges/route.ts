
'use server';
import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

const ChallengeSchema = z.object({
  id: z.string().describe('A unique slug-style ID for the challenge.'),
  name: z.string().describe('The name of the challenge.'),
  description: z.string().describe('A short, motivating description.'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  totalDays: z.number().describe('The total duration of the challenge in days.'),
  dailyTask: z.string().describe('A sample daily task for the challenge.'),
});

export const RecommendChallengesInputSchema = z.object({
  bmi: z.number().describe('User Body Mass Index.'),
  fitnessLevel: z
    .string()
    .describe("User's fitness level (e.g., beginner, intermediate)."),
  goals: z.array(z.string()).describe("User's fitness goals."),
});
export type RecommendChallengesInput = z.infer<
  typeof RecommendChallengesInputSchema
>;

export const RecommendChallengesOutputSchema = z.object({
  challenges: z
    .array(ChallengeSchema)
    .describe('A list of 2-3 recommended challenges.'),
});
export type RecommendChallengesOutput = z.infer<
  typeof RecommendChallengesOutputSchema
>;

const recommendChallengesFlow = ai.defineFlow(
  {
    name: 'recommendChallengesFlow',
    inputSchema: RecommendChallengesInputSchema,
    outputSchema: RecommendChallengesOutputSchema,
  },
  async (input: RecommendChallengesInput) => {
    const prompt = `Recommend 2-3 fitness challenges tailored to a user with a BMI of ${
      input.bmi
    }, a fitness level of '${
      input.fitnessLevel
    }', and the goals: [${input.goals.join(
      ', '
    )}]. The challenges should be varied and engaging. Create a unique slug-style ID for each challenge.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: RecommendChallengesOutputSchema,
      },
      config: {
        temperature: 0.7,
      },
    });

    return llmResponse.output()!;
  }
);

export async function recommendChallenges(
  input: RecommendChallengesInput
): Promise<RecommendChallengesOutput> {
  return await recommendChallengesFlow(input);
}

export async function POST(request: Request) {
  const body = await request.json();

  try {
    const result = await recommendChallenges(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to recommend challenges'},
      {status: 500}
    );
  }
}
