'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Plus, FileImage, FileText, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '../app-layout';

export default function CreateWorkout() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [type, setType] = useState('Run');
  const [description, setDescription] = useState('');
  const [targetHR, setTargetHR] = useState('');
  const [intervals, setIntervals] = useState<{ duration: string; effort: string }[]>([]);
  const [currentInterval, setCurrentInterval] = useState({ duration: '', effort: '' });
  const [pastedText, setPastedText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddInterval = () => {
    if (currentInterval.duration && currentInterval.effort) {
      setIntervals([...intervals, currentInterval]);
      setCurrentInterval({ duration: '', effort: '' });
    }
  };

  const handleSaveWorkout = async () => {
    if (!name || !description) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Workout name and description are required.',
      });
      return;
    }
    // Logic to save the workout will be added later
    toast({
      title: 'Workout Saved!',
      description: `${name} has been added to your workouts.`,
    });
    // Redirect or clear form
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-background">
        <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center">
          <Button asChild variant="ghost" size="icon" className="mr-2">
            <Link href="/">
              <ChevronLeft />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold text-center flex-grow">Create Workout</h1>
          <div className="w-10"></div>
        </header>
        <main className="p-4 md:p-8">
          <div className="max-w-2xl mx-auto">
            <Card className="mb-6 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center"><FileText className="mr-2" /> Import from Text</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  rows={4}
                  placeholder="Paste workout details from TrainingPeaks, Zwift, etc."
                  className="mb-4"
                />
                <Button className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : 'Parse Text'}
                </Button>
              </CardContent>
            </Card>

            <Card className="mb-6 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center"><FileImage className="mr-2" /> Import from Image</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="mb-4"
                />
                <Button className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : 'Analyze Image'}
                </Button>
              </CardContent>
            </Card>

            <div className="flex items-center my-6">
              <div className="flex-grow border-t border-border"></div>
              <span className="mx-4 text-muted-foreground">OR</span>
              <div className="flex-grow border-t border-border"></div>
            </div>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle>Create Manually</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="font-medium">Workout Name</label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                  <label className="font-medium">Workout Type</label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Run">Run</SelectItem>
                      <SelectItem value="Bike">Bike</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="font-medium">Description</label>
                  <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div>
                  <label className="font-medium">Target Heart Rate (optional)</label>
                  <Input type="number" value={targetHR} onChange={(e) => setTargetHR(e.target.value)} placeholder="e.g., 150 bpm" />
                </div>
                <div>
                  <label className="font-medium">Intervals</label>
                  <div className="space-y-2">
                    {intervals.map((interval, index) => (
                      <div key={index} className="flex items-center justify-between bg-secondary p-2 rounded-md">
                        <span>{index + 1}. {interval.effort} for {interval.duration} min</span>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        value={currentInterval.duration}
                        onChange={(e) => setCurrentInterval({ ...currentInterval, duration: e.target.value })}
                        placeholder="Duration (min)"
                      />
                      <Input
                        value={currentInterval.effort}
                        onChange={(e) => setCurrentInterval({ ...currentInterval, effort: e.target.value })}
                        placeholder="Effort (e.g., Easy, Hard)"
                      />
                      <Button onClick={handleAddInterval} size="icon"><Plus /></Button>
                    </div>
                  </div>
                </div>
                <Button onClick={handleSaveWorkout} size="lg" className="w-full rounded-full">Save Workout</Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AppLayout>
  );
}
