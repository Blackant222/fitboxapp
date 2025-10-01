"use client";

import { createContext, useContext, useState, useEffect, ReactNode, Dispatch, SetStateAction } from 'react';

// Define types for our data
export interface User {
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


// Define the shape of our global state
interface AppData {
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
}

// Define the context value
interface DataContextType extends AppData {
  updateUser: (newUserData: Partial<User>) => void;
  addMeal: (newMeal: Meal) => void;
  removeMeal: (mealId: string) => void;
  updateChallenge: (challengeId: string, updates: Partial<Challenge>) => void;
  addChallenge: (newChallenge: Challenge) => void;
  completeOnboarding: () => void;
  addRecipe: (recipe: Recipe) => void;
  removeRecipe: (recipeId: string) => void;
  addRecipeToPlan: (planId: string, recipeId: string) => void;
  setFastingState: Dispatch<SetStateAction<"idle" | "fasting" | "eating">>;
  setFastingStartTime: Dispatch<SetStateAction<number | null>>;
  addFastingLog: (log: FastingLog) => void;
}

// Default initial state
const defaultInitialState: AppData = {
  user: {
    name: '',
    age: 18,
    gender: 'male',
    weight: 70,
    height: 170,
    fitnessLevel: 'beginner',
    goals: [],
    diet: 'omnivore',
    fasting: false,
    notifications: 'push',
    bmi: 0,
    bmr: 0,
    calorieGoal: 2000,
    onboarded: false,
  },
  meals: [],
  recipes: [],
  mealPlans: [
    { id: 'default-plan', name: 'برنامه غذایی من', recipeIds: [] }
  ],
  challenges: [
     { id: 'plank', name: 'چالش پلانک ۳۰ روزه', description: 'قدرت هسته بدن خود را تقویت کنید', difficulty: 'medium', progress: 5, totalDays: 30, dailyTask: 'پلانک ۶۰ ثانیه' },
  ],
  fastingState: 'idle',
  fastingStartTime: null,
  fastingLogs: [],
  workouts: [
      { id: '1', name: "پرس سینه", date: "2024-07-12T10:00:00.000Z", details: "3x10, 80kg", image: "https://picsum.photos/seed/benchpress/100/100" },
      { id: '2', name: "اسکوات", date: "2024-07-10T10:00:00.000Z", details: "4x8, 100kg", image: "https://picsum.photos/seed/squat/100/100" },
  ],
  teams: [
    { 
        id: 'friends-workout', 
        name: 'گروه دوستان', 
        description: 'چالش‌های تناسب اندام با دوستان',
        challengeName: 'چالش پلانک گروهی',
        members: [
            { id: 'user1', name: 'علی', progress: 75, avatar: 'https://picsum.photos/seed/ali/40/40' },
            { id: 'user2', name: 'سارا', progress: 80, avatar: 'https://picsum.photos/seed/sara/40/40' },
            { id: 'user3', name: 'مریم', progress: 60, avatar: 'https://picsum.photos/seed/maryam/40/40' },
        ],
        messages: [
            { userId: 'user2', text: 'عالی بود، علی!', timestamp: 'دیروز' },
            { userId: 'user1', text: 'ممنون! امروز هم ادامه می‌دیم.', timestamp: 'امروز' },
        ]
    }
  ]
};

// Create the context
const DataContext = createContext<DataContextType | undefined>(undefined);

// Create the provider component
export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<AppData>(defaultInitialState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage on initial mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('fitbox-data');
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // Merge saved data with defaults to avoid breaking changes
        const mergedData = {
            ...defaultInitialState,
            ...parsedData,
            user: { ...defaultInitialState.user, ...parsedData.user },
        };
        setData(mergedData);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    } finally {
        setIsLoaded(true);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if(isLoaded) {
        try {
            localStorage.setItem('fitbox-data', JSON.stringify(data));
        } catch (error) {
            console.error("Failed to save data to localStorage", error);
        }
    }
  }, [data, isLoaded]);

  // --- Action Functions ---

  const updateUser = (newUserData: Partial<User>) => {
    setData(prevData => ({
      ...prevData,
      user: { ...prevData.user, ...newUserData },
    }));
  };
  
  const completeOnboarding = () => {
    updateUser({ onboarded: true });
  }

  const addMeal = (newMeal: Meal) => {
    setData(prevData => ({ ...prevData, meals: [...prevData.meals, newMeal] }));
  };
  
  const removeMeal = (mealId: string) => {
    setData(prevData => ({ ...prevData, meals: prevData.meals.filter(m => m.id !== mealId) }));
  };

  const updateChallenge = (challengeId: string, updates: Partial<Challenge>) => {
    setData(prevData => ({
      ...prevData,
      challenges: prevData.challenges.map(c =>
        c.id === challengeId ? { ...c, ...updates } : c
      ),
    }));
  };

  const addChallenge = (newChallenge: Challenge) => {
    setData(prevData => ({ ...prevData, challenges: [...prevData.challenges, newChallenge] }));
  };

  const addRecipe = (recipe: Recipe) => {
    setData(prevData => ({ ...prevData, recipes: [...prevData.recipes, recipe] }));
  };

  const removeRecipe = (recipeId: string) => {
    setData(prevData => ({ ...prevData, recipes: prevData.recipes.filter(r => r.id !== recipeId)}));
  }

  const addRecipeToPlan = (planId: string, recipeId: string) => {
    setData(prevData => ({
      ...prevData,
      mealPlans: prevData.mealPlans.map(plan => 
        plan.id === planId ? { ...plan, recipeIds: [...plan.recipeIds, recipeId] } : plan
      ),
    }));
  }

  const setFastingState = (state: "idle" | "fasting" | "eating") => {
    setData(prev => ({...prev, fastingState: state}));
  }

  const setFastingStartTime = (time: number | null) => {
     setData(prev => ({...prev, fastingStartTime: time}));
  }
  
  const addFastingLog = (log: FastingLog) => {
    setData(prev => ({...prev, fastingLogs: [...prev.fastingLogs, log]}));
  }

  const value = {
    ...data,
    updateUser,
    addMeal,
    removeMeal,
    updateChallenge,
    addChallenge,
    completeOnboarding,
    addRecipe,
    removeRecipe,
    addRecipeToPlan,
    setFastingState: (value: SetStateAction<"idle" | "fasting" | "eating">) => setData(prev => ({...prev, fastingState: typeof value === 'function' ? value(prev.fastingState) : value})),
    setFastingStartTime: (value: SetStateAction<number|null>) => setData(prev => ({...prev, fastingStartTime: typeof value === 'function' ? value(prev.fastingStartTime) : value})),
    addFastingLog,
  };
  
  if (!isLoaded) {
      return null; // Or a loading spinner
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

// Create a custom hook for easy access to the context
export const useData = (): DataContextType => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
