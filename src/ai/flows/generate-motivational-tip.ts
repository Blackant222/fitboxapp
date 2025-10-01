'use server';

/**
 * @fileOverview Generates a personalized motivational tip.
 *
 * - generateMotivationalTip - A function that generates a motivational tip.
 * - GenerateMotivationalTipInput - The input type for the generateMotivationalTip function.
 * - GenerateMotivationalTipOutput - The return type for the generateMotivationalTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationalTipInputSchema = z.object({
  name: z.string().describe("The user's name."),
  goals: z.array(z.string()).describe("The user's fitness goals."),
  fitnessLevel: z.string().describe("The user's fitness level."),
  progress: z.object({
    challenges: z.object({
      name: z.string(),
      progress: z.number().describe('Progress in days, e.g., 5'),
      totalDays: z.number(),
    }).optional(),
    workouts: z.object({
      count: z.number(),
    }).optional(),
  }).describe('User\'s recent activity.'),
});
export type GenerateMotivationalTipInput = z.infer<typeof GenerateMotivationalTipInputSchema>;

const GenerateMotivationalTipOutputSchema = z.object({
  tip: z.string().describe('The personalized motivational message.'),
});
export type GenerateMotivationalTipOutput = z.infer<typeof GenerateMotivationalTipOutputSchema>;

export async function generateMotivationalTip(input: GenerateMotivationalTipInput): Promise<GenerateMotivationalTipOutput> {
  return generateMotivationalTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationalTipPrompt',
  input: {schema: GenerateMotivationalTipInputSchema},
  output: {schema: GenerateMotivationalTipOutputSchema},
  prompt: `You are a friendly and motivating fitness coach. Generate a short, personalized motivational tip in Persian for the user based on their profile and recent progress. Address them by name.

User Name: {{{name}}}
Goals: {{{goals}}}
Fitness Level: {{{fitnessLevel}}}
Progress: {{{progress}}}

Example: "علی، 5 روز مداومت در چالش پلانک عالیه! ادامه بده!"
Tip:`,
});

const generateMotivationalTipFlow = ai.defineFlow(
  {
    name: 'generateMotivationalTipFlow',
    inputSchema: GenerateMotivationalTipInputSchema,
    outputSchema: GenerateMotivationalTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
