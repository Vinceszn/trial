'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';

const timeCommitmentOptions = [
  { id: '1-5', label: '1-5 hours per week' },
  { id: '5-10', label: '5-10 hours per week' },
  { id: '10-20', label: '10-20 hours per week' },
  { id: '20+', label: '20+ hours per week' },
];

const workStyleOptions = [
    { id: 'flexible', label: 'Flexible schedule' },
    { id: 'structured', label: 'Structured environment' },
]

const communicationOptions = [
    { id: 'async', label: 'Async communication' },
    { id: 'collaborative', label: 'Collaborative workspace' },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const timeSlots = ['Morning', 'Afternoon', 'Evening', 'Night'];

export default function AvailabilityPage() {
  const router = useRouter();
  const [availability, setAvailability] = useState<Record<string, boolean>>({});

  const toggleSlot = (day: string, slot: string) => {
    const key = `${day}-${slot}`;
    setAvailability(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  const handleBack = () => router.back();
  const handleComplete = () => {
    // In a real app, save this data
    console.log(availability);
    router.push('/onboarding/review');
  };

  const applyPreset = (preset: 'mornings' | 'evenings' | 'weekends') => {
    const newAvailability: Record<string, boolean> = {};
    days.forEach(day => {
        timeSlots.forEach(slot => {
            const key = `${day}-${slot}`;
            let shouldBeActive = false;
            const isWeekend = day === 'Sat' || day === 'Sun';

            if (preset === 'mornings' && !isWeekend && slot === 'Morning') {
                shouldBeActive = true;
            }
            if (preset === 'evenings' && !isWeekend && slot === 'Evening') {
                shouldBeActive = true;
            }
            if (preset === 'weekends' && isWeekend) {
                shouldBeActive = true;
            }
            newAvailability[key] = shouldBeActive;
        });
    });
    setAvailability(newAvailability);
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-headline mb-2">Your Availability &amp; Work Style</h1>
        <p className="text-muted-foreground">
          Help us understand when you&apos;re available and how you prefer to work.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Time Commitment</CardTitle>
          <CardDescription>How many hours per week can you dedicate to projects?</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup defaultValue="10-20" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timeCommitmentOptions.map(option => (
              <Label key={option.id} htmlFor={option.id} className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-primary/10 has-[:checked]:bg-primary/20 has-[:checked]:border-primary transition-colors">
                <RadioGroupItem value={option.id} id={option.id} />
                {option.label}
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Quick Setup</CardTitle>
            <CardDescription>Select a preset schedule or customize below</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => applyPreset('mornings')}>Weekday mornings</Button>
            <Button variant="outline" onClick={() => applyPreset('evenings')}>Weekday evenings</Button>
            <Button variant="outline" onClick={() => applyPreset('weekends')}>Weekend availability</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {days.map(day => (
            <div key={day} className="grid grid-cols-[40px_1fr] items-center gap-4">
                <span className="text-sm font-medium text-right">{day}</span>
                <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map(slot => {
                        const key = `${day}-${slot}`;
                        return (
                        <button
                            key={key}
                            onClick={() => toggleSlot(day, slot)}
                            className={cn(
                            'h-10 rounded-md transition-colors',
                            availability[key] ? 'bg-primary' : 'bg-muted/50 hover:bg-muted'
                            )}
                            aria-label={`${day} ${slot}`}
                        />
                        );
                    })}
                </div>
            </div>
          ))}
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Work Style Preferences</CardTitle>
          <CardDescription>What type of work environment do you prefer?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
           <RadioGroup defaultValue="flexible" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workStyleOptions.map(option => (
              <Label key={option.id} htmlFor={`work-${option.id}`} className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-primary/10 has-[:checked]:bg-primary/20 has-[:checked]:border-primary transition-colors">
                <RadioGroupItem value={option.id} id={`work-${option.id}`} />
                {option.label}
              </Label>
            ))}
          </RadioGroup>
           <RadioGroup defaultValue="async" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {communicationOptions.map(option => (
              <Label key={option.id} htmlFor={`comm-${option.id}`} className="flex items-center gap-4 border rounded-md p-4 cursor-pointer hover:bg-primary/10 has-[:checked]:bg-primary/20 has-[:checked]:border-primary transition-colors">
                <RadioGroupItem value={option.id} id={`comm-${option.id}`} />
                {option.label}
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>


      <div className="flex items-center justify-between mt-8">
        <Button variant="ghost" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={handleComplete}>Review Profile</Button>
      </div>
    </div>
  );
}
