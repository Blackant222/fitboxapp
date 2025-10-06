
// src/hooks/use-data.tsx
'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AppData } from '@/lib/data';
import { getInitialData, updateDb, resetDb } from '@/lib/data';
import type { User, Challenge, Meal, Recipe, MealPlan, Workout } from '@/lib/types';
import { generateMotivationalTip } from '@/app/api/generate-motivational-tip/route';
import { recommendCalorieGoal } from '@/app/api/recommend-calorie-goal/route';

interface DataContextType extends AppData {
  loading: boolean;
  completeOnboarding: (userData: Omit<User, 'id' | 'onboarded' | 'teams'>) => Promise<void>;
  addChallenge: (challenge: Omit<Challenge, 'id' | 'progress'>) => Promise<void>;
  updateChallenge: (id: string, updates: Partial<Challenge>) => Promise<void>;
  addMeal: (meal: Omit<Meal, 'id' | 'date'>) => Promise<void>;
  removeMeal: (id: string) => Promise<void>;
  addRecipe: (recipe: Omit<Recipe, 'id'>) => Promise<void>;
  removeRecipe: (id: string) => Promise<void>;
  addRecipeToPlan: (planId: string, recipeId: string) => Promise<void>;
  setFastingState: (state: 'idle' | 'fasting' | 'eating') => Promise<void>;
  addWorkout: (workout: Omit<Workout, 'id' | 'date'>) => Promise<void>;
  getMotivationalTip: () => Promise<string>;
  getRecommendedChallenges: () => Promise<Challenge[]>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(getInitialData());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data from an async source
    const loadData = async () => {
      try {
        // In a real app, this might be an API call
        const initialData = getInitialData();
        setData(initialData);

        if (initialData.user.onboarded) {
          getMotivationalTip();
        }

      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Whenever data changes, we update our "DB"
  useEffect(() => {
    updateDb(data);
  }, [data]);

  const getMotivationalTip = useCallback(async () => {
    if(!data.user.name) return '';
    try {
      const response = await fetch('/api/generate-motivational-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.user.name,
          goals: data.user.goals,
          fitnessLevel: data.user.fitnessLevel,
        }),
      });
      if (!response.ok) throw new Error('Network response was not ok.');
      const result = await response.json();
      setData(prev => ({ ...prev, motivationalTip: result.tip }));
      return result.tip;
    } catch (error) {
      console.error("Failed to get motivational tip", error);
      setData(prev => ({ ...prev, motivationalTip: "You got this!" }));
      return "You got this!";
    }
  }, [data.user]);

  const getRecommendedChallenges = async (): Promise<Challenge[]> => {
    try {
        const response = await fetch('/api/recommend-challenges', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                bmi: data.user.bmi,
                fitnessLevel: data.user.fitnessLevel,
                goals: data.user.goals,
            }),
        });
        if (!response.ok) throw new Error('Network response was not ok.');
        const result = await response.json();
        return result.challenges;
    } catch (error) {
        console.error("Failed to fetch recommended challenges:", error);
        return [];
    }
  };

  const completeOnboarding = async (userData: Omit<User, 'id' | 'onboarded' | 'teams'>) => {
    
     const bmi = userData.weight / ((userData.height / 100) ** 2);
     let bmr;
     if (userData.gender === 'male') {
        bmr = 66 + (13.7 * userData.weight) + (5 * userData.height) - (6.8 * userData.age);
     } else {
        bmr = 655 + (9.6 * userData.weight) + (1.8 * userData.height) - (4.7 * userData.age);
     }

     const response = await fetch('/api/recommend-calorie-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
             bmi,
             bmr,
             goals: userData.goals,
             activityLevel: 'moderate', // Assuming moderate for now
        }),
     });
     const { goal: calorieGoal } = await response.json();
    
    setData(prev => ({
        ...prev,
        user: {
            ...prev.user,
            ...userData,
            bmi,
            bmr,
            calorieGoal,
            onboarded: true,
            // Mock team data
            teams: [
                { id: 'friends-workout', name: 'گروه دوستان', progress: 75 },
                { id: 'family-steps', name: 'چالش قدم خانوادگی', progress: 50 },
            ]
        }
    }));
  };

  const addChallenge = async (challenge: Omit<Challenge, 'id' | 'progress'>) => {
    const newChallenge: Challenge = {
        ...challenge,
        id: `challenge-${Date.now()}`,
        progress: 0,
    };
    setData(prev => ({...prev, challenges: [...prev.challenges, newChallenge]}));
  };

  const updateChallenge = async (id: string, updates: Partial<Challenge>) => {
    setData(prev => ({
        ...prev,
        challenges: prev.challenges.map(c => c.id === id ? { ...c, ...updates} : c)
    }));
  };
  
  const addMeal = async (meal: Omit<Meal, 'id'|'date'>) => {
    const newMeal: Meal = {
        ...meal,
        id: `meal-${Date.now()}`,
        date: new Date().toISOString(),
    };
    setData(prev => ({...prev, meals: [...prev.meals, newMeal]}));
  };

  const removeMeal = async (id: string) => {
    setData(prev => ({...prev, meals: prev.meals.filter(m => m.id !== id)}));
  };

  const addRecipe = async (recipe: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
        ...recipe,
        id: `recipe-${Date.now()}`,
    };
    setData(prev => ({...prev, recipes: [...prev.recipes, newRecipe]}));
  };

  const removeRecipe = async (id: string) => {
    setData(prev => ({...prev, recipes: prev.recipes.filter(r => r.id !== id)}));
  };
  
  const addRecipeToPlan = async (planId: string, recipeId: string) => {
      setData(prev => ({
          ...prev,
          mealPlans: prev.mealPlans.map(plan => {
              if (plan.id === planId && !plan.recipeIds.includes(recipeId)) {
                  return { ...plan, recipeIds: [...plan.recipeIds, recipeId] };
              }
              return plan;
          })
      }));
  }

  const setFastingState = async (state: 'idle' | 'fasting' | 'eating') => {
      if (state === 'fasting') {
          const startTime = Date.now();
          setData(prev => ({ ...prev, fastingState: 'fasting', fastingStartTime: startTime }));
      } else if (state === 'eating') {
          const endTime = Date.now();
          if (data.fastingStartTime) {
              const durationMs = endTime - data.fastingStartTime;
              const durationStr = new Date(durationMs).toISOString().substr(11, 8);
              const newLog = {
                  id: `fast-${Date.now()}`,
                  date: new Date().toISOString(),
                  duration: durationStr,
                  schedule: '16:8' // Mock schedule
              };
              setData(prev => ({ ...prev, fastingState: 'eating', fastingStartTime: null, fastingLogs: [...prev.fastingLogs, newLog] }));
          }
      } else { // idle
          setData(prev => ({...prev, fastingState: 'idle', fastingStartTime: null}));
      }
  }

  const addWorkout = async (workout: Omit<Workout, 'id' | 'date'>) => {
      const newWorkout: Workout = {
          ...workout,
          id: `workout-${Date.now()}`,
          date: new Date().toISOString(),
      };
      setData(prev => ({...prev, workouts: [...prev.workouts, newWorkout]}));
  }

  const value = {
    ...data,
    loading,
    completeOnboarding,
    addChallenge,
    updateChallenge,
    addMeal,
    removeMeal,
    addRecipe,
    removeRecipe,
    addRecipeToPlan,
    setFastingState,
    addWorkout,
    getMotivationalTip,
    getRecommendedChallenges,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
