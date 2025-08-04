
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, BrainCircuit, Zap, Bike, Check, X, Plus, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import AppLayout from '../app-layout';
import { useWorkouts } from '@/hooks/use-workouts';
import type { ScheduledWorkout } from '@/lib/workouts';


const WorkoutCard = ({ workout }: { workout: ScheduledWorkout }) => (
    <Link href="/live-workout">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer rounded-2xl">
        <CardHeader>
            <CardTitle>{workout.title}</CardTitle>
            <CardDescription>{new Date(workout.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">{workout.details}</p>
        </CardContent>
        </Card>
    </Link>
);

export default function BikePage() {
    const router = useRouter();
    const { getWorkoutsBySport } = useWorkouts();
    const [currentWeek, setCurrentWeek] = useState(1);
    
    const bikeWorkoutsByWeek = getWorkoutsBySport('Bike');
    
    const weeklyWorkouts = bikeWorkoutsByWeek.find(w => w.week === currentWeek);

    const handleNextWeek = () => {
        if (currentWeek < (bikeWorkoutsByWeek[bikeWorkoutsByWeek.length - 1]?.week || 1)) {
            setCurrentWeek(currentWeek + 1);
        }
    }

    const handlePrevWeek = () => {
        if (currentWeek > 1) {
            setCurrentWeek(currentWeek - 1);
        }
    }
      
    const handleStartIndoor = () => {
      // This would involve real device checking logic
      // For now, we just navigate.
      router.push('/live-workout');
    }

  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <header className="bg-green-600 text-white shadow-md p-4 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-center flex items-center"><Bike className="mr-3"/> Biking</h1>
        </header>
        <main className="flex-grow p-4 md:p-8">
          <div className="max-w-4xl mx-auto">

            <Card className="mb-8 rounded-2xl">
              <CardHeader>
                <div className="flex justify-between items-center">
                    <Button onClick={handlePrevWeek} disabled={currentWeek === 1} variant="ghost" size="icon">
                        <ChevronLeft />
                    </Button>
                    <div className="text-center">
                        <CardTitle>Week {currentWeek}</CardTitle>
                        <CardDescription>{weeklyWorkouts?.focus || 'No focus set'}</CardDescription>
                    </div>
                    <Button onClick={handleNextWeek} disabled={currentWeek >= (bikeWorkoutsByWeek[bikeWorkoutsByWeek.length - 1]?.week || 1)} variant="ghost" size="icon">
                        <ChevronRightIcon />
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                {weeklyWorkouts && weeklyWorkouts.workouts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {weeklyWorkouts.workouts.map((workout) => (
                      <WorkoutCard key={workout.id} workout={workout} />
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground">No biking workouts scheduled for this week. Go generate a plan!</p>
                )}
              </CardContent>
            </Card>

             <Tabs defaultValue="outdoor" className="w-full mb-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="outdoor">Outdoor</TabsTrigger>
                    <TabsTrigger value="indoor">Indoor</TabsTrigger>
                </TabsList>
                <TabsContent value="outdoor">
                     <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
                        <Button asChild size="lg" className="w-full md:w-auto rounded-full bg-green-600 hover:bg-green-700">
                            <Link href="/live-workout">
                            <Zap className="mr-2 h-5 w-5" />
                            Start Outdoor Ride
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="w-full md:w-auto rounded-full">
                            <Link href="/create-workout">
                                <Plus className="mr-2 h-5 w-5" />
                                Create New Workout
                            </Link>
                        </Button>
                    </div>
                </TabsContent>
                <TabsContent value="indoor">
                    <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                            <Button size="lg" className="w-full md:w-auto rounded-full bg-green-600 hover:bg-green-700">
                                <Zap className="mr-2 h-5 w-5" />
                                Start Indoor Ride
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Connect Your Devices</AlertDialogTitle>
                                <AlertDialogDescription>
                                <ul className="space-y-3 my-4">
                                    <li className="flex items-center justify-between">
                                        <span>Smart Trainer</span>
                                        <span className="flex items-center gap-2 text-green-600 font-semibold">
                                            <Check size={20}/> Connected
                                        </span>
                                    </li>
                                    <li className="flex items-center justify-between">
                                        <span>Heart Rate Monitor</span>
                                        <span className="flex items-center gap-2 text-green-600 font-semibold">
                                            <Check size={20}/> Connected
                                        </span>
                                    </li>
                                    <li className="flex items-center justify-between">
                                        <span>Cadence Sensor</span>
                                        <span className="flex items-center gap-2 text-destructive font-semibold">
                                            <X size={20}/> Not Connected
                                        </span>
                                    </li>
                                </ul>
                                Please ensure your devices are powered on and connected via Bluetooth before starting.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleStartIndoor}>Continue Anyway</AlertDialogAction>
                            </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                        <Button asChild size="lg" variant="outline" className="w-full md:w-auto rounded-full">
                            <Link href="/create-workout">
                                <Plus className="mr-2 h-5 w-5" />
                                Create New Workout
                            </Link>
                        </Button>
                    </div>
                </TabsContent>
            </Tabs>

            <Card className="mt-12 bg-green-600/10 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <BrainCircuit className="mr-3 h-7 w-7" />
                  AI Cycling Plan Generator
                </CardTitle>
                <CardDescription>
                  Generate a personalized cycling plan for your next event.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <Button asChild className="rounded-full bg-green-600 hover:bg-green-700">
                    <Link href="/ai-plan-generator?sport=Bike">
                      Generate My Plan
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AppLayout>
  );
}
