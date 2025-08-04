
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Bot, Zap, BrainCircuit } from 'lucide-react';
import AppLayout from '../app-layout';

export default function OtherPage() {
  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen bg-background">
        <header className="bg-gray-600 text-white shadow-md p-4 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-center flex items-center"><Dumbbell className="mr-3"/> Other Activities</h1>
        </header>
        <main className="flex-grow p-4 md:p-8">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="rounded-2xl bg-gray-50">
                <CardHeader>
                    <CardTitle className="flex items-center justify-center">
                        <Bot className="mr-3 h-8 w-8 text-gray-500" />
                        More Activities Coming Soon!
                    </CardTitle>
                    <CardDescription>
                        This section is under construction. For now, you can create a custom workout.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Button asChild size="lg" className="w-full md:w-auto rounded-full">
                        <Link href="/create-workout">
                        <Zap className="mr-2 h-5 w-5" />
                        Create a Custom Workout
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </AppLayout>
  );
}
