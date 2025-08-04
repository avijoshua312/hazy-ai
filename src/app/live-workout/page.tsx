'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Play, Pause, Square, Heart, Zap, Award, Wind } from 'lucide-react';

export default function LiveWorkout() {
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleStart = () => {
    setIsWorkoutActive(true);
    setIsPaused(false);
  };
  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);
  const handleStop = () => setIsWorkoutActive(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center">
        <Button asChild variant="ghost" size="icon" className="mr-2">
          <Link href="/">
            <ChevronLeft />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold text-center flex-grow">Morning Run</h1>
        <div className="w-10"></div>
      </header>
      <main className="p-4 md:p-8 flex flex-col items-center gap-6">
        <div className="w-full max-w-sm">
          <Progress value={33} className="h-3" />
          <p className="text-center text-sm text-muted-foreground mt-1">33% Complete</p>
        </div>

        <div className="text-center bg-primary text-primary-foreground p-6 rounded-full w-64 h-64 flex flex-col justify-center items-center shadow-lg">
          <p className="text-xl font-light">Time</p>
          <p className="text-6xl font-bold">12:34</p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
          <Card className="rounded-2xl text-center">
            <CardContent className="p-4">
              <Heart className="mx-auto mb-2 text-red-500 h-8 w-8" />
              <p className="text-sm text-muted-foreground">Heart Rate</p>
              <p className="text-3xl font-bold">152 <span className="text-sm font-normal">bpm</span></p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl text-center">
            <CardContent className="p-4">
              <Zap className="mx-auto mb-2 text-yellow-500 h-8 w-8" />
              <p className="text-sm text-muted-foreground">Pace</p>
              <p className="text-3xl font-bold">5:30 <span className="text-sm font-normal">/km</span></p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl text-center">
            <CardContent className="p-4">
              <Award className="mx-auto mb-2 text-blue-500 h-8 w-8" />
              <p className="text-sm text-muted-foreground">Distance</p>
              <p className="text-3xl font-bold">2.25 <span className="text-sm font-normal">km</span></p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl text-center">
            <CardContent className="p-4">
              <Wind className="mx-auto mb-2 text-green-500 h-8 w-8" />
              <p className="text-sm text-muted-foreground">Cadence</p>
              <p className="text-3xl font-bold">176 <span className="text-sm font-normal">spm</span></p>
            </CardContent>
          </Card>
        </div>
        
        <Card className="w-full max-w-md bg-accent rounded-2xl">
          <CardContent className="p-4 text-center">
            <p className="font-semibold text-accent-foreground">AI Coach: Great pace! Keep this up for another 2 minutes.</p>
          </CardContent>
        </Card>

        <div className="w-full max-w-md h-48 bg-muted rounded-2xl flex items-center justify-center">
          <p>Map will be here</p>
        </div>

        <div className="flex space-x-4">
          {!isWorkoutActive ? (
            <Button onClick={handleStart} size="lg" className="rounded-full w-24 h-24">
              <Play className="h-10 w-10" />
            </Button>
          ) : (
            <>
              {isPaused ? (
                <Button onClick={handleResume} size="lg" className="rounded-full w-24 h-24">
                  <Play className="h-10 w-10" />
                </Button>
              ) : (
                <Button onClick={handlePause} variant="secondary" size="lg" className="rounded-full w-24 h-24">
                  <Pause className="h-10 w-10" />
                </Button>
              )}
              <Button onClick={handleStop} variant="destructive" size="lg" className="rounded-full w-24 h-24">
                <Square className="h-10 w-10" />
              </Button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
