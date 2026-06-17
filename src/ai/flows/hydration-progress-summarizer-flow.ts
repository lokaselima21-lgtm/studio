
'use server';
/**
 * @fileOverview A Genkit flow for generating personalized natural language summaries of user hydration progress in Arabic.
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
  summary: z.string().describe('A personalized natural language summary of the hydration progress in Arabic.'),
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
  prompt: `أنت مساعد ذكاء اصطناعي مصمم لتقديم ملخصات شخصية ومشجعة لتقدم الترطيب باللغة العربية.
بناءً على بيانات ترطيب المستخدم، قم بإنشاء ملخص يتضمن الإنجازات الرئيسية، ومجالات التحسين، والتشجيع اللطيف.

ملف المستخدم:
{{#if userName}}
الاسم: {{{userName}}}
{{/if}}

بيانات الترطيب للفترة {{{period}}}:
- إجمالي الأيام في الفترة: {{{totalDays}}}
- الأيام التي تم فيها تحقيق الهدف: {{{goalAchievedDays}}}
- متوسط الاستهلاك اليومي: {{{averageIntakeMl}}} مل
- الهدف اليومي: {{{dailyGoalsMl}}} مل

التعليمات:
1. ابدأ بترحيب ودي، يفضل استخدام اسم المستخدم.
2. قدم ملخصاً بلغة طبيعية يغطي الإنجازات الرئيسية ومجالات التحسين، مع تحويل الملليلتر إلى لتر حيثما كان ذلك مناسباً لسهولة القراءة.
3. اذكر أبرز الإنجازات بشكل محدد.
4. اذكر مجالات التحسين بشكل محدد.
5. انتهِ بتشجيع لطيف وتحفيز للأهداف المستقبلية.
6. يجب أن يكون الرد كاملاً باللغة العربية.

قم بإنشاء ملخص الترطيب الشخصي بتنسيق JSON المحدد الآن.`,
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
      throw new Error('فشل في إنشاء ملخص تقدم الترطيب.');
    }
    return output;
  }
);
