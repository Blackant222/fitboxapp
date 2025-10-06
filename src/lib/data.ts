
import type { User, Meal, Recipe, MealPlan, Challenge, FastingLog, Workout, Team } from './types';

// This is a mock in-memory database. In a real app, this would be a real database.
// We use a function to get the initial state to avoid module-level state that
// can be problematic with Next.js's server-side rendering and hot-reloading.
const getInitialDbState = () => ({
  user: {
    id: "user1",
    name: '',
    age: 0,
    gender: 'male' as 'male' | 'female',
    weight: 0,
    height: 0,
    fitnessLevel: 'beginner' as 'beginner' | 'intermediate' | 'advanced',
    goals: [],
    diet: 'omnivore' as 'omnivore' | 'vegetarian' | 'vegan' | 'keto',
    fasting: false,
    notifications: 'push' as 'push' | 'email' | 'none',
    bmi: 0,
    bmr: 0,
    calorieGoal: 0,
    onboarded: false,
    teams: [],
  } as User,
  meals: [] as Meal[],
  recipes: [] as Recipe[],
  mealPlans: [
    { id: 'default-plan', name: 'برنامه غذایی من', recipeIds: [] }
  ] as MealPlan[],
  challenges: [] as Challenge[],
  fastingState: 'idle' as "idle" | "fasting" | "eating",
  fastingStartTime: null as number | null,
  fastingLogs: [] as FastingLog[],
  workouts: [] as Workout[],
  teams: [] as Team[],
  motivationalTip: '',
});


export type AppData = ReturnType<typeof getInitialDbState>;

// The "database"
let db: AppData = getInitialDbState();

// In a real app, you might use localStorage for persistence on the client-side
// For this example, we'll just keep it in memory.
// This function simulates getting the entire app state.
export function getInitialData(): AppData {
  // Deep copy to prevent mutation issues with hot-reloading in dev
  return JSON.parse(JSON.stringify(db));
}

// This function simulates updating the database.
export function updateDb(newData: AppData) {
  db = JSON.parse(JSON.stringify(newData));
}

// Function to reset the DB, useful for logout
export function resetDb() {
  db = getInitialDbState();
}
