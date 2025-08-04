import type { Workout } from '@/ai/flows/generate-training-plan-flow';

export interface ScheduledWorkout extends Workout {
  id: string;
  planId: string;
  week: number;
  date: Date;
  completed: boolean;
}

export interface SavedPlan {
  id: string;
  planTitle: string;
  startDate: Date;
  weeks: {
    week: number;
    focus: string;
    workouts: ScheduledWorkout[];
  }[];
}
