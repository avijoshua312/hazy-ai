import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeft, Footprints, Stretch, Wind } from 'lucide-react';

const warmupStretches = [
  { name: "Leg Swings", duration: "30s per leg", description: "Swing your leg forward and backward in a controlled motion." },
  { name: "Arm Circles", duration: "30s forward & backward", description: "Make small, controlled circles with your arms, gradually increasing the size." },
  { name: "High Knees", duration: "60s", description: "Run in place, lifting your knees as high as you can." },
  { name: "Butt Kicks", duration: "60s", description: "Run in place, bringing your heels up to touch your glutes." },
];

const cooldownStretches = [
  { name: "Quad Stretch", duration: "30s per leg", description: "Stand and pull one foot towards your glute, keeping your knees together." },
  { name: "Hamstring Stretch", duration: "30s per leg", description: "Sit on the floor with one leg straight and reach for your toes." },
  { name: "Calf Stretch", duration: "30s per leg", description: "Lean against a wall with one foot forward and the other back, pushing the back heel into the ground." },
  { name: "Shoulder Stretch", duration: "30s per arm", description: "Cross one arm over your chest and use the other to pull it closer." },
];

export default function WarmupCooldown() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center">
        <Button asChild variant="ghost" size="icon" className="mr-2">
          <Link href="/">
            <ChevronLeft />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold text-center flex-grow">Warmup & Cooldown</h1>
        <div className="w-10"></div>
      </header>
      <main className="p-4 md:p-8">
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center text-primary">
                <Wind className="mr-3" /> Warmup Routine
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {warmupStretches.map((stretch, index) => (
                  <li key={index}>
                    <h3 className="font-semibold">{stretch.name} ({stretch.duration})</h3>
                    <p className="text-sm text-muted-foreground">{stretch.description}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center text-accent-foreground">
                <Stretch className="mr-3 text-accent" /> Cooldown & Stretch
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {cooldownStretches.map((stretch, index) => (
                  <li key={index}>
                    <h3 className="font-semibold">{stretch.name} ({stretch.duration})</h3>
                    <p className="text-sm text-muted-foreground">{stretch.description}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
