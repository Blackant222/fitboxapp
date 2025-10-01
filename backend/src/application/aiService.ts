import { estimateCaloriesFromPhoto, CalorieEstimationFromPhotoInput, CalorieEstimationFromPhotoOutput } from "../infrastructure/genkit/flows/calorie-estimation-from-photo";
import { generateRecipesFromIngredients, GenerateRecipesInput, GenerateRecipesOutput } from "../infrastructure/genkit/flows/generate-recipes-from-ingredients";
import { generateShoppingList, GenerateShoppingListInput } from "../infrastructure/genkit/flows/generate-shopping-list";
import { recommendChallenges, RecommendChallengesInput } from "../infrastructure/genkit/flows/recommend-challenges";
import { analyzeProductLabel, AnalyzeProductLabelInput, AnalyzeProductLabelOutput } from "../infrastructure/genkit/flows/analyze-product-label";
import { IDataRepository } from "../domain/repository";
import { Challenge } from "../domain/entities";

export class AIService {
    constructor(private repository: IDataRepository) {}

    async estimateCalories(input: CalorieEstimationFromPhotoInput): Promise<CalorieEstimationFromPhotoOutput> {
        return await estimateCaloriesFromPhoto(input);
    }
    
    async generateRecipes(input: GenerateRecipesInput): Promise<GenerateRecipesOutput> {
        return await generateRecipesFromIngredients(input);
    }

    async recommendChallengesForUser(): Promise<Challenge[]> {
        const user = await this.repository.getUser();
        if (!user.onboarded) {
            return [];
        }
        const input: RecommendChallengesInput = {
            bmi: user.bmi,
            fitnessLevel: user.fitnessLevel,
            goals: user.goals,
        };
        const { challenges } = await recommendChallenges(input);
        
        // The AI might return more data than we need for the entity, so we map it.
        return challenges.map(c => ({
            id: `rec-${crypto.randomUUID()}`, // temp id
            name: c.name,
            description: c.description,
            difficulty: c.difficulty,
            totalDays: c.totalDays,
            dailyTask: c.dailyTask, // Assuming the prompt provides the first task
            progress: 0,
            // In a real app, we might store the full task list somewhere else
        }));
    }

    async generateShoppingListForUser(): Promise<string[]> {
        const recipes = await this.repository.getRecipes();
        const user = await this.repository.getUser();
        
        if (recipes.length === 0) {
            return [];
        }

        const input: GenerateShoppingListInput = {
            recipes: recipes.map(r => ({ name: r.name, ingredients: r.ingredients })),
            dietaryPreferences: [user.diet]
        };
        const { items } = await generateShoppingList(input);
        return items;
    }
    
    async analyzeProductLabel(input: AnalyzeProductLabelInput): Promise<AnalyzeProductLabelOutput> {
        return await analyzeProductLabel(input);
    }
}
