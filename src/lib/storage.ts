
'use client';

export type Gender = 'male' | 'female';
export type ActivityLevel = 'sedentary' | 'moderately active' | 'active' | 'very active';

export interface UserProfile {
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: Gender;
  activityLevel: ActivityLevel;
  dailyGoalMl: number;
}

export interface DrinkLog {
  id: string;
  amount: number; // ml
  timestamp: number;
}

const STORAGE_KEYS = {
  PROFILE: 'hydroflow_profile',
  LOGS: 'hydroflow_logs',
  ACHIEVEMENTS: 'hydroflow_achievements',
};

const DEFAULT_PROFILE: UserProfile = {
  name: 'User',
  age: 25,
  weight: 70,
  height: 175,
  gender: 'male',
  activityLevel: 'moderately active',
  dailyGoalMl: 2500,
};

export const getProfile = (): UserProfile => {
  if (typeof window === 'undefined') return DEFAULT_PROFILE;
  const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
  return data ? JSON.parse(data) : DEFAULT_PROFILE;
};

export const saveProfile = (profile: UserProfile) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
};

export const getLogs = (): DrinkLog[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.LOGS);
  return data ? JSON.parse(data) : [];
};

export const addLog = (amount: number) => {
  if (typeof window === 'undefined') return;
  const logs = getLogs();
  const newLog: DrinkLog = {
    id: crypto.randomUUID(),
    amount,
    timestamp: Date.now(),
  };
  const updated = [newLog, ...logs];
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(updated));
  return newLog;
};

export const clearLogs = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.LOGS);
};

export const getTodayTotal = (): number => {
  const logs = getLogs();
  const today = new Date().setHours(0, 0, 0, 0);
  return logs
    .filter(log => new Date(log.timestamp).setHours(0, 0, 0, 0) === today)
    .reduce((sum, log) => sum + log.amount, 0);
};
