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
import {googleAI} from '@genkit-ai/google-genai';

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
  assessmentAudioUri: z.string().describe('The AI assessment as a spoken audio data URI.'),
});
export type AssessPronunciationOutput = z.infer<typeof AssessPronunciationOutputSchema>;

export async function assessPronunciation(input: AssessPronunciationInput): Promise<AssessPronunciationOutput> {
  return assessPronunciationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessPronunciationPrompt',
  input: {schema: AssessPronunciationInputSchema},
  output: {schema: z.object({
    pronunciationAssessment: z.string().describe('AI assessment of the pronunciation, including feedback and areas for improvement.'),
  })},
  prompt: `You are an AI pronunciation assessment tool for Malayalam. A user will provide an audio recording of their pronunciation of a word or phrase, along with the text they were trying to pronounce. You will assess the pronunciation and provide feedback on areas for improvement. Your feedback must be in English. Be encouraging and constructive.

Text to Pronounce: {{{textToPronounce}}}
Audio Recording: {{media url=audioDataUri}}`,
});

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
    const bitDepth = sampleWidth * 8;
    const byteRate = rate * channels * (bitDepth / 8);
    const blockAlign = channels * (bitDepth / 8);
    const dataSize = pcmData.length;
    const chunkSize = 36 + dataSize;

    const buffer = Buffer.alloc(44 + dataSize);

    // RIFF chunk descriptor
    buffer.write('RIFF', 0);
    buffer.writeUInt32LE(chunkSize, 4);
    buffer.write('WAVE', 8);

    // fmt sub-chunk
    buffer.write('fmt ', 12);
    buffer.writeUInt32LE(16, 16); // Subchunk1Size for PCM
    buffer.writeUInt16LE(1, 20); // AudioFormat, 1 for PCM
    buffer.writeUInt16LE(channels, 22);
    buffer.writeUInt32LE(rate, 24);
    buffer.writeUInt32LE(byteRate, 28);
    buffer.writeUInt16LE(blockAlign, 32);
    buffer.writeUInt16LE(bitDepth, 34);

    // data sub-chunk
    buffer.write('data', 36);
    buffer.writeUInt32LE(dataSize, 40);

    pcmData.copy(buffer, 44);

    return Promise.resolve(buffer.toString('base64'));
}

const assessPronunciationFlow = ai.defineFlow(
  {
    name: 'assessPronunciationFlow',
    inputSchema: AssessPronunciationInputSchema,
    outputSchema: AssessPronunciationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
        throw new Error('Failed to get pronunciation assessment.');
    }
    const {pronunciationAssessment} = output;

    const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' }, // A calm voice
            },
          },
        },
        prompt: pronunciationAssessment,
      });
  
      if (!media) {
        throw new Error('no media returned from TTS model');
      }
  
      const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
      );
      
      const wavBase64 = await toWav(audioBuffer);
      const assessmentAudioUri = 'data:audio/wav;base64,' + wavBase64;
  
      return {
        pronunciationAssessment,
        assessmentAudioUri,
      };
  }
);
