
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Bot, Loader2 } from 'lucide-react';

function AiPlanGeneratorContent() {
  const searchParams = useSearchParams();
  const initialSport = searchParams.get('sport') || 'Run';

  const [sport, setSport] = useState(initialSport);
  const [distance, setDistance] = useState('');
  const [experience, setExperience] = useState('Beginner');
  const [planText, setPlanText] = useState('');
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
    setSport(initialSport);
  }, [initialSport]);

  useEffect(() => {
    const newDistanceOptions = getDistanceOptions(sport);
    setDistanceOptions(newDistanceOptions);
    if (newDistanceOptions.length > 0) {
      setDistance(newDistanceOptions[0].value);
    } else {
      setDistance('');
    }
  }, [sport]);


  const handleGeneratePlan = () => {
    setLoading(true);
    // Mock AI response
    setTimeout(() => {
      setPlanText(`
### Your ${experience} ${distance} ${sport} Plan

**Week 1: Foundation Building**
- **Monday:** Rest
- **Tuesday:** 20 min easy ${sport}
- **Wednesday:** 25 min easy ${sport}
- **Thursday:** Rest
- **Friday:** 20 min ${sport} with 5x 30s faster pickups
- **Saturday:** 30 min long, slow ${sport}
- **Sunday:** Rest or cross-train

**Week 2: Increasing Duration**
...and so on.
      `);
      setLoading(false);
    }, 1500);
  };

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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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
              </div>
              <Button onClick={handleGeneratePlan} disabled={loading} size="lg" className="w-full rounded-full">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                {loading ? 'Generating...' : 'Generate Plan'}
              </Button>
            </CardContent>
          </Card>
          {planText && (
            <Card className="mt-8 rounded-2xl">
              <CardHeader>
                <CardTitle>Your Custom Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: planText.replace(/\n/g, '<br />') }}></div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}


export default function AiPlanGeneratorPage() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <AiPlanGeneratorContent />
        </React.Suspense>
    )
}
