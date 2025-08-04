
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { SavedPlan, ScheduledWorkout } from '@/lib/workouts';

interface WorkoutContextType {
  plans: SavedPlan[];
  addPlan: (plan: SavedPlan) => void;
  getWorkoutsForDate: (date: Date) => ScheduledWorkout[];
  getWorkoutsBySport: (sport: string) => { week: number, focus: string, workouts: ScheduledWorkout[] }[];
}

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export const WorkoutProvider = ({ children }: { children: ReactNode }) => {
  const [plans, setPlans] = useState<SavedPlan[]>([]);

  const addPlan = (plan: SavedPlan) => {
    setPlans(prevPlans => [...prevPlans, plan]);
  };

  const getWorkoutsForDate = (date: Date): ScheduledWorkout[] => {
    const allWorkouts: ScheduledWorkout[] = plans.flatMap(p => p.weeks.flatMap(w => w.workouts));
    return allWorkouts.filter(workout => 
      workout.date.getFullYear() === date.getFullYear() &&
      workout.date.getMonth() === date.getMonth() &&
      workout.date.getDate() === date.getDate()
    );
  };

  const getWorkoutsBySport = (sport: string): { week: number, focus: string, workouts: ScheduledWorkout[] }[] => {
    const sportWorkoutsByWeek: { week: number, focus: string, workouts: ScheduledWorkout[] }[] = [];

    plans.forEach(plan => {
      plan.weeks.forEach(week => {
        const filteredWorkouts = week.workouts.filter(workout => workout.sport.toLowerCase() === sport.toLowerCase());
        if (filteredWorkouts.length > 0) {
          const existingWeek = sportWorkoutsByWeek.find(w => w.week === week.week);
          if (existingWeek) {
            existingWeek.workouts.push(...filteredWorkouts);
          } else {
            sportWorkoutsByWeek.push({
              week: week.week,
              focus: week.focus,
              workouts: filteredWorkouts,
            });
          }
        }
      });
    });

    sportWorkoutsByWeek.sort((a, b) => a.week - b.week);
    return sportWorkoutsByWeek;
  }

  const value = {
    plans,
    addPlan,
    getWorkoutsForDate,
    getWorkoutsBySport
  };

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkouts = (): WorkoutContextType => {
  const context = useContext(WorkoutContext);
  if (context === undefined) {
    throw new Error('useWorkouts must be used within a WorkoutProvider');
  }
  return context;
};
