
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Dumbbell, Zap, BrainCircuit, Footprints } from 'lucide-react';
import AppLayout from '../app-layout';

export default function RunPage() {
  const workouts = [
    {
      id: '1',
      name: 'Morning Run',
      type: 'Run',
      description: '5km easy pace to start the day.',
      intervals: 3,
      targetHR: 140,
    },
    {
      id: '3',
      name: 'Tempo Run',
      type: 'Run',
      description: '20 minutes at a comfortably hard pace.',
      intervals: 1,
      targetHR: 160,
    },
  ];

  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-center flex items-center"><Footprints className="mr-3"/> Running</h1>
        </header>
        <main className="flex-grow p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">My Running Workouts</h2>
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

            <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
              <Button asChild size="lg" className="w-full md:w-auto rounded-full">
                <Link href="/live-workout">
                  <Zap className="mr-2 h-5 w-5" />
                  Start a New Run
                </Link>
              </Button>
               <Button asChild size="lg" variant="outline" className="w-full md:w-auto rounded-full">
                <Link href="/create-workout">
                  Create a Workout
                </Link>
              </Button>
            </div>

            <Card className="mt-12 bg-primary/10 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BrainCircuit className="mr-3 h-7 w-7 text-primary" />
                  AI Running Plan Generator
                </CardTitle>
                <CardDescription>
                  Generate a personalized running plan to crush your next goal.
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <Button asChild className="rounded-full">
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
