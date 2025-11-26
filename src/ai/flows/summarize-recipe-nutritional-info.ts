'use server';
/**
 * @fileOverview Summarizes the nutritional information for a given recipe.
 *
 * - summarizeRecipeNutritionalInfo - A function that summarizes the nutritional information.
 * - SummarizeRecipeNutritionalInfoInput - The input type for the summarizeRecipeNutritionalInfo function.
 * - SummarizeRecipeNutritionalInfoOutput - The return type for the summarizeRecipeNutritionalInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRecipeNutritionalInfoInputSchema = z.object({
  recipeName: z.string().describe('The name of the recipe.'),
  ingredients: z.string().describe('A list of ingredients used in the recipe.'),
  instructions: z.string().describe('The instructions to prepare the recipe.'),
  nutritionalInformation: z
    .string()
    .describe('Detailed nutritional information for the recipe.'),
});
export type SummarizeRecipeNutritionalInfoInput = z.infer<
  typeof SummarizeRecipeNutritionalInfoInputSchema
>;

const SummarizeRecipeNutritionalInfoOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the recipe nutritional information, highlighting key nutrients and potential health considerations.'
    ),
});
export type SummarizeRecipeNutritionalInfoOutput = z.infer<
  typeof SummarizeRecipeNutritionalInfoOutputSchema
>;

export async function summarizeRecipeNutritionalInfo(
  input: SummarizeRecipeNutritionalInfoInput
): Promise<SummarizeRecipeNutritionalInfoOutput> {
  return summarizeRecipeNutritionalInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeRecipeNutritionalInfoPrompt',
  input: {schema: SummarizeRecipeNutritionalInfoInputSchema},
  output: {schema: SummarizeRecipeNutritionalInfoOutputSchema},
  prompt: `You are a nutrition expert. Please provide a concise summary of the nutritional information for the following recipe, highlighting key nutrients and potential health considerations.

Recipe Name: {{{recipeName}}}
Ingredients: {{{ingredients}}}
Instructions: {{{instructions}}}
Nutritional Information: {{{nutritionalInformation}}}

Summary:`, // Provide a summary here
});

const summarizeRecipeNutritionalInfoFlow = ai.defineFlow(
  {
    name: 'summarizeRecipeNutritionalInfoFlow',
    inputSchema: SummarizeRecipeNutritionalInfoInputSchema,
    outputSchema: SummarizeRecipeNutritionalInfoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
