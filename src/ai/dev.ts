import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-product-label.ts';
import '@/ai/flows/calorie-estimation-from-photo.ts';
import '@/ai/flows/generate-recipes-from-ingredients.ts';
import '@/ai/flows/nutritional-info-from-product-label.ts';
import '@/ai/flows/recipe-suggestion-based-on-ingredients.ts';
import '@/ai/flows/adjust-challenge-task';
import '@/ai/flows/generate-motivational-tip';
import '@/ai/flows/generate-shopping-list';
import '@/ai/flows/recommend-calorie-goal';
import '@/ai/flows/recommend-challenges';
