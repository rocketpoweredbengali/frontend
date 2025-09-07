'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing adaptive cycle predictions for users with PCOS, 
 * taking into account logged symptoms and historical cycle data.
 *
 * - adaptivePredictionForIrregularPCOS - A function that initiates the adaptive PCOS cycle prediction process.
 * - AdaptivePredictionForIrregularPCOSInput - The input type for the adaptivePredictionForIrregularPCOS function.
 * - AdaptivePredictionForIrregularPCOSOutput - The return type for the adaptivePredictionForIrregularPCOS function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptivePredictionForIrregularPCOSInputSchema = z.object({
  historicalCycleData: z.array(
    z.object({
      startDate: z.string().describe('Start date of the menstrual cycle (YYYY-MM-DD).'),
      cycleLength: z.number().describe('Length of the menstrual cycle in days.'),
      periodLength: z.number().describe('Length of the period in days.'),
      symptoms: z.array(z.string()).describe('Symptoms experienced during the cycle.'),
    })
  ).describe('Historical cycle data, including start dates, cycle lengths, period lengths, and symptoms.'),
  currentSymptoms: z.array(z.string()).describe('Current symptoms the user is experiencing.'),
  mood: z.string().describe('The current mood of the user.'),
});

export type AdaptivePredictionForIrregularPCOSInput = z.infer<
  typeof AdaptivePredictionForIrregularPCOSInputSchema
>;

const AdaptivePredictionForIrregularPCOSOutputSchema = z.object({
  predictedFertileWindowStart: z.string().describe('Predicted start date of the fertile window (YYYY-MM-DD).'),
  predictedFertileWindowEnd: z.string().describe('Predicted end date of the fertile window (YYYY-MM-DD).'),
  predictedNextPeriodStart: z.string().describe('Predicted start date of the next period (YYYY-MM-DD).'),
  cycleInsights: z.string().describe('Personalized insights and recommendations based on the cycle data and symptoms.'),
});

export type AdaptivePredictionForIrregularPCOSOutput = z.infer<
  typeof AdaptivePredictionForIrregularPCOSOutputSchema
>;

export async function adaptivePredictionForIrregularPCOS(
  input: AdaptivePredictionForIrregularPCOSInput
): Promise<AdaptivePredictionForIrregularPCOSOutput> {
  return adaptivePredictionForIrregularPCOSFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adaptivePredictionForIrregularPCOSPrompt',
  input: {schema: AdaptivePredictionForIrregularPCOSInputSchema},
  output: {schema: AdaptivePredictionForIrregularPCOSOutputSchema},
  prompt: `You are an AI assistant specialized in providing personalized cycle predictions and health insights for women with PCOS.

  Based on the user's historical cycle data, current symptoms, and mood, provide the following:

  - Predicted start date of the fertile window.
  - Predicted end date of the fertile window.
  - Predicted start date of the next period.
  - Personalized insights and recommendations based on the cycle data and symptoms.

  Historical Cycle Data:
  {{#each historicalCycleData}}
  - Start Date: {{this.startDate}}, Cycle Length: {{this.cycleLength}}, Period Length: {{this.periodLength}}, Symptoms: {{this.symptoms}}
  {{/each}}

  Current Symptoms: {{currentSymptoms}}
  Current Mood: {{mood}}
  
  Make sure the dates (predictedFertileWindowStart, predictedFertileWindowEnd, predictedNextPeriodStart) are in YYYY-MM-DD format.
  Be as accurate as possible, taking into account the irregularity of PCOS cycles.`,
});

const adaptivePredictionForIrregularPCOSFlow = ai.defineFlow(
  {
    name: 'adaptivePredictionForIrregularPCOSFlow',
    inputSchema: AdaptivePredictionForIrregularPCOSInputSchema,
    outputSchema: AdaptivePredictionForIrregularPCOSOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
