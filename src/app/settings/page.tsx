
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { User, Bluetooth, Share2, Plus, Volume2, LogOut } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '../app-layout';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  
  // Personal info could be fetched from a DB, but we'll use local state for now.
  const [name, setName] = useState('');
  const [age, setAge] = useState(30);
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(180);
  
  const [stravaConnected, setStravaConnected] = useState(true);
  const [garminConnected, setGarminConnected] = useState(false);

  const [liveCoachVoice, setLiveCoachVoice] = useState(true);
  const [coachVoice, setCoachVoice] = useState('Algenib');

  useEffect(() => {
    if (user?.displayName) {
        setName(user.displayName);
    }
  }, [user]);


  return (
    <AppLayout>
      <div className="min-h-screen bg-background">
        <header className="bg-primary text-primary-foreground shadow-md p-4 flex items-center justify-center">
          <h1 className="text-2xl font-bold text-center flex-grow">Settings</h1>
        </header>
        <main className="p-4 md:p-8">
          <div className="max-w-2xl mx-auto space-y-8">
            {/*
             {user && (
              <Card className="rounded-2xl">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                      <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-2xl">{user.displayName}</CardTitle>
                      <CardDescription>{user.email}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button onClick={logout} variant="destructive" className="w-full rounded-full">
                    <LogOut className="mr-2" />
                    Sign Out
                  </Button>
                </CardContent>
              </Card>
            )}
            */}

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center"><User className="mr-3" /> Personal Information</CardTitle>
                <CardDescription>Update your personal details to improve tracking accuracy.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(parseInt(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" type="number" value={height} onChange={(e) => setHeight(parseInt(e.target.value))} />
                  </div>
                </div>
                <Button className="w-full mt-4 rounded-full">Save Changes</Button>
              </CardContent>
            </Card>
            
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center"><Volume2 className="mr-3" /> AI Coach</CardTitle>
                <CardDescription>Configure the live AI coach voice feedback.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3">
                      <Label htmlFor="voice-switch" className="flex flex-col gap-1">
                        <span className="font-semibold">Live AI Coach Voice</span>
                        <span className="font-normal text-sm text-muted-foreground">
                          Get audible feedback during your workout.
                        </span>
                      </Label>
                      <Switch
                          id="voice-switch"
                          checked={liveCoachVoice}
                          onCheckedChange={setLiveCoachVoice}
                      />
                  </div>
                  {liveCoachVoice && (
                    <div className="space-y-2 p-3">
                      <Label htmlFor="voice-select">Coach Voice</Label>
                      <Select value={coachVoice} onValueChange={setCoachVoice}>
                        <SelectTrigger id="voice-select">
                          <SelectValue placeholder="Select a voice" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Algenib">Algenib (Male)</SelectItem>
                          <SelectItem value="Achernar">Achernar (Female)</SelectItem>
                          <SelectItem value="Orion">Orion (Male)</SelectItem>
                          <SelectItem value="Sirius">Sirius (Female)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center"><Bluetooth className="mr-3" /> Bluetooth Devices</CardTitle>
                <CardDescription>Manage your connected fitness sensors.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                          <div>
                              <p className="font-semibold">Garmin HRM-Pro</p>
                              <p className="text-sm text-muted-foreground">Heart Rate Monitor</p>
                          </div>
                          <span className="text-sm font-medium text-green-600">Connected</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                          <div>
                              <p className="font-semibold">Wahoo KICKR</p>
                              <p className="text-sm text-muted-foreground">Smart Trainer</p>
                          </div>
                          <span className="text-sm text-muted-foreground">Not Connected</span>
                      </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4 rounded-full">
                      <Plus className="mr-2 h-4 w-4" />
                      Add New Device
                  </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center"><Share2 className="mr-3" /> App Integrations</CardTitle>
                <CardDescription>Connect Hazy with your other favorite apps.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3">
                      <Label htmlFor="strava-switch" className="flex flex-col gap-1">
                        <span className="font-semibold">Strava</span>
                        <span className="font-normal text-sm text-muted-foreground">
                          Automatically upload your activities.
                        </span>
                      </Label>
                      <Switch
                          id="strava-switch"
                          checked={stravaConnected}
                          onCheckedChange={setStravaConnected}
                      />
                  </div>
                  <div className="flex items-center justify-between p-3">
                      <Label htmlFor="garmin-switch" className="flex flex-col gap-1">
                        <span className="font-semibold">Garmin Connect</span>
                        <span className="font-normal text-sm text-muted-foreground">
                          Sync your workouts and plans.
                        </span>
                      </Label>
                      <Switch
                          id="garmin-switch"
                          checked={garminConnected}
                          onCheckedChange={setGarminConnected}
                      />
                  </div>
              </CardContent>
            </Card>

          </div>
        </main>
      </div>
    </AppLayout>
  );
}
