import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Dumbbell, Zap, BrainCircuit, Settings } from 'lucide-react';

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
      id: '2',
      name: 'Hill Repeats',
      type: 'Bike',
      description: 'Tackle the big hill five times.',
      intervals: 10,
      targetHR: 165,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center justify-between">
        <div className="w-10"></div>
        <h1 className="text-3xl font-bold text-center">Hazy</h1>
        <Button asChild variant="ghost" size="icon">
          <Link href="/settings">
            <Settings />
            <span className="sr-only">Settings</span>
          </Link>
        </Button>
      </header>
      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">My Workouts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workouts.map((workout) => (
              <Link href="/live-workout" key={workout.id}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer rounded-2xl">
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      {workout.name}
                      <span className="text-sm font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full">{workout.type}</span>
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
      <footer className="text-center p-4 text-sm text-muted-foreground">
        <p>&copy; 2024 Hazy Fitness</p>
      </footer>
    </div>
  );
}
