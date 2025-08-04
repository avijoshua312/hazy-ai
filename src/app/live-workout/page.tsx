
'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Play, Pause, Square, Heart, Zap, Award, Wind, Mic, Flag, Save, Trash2 } from 'lucide-react';
import { generateSpeech } from '@/ai/flows/tts-flow';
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

export default function LiveWorkout() {
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [workoutEnded, setWorkoutEnded] = useState(false);
  const [time, setTime] = useState(0);

  const [aiMessage, setAiMessage] = useState("Let's get started! Don't forget to warm up.");
  
  const musicAudioRef = useRef<HTMLAudioElement>(null);
  const coachAudioRef = useRef<HTMLAudioElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const router = useRouter();

  const speakAiMessage = useCallback(async (text: string) => {
    try {
        const { audio } = await generateSpeech({ text, voice: 'Algenib' });
        if (coachAudioRef.current) {
            coachAudioRef.current.src = audio;
            if (musicAudioRef.current) {
                musicAudioRef.current.volume = 0.3; // Lower music volume
            }
            coachAudioRef.current.play();
            coachAudioRef.current.onended = () => {
                if (musicAudioRef.current) {
                    musicAudioRef.current.volume = 1.0; // Restore music volume
                }
            };
        }
    } catch (error) {
        console.error("Failed to generate or play speech:", error);
    }
  }, []);

  useEffect(() => {
    if (isWorkoutActive && !isPaused) {
      timerRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isWorkoutActive, isPaused]);
  
  useEffect(() => {
    if (isWorkoutActive && !isPaused && aiMessage) {
        speakAiMessage(aiMessage);
    }
  }, [aiMessage, isWorkoutActive, isPaused, speakAiMessage]);

  const handleStart = () => {
    setTime(0);
    setIsWorkoutActive(true);
    setIsPaused(false);
    setWorkoutEnded(false);
    setAiMessage("Great start! Keep a steady pace.");
    if (musicAudioRef.current) {
        musicAudioRef.current.volume = 1.0;
        musicAudioRef.current.play();
    }
  };

  const handlePause = () => {
    setIsPaused(true);
    setAiMessage("Workout paused. Catch your breath.");
    if (musicAudioRef.current) {
        musicAudioRef.current.pause();
    }
  };

  const handleResume = () => {
    setIsPaused(false);
    setAiMessage("Let's go! Resuming the workout.");
    if (musicAudioRef.current) {
        musicAudioRef.current.play();
    }
  };

  const handleStop = () => {
    setIsPaused(true);
    setWorkoutEnded(true); 
    setAiMessage("Great job! Let's cool down and save your progress.");
    if (musicAudioRef.current) {
        musicAudioRef.current.pause();
    }
  };
  
  const handleSave = () => {
    console.log("Workout Saved!", { duration: formatTime(time) });
    router.push('/');
  }
  
  const handleDelete = () => {
    console.log("Workout Deleted!");
    router.push('/');
  }
  
  const searchParams = useSearchParams();
  const workoutType = searchParams.get('type') || 'Workout';

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  }

  const renderInitialView = () => (
    <Button onClick={handleStart} size="lg" className="rounded-full w-48 h-48 text-4xl shadow-2xl">
      <Play className="h-24 w-24" />
    </Button>
  );

  const renderPausedView = () => (
     <div className="flex flex-col items-center gap-6">
        <p className="text-xl font-semibold">Workout Paused</p>
        <div className="flex gap-4">
            <Button onClick={handleResume} size="lg" className="rounded-full w-28 h-28 bg-green-500 hover:bg-green-600">
                <Play className="h-12 w-12" />
            </Button>
            <Button onClick={handleStop} variant="destructive" size="lg" className="rounded-full w-28 h-28">
                <Square className="h-12 w-12" />
            </Button>
        </div>
    </div>
  );

  const renderEndedView = () => (
      <div className="flex flex-col items-center gap-6">
          <p className="text-2xl font-bold">Workout Complete!</p>
          <div className="text-center bg-primary/10 p-4 rounded-xl">
             <p className="text-lg">Total Time</p>
             <p className="text-5xl font-bold">{formatTime(time)}</p>
          </div>
          <div className="flex gap-4">
              <Button onClick={handleSave} size="lg" className="rounded-full bg-green-500 hover:bg-green-600">
                  <Save className="mr-2" />
                  Save
              </Button>
              <AlertDialog>
                  <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="lg" className="rounded-full">
                          <Trash2 className="mr-2" />
                          Delete
                      </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                      <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                              This will permanently delete the current workout. You can't undo this action.
                          </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                  </AlertDialogContent>
              </AlertDialog>
          </div>
      </div>
  );

  const renderActiveView = () => (
    <div className="flex items-center space-x-4">
      <Button variant="outline" size="icon" className="w-16 h-16 rounded-full">
        <Mic className="h-8 w-8" />
      </Button>
      <Button onClick={handlePause} variant="secondary" size="lg" className="rounded-full w-32 h-32 text-2xl">
        <Pause className="h-16 w-16" />
      </Button>
      <Button onClick={handleStop} variant="destructive" size="icon" className="w-16 h-16 rounded-full">
        <Square className="h-8 w-8" />
      </Button>
    </div>
  );


  return (
    <div className="min-h-screen bg-background text-foreground">
       <audio ref={coachAudioRef} />
       <audio ref={musicAudioRef} loop>
            <source src="https://storage.googleapis.com/studiopicker-assets/hazy_lofi.mp3" type="audio/mpeg" />
       </audio>
      <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center">
        <Button asChild variant="ghost" size="icon" className="mr-2">
          <Link href="/">
            <ChevronLeft />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold text-center flex-grow">Live {workoutType}</h1>
        <div className="w-10"></div>
      </header>
      <main className="p-4 md:p-8 flex flex-col items-center gap-6">
        
        {isWorkoutActive && !workoutEnded && (
          <>
            <div className="w-full max-w-sm">
              <Progress value={33} className="h-3" />
              <p className="text-center text-sm text-muted-foreground mt-1">Workout in Progress</p>
            </div>

            <div className="text-center bg-primary text-primary-foreground p-6 rounded-full w-72 h-72 flex flex-col justify-center items-center shadow-2xl">
              <p className="text-2xl font-light">Time</p>
              <p className="text-7xl font-bold tracking-tighter">{formatTime(time)}</p>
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
            
            <Card className="w-full max-w-md bg-accent/80 rounded-2xl">
              <CardContent className="p-4 text-center">
                <p className="font-semibold text-accent-foreground">AI Coach: {aiMessage}</p>
              </CardContent>
            </Card>
          </>
        )}

        <div className="flex flex-col items-center justify-center min-h-[200px] gap-6">
            {!isWorkoutActive && renderInitialView()}
            {isWorkoutActive && !workoutEnded && (isPaused ? renderPausedView() : renderActiveView())}
            {workoutEnded && renderEndedView()}
        </div>

        {isWorkoutActive && !isPaused && !workoutEnded && (
             <Button variant="outline" size="lg" className="rounded-full">
                <Flag className="mr-2 h-5 w-5" />
                Lap
            </Button>
        )}
      </main>
    </div>
  );
}
