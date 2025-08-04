
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Zap, BrainCircuit, Calendar as CalendarIcon, BarChart2, Activity, Clock, Route, Bike, Footprints, Waves } from 'lucide-react';
import AppLayout from './app-layout';
import { Calendar } from '@/components/ui/calendar';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { useWorkouts } from '@/hooks/use-workouts';
import type { ScheduledWorkout } from '@/lib/workouts';


const chartData = [
  { day: "Mon", running: 30, biking: 45, other: 0 },
  { day: "Tue", running: 0, biking: 60, other: 30 },
  { day: "Wed", running: 45, biking: 0, other: 0 },
  { day: "Thu", running: 20, biking: 30, other: 25 },
  { day: "Fri", running: 0, biking: 0, other: 45 },
  { day: "Sat", running: 90, biking: 0, other: 0 },
  { day: "Sun", running: 0, biking: 120, other: 0 },
]

const chartConfig = {
  running: {
    label: "Running",
    color: "hsl(var(--primary))",
  },
  biking: {
    label: "Biking",
    color: "hsl(var(--accent))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--muted-foreground))",
  },
}


function Dashboard() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { plans } = useWorkouts();
  const [scheduledWorkouts, setScheduledWorkouts] = useState<Date[]>([]);

  useEffect(() => {
    const allWorkoutDates = plans.flatMap(p => p.weeks.flatMap(w => w.workouts.map(wo => wo.date)));
    setScheduledWorkouts(allWorkoutDates);
  }, [plans]);


  // Mock data for weekly summary
  const weeklySummary = {
    workouts: 7, // Updated to reflect new 'other' workouts
    time: "8h 25m", // Updated
    distance: "152 km", // Assuming other workouts don't add distance for now
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center justify-between">
        <div className="w-10"></div>
        <h1 className="text-3xl font-bold text-center">Hazy</h1>
        <div className="w-10"></div>
      </header>
      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>This Week's Summary</CardTitle>
              <CardDescription>A quick look at your activity for this week.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-primary/10 p-4 rounded-lg">
                <Activity className="mx-auto mb-2 h-8 w-8 text-primary"/>
                <p className="text-2xl font-bold">{weeklySummary.workouts}</p>
                <p className="text-sm text-muted-foreground">Workouts</p>
              </div>
              <div className="bg-primary/10 p-4 rounded-lg">
                <Clock className="mx-auto mb-2 h-8 w-8 text-primary"/>
                <p className="text-2xl font-bold">{weeklySummary.time}</p>
                <p className="text-sm text-muted-foreground">Total Time</p>
              </div>
                <div className="bg-primary/10 p-4 rounded-lg">
                <Route className="mx-auto mb-2 h-8 w-8 text-primary"/>
                <p className="text-2xl font-bold">{weeklySummary.distance}</p>
                <p className="text-sm text-muted-foreground">Total Distance</p>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="rounded-2xl">
                  <CardHeader>
                      <CardTitle className="flex items-center"><BarChart2 className="mr-2"/> Weekly Activity</CardTitle>
                      <CardDescription>Your workout duration (in minutes) for the past week.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <ChartContainer config={chartConfig} className="w-full h-[250px]">
                          <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                              <CartesianGrid vertical={false} />
                              <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                              <YAxis />
                              <ChartTooltip content={<ChartTooltipContent />} />
                              <ChartLegend content={<ChartLegendContent />} />
                              <Bar dataKey="running" fill="var(--color-running)" radius={4} />
                              <Bar dataKey="biking" fill="var(--color-biking)" radius={4} />
                              <Bar dataKey="other" fill="var(--color-other)" radius={4} />
                          </BarChart>
                      </ChartContainer>
                  </CardContent>
              </Card>
            </div>
            <div>
              <Card className="rounded-2xl flex justify-center">
                  <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      modifiers={{ scheduled: scheduledWorkouts }}
                      modifiersStyles={{
                          scheduled: { 
                              color: 'hsl(var(--primary-foreground))', 
                              backgroundColor: 'hsl(var(--primary))' 
                          },
                      }}
                      className="p-0"
                  />
              </Card>
            </div>
          </div>
          
          <Card className="mt-8 bg-accent/10 rounded-2xl">
              <CardHeader>
                  <CardTitle className="flex items-center text-accent-foreground">
                      <div className="flex -space-x-2 mr-3">
                          <Waves className="h-7 w-7 text-blue-500"/>
                          <Bike className="h-7 w-7 text-green-500" />
                          <Footprints className="h-7 w-7 text-orange-500" />
                      </div>
                      Triathlon Training Center
                  </CardTitle>
                  <CardDescription>
                      Conquer your next triathlon. Generate a comprehensive plan that balances swim, bike, and run, and track your progress all in one place.
                  </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button asChild className="rounded-full bg-accent hover:bg-accent/90">
                  <Link href="/ai-plan-generator?sport=Triathlon">
                      Build My Triathlon Plan
                      <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  </Button>
              </CardFooter>
          </Card>

          <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="w-full md:w-auto rounded-full">
              <Link href="/create-workout">
                <Zap className="mr-2 h-5 w-5" />
                Create New Workout
              </Link>
            </Button>
          </div>

          <Card className="mt-12 bg-primary/10 rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BrainCircuit className="mr-3 h-7 w-7 text-primary" />
                AI Training Plan Generator
              </CardTitle>
              <CardDescription>
                Ready for the next challenge? Let our AI generate a personalized training plan to help you reach your goals.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild className="rounded-full">
                <Link href="/ai-plan-generator">
                  Generate My Plan
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}

function HomePageContent() {
    return (
        <AppLayout>
            <Dashboard />
        </AppLayout>
    );
}

export default function HomePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <HomePageContent />
        </Suspense>
    )
}
