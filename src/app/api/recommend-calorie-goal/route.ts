
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const RecommendCalorieGoalInputSchema = z.object({
  bmi: z.number().describe('User Body Mass Index.'),
  bmr: z.number().describe('User Basal Metabolic Rate.'),
  goals: z.array(z.string()).describe("User's fitness goals."),
  activityLevel: z.string().describe('User activity level.'),
});

export type RecommendCalorieGoalInput = z.infer<
  typeof RecommendCalorieGoalInputSchema
>;

export const RecommendCalorieGoalOutputSchema = z.object({
  goal: z
    .number()
    .describe(
      'The recommended daily calorie goal, rounded to the nearest 50.'
    ),
});

export type RecommendCalorieGoalOutput = z.infer<
  typeof RecommendCalorieGoalOutputSchema
>;

const recommendCalorieGoalFlow = ai.defineFlow(
  {
    name: 'recommendCalorieGoalFlow',
    inputSchema: RecommendCalorieGoalInputSchema,
    outputSchema: RecommendCalorieGoalOutputSchema,
  },
  async (input: RecommendCalorieGoalInput) => {
    const prompt = `Based on a BMR of ${input.bmr}, a BMI of ${
      input.bmi
    }, an activity level of '${
      input.activityLevel
    }', and the goals [${input.goals.join(
      ', '
    )}], recommend a daily calorie goal. For weight loss, suggest a 500 calorie deficit. For muscle gain, suggest a 300 calorie surplus. For general fitness, suggest maintenance. Round the final number to the nearest 50.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: RecommendCalorieGoalOutputSchema,
      },
      config: {
        temperature: 0.2,
      },
    });

    return llmResponse.output()!;
  }
);

export async function recommendCalorieGoal(
  input: RecommendCalorieGoalInput
): Promise<RecommendCalorieGoalOutput> {
  return await recommendCalorieGoalFlow(input);
}

export async function POST(request: Request) {
  const body = await request.json();

  try {
    const result = await recommendCalorieGoal(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to recommend calorie goal'},
      {status: 500}
    );
  }
}
