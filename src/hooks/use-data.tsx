"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define types for our data
interface User {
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
  onboarded: boolean;
}

interface Meal {
  id: string;
  name: string;
  calories: number;
  nutrients: string;
  date: string;
  photoUrl: string;
}

interface Challenge {
  id: string;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  progress: number; // days completed
  totalDays: number;
  dailyTask: string;
}

// Define the shape of our global state
interface AppData {
  user: User;
  meals: Meal[];
  challenges: Challenge[];
}

// Define the context value
interface DataContextType extends AppData {
  updateUser: (newUserData: Partial<User>) => void;
  addMeal: (newMeal: Meal) => void;
  updateChallenge: (challengeId: string, updates: Partial<Challenge>) => void;
  addChallenge: (newChallenge: Challenge) => void;
  completeOnboarding: () => void;
}

// Default initial state
const defaultInitialState: AppData = {
  user: {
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
    onboarded: false,
  },
  meals: [],
  challenges: [
    // Add a default challenge to start with
     { id: 'plank', name: 'چالش پلانک ۳۰ روزه', description: 'قدرت هسته بدن خود را تقویت کنید', difficulty: 'medium', progress: 5, totalDays: 30, dailyTask: 'پلانک ۶۰ ثانیه' },
  ],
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
        setData(JSON.parse(savedData));
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      // If parsing fails, stick with the default state
    } finally {
        setIsLoaded(true);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if(isLoaded) { // Only save after initial load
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
    setData(prevData => ({
      ...prevData,
      meals: [...prevData.meals, newMeal],
    }));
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
    setData(prevData => ({
      ...prevData,
      challenges: [...prevData.challenges, newChallenge],
    }));
  };

  const value = {
    ...data,
    updateUser,
    addMeal,
    updateChallenge,
    addChallenge,
    completeOnboarding,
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
