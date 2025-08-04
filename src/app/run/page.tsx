
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, BrainCircuit, Footprints, Zap, Check, X, Plus } from 'lucide-react';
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

export default function RunPage() {
  const router = useRouter();

  const outdoorWorkouts = [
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
  
  const indoorWorkouts = [
    {
      id: '5',
      name: 'Treadmill Intervals',
      type: 'Run',
      description: 'HIIT session to boost your VO2 max.',
      intervals: 8,
      targetHR: 170,
    },
    {
      id: '6',
      name: 'Easy Treadmill',
      type: 'Run',
      description: 'A steady 30-minute recovery run.',
      intervals: 1,
      targetHR: 135,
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

  const handleStartIndoor = () => {
    // This would involve real device checking logic
    // For now, we just navigate.
    router.push('/live-workout');
  }

  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-center flex items-center"><Footprints className="mr-3"/> Running</h1>
        </header>
        <main className="flex-grow p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="outdoor" className="w-full mb-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="outdoor">Outdoor</TabsTrigger>
                <TabsTrigger value="indoor">Indoor</TabsTrigger>
              </TabsList>
              <TabsContent value="outdoor">
                <h2 className="text-2xl font-bold my-6">My Outdoor Workouts</h2>
                <WorkoutList workouts={outdoorWorkouts} />
                <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
                    <Button asChild size="lg" className="w-full md:w-auto rounded-full">
                        <Link href="/live-workout">
                        <Zap className="mr-2 h-5 w-5" />
                        Start Outdoor Run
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
                <h2 className="text-2xl font-bold my-6">My Indoor Workouts</h2>
                <WorkoutList workouts={indoorWorkouts} />
                 <div className="mt-8 flex flex-col md:flex-row justify-center items-center gap-4">
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                        <Button size="lg" className="w-full md:w-auto rounded-full">
                            <Zap className="mr-2 h-5 w-5" />
                            Start Indoor Run
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Connect Your Devices</AlertDialogTitle>
                            <AlertDialogDescription>
                            <ul className="space-y-3 my-4">
                                <li className="flex items-center justify-between">
                                    <span>Treadmill</span>
                                    <span className="flex items-center gap-2 text-destructive font-semibold">
                                        <X size={20}/> Not Connected
                                    </span>
                                </li>
                                <li className="flex items-center justify-between">
                                    <span>Watch / Foot Pod</span>
                                    <span className="flex items-center gap-2 text-green-600 font-semibold">
                                        <Check size={20}/> Connected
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
