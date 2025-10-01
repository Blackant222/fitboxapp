'use server';

/**
 * @fileOverview Adjusts challenge tasks based on user progress.
 *
 * - adjustChallengeTask - A function that handles the challenge task adjustment process.
 * - AdjustChallengeTaskInput - The input type for the adjustChallengeTask function.
 * - AdjustChallengeTaskOutput - The return type for the adjustChallengeTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustChallengeTaskInputSchema = z.object({
  bmi: z.number().describe('The user\'s Body Mass Index.'),
  fitnessLevel: z.string().describe('The user\'s self-reported fitness level (e.g., beginner, intermediate, advanced).'),
  challengeProgress: z.object({
    challengeId: z.string(),
    completed: z.array(z.number()),
    skipped: z.array(z.number()),
  }).describe('The user\'s progress in the current challenge.'),
});
export type AdjustChallengeTaskInput = z.infer<typeof AdjustChallengeTaskInputSchema>;

const AdjustChallengeTaskOutputSchema = z.object({
  nextTask: z.object({
    day: z.number(),
    task: z.string().describe('The adjusted task for the next day.'),
  }),
});
export type AdjustChallengeTaskOutput = z.infer<typeof AdjustChallengeTaskOutputSchema>;

export async function adjustChallengeTask(input: AdjustChallengeTaskInput): Promise<AdjustChallengeTaskOutput> {
  return adjustChallengeTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustChallengeTaskPrompt',
  input: {schema: AdjustChallengeTaskInputSchema},
  output: {schema: AdjustChallengeTaskOutputSchema},
  prompt: `You are a fitness coach. Based on the user's BMI, fitness level, and their recent performance in a challenge (completed vs. skipped days), adjust the next daily task to be challenging but achievable.

User BMI: {{{bmi}}}
Fitness Level: {{{fitnessLevel}}}
Challenge Progress: {{{challengeProgress}}}

If the user has skipped days, consider slightly reducing the intensity. If they have a high BMI and are a beginner, ensure the task is not overly strenuous. Provide the next day's task.`,
});

const adjustChallengeTaskFlow = ai.defineFlow(
  {
    name: 'adjustChallengeTaskFlow',
    inputSchema: AdjustChallengeTaskInputSchema,
    outputSchema: AdjustChallengeTaskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
