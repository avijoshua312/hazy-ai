
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Bot, Waves, HeartPulse, Loader2 } from 'lucide-react';
import AppLayout from '../app-layout';

const activityTypes = [
    { name: 'Strength Training', icon: Dumbbell, prompt: 'Generate 3 diverse strength training workout ideas. Include a mix of bodyweight and free-weight exercises if possible. For each, provide a name, a brief description, and 3-5 key exercises.' },
    { name: 'Swimming', icon: Waves, prompt: 'Generate 3 swimming workout ideas for an intermediate swimmer. Include a mix of drills, endurance sets, and sprints. For each, provide a name, a total distance, and a brief description of the main set.' },
    { name: 'Recovery & Mobility', icon: HeartPulse, prompt: 'Generate 3 recovery day ideas. Focus on light activity, stretching, and mobility. For each, provide a name, a duration, and a list of 3-4 recommended activities or stretches.' },
]

export default function OtherPage() {
    const [loading, setLoading] = useState(false);
    const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
    const [aiIdeas, setAiIdeas] = useState('');

    const getAIWorkoutIdeas = async (activity: { name: string, prompt: string }) => {
        setSelectedActivity(activity.name);
        setLoading(true);
        setAiIdeas('');
        // Mock AI response
        setTimeout(() => {
            setAiIdeas(`
### ${activity.name} Ideas

**Idea 1: Full Body Blast**
*   **Description:** A comprehensive workout hitting all major muscle groups.
*   **Exercises:** Squats, Push-ups, Bent-Over Rows, Overhead Press, Plank.

**Idea 2: Core Focus**
*   **Description:** A concentrated session to build a rock-solid core.
*   **Exercises:** Crunches, Leg Raises, Russian Twists, Bird-Dog, Hollow Body Hold.

**Idea 3: Endurance Challenge**
*   **Description:** Higher reps to build muscular endurance.
*   **Exercises:** Walking Lunges, Dumbbell Thrusters, Kettlebell Swings, Burpees.

*This is a sample response. The real AI will provide specific ideas for ${activity.name}.*
            `);
            setLoading(false);
        }, 1500)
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
                                    Select an activity type to get some creative workout ideas from our AI coach.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {activityTypes.map((activity) => (
                                    <Button
                                        key={activity.name}
                                        onClick={() => getAIWorkoutIdeas(activity)}
                                        variant="outline"
                                        size="lg"
                                        className="h-auto py-4 flex flex-col gap-2 rounded-xl"
                                        disabled={loading}
                                    >
                                        <activity.icon className="h-8 w-8 text-gray-600" />
                                        <span>{activity.name}</span>
                                    </Button>
                                ))}
                            </CardContent>
                        </Card>

                        {loading && (
                            <div className="flex justify-center items-center">
                                <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
                                <span className="text-lg text-muted-foreground">Generating ideas for {selectedActivity}...</span>
                            </div>
                        )}

                        {aiIdeas && (
                            <Card className="mt-8 rounded-2xl text-left">
                                <CardHeader>
                                    <CardTitle>AI Generated Ideas for {selectedActivity}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: aiIdeas.replace(/\n/g, '<br />') }}></div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </main>
            </div>
        </AppLayout>
    );
}
