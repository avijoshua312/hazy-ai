
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ChevronLeft, Bot, Loader2, Send, Save } from 'lucide-react';
import { generateTrainingPlan, GenerateTrainingPlanOutput, Workout } from '@/ai/flows/generate-training-plan-flow';
import { useToast } from '@/hooks/use-toast';
import { useWorkouts } from '@/hooks/use-workouts';
import type { SavedPlan } from '@/lib/workouts';

function AiPlanGeneratorContent() {
  const { toast } = useToast();
  const { addPlan } = useWorkouts();
  const searchParams = useSearchParams();
  const [initialSport, setInitialSport] = useState('Run');

  const [sport, setSport] = useState(initialSport);
  const [distance, setDistance] = useState('');
  const [experience, setExperience] = useState('Beginner');
  const [weeks, setWeeks] = useState(12);
  
  const [plan, setPlan] = useState<GenerateTrainingPlanOutput | null>(null);
  const [adjustment, setAdjustment] = useState('');
  const [loading, setLoading] = useState(false);

  const runDistances = [
    { value: '5k', label: '5k' },
    { value: '10k', label: '10k' },
    { value: 'Half Marathon', label: 'Half Marathon' },
    { value: 'Marathon', label: 'Marathon' },
  ];

  const bikeDistances = [
    { value: 'Century Ride (100 miles)', label: 'Century Ride (100 miles)' },
    { value: 'Gran Fondo', label: 'Gran Fondo' },
  ];

  const triathlonDistances = [
    { value: 'Sprint Triathlon', label: 'Sprint Triathlon' },
    { value: 'Olympic Triathlon', label: 'Olympic Triathlon' },
    { value: 'Half-Ironman (70.3)', label: 'Half-Ironman (70.3)' },
    { value: 'Full Ironman', label: 'Full Ironman' },
  ]

  const getDistanceOptions = (selectedSport: string) => {
    switch(selectedSport) {
      case 'Run':
        return runDistances;
      case 'Bike':
        return bikeDistances;
      case 'Triathlon':
        return triathlonDistances;
      default:
        return [];
    }
  }

  const [distanceOptions, setDistanceOptions] = useState(getDistanceOptions(sport));


  useEffect(() => {
    const sportParam = searchParams.get('sport');
    if (sportParam) {
      setInitialSport(sportParam);
      setSport(sportParam);
    }
  }, [searchParams]);

  useEffect(() => {
    const newDistanceOptions = getDistanceOptions(sport);
    setDistanceOptions(newDistanceOptions);
    if (newDistanceOptions.length > 0) {
      setDistance(newDistanceOptions[0].value);
    } else {
      setDistance('');
    }
  }, [sport]);


  const handleGeneratePlan = async (userAdjustment: string = '') => {
    setLoading(true);
    if (!userAdjustment) {
        setPlan(null);
    }
    
    try {
        const result = await generateTrainingPlan({
            sport,
            goal: distance,
            experienceLevel: experience,
            durationWeeks: weeks,
            adjustment: userAdjustment,
            previousPlan: userAdjustment ? plan : undefined,
        });
        setPlan(result);
    } catch (e) {
        console.error(e);
        toast({
            variant: 'destructive',
            title: 'Error Generating Plan',
            description: 'The AI failed to generate a plan. Please try again.',
        })
    } finally {
        setLoading(false);
        setAdjustment('');
    }
  };

  const handleAdjustment = () => {
    if (adjustment) {
        handleGeneratePlan(adjustment);
    }
  }

  const handleSavePlan = () => {
    if (!plan) return;

    const startDate = new Date();
    const dayMapping: { [key: string]: number } = { 'monday': 1, 'tuesday': 2, 'wednesday': 3, 'thursday': 4, 'friday': 5, 'saturday': 6, 'sunday': 0 };

    const newPlan: SavedPlan = {
      id: `plan-${Date.now()}`,
      planTitle: plan.planTitle,
      startDate: startDate,
      weeks: plan.weeks.map(week => {
        return {
          ...week,
          workouts: week.workouts.map((workout: Workout) => {
            const workoutDate = new Date(startDate);
            const dayOffset = (dayMapping[workout.day.toLowerCase()] ?? 0) - startDate.getDay();
            workoutDate.setDate(startDate.getDate() + (week.week - 1) * 7 + dayOffset);

            return {
              ...workout,
              id: `workout-${Date.now()}-${Math.random()}`,
              planId: `plan-${Date.now()}`,
              week: week.week,
              date: workoutDate,
              completed: false,
            };
          })
        };
      })
    };

    addPlan(newPlan);
    
    toast({
        title: 'Plan Saved!',
        description: `Your ${plan?.planTitle} has been added to your schedule.`
    });
    setPlan(null); // Clear the plan from the UI
  }


  const handleSportChange = (newSport: string) => {
    setSport(newSport);
  };


  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center">
        <Button asChild variant="ghost" size="icon" className="mr-2">
          <Link href="/">
            <ChevronLeft />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold text-center flex-grow">AI Training Plan Generator</h1>
        <div className="w-10"></div>
      </header>
      <main className="p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Create Your Custom Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="font-medium">Sport</label>
                  <Select value={sport} onValueChange={handleSportChange}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Run">Run</SelectItem>
                      <SelectItem value="Bike">Bike</SelectItem>
                      <SelectItem value="Triathlon">Triathlon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="font-medium">Distance / Goal</label>
                  <Select value={distance} onValueChange={setDistance} disabled={distanceOptions.length === 0}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {distanceOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="font-medium">Experience</label>
                  <Select value={experience} onValueChange={setExperience}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                 <div>
                  <label className="font-medium">Duration (Weeks)</label>
                  <Select value={String(weeks)} onValueChange={(value) => setWeeks(parseInt(value))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4">4 Weeks</SelectItem>
                      <SelectItem value="8">8 Weeks</SelectItem>
                      <SelectItem value="12">12 Weeks</SelectItem>
                      <SelectItem value="16">16 Weeks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={() => handleGeneratePlan()} disabled={loading} size="lg" className="w-full rounded-full">
                {loading && !plan ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                {loading && !plan ? 'Generating...' : 'Generate Plan'}
              </Button>
            </CardContent>
          </Card>
          
          {loading && (
             <div className="flex justify-center items-center my-8">
                <Loader2 className="mr-2 h-8 w-8 animate-spin text-primary" />
                <span className="text-lg text-muted-foreground">
                    {plan ? `Refining your plan...` : `Generating your plan...`}
                </span>
            </div>
          )}

          {plan && !loading && (
            <Card className="mt-8 rounded-2xl">
              <CardHeader>
                <CardTitle>{plan.planTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {plan.weeks.map((week, weekIndex) => (
                        <AccordionItem value={`week-${weekIndex}`} key={weekIndex}>
                            <AccordionTrigger>Week {week.week}: {week.focus}</AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-3">
                                    {week.workouts.map((workout: Workout, workoutIndex: number) => (
                                        <li key={workoutIndex} className="p-3 bg-secondary/50 rounded-lg">
                                            <p className="font-semibold">{workout.day}: {workout.title} ({workout.sport})</p>
                                            <p className="text-sm text-muted-foreground">{workout.details}</p>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
                 <div className="mt-6 pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-2">Adjust the Plan</h3>
                    <div className="flex gap-2">
                        <Textarea
                            value={adjustment}
                            onChange={(e) => setAdjustment(e.target.value)}
                            placeholder="e.g., 'Make the long runs on Sunday' or 'I need more rest in week 3'"
                            className="w-full"
                            disabled={loading}
                        />
                        <Button onClick={handleAdjustment} disabled={loading || !adjustment} size="icon">
                            <Send />
                        </Button>
                    </div>
                </div>
              </CardContent>
              <CardFooter>
                  <Button onClick={handleSavePlan} size="lg" className="w-full rounded-full">
                      <Save className="mr-2" />
                      Save Plan to My Schedule
                  </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}


export default function AiPlanGeneratorPage() {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <AiPlanGeneratorContent />
      </Suspense>
    )
}
