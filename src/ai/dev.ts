import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-recipe-nutritional-info.ts';
import '@/ai/flows/generate-recipes-from-ingredients.ts';
import '@/ai/flows/get-ingredients-for-dish.ts';
