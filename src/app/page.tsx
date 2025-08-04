import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Dumbbell, Zap, BrainCircuit, Settings, Bike, Footprints } from 'lucide-react';
import AppLayout from './app-layout';

export default function Dashboard() {
  // Mock data for now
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
  
  const runWorkouts = workouts.filter(w => w.type === 'Run');
  const bikeWorkouts = workouts.filter(w => w.type === 'Bike');


  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center justify-between">
          <div className="w-10"></div>
          <h1 className="text-3xl font-bold text-center">Hazy</h1>
          <div className="w-10"></div>
        </header>
        <main className="flex-grow p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 bg-blue-500/10 border-blue-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-700">
                  <Footprints className="mr-3 h-7 w-7" />
                  Running
                </CardTitle>
                <CardDescription>
                  Your recent running workouts. Ready to hit the pavement?
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {runWorkouts.map((workout) => (
                      <Link href="/live-workout" key={workout.id}>
                        <Card className="hover:shadow-lg transition-shadow cursor-pointer rounded-2xl bg-card">
                          <CardHeader>
                            <CardTitle className="flex justify-between items-center">
                              {workout.name}
                            </CardTitle>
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
              </CardContent>
            </Card>

             <Card className="mb-8 bg-green-500/10 border-green-500 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <Bike className="mr-3 h-7 w-7" />
                  Biking
                </CardTitle>
                <CardDescription>
                  Your recent bike workouts. Let's get rolling!
                </CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {bikeWorkouts.map((workout) => (
                      <Link href="/live-workout" key={workout.id}>
                        <Card className="hover:shadow-lg transition-shadow cursor-pointer rounded-2xl bg-card">
                          <CardHeader>
                            <CardTitle className="flex justify-between items-center">
                              {workout.name}
                            </CardTitle>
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
              </CardContent>
            </Card>

            <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
              <Button asChild size="lg" className="w-full md:w-auto rounded-full">
                <Link href="/create-workout">
                  <Zap className="mr-2 h-5 w-5" />
                  Create New Workout
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full md:w-auto rounded-full">
                <Link href="/warmup-cooldown">
                  <Dumbbell className="mr-2 h-5 w-5" />
                  Warmup & Cooldown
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
    </AppLayout>
  );
}
