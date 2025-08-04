'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Bot, Loader2 } from 'lucide-react';

export default function AiPlanGenerator() {
  const [sport, setSport] = useState('Run');
  const [distance, setDistance] = useState('5k');
  const [experience, setExperience] = useState('Beginner');
  const [planText, setPlanText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGeneratePlan = () => {
    setLoading(true);
    // Mock AI response
    setTimeout(() => {
      setPlanText(`
### Your ${experience} ${distance} ${sport} Plan

**Week 1: Foundation Building**
- **Monday:** Rest
- **Tuesday:** 20 min easy run
- **Wednesday:** 25 min easy run
- **Thursday:** Rest
- **Friday:** 20 min run with 5x 30s faster pickups
- **Saturday:** 30 min long, slow run
- **Sunday:** Rest or cross-train

**Week 2: Increasing Duration**
...and so on.
      `);
      setLoading(false);
    }, 1500);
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
                  <Select value={sport} onValueChange={setSport}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Run">Run</SelectItem>
                      <SelectItem value="Bike">Bike</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="font-medium">Distance / Goal</label>
                  <Select value={distance} onValueChange={setDistance}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5k">5k</SelectItem>
                      <SelectItem value="10k">10k</SelectItem>
                      <SelectItem value="Half Marathon">Half Marathon</SelectItem>
                      <SelectItem value="Marathon">Marathon</SelectItem>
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
