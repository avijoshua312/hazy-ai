
'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Play, Pause, Square, Heart, Zap, Award, Wind, Mic, RotateCcw, Trash2, Save, Flag } from 'lucide-react';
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
  const [aiMessage, setAiMessage] = useState("Let's get started!");
  const musicAudioRef = useRef<HTMLAudioElement>(null);
  const coachAudioRef = useRef<HTMLAudioElement>(null);
  const router = useRouter();

  const handleStart = () => {
    setIsWorkoutActive(true);
    setIsPaused(false);
    setWorkoutEnded(false);
    if (musicAudioRef.current) {
        musicAudioRef.current.volume = 1.0;
        musicAudioRef.current.play();
    }
  };
  const handlePause = () => {
    setIsPaused(true);
     if (musicAudioRef.current) {
        musicAudioRef.current.pause();
    }
  };
  const handleResume = () => {
    setIsPaused(false);
     if (musicAudioRef.current) {
        musicAudioRef.current.play();
    }
  };

  const handleStop = () => {
    setIsPaused(true); // Pause timers and music
    setWorkoutEnded(true); // Show the summary/save screen
    if (musicAudioRef.current) {
        musicAudioRef.current.pause();
    }
  };
  
  const handleSave = () => {
    // Logic to save the workout would go here
    console.log("Workout Saved!");
    router.push('/'); // Go back to home after saving
  }
  
  const handleDelete = () => {
    // Logic to discard workout
    console.log("Workout Deleted!");
    router.push('/'); // Go back to home after deleting
  }
  
  const handleRestart = () => {
    setIsWorkoutActive(false);
    setWorkoutEnded(false);
    if (musicAudioRef.current) {
        musicAudioRef.current.pause();
        musicAudioRef.current.currentTime = 0;
    }
  }


  useEffect(() => {
    if (isWorkoutActive && !isPaused && aiMessage) {
        speakAiMessage(aiMessage);
    }
  }, [aiMessage, isWorkoutActive, isPaused]);

  const speakAiMessage = async (text: string) => {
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
  };
  
  const searchParams = useSearchParams();
  const workoutType = searchParams.get('type') || 'Workout';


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
            <p className="font-semibold text-accent-foreground">AI Coach: {aiMessage}</p>
          </CardContent>
        </Card>

        <div className="w-full max-w-md h-48 bg-muted rounded-2xl flex items-center justify-center">
          <p>Map will be here</p>
        </div>

        <div className="flex items-center space-x-4">
          {!isWorkoutActive ? (
            <Button onClick={handleStart} size="lg" className="rounded-full w-32 h-32 text-2xl">
              <Play className="h-16 w-16" />
            </Button>
          ) : workoutEnded ? (
             <div className="flex flex-col items-center gap-4">
                <p className="text-xl font-semibold">Workout Paused</p>
                <div className="flex gap-4">
                    <Button onClick={handleSave} size="lg" className="rounded-full w-24 h-24 bg-green-500 hover:bg-green-600">
                        <Save className="h-10 w-10" />
                    </Button>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <Button variant="destructive" size="lg" className="rounded-full w-24 h-24">
                             <Trash2 className="h-10 w-10" />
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
                <Button onClick={handleResume} variant="outline" className="rounded-full">
                  <Play className="mr-2" />
                  Resume Workout
                </Button>
            </div>
          ) : (
            <>
              <Button variant="outline" size="icon" className="w-16 h-16 rounded-full">
                <Mic className="h-8 w-8" />
              </Button>
              {isPaused ? (
                <Button onClick={handleResume} size="lg" className="rounded-full w-32 h-32 text-2xl">
                  <Play className="h-16 w-16" />
                </Button>
              ) : (
                <Button onClick={handlePause} variant="secondary" size="lg" className="rounded-full w-32 h-32 text-2xl">
                  <Pause className="h-16 w-16" />
                </Button>
              )}
               <Button onClick={handleStop} variant="destructive" size="icon" className="w-16 h-16 rounded-full">
                 <Square className="h-8 w-8" />
               </Button>
            </>
          )}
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
