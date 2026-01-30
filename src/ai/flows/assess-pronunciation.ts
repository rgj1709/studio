'use server';

/**
 * @fileOverview Assesses Malayalam pronunciation using AI.
 *
 * - assessPronunciation - A function that handles the pronunciation assessment process.
 * - AssessPronunciationInput - The input type for the assessPronunciation function.
 * - AssessPronunciationOutput - The return type for the assessPronunciation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessPronunciationInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "An audio recording of the user speaking a Malayalam word or phrase, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  textToPronounce: z.string().describe('The Malayalam word or phrase the user is attempting to pronounce.'),
});
export type AssessPronunciationInput = z.infer<typeof AssessPronunciationInputSchema>;

const AssessPronunciationOutputSchema = z.object({
  pronunciationAssessment: z.string().describe('AI assessment of the pronunciation, including feedback and areas for improvement.'),
});
export type AssessPronunciationOutput = z.infer<typeof AssessPronunciationOutputSchema>;

export async function assessPronunciation(input: AssessPronunciationInput): Promise<AssessPronunciationOutput> {
  return assessPronunciationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessPronunciationPrompt',
  input: {schema: AssessPronunciationInputSchema},
  output: {schema: AssessPronunciationOutputSchema},
  prompt: `You are an AI pronunciation assessment tool for Malayalam. A user will provide an audio recording of their pronunciation of a word or phrase, along with the text they were trying to pronounce. You will assess the pronunciation and provide feedback on areas for improvement. Your feedback must be in English. Be encouraging and constructive.

Text to Pronounce: {{{textToPronounce}}}
Audio Recording: {{media url=audioDataUri}}`,
});

const assessPronunciationFlow = ai.defineFlow(
  {
    name: 'assessPronunciationFlow',
    inputSchema: AssessPronunciationInputSchema,
    outputSchema: AssessPronunciationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
