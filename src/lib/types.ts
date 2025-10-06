
export interface User {
  id: string; // Typically a UUID or database ID
  name: string;
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
  diet: 'omnivore' | 'vegetarian' | 'vegan' | 'keto';
  fasting: boolean;
  notifications: 'push' | 'email' | 'none';
  bmi: number;
  bmr: number;
  calorieGoal: number;
  onboarded: boolean;
  teams: { id: string; name: string; progress: number }[];
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  nutrients: string;
  date: string;
  photoUrl: string;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string;
  nutrients: string;
}

export interface MealPlan {
  id: string;
  name: string;
  recipeIds: string[];
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  progress: number; // days completed
  totalDays: number;
  dailyTask: string;
}

export interface FastingLog {
    id: string;
    date: string;
    duration: string;
    schedule: string;
}

export interface Workout {
    id: string;
    name: string;
    date: string;
    details: string; // e.g. "3x10, 80kg"
    image: string;
}

export interface Team {
    id: string;
    name: string;
    description: string;
    challengeName: string;
    members: { id: string; name: string; progress: number; avatar: string; }[];
    messages: { userId: string; text: string; timestamp: string; }[];
}
