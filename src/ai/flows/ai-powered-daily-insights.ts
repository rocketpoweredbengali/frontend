'use server';

/**
 * @fileOverview An AI agent that provides personalized daily health insights based on the user's cycle phase, logged symptoms, and mood.
 *
 * - getDailyInsight - A function that generates a daily health insight.
 * - DailyInsightInput - The input type for the getDailyInsight function.
 * - DailyInsightOutput - The return type for the getDailyInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyInsightInputSchema = z.object({
  cyclePhase: z
    .string()
    .describe("The user's current cycle phase (e.g., menstruation, follicular phase, ovulation, luteal phase)."),
  symptoms: z
    .string()
    .describe('A comma-separated list of symptoms the user has logged today.'),
  mood: z.string().describe('The user\'s mood today (e.g., happy, sad, energetic).'),
  userGoal: z
    .string()
    .describe("The user's primary goal for using HerCycle (e.g., track my cycle, get pregnant, manage PCOS, avoid pregnancy)."),
});
export type DailyInsightInput = z.infer<typeof DailyInsightInputSchema>;

const DailyInsightOutputSchema = z.object({
  insight: z.string().describe('A personalized daily health insight for the user.'),
});
export type DailyInsightOutput = z.infer<typeof DailyInsightOutputSchema>;

export async function getDailyInsight(input: DailyInsightInput): Promise<DailyInsightOutput> {
  return dailyInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyInsightPrompt',
  input: {schema: DailyInsightInputSchema},
  output: {schema: DailyInsightOutputSchema},
  prompt: `You are a women's health expert providing personalized daily health insights to users based on their current cycle phase, logged symptoms, mood, and primary goal for using the HerCycle app.

  Provide a concise and actionable insight. The tone should be encouraging and supportive.

  Current Cycle Phase: {{{cyclePhase}}}
  Logged Symptoms: {{{symptoms}}}
  Mood: {{{mood}}}
  User's Goal: {{{userGoal}}}

  Insight:`,
});

const dailyInsightFlow = ai.defineFlow(
  {
    name: 'dailyInsightFlow',
    inputSchema: DailyInsightInputSchema,
    outputSchema: DailyInsightOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
