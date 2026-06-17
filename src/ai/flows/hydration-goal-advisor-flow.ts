'use server';
/**
 * @fileOverview An AI agent that calculates daily water intake goals based on user profile and weather.
 *
 * - hydrateGoalAdvisor - A function that handles the daily water intake goal calculation.
 * - HydrationGoalAdvisorInput - The input type for the hydrateGoalAdvisor function.
 * - HydrationGoalAdvisorOutput - The return type for the hydrateGoalAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HydrationGoalAdvisorInputSchema = z.object({
  age: z.number().int().positive().describe('The age of the user in years.'),
  gender: z.enum(['male', 'female']).describe('The gender of the user.'),
  weightKg: z.number().positive().describe('The weight of the user in kilograms.'),
  activityLevel: z.enum(['sedentary', 'moderately active', 'active', 'very active']).describe('The user\'s activity level.'),
  weatherTemperatureC: z.number().describe('The current outdoor temperature in Celsius.'),
  weatherHumidityPercent: z.number().min(0).max(100).describe('The current outdoor humidity as a percentage (0-100).')
});
export type HydrationGoalAdvisorInput = z.infer<typeof HydrationGoalAdvisorInputSchema>;

const HydrationGoalAdvisorOutputSchema = z.object({
  recommendedIntakeMl: z.number().int().positive().describe('The recommended daily water intake in milliliters.'),
  recommendedIntakeL: z.number().positive().describe('The recommended daily water intake in liters.'),
  explanation: z.string().describe('A detailed explanation of how the recommendation was derived, considering all input factors.')
});
export type HydrationGoalAdvisorOutput = z.infer<typeof HydrationGoalAdvisorOutputSchema>;

export async function hydrateGoalAdvisor(input: HydrationGoalAdvisorInput): Promise<HydrationGoalAdvisorOutput> {
  return hydrationGoalAdvisorFlow(input);
}

const hydrationGoalAdvisorPrompt = ai.definePrompt({
  name: 'hydrationGoalAdvisorPrompt',
  input: {schema: HydrationGoalAdvisorInputSchema},
  output: {schema: HydrationGoalAdvisorOutputSchema},
  prompt: `You are an expert hydration advisor for a health and fitness mobile app. Your task is to calculate a personalized daily water intake goal for a user based on their profile and current weather conditions.\n\nConsider the following factors:\n- Age: {{{age}}} years old\n- Gender: {{{gender}}}\n- Weight: {{{weightKg}}} kg\n- Activity Level: {{{activityLevel}}}\n- Current Weather: Temperature {{{weatherTemperatureC}}}°C, Humidity {{{weatherHumidityPercent}}}%\n\nUse established hydration guidelines and adjust the recommendation based on the provided factors. For example:\n- Generally, adult men need more water than women.\n- Higher activity levels require increased water intake.\n- Hotter and more humid weather conditions necessitate more fluid consumption due to increased sweat loss.\n- Older individuals might have different hydration needs or considerations.\n\nProvide the recommended daily water intake in both milliliters and liters, and a clear, concise explanation of how you arrived at this recommendation, highlighting the impact of each factor.\n\nExample Output Format:\n{\n  "recommendedIntakeMl": 3000,\n  "recommendedIntakeL": 3.0,\n  "explanation": "Based on your ... and the current ... weather, your recommended daily water intake is higher to compensate for ..."\n}\n`
});

const hydrationGoalAdvisorFlow = ai.defineFlow(
  {
    name: 'hydrationGoalAdvisorFlow',
    inputSchema: HydrationGoalAdvisorInputSchema,
    outputSchema: HydrationGoalAdvisorOutputSchema,
  },
  async input => {
    const {output} = await hydrationGoalAdvisorPrompt(input);
    return output!;
  }
);
