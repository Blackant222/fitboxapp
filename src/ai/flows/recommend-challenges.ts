'use server';

/**
 * @fileOverview Recommends fitness challenges based on user data.
 *
 * - recommendChallenges - A function that recommends fitness challenges.
 * - RecommendChallengesInput - The input type for the recommendChallenges function.
 * - RecommendChallengesOutput - The return type for the recommendChallenges function.
 */

import {ai} from '../genkit';
import {z} from 'genkit';

const RecommendChallengesInputSchema = z.object({
  bmi: z.number().describe("The user's Body Mass Index."),
  fitnessLevel: z.string().describe("The user's self-reported fitness level (e.g., beginner, intermediate, advanced)."),
  goals: z.array(z.string()).describe("The user's fitness goals (e.g., weight_loss, muscle_gain)."),
});
export type RecommendChallengesInput = z.infer<typeof RecommendChallengesInputSchema>;

const ChallengeSchema = z.object({
  name: z.string(),
  description: z.string(),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  totalDays: z.number(),
  dailyTask: z.string(),
  tasks: z.array(z.object({
    day: z.number(),
    task: z.string(),
  })),
});

const RecommendChallengesOutputSchema = z.object({
  challenges: z.array(ChallengeSchema).describe('A list of tailored challenges.'),
});
export type RecommendChallengesOutput = z.infer<typeof RecommendChallengesOutputSchema>;

export async function recommendChallenges(input: RecommendChallengesInput): Promise<RecommendChallengesOutput> {
  return recommendChallengesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendChallengesPrompt',
  input: {schema: RecommendChallengesInputSchema},
  output: {schema: RecommendChallengesOutputSchema},
  prompt: `You are a fitness expert. Recommend a list of 2-3 fitness challenges tailored to the user's profile.

User BMI: {{{bmi}}}
Fitness Level: {{{fitnessLevel}}}
Goals: {{{goals}}}

If the goal is weight loss, suggest challenges with cardio elements. If muscle gain, focus on strength. For beginners, suggest easier challenges with shorter durations. Provide a list of challenges with a name, a short description, difficulty, totalDays, and a list of daily tasks for the number of totalDays. The dailyTask property should be the task for day 1.`,
});

const recommendChallengesFlow = ai.defineFlow(
  {
    name: 'recommendChallengesFlow',
    inputSchema: RecommendChallengesInputSchema,
    outputSchema: RecommendChallengesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
