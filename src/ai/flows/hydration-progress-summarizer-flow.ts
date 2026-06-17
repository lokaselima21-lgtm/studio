'use server';
/**
 * @fileOverview A Genkit flow for generating personalized natural language summaries of user hydration progress.
 *
 * - summarizeHydrationProgress - A function that handles the generation of hydration progress summaries.
 * - HydrationProgressSummarizerInput - The input type for the summarizeHydrationProgress function.
 * - HydrationProgressSummarizerOutput - The return type for the summarizeHydrationProgress function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const HydrationProgressSummarizerInputSchema = z.object({
  period: z.enum(['weekly', 'monthly']).describe('The period for the summary (weekly or monthly).'),
  totalDays: z.number().int().positive().describe('The total number of days in the period.'),
  goalAchievedDays: z.number().int().min(0).describe('The number of days the hydration goal was achieved.'),
  averageIntakeMl: z.number().int().min(0).describe('The average daily water intake in milliliters during the period.'),
  dailyGoalsMl: z.number().int().positive().describe('The daily target water intake in milliliters.'),
  userName: z.string().optional().describe('The name of the user for personalization.'),
});
export type HydrationProgressSummarizerInput = z.infer<typeof HydrationProgressSummarizerInputSchema>;

const HydrationProgressSummarizerOutputSchema = z.object({
  summary: z.string().describe('A personalized natural language summary of the hydration progress.'),
  achievementHighlights: z.array(z.string()).describe('Key achievements and positive aspects of the hydration progress.'),
  areasForImprovement: z.array(z.string()).describe('Specific areas where hydration can be improved.'),
  encouragement: z.string().describe('Gentle encouragement and motivation for future hydration goals.'),
});
export type HydrationProgressSummarizerOutput = z.infer<typeof HydrationProgressSummarizerOutputSchema>;

export async function summarizeHydrationProgress(
  input: HydrationProgressSummarizerInput
): Promise<HydrationProgressSummarizerOutput> {
  return hydrationProgressSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'hydrationProgressSummarizerPrompt',
  input: { schema: HydrationProgressSummarizerInputSchema },
  output: { schema: HydrationProgressSummarizerOutputSchema },
  prompt: `You are an AI assistant designed to provide personalized and encouraging hydration progress summaries.
Based on the user's hydration data, generate a summary that includes key achievements, areas for improvement, and gentle encouragement.

User Profile:
{{#if userName}}
Name: {{{userName}}}
{{/if}}

Hydration Data for the past {{{period}}}:
- Total days in period: {{{totalDays}}}
- Days goal achieved: {{{goalAchievedDays}}}
- Average daily intake: {{{averageIntakeMl}}} ml
- Daily goal: {{{dailyGoalsMl}}} ml

Instructions:
1. Start with a friendly greeting, optionally using the user's name.
2. Provide a natural language summary that covers the key achievements and areas for improvement, converting milliliters to liters where appropriate for readability.
3. List specific achievement highlights.
4. List specific areas for improvement.
5. End with gentle encouragement and motivation.

Generate the personalized hydration summary in the specified JSON format now.`,
});

const hydrationProgressSummarizerFlow = ai.defineFlow(
  {
    name: 'hydrationProgressSummarizerFlow',
    inputSchema: HydrationProgressSummarizerInputSchema,
    outputSchema: HydrationProgressSummarizerOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate hydration progress summary.');
    }
    return output;
  }
);
