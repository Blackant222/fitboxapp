'use server';

/**
 * @fileOverview Recommends a daily calorie goal.
 *
 * - recommendCalorieGoal - A function that recommends a daily calorie goal.
 * - RecommendCalorieGoalInput - The input type for the recommendCalorieGoal function.
 * - RecommendCalorieGoalOutput - The return type for the recommendCalorieGoal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCalorieGoalInputSchema = z.object({
  bmi: z.number().describe("The user's Body Mass Index."),
  bmr: z.number().describe("The user's Basal Metabolic Rate."),
  goals: z.array(z.string()).describe("The user's fitness goals (e.g., weight_loss, muscle_gain)."),
  activityLevel: z.string().describe("The user's activity level (e.g., '2x/week')."),
});
export type RecommendCalorieGoalInput = z.infer<typeof RecommendCalorieGoalInputSchema>;

const RecommendCalorieGoalOutputSchema = z.object({
  goal: z.number().describe('The recommended daily calorie goal.'),
});
export type RecommendCalorieGoalOutput = z.infer<typeof RecommendCalorieGoalOutputSchema>;

export async function recommendCalorieGoal(input: RecommendCalorieGoalInput): Promise<RecommendCalorieGoalOutput> {
  return recommendCalorieGoalFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCalorieGoalPrompt',
  input: {schema: RecommendCalorieGoalInputSchema},
  output: {schema: RecommendCalorieGoalOutputSchema},
  prompt: `You are a nutritionist. Based on the user's BMR, BMI, goals, and activity level, recommend a daily calorie goal.

User BMR: {{{bmr}}}
User BMI: {{{bmi}}}
Goals: {{{goals}}}
Activity Level: {{{activityLevel}}}

For weight loss, suggest a 300-500 calorie deficit from their total daily energy expenditure (BMR * activity factor). For muscle gain, suggest a 200-400 calorie surplus.
Activity factors: sedentary=1.2, light=1.375, moderate=1.55, active=1.725.
Provide only the final recommended calorie goal.`,
});

const recommendCalorieGoalFlow = ai.defineFlow(
  {
    name: 'recommendCalorieGoalFlow',
    inputSchema: RecommendCalorieGoalInputSchema,
    outputSchema: RecommendCalorieGoalOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
