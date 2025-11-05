'use server';
/**
 * @fileOverview Identifies key candlestick patterns using AI, filtering based on price action at key levels.
 *
 * - identifyKeyCandlestickPatterns - A function that identifies key candlestick patterns.
 * - IdentifyKeyCandlestickPatternsInput - The input type for the identifyKeyCandlestickPatterns function.
 * - IdentifyKeyCandlestickPatternsOutput - The return type for the identifyKeyCandlestickPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyKeyCandlestickPatternsInputSchema = z.object({
  ohlcvData: z.string().describe('The OHLCV data as a JSON string.'),
  keyLevels: z.string().describe('The key levels as a JSON string.'),
});
export type IdentifyKeyCandlestickPatternsInput = z.infer<typeof IdentifyKeyCandlestickPatternsInputSchema>;

const IdentifyKeyCandlestickPatternsOutputSchema = z.object({
  patterns: z.array(z.string()).describe('The identified candlestick patterns.'),
});
export type IdentifyKeyCandlestickPatternsOutput = z.infer<typeof IdentifyKeyCandlestickPatternsOutputSchema>;

export async function identifyKeyCandlestickPatterns(input: IdentifyKeyCandlestickPatternsInput): Promise<IdentifyKeyCandlestickPatternsOutput> {
  return identifyKeyCandlestickPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyKeyCandlestickPatternsPrompt',
  input: {schema: IdentifyKeyCandlestickPatternsInputSchema},
  output: {schema: IdentifyKeyCandlestickPatternsOutputSchema},
  prompt: `You are an expert financial analyst specializing in candlestick pattern recognition.

You will analyze the provided OHLCV data and key levels to identify significant candlestick patterns, filtering based on price action at key levels.

OHLCV Data: {{{ohlcvData}}}
Key Levels: {{{keyLevels}}}

Identify candlestick patterns such as Doji, Hammer, and Engulfing patterns, and consider the price action around the key levels to determine the significance of the pattern. Only include patterns that occur at key levels.

Output the identified candlestick patterns.

{{#if patterns.length}}
  Identified Candlestick Patterns:
  {{#each patterns}}
  - {{{this}}}
  {{/each}}
{{else}}
  No candlestick patterns identified.
{{/if}}
`,
});

const identifyKeyCandlestickPatternsFlow = ai.defineFlow(
  {
    name: 'identifyKeyCandlestickPatternsFlow',
    inputSchema: IdentifyKeyCandlestickPatternsInputSchema,
    outputSchema: IdentifyKeyCandlestickPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
