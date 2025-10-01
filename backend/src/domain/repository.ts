import { User, Meal, Recipe, MealPlan, Challenge, FastingLog, Workout, Team } from "./entities";

// For this example, we are creating a single "super" repository
// In a real, larger DDD app, you would split this into multiple repositories
// e.g., UserRepository, ChallengeRepository, etc.

export interface IDataRepository {
  // User
  getUser(): Promise<User>;
  updateUser(data: Partial<User>): Promise<User>;
  completeOnboarding(data: Omit<User, 'id' | 'onboarded'| 'teams'>): Promise<User>;

  // App Data
  getAppData(): Promise<{
      user: User;
      meals: Meal[];
      recipes: Recipe[];
      mealPlans: MealPlan[];
      challenges: Challenge[];
      fastingState: "idle" | "fasting" | "eating";
      fastingStartTime: number | null;
      fastingLogs: FastingLog[];
      workouts: Workout[];
      teams: Team[];
      motivationalTip: string;
  }>
  
  // Meals
  getMeals(): Promise<Meal[]>;
  addMeal(meal: Omit<Meal, 'id' | 'date'>): Promise<Meal[]>;
  removeMeal(mealId: string): Promise<Meal[]>;
  
  // Recipes
  getRecipes(): Promise<Recipe[]>;
  addRecipe(recipe: Omit<Recipe, 'id'>): Promise<Recipe[]>;
  removeRecipe(recipeId: string): Promise<Recipe[]>;

  // Meal Plans
  getMealPlans(): Promise<MealPlan[]>;
  addRecipeToPlan(planId: string, recipeId: string): Promise<MealPlan[]>;
  
  // Challenges
  getChallenges(): Promise<Challenge[]>;
  addChallenge(challenge: Challenge): Promise<Challenge[]>;
  updateChallenge(challengeId: string, updates: Partial<Challenge>): Promise<Challenge[]>;

  // Fasting
  getFastingState(): Promise<{fastingState: "idle" | "fasting" | "eating", fastingStartTime: number | null}>;
  setFastingState(state: "idle" | "fasting" | "eating"): Promise<{fastingState: "idle" | "fasting" | "eating", fastingStartTime: number | null}>;
  
  // AI
  getMotivationalTip(): Promise<string>;
}
