
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dumbbell, Bot, Waves, HeartPulse, Loader2, Send, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import AppLayout from '../app-layout';
import { generateWorkoutIdeas } from '@/ai/flows/generate-ideas-flow';
import { useWorkouts } from '@/hooks/use-workouts';
import type { ScheduledWorkout } from '@/lib/workouts';


const activityTypes = [
    { name: 'Strength Training', icon: Dumbbell, sport: 'Strength' },
    { name: 'Swimming', icon: Waves, sport: 'Swim' },
    { name: 'Recovery & Mobility', icon: HeartPulse, sport: 'Recovery' },
]

// Mock recent workouts for recovery context
const recentWorkouts = [
    { name: 'Tempo Run', type: 'Run', duration: '45 minutes' },
    { name: 'Hill Repeats', type: 'Bike', duration: '60 minutes' },
];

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


export default function OtherPage() {
    const [loading, setLoading] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
    const [aiIdeas, setAiIdeas] = useState('');
    const [adjustment, setAdjustment] = useState('');
    const { getWorkoutsBySport } = useWorkouts();
    const [currentWeek, setCurrentWeek] = useState(1);
    
    // For "Other", we can combine a few types
    const swimWorkoutsByWeek = getWorkoutsBySport('Swim');
    const strengthWorkoutsByWeek = getWorkoutsBySport('Strength');
    // ... combine other relevant sports if needed

    // A simple merge for now
    const otherWorkoutsByWeek = [...swimWorkoutsByWeek, ...strengthWorkoutsByWeek].sort((a,b) => a.week - b.week);
    
    const weeklyWorkouts = otherWorkoutsByWeek.filter(w => w.week === currentWeek).flatMap(w => w.workouts);


    const getAIWorkoutIdeas = async (activityName: string, userAdjustment: string = '') => {
        setSelectedActivity(activityName);
        setLoading(true);
        if (!userAdjustment) {
            setAiIdeas('');
        }

        try {
            const result = await generateWorkoutIdeas({
                activityType: activityName,
                workoutHistory: activityName === 'Recovery & Mobility' ? recentWorkouts : [],
                adjustment: userAdjustment,
                previousIdeas: userAdjustment ? aiIdeas : '',
            });
            setAiIdeas(result.ideas);
        } catch (error) {
            console.error("Failed to get AI ideas:", error);
            setAiIdeas("Sorry, I couldn't generate ideas right now. Please try again.");
        } finally {
            setLoading(false);
            setAdjustment('');
        }
    };

    const handleGetInitialIdeas = (activityName: string) => {
        setAiIdeas(''); // Clear previous ideas when selecting a new category
        getAIWorkoutIdeas(activityName);
    };
    
    const handleAdjustment = () => {
        if (selectedActivity && adjustment) {
            getAIWorkoutIdeas(selectedActivity, adjustment);
        }
    };
    
    const handleNextWeek = () => {
        const maxWeek = Math.max(...otherWorkoutsByWeek.map(w => w.week), 1);
        if (currentWeek < maxWeek) {
            setCurrentWeek(currentWeek + 1);
        }
    }

    const handlePrevWeek = () => {
        if (currentWeek > 1) {
            setCurrentWeek(currentWeek - 1);
        }
    }

    return (
        <AppLayout>
            <div className="flex flex-col min-h-screen bg-background">
                <header className="bg-gray-600 text-white shadow-md p-4 flex items-center justify-center">
                    <h1 className="text-3xl font-bold text-center flex items-center"><Dumbbell className="mr-3" /> Other Activities</h1>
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
                                </div>
                                <Button onClick={handleNextWeek} disabled={currentWeek >= Math.max(...otherWorkoutsByWeek.map(w => w.week), 1)} variant="ghost" size="icon">
                                    <ChevronRightIcon />
                                </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            {weeklyWorkouts && weeklyWorkouts.length > 0 ? (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {weeklyWorkouts.map((workout) => (
                                  <WorkoutCard key={workout.id} workout={workout} />
                                ))}
                              </div>
                            ) : (
                              <p className="text-center text-muted-foreground">No other workouts scheduled for this week. Go generate a plan!</p>
                            )}
                          </CardContent>
                        </Card>


                        <Card className="mb-8 rounded-2xl text-center">
                            <CardHeader>
                                <CardTitle className="flex items-center justify-center">
                                    <Bot className="mr-3 h-8 w-8 text-gray-500" />
                                    Get AI Workout Ideas
                                </CardTitle>
                                <CardDescription>
                                    Select an activity, then refine the suggestions with our AI coach.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {activityTypes.map((activity) => (
                                    <Button
                                        key={activity.name}
                                        onClick={() => handleGetInitialIdeas(activity.name)}
                                        variant={selectedActivity === activity.name ? 'default' : 'outline'}
                                        size="lg"
                                        className="h-auto py-4 flex flex-col gap-2 rounded-xl"
                                        disabled={loading}
                                    >
                                        <activity.icon className="h-8 w-8" />
                                        <span>{activity.name}</span>
                                    </Button>
                                ))}
                            </CardContent>
                        </Card>

                        {loading && (
                            <div className="flex justify-center items-center my-8">
                                <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
                                <span className="text-lg text-muted-foreground">
                                    {aiIdeas ? `Refining ideas for ${selectedActivity}...` : `Generating ideas for ${selectedActivity}...`}
                                </span>
                            </div>
                        )}

                        {aiIdeas && !loading && (
                            <Card className="mt-8 rounded-2xl text-left">
                                <CardHeader>
                                    <CardTitle>AI Generated Ideas for {selectedActivity}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="prose prose-sm max-w-none mb-6" dangerouslySetInnerHTML={{ __html: aiIdeas.replace(/\n/g, '<br />') }}></div>
                                    <div className="mt-6 pt-6 border-t">
                                        <h3 className="text-lg font-semibold mb-2">Adjust the Plan</h3>
                                        <div className="flex gap-2">
                                            <Textarea
                                                value={adjustment}
                                                onChange={(e) => setAdjustment(e.target.value)}
                                                placeholder="e.g., 'Make it shorter' or 'I don't have dumbbells'"
                                                className="w-full"
                                                disabled={loading}
                                            />
                                            <Button onClick={handleAdjustment} disabled={loading || !adjustment} size="icon">
                                                <Send />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </main>
            </div>
        </AppLayout>
    );
}
