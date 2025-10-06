// src/hooks/use-data.tsx
"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { User, Meal, Recipe, MealPlan, Challenge, FastingLog, Workout, Team } from '@/lib/types';
import { getInitialData, updateDb, type AppData, resetDb } from '@/lib/data';
import { generateMotivationalTip } from '@/ai/flows/generate-motivational-tip';
import { recommendChallenges } from '@/ai/flows/recommend-challenges';


// Define the context value
interface DataContextType extends AppData {
  loading: boolean;
  updateUser: (newUserData: Partial<User>) => Promise<void>;
  addMeal: (newMeal: Omit<Meal, 'id' | 'date'>) => Promise<void>;
  removeMeal: (mealId: string) => Promise<void>;
  updateChallenge: (challengeId: string, updates: Partial<Challenge>) => Promise<void>;
  addChallenge: (newChallenge: Omit<Challenge, 'id'>) => Promise<void>;
  completeOnboarding: (data: Partial<User>) => Promise<void>;
  addRecipe: (recipe: Omit<Recipe, 'id'>) => Promise<void>;
  removeRecipe: (recipeId: string) => Promise<void>;
  addRecipeToPlan: (planId: string, recipeId: string) => Promise<void>;
  setFastingState: (state: "idle" | "fasting" | "eating") => Promise<void>;
  getRecommendedChallenges: () => Promise<Challenge[]>;
  fetchData: () => Promise<void>;
}

// Create the context
const DataContext = createContext<DataContextType | undefined>(undefined);


// Create the provider component
export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<AppData>(getInitialData());
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    // In a real app, this would fetch from a persistent store (e.g., localStorage or an API)
    // For now, we just use the in-memory store initialized from data.ts
    const currentData = getInitialData();
    
    // Fetch motivational tip if user is onboarded
    if (currentData.user.onboarded && currentData.user.name) {
      try {
        const activeChallenge = currentData.challenges.find(c => c.progress < c.totalDays);
        const { tip } = await generateMotivationalTip({
            name: currentData.user.name,
            goals: currentData.user.goals,
            fitnessLevel: currentData.user.fitnessLevel,
            progress: {
                challenges: activeChallenge ? { name: activeChallenge.name, progress: activeChallenge.progress, totalDays: activeChallenge.totalDays } : undefined,
                workouts: { count: currentData.workouts.length }
            }
        });
        currentData.motivationalTip = tip;
      } catch (error) {
        console.error("Failed to generate motivational tip:", error);
        // Use a default tip in case of an error
        currentData.motivationalTip = "هر روز یک قدم به سوی هدف نزدیک‌تر شو!";
      }
    } else {
        currentData.motivationalTip = "برای دریافت نکات شخصی‌سازی شده، پروفایل خود را کامل کنید.";
    }

    setData(currentData);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  const getRecommendedChallenges = async (): Promise<Challenge[]> => {
     if (!data.user.onboarded) {
        return [];
     }
     const { challenges: recs } = await recommendChallenges({
        bmi: data.user.bmi,
        fitnessLevel: data.user.fitnessLevel,
        goals: data.user.goals,
    });
     // The AI might return more data than we need for the entity, so we map it.
    return recs.map(c => ({
        id: `rec-${crypto.randomUUID()}`, // temp id
        name: c.name,
        description: c.description,
        difficulty: c.difficulty,
        totalDays: c.totalDays,
        dailyTask: c.dailyTask, // Assuming the prompt provides the first task
        progress: 0,
    }));
  };

  const completeOnboarding = async (onboardingData: Partial<User>) => {
    const updatedUser = { ...data.user, ...onboardingData, onboarded: true };
    const newData = { ...data, user: updatedUser };
    updateDb(newData);
    setData(newData);
    // Re-fetch data to get a new motivational tip with the user's name
    await fetchData();
  };
  
  const updateUser = async (newUserData: Partial<User>) => {
    const updatedUser = { ...data.user, ...newUserData };
    const newData = { ...data, user: updatedUser };
    updateDb(newData);
    setData(newData);
  };

  const addMeal = async (newMealData: Omit<Meal, 'id' | 'date'>) => {
    const newMeal: Meal = {
        ...newMealData,
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
    }
    const newMeals = [...data.meals, newMeal];
    const newData = { ...data, meals: newMeals };
    updateDb(newData);
    setData(newData);
  };

  const removeMeal = async (mealId: string) => {
    const newMeals = data.meals.filter(m => m.id !== mealId);
    const newData = { ...data, meals: newMeals };
    updateDb(newData);
    setData(newData);
  };

  const updateChallenge = async (challengeId: string, updates: Partial<Challenge>) => {
    const newChallenges = data.challenges.map(c =>
        c.id === challengeId ? { ...c, ...updates } : c
    );
    const newData = { ...data, challenges: newChallenges };
    updateDb(newData);
    setData(newData);
  };

  const addChallenge = async (newChallengeData: Omit<Challenge, 'id'>) => {
    const newChallenge = { ...newChallengeData, id: crypto.randomUUID() };
    const newChallenges = [...data.challenges, newChallenge];
    const newData = { ...data, challenges: newChallenges };
    updateDb(newData);
    setData(newData);
  };
  
  const addRecipe = async (recipeData: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = { ...recipeData, id: crypto.randomUUID() };
    const newRecipes = [...data.recipes, newRecipe];
    const newData = { ...data, recipes: newRecipes };
    updateDb(newData);
    setData(newData);
  };
  
  const removeRecipe = async (recipeId: string) => {
    const newRecipes = data.recipes.filter(r => r.id !== recipeId);
    const newData = { ...data, recipes: newRecipes };
    updateDb(newData);
    setData(newData);
  };

  const addRecipeToPlan = async (planId: string, recipeId: string) => {
    const newMealPlans = data.mealPlans.map(plan => 
        plan.id === planId ? { ...plan, recipeIds: [...plan.recipeIds, recipeId] } : plan
    );
    const newData = { ...data, mealPlans: newMealPlans };
    updateDb(newData);
    setData(newData);
  };

  const setFastingState = async (state: "idle" | "fasting" | "eating") => {
      let newFastingStartTime = data.fastingStartTime;
      const newLogs = [...data.fastingLogs];

      if (state === 'fasting') {
          newFastingStartTime = Date.now();
      } else if (state === 'eating') {
          if (data.fastingStartTime) {
              const durationMs = Date.now() - data.fastingStartTime;
              const totalSeconds = Math.floor(durationMs / 1000);
              const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
              const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
              const seconds = (totalSeconds % 60).toString().padStart(2, '0');
              
              const newLog: FastingLog = {
                  id: crypto.randomUUID(),
                  date: new Date().toISOString(),
                  duration: `${'${hours}'}:${'${minutes}'}:${'${seconds}'}`,
                  schedule: '16:8' // This should be dynamic
              };
              newLogs.push(newLog);
          }
      } else { // idle
          newFastingStartTime = null;
      }
      const newData: AppData = {
        ...data, 
        fastingState: state, 
        fastingStartTime: newFastingStartTime,
        fastingLogs: newLogs
      };
      updateDb(newData);
      setData(newData);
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
    getRecommendedChallenges,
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
