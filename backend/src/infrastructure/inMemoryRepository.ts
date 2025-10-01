import { IDataRepository } from "../domain/repository";
import { User, Meal, Recipe, MealPlan, Challenge, FastingLog, Workout, Team } from "../domain/entities";
import { generateMotivationalTip } from "./genkit/flows/generate-motivational-tip";
import { recommendCalorieGoal } from "./genkit/flows/recommend-calorie-goal";


// This is a mock in-memory database. In a real app, this would be a real database.
let db: {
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
} = {
  user: {
    id: "user1",
    name: '',
    age: 0,
    gender: 'male',
    weight: 0,
    height: 0,
    fitnessLevel: 'beginner',
    goals: [],
    diet: 'omnivore',
    fasting: false,
    notifications: 'push',
    bmi: 0,
    bmr: 0,
    calorieGoal: 0,
    onboarded: false,
    teams: [],
  },
  meals: [],
  recipes: [],
  mealPlans: [
    { id: 'default-plan', name: 'برنامه غذایی من', recipeIds: [] }
  ],
  challenges: [],
  fastingState: 'idle',
  fastingStartTime: null,
  fastingLogs: [],
  workouts: [],
  teams: [],
};


export class InMemoryRepository implements IDataRepository {

  async getAppData() {
    const motivationalTip = await this.getMotivationalTip();
    return { ...db, motivationalTip };
  }

  async getUser(): Promise<User> {
    return Promise.resolve(db.user);
  }

  async updateUser(data: Partial<User>): Promise<User> {
    db.user = { ...db.user, ...data };
    return Promise.resolve(db.user);
  }

  async completeOnboarding(data: Omit<User, 'id' | 'onboarded' | 'teams'>): Promise<User> {
      const bmi = data.weight / ((data.height / 100) ** 2);
      let bmr;
      if (data.gender === 'male') {
        bmr = 66 + (13.7 * data.weight) + (5 * data.height) - (6.8 * data.age);
      } else {
        bmr = 655 + (9.6 * data.weight) + (1.8 * data.height) - (4.7 * data.age);
      }

      const { goal: calorieGoal } = await recommendCalorieGoal({
            bmi,
            bmr,
            goals: data.goals,
            activityLevel: 'moderate', // Assuming moderate for now
      });

      db.user = { 
        ...db.user, 
        ...data, 
        bmi, 
        bmr, 
        calorieGoal, 
        onboarded: true 
      };
      return Promise.resolve(db.user);
  }

  async getMeals(): Promise<Meal[]> {
    return Promise.resolve(db.meals);
  }

  async addMeal(meal: Omit<Meal, 'id'|'date'>): Promise<Meal[]> {
    const newMeal: Meal = {
        ...meal,
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
    }
    db.meals.push(newMeal);
    return Promise.resolve(db.meals);
  }

  async removeMeal(mealId: string): Promise<Meal[]> {
    db.meals = db.meals.filter(m => m.id !== mealId);
    return Promise.resolve(db.meals);
  }

  async getRecipes(): Promise<Recipe[]> {
    return Promise.resolve(db.recipes);
  }

  async addRecipe(recipe: Omit<Recipe, 'id'>): Promise<Recipe[]> {
    const newRecipe: Recipe = { ...recipe, id: crypto.randomUUID() };
    db.recipes.push(newRecipe);
    return Promise.resolve(db.recipes);
  }

  async removeRecipe(recipeId: string): Promise<Recipe[]> {
    db.recipes = db.recipes.filter(r => r.id !== recipeId);
    return Promise.resolve(db.recipes);
  }

  async getMealPlans(): Promise<MealPlan[]> {
    return Promise.resolve(db.mealPlans);
  }

  async addRecipeToPlan(planId: string, recipeId: string): Promise<MealPlan[]> {
    db.mealPlans = db.mealPlans.map(plan => 
        plan.id === planId ? { ...plan, recipeIds: [...plan.recipeIds, recipeId] } : plan
    );
    return Promise.resolve(db.mealPlans);
  }
  
  async getChallenges(): Promise<Challenge[]> {
      return Promise.resolve(db.challenges);
  }

  async addChallenge(challenge: Challenge): Promise<Challenge[]> {
      const newChallenge = { ...challenge, id: crypto.randomUUID() };
      db.challenges.push(newChallenge);
      return Promise.resolve(db.challenges);
  }

  async updateChallenge(challengeId: string, updates: Partial<Challenge>): Promise<Challenge[]> {
      db.challenges = db.challenges.map(c =>
        c.id === challengeId ? { ...c, ...updates } : c
      );
      return Promise.resolve(db.challenges);
  }

  async getFastingState(): Promise<{ fastingState: "idle" | "fasting" | "eating"; fastingStartTime: number | null; }> {
      return Promise.resolve({ fastingState: db.fastingState, fastingStartTime: db.fastingStartTime });
  }

  async setFastingState(state: "idle" | "fasting" | "eating"): Promise<{ fastingState: "idle" | "fasting" | "eating"; fastingStartTime: number | null; }> {
      db.fastingState = state;
      if (state === 'fasting') {
          db.fastingStartTime = Date.now();
      } else if (state === 'eating') {
          if (db.fastingStartTime) {
              const durationMs = Date.now() - db.fastingStartTime;
              const totalSeconds = Math.floor(durationMs / 1000);
              const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
              const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
              const seconds = (totalSeconds % 60).toString().padStart(2, '0');
              
              const newLog: FastingLog = {
                  id: crypto.randomUUID(),
                  date: new Date().toISOString(),
                  duration: `${hours}:${minutes}:${seconds}`,
                  schedule: '16:8' // This should be dynamic
              };
              db.fastingLogs.push(newLog);
          }
      } else { // idle
          db.fastingStartTime = null;
      }
      return this.getFastingState();
  }


  async getMotivationalTip(): Promise<string> {
    if (!db.user.onboarded || !db.user.name) {
        return "برای دریافت نکات شخصی‌سازی شده، پروفایل خود را کامل کنید.";
    }

    const activeChallenge = db.challenges.find(c => c.progress < c.totalDays);
    try {
        const { tip } = await generateMotivationalTip({
            name: db.user.name,
            goals: db.user.goals,
            fitnessLevel: db.user.fitnessLevel,
            progress: {
                challenges: activeChallenge ? { name: activeChallenge.name, progress: activeChallenge.progress, totalDays: activeChallenge.totalDays } : undefined,
                workouts: { count: db.workouts.length }
            }
        });
        return tip;
    } catch (error) {
        console.error("Failed to generate motivational tip:", error);
        return "هر روز یک قدم به سوی هدف نزدیک‌تر شو!";
    }
  }
}
