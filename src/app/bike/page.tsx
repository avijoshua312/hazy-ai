
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, BrainCircuit, Zap, Bike } from 'lucide-react';
import AppLayout from '../app-layout';

export default function BikePage() {
    const [mode, setMode] = useState('outdoor');

    const outdoorWorkouts = [
      {
        id: '2',
        name: 'Hill Repeats',
        type: 'Bike',
        description: 'Tackle the big hill five times.',
        intervals: 10,
        targetHR: 165,
      },
      {
        id: '4',
        name: 'Endurance Ride',
        type: 'Bike',
        description: 'A long, steady ride to build stamina.',
        intervals: 1,
        targetHR: 130,
      },
    ];

    const indoorWorkouts = [
      {
        id: '7',
        name: 'FTP Test',
        type: 'Bike',
        description: '20-minute all-out effort to determine your FTP.',
        intervals: 3,
        targetHR: 175,
      },
      {
        id: '8',
        name: 'Zwift Race',
        type: 'Bike',
        description: 'Join a virtual race on Zwift.',
        intervals: 1,
        targetHR: 170,
      },
    ];

    const WorkoutList = ({ workouts }: { workouts: typeof outdoorWorkouts }) => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workouts.map((workout) => (
            <Link href="/live-workout" key={workout.id}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer rounded-2xl">
                <CardHeader>
                  <CardTitle>{workout.name}</CardTitle>
                  <CardDescription>{workout.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{workout.intervals} intervals</span>
                    <span>Target HR: {workout.targetHR} bpm</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      );

  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <header className="bg-green-600 text-white shadow-md p-4 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-center flex items-center"><Bike className="mr-3"/> Biking</h1>
        </header>
        <main className="flex-grow p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
             <Tabs value={mode} onValueChange={setMode} className="w-full mb-6">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="outdoor">Outdoor</TabsTrigger>
                    <TabsTrigger value="indoor">Indoor</TabsTrigger>
                </TabsList>
                <TabsContent value="outdoor">
                    <h2 className="text-2xl font-bold my-6">My Outdoor Workouts</h2>
                    <WorkoutList workouts={outdoorWorkouts} />
                </TabsContent>
                <TabsContent value="indoor">
                    <h2 className="text-2xl font-bold my-6">My Indoor Workouts</h2>
                    <WorkoutList workouts={indoorWorkouts} />
                </TabsContent>
            </Tabs>

            <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
              <Button asChild size="lg" className="w-full md:w-auto rounded-full bg-green-600 hover:bg-green-700">
                <Link href="/live-workout">
                  <Zap className="mr-2 h-5 w-5" />
                  Start a New {mode === 'outdoor' ? 'Outdoor' : 'Indoor'} Ride
                </Link>
              </Button>
               <Button asChild size="lg" variant="outline" className="w-full md:w-auto rounded-full">
                <Link href="/create-workout">
                  Create a Workout
                </Link>
              </Button>
            </div>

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
                    <Link href="/ai-plan-generator">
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
