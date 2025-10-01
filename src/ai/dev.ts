import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-product-label.ts';
import '@/ai/flows/calorie-estimation-from-photo.ts';
import '@/ai/flows/generate-recipes-from-ingredients.ts';
import '@/ai/flows/nutritional-info-from-product-label.ts';
import '@/ai/flows/recipe-suggestion-based-on-ingredients.ts';