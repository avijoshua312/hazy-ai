
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dumbbell, Bot, Waves, HeartPulse, Loader2, Send } from 'lucide-react';
import AppLayout from '../app-layout';
import { generateWorkoutIdeas } from '@/ai/flows/generate-ideas-flow';

const activityTypes = [
    { name: 'Strength Training', icon: Dumbbell },
    { name: 'Swimming', icon: Waves },
    { name: 'Recovery & Mobility', icon: HeartPulse },
]

// Mock recent workouts for recovery context
const recentWorkouts = [
    { name: 'Tempo Run', type: 'Run', duration: '45 minutes' },
    { name: 'Hill Repeats', type: 'Bike', duration: '60 minutes' },
];

export default function OtherPage() {
    const [loading, setLoading] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
    const [aiIdeas, setAiIdeas] = useState('');
    const [adjustment, setAdjustment] = useState('');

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

    return (
        <AppLayout>
            <div className="flex flex-col min-h-screen bg-background">
                <header className="bg-gray-600 text-white shadow-md p-4 flex items-center justify-center">
                    <h1 className="text-3xl font-bold text-center flex items-center"><Dumbbell className="mr-3" /> Other Activities</h1>
                </header>
                <main className="flex-grow p-4 md:p-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <Card className="mb-8 rounded-2xl">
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
