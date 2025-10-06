
'use server';
import {ai} from '@/ai/genkit';
import {z} from 'genkit/zod';
import {NextResponse} from 'next/server';

export const AdjustChallengeTaskInputSchema = z.object({
  task: z.string().describe('The fitness challenge task to adjust.'),
});
export type AdjustChallengeTaskInput = z.infer<
  typeof AdjustChallengeTaskInputSchema
>;

export const AdjustChallengeTaskOutputSchema = z.object({
  adjustedTask: z.string().describe('The adjusted, more engaging task.'),
});
export type AdjustChallengeTaskOutput = z.infer<
  typeof AdjustChallengeTaskOutputSchema
>;

const adjustChallengeTaskFlow = ai.defineFlow(
  {
    name: 'adjustChallengeTaskFlow',
    inputSchema: AdjustChallengeTaskInputSchema,
    outputSchema: AdjustChallengeTaskOutputSchema,
  },
  async (input: AdjustChallengeTaskInput) => {
    const prompt = `Adjust the following challenge task to be more engaging and fun, but keep the core activity the same. Make it sound exciting and less like a chore. Task: ${input.task}`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash-preview',
      output: {
        schema: AdjustChallengeTaskOutputSchema,
      },
      config: {
        temperature: 0.8,
      },
    });

    return llmResponse.output()!;
  }
);

export async function adjustChallengeTask(
  input: AdjustChallengeTaskInput
): Promise<AdjustChallengeTaskOutput> {
  return await adjustChallengeTaskFlow(input);
}

export async function POST(request: Request) {
  const {task} = await request.json();

  try {
    const adjustedTask = await adjustChallengeTask({task});
    return NextResponse.json(adjustedTask);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {error: 'Failed to adjust challenge task'},
      {status: 500}
    );
  }
}
