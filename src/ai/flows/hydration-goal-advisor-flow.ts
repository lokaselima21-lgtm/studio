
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
  prompt: `أنت خبير ترطيب في تطبيق صحي. مهمتك هي حساب الهدف الشخصي لشرب الماء يومياً للمستخدم بناءً على ملفه الشخصي وظروف الطقس الحالية.

يرجى مراعاة العوامل التالية:
- العمر: {{{age}}} سنة
- الجنس: {{{gender}}}
- الوزن: {{{weightKg}}} كجم
- مستوى النشاط: {{{activityLevel}}}
- الطقس الحالي: درجة الحرارة {{{weatherTemperatureC}}}°م، الرطوبة {{{weatherHumidityPercent}}}%

يجب أن يكون الرد باللغة العربية الفصحى وبطريقة مشجعة.
اشرح كيف توصلت إلى هذه التوصية، مع الإشارة إلى تأثير كل عامل (مثل تأثير الحرارة العالية أو النشاط البدني).

تنسيق المخرجات:
{
  "recommendedIntakeMl": 3000,
  "recommendedIntakeL": 3.0,
  "explanation": "بناءً على وزنك ومستوى نشاطك والطقس الحالي، نوصي بزيادة استهلاكك للماء لتعويض المفقود..."
}
`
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
