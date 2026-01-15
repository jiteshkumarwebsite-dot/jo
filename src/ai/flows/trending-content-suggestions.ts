'use server';

/**
 * @fileOverview A trending content suggestion AI agent.
 *
 * - trendingContentSuggestions - A function that suggests trending content based on user interests.
 * - TrendingContentSuggestionsInput - The input type for the trendingContentSuggestions function.
 * - TrendingContentSuggestionsOutput - The return type for the trendingContentSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrendingContentSuggestionsInputSchema = z.object({
  userInterests: z
    .string()
    .describe(
      'A comma separated list of the users interests e.g. technology, cooking, sports'
    ),
});
export type TrendingContentSuggestionsInput = z.infer<
  typeof TrendingContentSuggestionsInputSchema
>;

const TrendingContentSuggestionsOutputSchema = z.object({
  trendingTopics: z
    .array(z.string())
    .describe('A list of trending topics based on the user interests.'),
  videoIdeas: z
    .array(z.string())
    .describe(
      'A list of video ideas that would resonate with the community based on the user interests.'
    ),
});
export type TrendingContentSuggestionsOutput = z.infer<
  typeof TrendingContentSuggestionsOutputSchema
>;

export async function trendingContentSuggestions(
  input: TrendingContentSuggestionsInput
): Promise<TrendingContentSuggestionsOutput> {
  return trendingContentSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'trendingContentSuggestionsPrompt',
  input: {schema: TrendingContentSuggestionsInputSchema},
  output: {schema: TrendingContentSuggestionsOutputSchema},
  prompt: `You are a social media expert, skilled at identifying trending topics and generating video ideas.

  Based on the user's interests:
  {{userInterests}}

  Suggest trending topics and video ideas that would resonate with the community.

  Format your output as a JSON object conforming to the schema:
  ${JSON.stringify(TrendingContentSuggestionsOutputSchema.shape, null, 2)}`,
});

const trendingContentSuggestionsFlow = ai.defineFlow(
  {
    name: 'trendingContentSuggestionsFlow',
    inputSchema: TrendingContentSuggestionsInputSchema,
    outputSchema: TrendingContentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
