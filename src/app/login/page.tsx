'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { Footprints, Bike, Waves } from 'lucide-react';

export default function LoginPage() {
  const { signInWithGoogle, loading } = useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4 text-primary">
            <Footprints className="h-10 w-10 mx-2 animate-pulse" style={{ animationDelay: '0s'}} />
            <Bike className="h-10 w-10 mx-2 animate-pulse" style={{ animationDelay: '0.2s'}}/>
            <Waves className="h-10 w-10 mx-2 animate-pulse" style={{ animationDelay: '0.4s'}}/>
          </div>
          <CardTitle className="text-3xl font-bold">Welcome to Hazy</CardTitle>
          <CardDescription>Your personal fitness tracker and AI coach.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={signInWithGoogle}
            disabled={loading}
            className="w-full rounded-full"
            size="lg"
          >
             <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
              <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-72.2 68.7C297.6 114.5 272.7 104 248 104c-73.8 0-134.3 60.3-134.3 135S174.2 375 248 375c87.3 0 112.5-66.9 116.4-98.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path>
            </svg>
            Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
