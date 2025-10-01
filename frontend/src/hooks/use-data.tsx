"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

// Define types from the backend domain
export type { User, Meal, Recipe, MealPlan, Challenge, FastingLog, Workout, Team } from '../../../backend/src/domain/entities';
import type { User, Meal, Recipe, MealPlan, Challenge, FastingLog, Workout, Team } from '../../../backend/src/domain/entities';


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
  motivationalTip: string;
}

// Define the context value
interface DataContextType extends AppData {
  loading: boolean;
  updateUser: (newUserData: Partial<User>) => Promise<void>;
  addMeal: (newMeal: Omit<Meal, 'id' | 'date'>) => Promise<void>;
  removeMeal: (mealId: string) => Promise<void>;
  updateChallenge: (challengeId: string, updates: Partial<Challenge>) => Promise<void>;
  addChallenge: (newChallenge: Challenge) => Promise<void>;
  completeOnboarding: (data: Omit<User, 'id' | 'onboarded' | 'teams'>) => Promise<void>;
  addRecipe: (recipe: Omit<Recipe, 'id'>) => Promise<void>;
  removeRecipe: (recipeId: string) => Promise<void>;
  addRecipeToPlan: (planId: string, recipeId: string) => Promise<void>;
  setFastingState: (state: "idle" | "fasting" | "eating") => Promise<void>;
  setFastingStartTime: (time: number | null) => Promise<void>;
  addFastingLog: (log: Omit<FastingLog, 'id' | 'date'>) => Promise<void>;
  getRecommendedChallenges: () => Promise<Challenge[]>;
  logout: () => void;
  fetchData: () => Promise<void>;
}

// Create the context
const DataContext = createContext<DataContextType | undefined>(undefined);

// Helper for API calls
const apiFetch = async (url: string, options: RequestInit = {}) => {
    const res = await fetch(`/api${url}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Something went wrong');
    }
    return res.json();
};


// Create the provider component
export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<AppData>({
      user: {} as User,
      meals: [],
      recipes: [],
      mealPlans: [],
      challenges: [],
      fastingState: 'idle',
      fastingStartTime: null,
      fastingLogs: [],
      workouts: [],
      teams: [],
      motivationalTip: 'هر روز یک قدم به سوی هدف نزدیک‌تر شو!',
  });
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const appData = await apiFetch('/data');
      setData(appData);
    } catch (error) {
      console.error("Failed to fetch data from backend", error);
      // Handle logout or error state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  const getRecommendedChallenges = async (): Promise<Challenge[]> => {
    const result = await apiFetch('/ai/recommend-challenges', {
        method: 'POST',
        body: JSON.stringify({ userId: data.user.id }) // Assuming backend knows the user
    });
    return result.challenges;
  };

  const completeOnboarding = async (onboardingData: Omit<User, 'id' | 'onboarded' | 'teams'>) => {
    const { user } = await apiFetch('/user/complete-onboarding', {
        method: 'POST',
        body: JSON.stringify(onboardingData)
    });
    setData(prev => ({ ...prev, user }));
  };
  
  const updateUser = async (newUserData: Partial<User>) => {
     const { user } = await apiFetch('/user', {
        method: 'PUT',
        body: JSON.stringify(newUserData)
    });
    setData(prev => ({ ...prev, user }));
  };

  const addMeal = async (newMeal: Omit<Meal, 'id' | 'date'>) => {
    const { meals } = await apiFetch('/meals', {
        method: 'POST',
        body: JSON.stringify(newMeal)
    });
    setData(prev => ({ ...prev, meals }));
  };

  const removeMeal = async (mealId: string) => {
    const { meals } = await apiFetch(`/meals/${mealId}`, { method: 'DELETE' });
    setData(prev => ({ ...prev, meals }));
  };

  const updateChallenge = async (challengeId: string, updates: Partial<Challenge>) => {
    const { challenges } = await apiFetch(`/challenges/${challengeId}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
    });
    setData(prev => ({ ...prev, challenges }));
  };

  const addChallenge = async (newChallenge: Challenge) => {
    const { challenges } = await apiFetch('/challenges', {
        method: 'POST',
        body: JSON.stringify(newChallenge)
    });
    setData(prev => ({ ...prev, challenges }));
  };
  
  const addRecipe = async (recipe: Omit<Recipe, 'id'>) => {
    const { recipes } = await apiFetch('/recipes', {
        method: 'POST',
        body: JSON.stringify(recipe)
    });
    setData(prev => ({ ...prev, recipes }));
  };
  
  const removeRecipe = async (recipeId: string) => {
    const { recipes } = await apiFetch(`/recipes/${recipeId}`, { method: 'DELETE' });
    setData(prev => ({ ...prev, recipes }));
  };

  const addRecipeToPlan = async (planId: string, recipeId: string) => {
    const { mealPlans } = await apiFetch(`/meal-plans/${planId}/add-recipe`, {
        method: 'POST',
        body: JSON.stringify({ recipeId })
    });
    setData(prev => ({ ...prev, mealPlans }));
  };

  const setFastingState = async (state: "idle" | "fasting" | "eating") => {
    const { fastingState, fastingStartTime } = await apiFetch('/fasting/state', {
        method: 'POST',
        body: JSON.stringify({ state })
    });
    setData(prev => ({...prev, fastingState, fastingStartTime}));
  }

  const setFastingStartTime = async (time: number | null) => {
    // This is now managed by the backend when state changes
  }
  
  const addFastingLog = async (log: Omit<FastingLog, 'id' | 'date'>) => {
    // This is now managed by the backend when fasting ends
  }

  const logout = () => {
    // In a real app, this would also invalidate a session/token on the backend
    setData({
      user: {} as User,
      meals: [], recipes: [], mealPlans: [], challenges: [],
      fastingState: 'idle', fastingStartTime: null, fastingLogs: [],
      workouts: [], teams: [], motivationalTip: ''
    });
    // This simple example doesn't use tokens, so we just reset state
  }


  const value: DataContextType = {
    ...data,
    loading,
    updateUser,
    addMeal,
    removeMeal,
    updateChallenge,
    addChallenge,
    completeOnboarding,
    addRecipe,
    removeRecipe,
    addRecipeToPlan,
    setFastingState,
    setFastingStartTime,
    addFastingLog,
    getRecommendedChallenges,
    logout,
    fetchData,
  };
  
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
