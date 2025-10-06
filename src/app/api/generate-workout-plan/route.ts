
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const GenerateWorkoutPlanInputSchema = z.object({
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.array(z.string()),
  duration: z.number().describe('Workout duration in minutes.'),
});
export type GenerateWorkoutPlanInput = z.infer<
  typeof GenerateWorkoutPlanInputSchema
>;

export const GenerateWorkoutPlanOutputSchema = z.object({
  plan: z.string().describe('A markdown-formatted workout plan.'),
});

export type GenerateWorkoutPlanOutput = z.infer<
  typeof GenerateWorkoutPlanOutputSchema
>;

const generateWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generateWorkoutPlanFlow',
    inputSchema: GenerateWorkoutPlanInputSchema,
    outputSchema: GenerateWorkoutPlanOutputSchema,
  },
  async (input: GenerateWorkoutPlanInput) => {
    const prompt = `Generate a ${
      input.duration
    }-minute workout plan for a user with a fitness level of '${
      input.fitnessLevel
    }' and goals to '${input.goals.join(
      ', '
    )}'. The plan should be well-structured with warm-up, main exercises, and cool-down. Format it as a simple markdown string.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: GenerateWorkoutPlanOutputSchema,
      },
      config: {
        temperature: 0.7,
      },
    });

    return llmResponse.output()!;
  }
);

export async function generateWorkoutPlan(
  input: GenerateWorkoutPlanInput
): Promise<GenerateWorkoutPlanOutput> {
  return await generateWorkoutPlanFlow(input);
}

export async function POST(request: Request) {
  const {fitnessLevel, goals, duration} = await request.json();

  try {
    const workoutPlan = await generateWorkoutPlan({
      fitnessLevel,
      goals,
      duration,
    });
    return NextResponse.json(workoutPlan);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to generate workout plan'},
      {status: 500}
    );
  }
}
