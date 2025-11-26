'use server';
/**
 * @fileOverview Generates a list of ingredients with quantities for a given dish and number of portions.
 *
 * - getIngredientsForDish - A function that returns ingredients for a dish.
 * - GetIngredientsForDishInput - The input type for the getIngredientsForDish function.
 * - GetIngredientsForDishOutput - The return type for the getIngredientsForDish function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetIngredientsForDishInputSchema = z.object({
  dishName: z.string().describe('The name of the dish.'),
  portions: z.number().describe('The number of portions to make.'),
});
export type GetIngredientsForDishInput = z.infer<typeof GetIngredientsForDishInputSchema>;

const IngredientSchema = z.object({
  name: z.string().describe('The name of the ingredient.'),
  quantity: z
    .string()
    .describe('The quantity of the ingredient, including units (e.g., "200g", "1 cup", "2 large").'),
});

const GetIngredientsForDishOutputSchema = z.object({
  ingredients: z.array(IngredientSchema).describe('An array of ingredients with their quantities.'),
});
export type GetIngredientsForDishOutput = z.infer<typeof GetIngredientsForDishOutputSchema>;

export async function getIngredientsForDish(
  input: GetIngredientsForDishInput
): Promise<GetIngredientsForDishOutput> {
  return getIngredientsForDishFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getIngredientsForDishPrompt',
  input: {schema: GetIngredientsForDishInputSchema},
  output: {schema: GetIngredientsForDishOutputSchema},
  prompt: `You are an expert chef. Your task is to provide a precise list of ingredients and their quantities for a specific dish, scaled to a specified number of portions.

Dish: {{{dishName}}}
Portions: {{{portions}}}

Provide a list of all necessary ingredients with their exact quantities required to make the specified number of portions.`,
});

const getIngredientsForDishFlow = ai.defineFlow(
  {
    name: 'getIngredientsForDishFlow',
    inputSchema: GetIngredientsForDishInputSchema,
    outputSchema: GetIngredientsForDishOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
