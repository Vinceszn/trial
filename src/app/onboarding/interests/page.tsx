'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Laptop,
  Smartphone,
  Bot,
  BarChart,
  Palette,
  GitMerge,
  Shield,
  Link as LinkIcon,
  ArrowLeft,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const interests = [
  {
    id: 'web',
    icon: <Laptop className="h-8 w-8 text-primary" />,
    title: 'Web Development',
    description: 'Building websites and web applications',
  },
  {
    id: 'mobile',
    icon: <Smartphone className="h-8 w-8 text-primary" />,
    title: 'Mobile Development',
    description: 'Creating mobile apps for iOS and Android',
  },
  {
    id: 'ai-ml',
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI/ML',
    description: 'Machine learning and artificial intelligence',
  },
  {
    id: 'data-science',
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Data Science',
    description: 'Analyzing and interpreting complex data',
  },
  {
    id: 'design',
    icon: <Palette className="h-8 w-8 text-primary" />,
    title: 'Design',
    description: 'UI/UX and visual design',
  },
  {
    id: 'devops',
    icon: <GitMerge className="h-8 w-8 text-primary" />,
    title: 'DevOps',
    description: 'Development operations and infrastructure',
  },
  {
    id: 'cybersecurity',
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: 'Cybersecurity',
    description: 'Protecting systems and data',
  },
  {
    id: 'blockchain',
    icon: <LinkIcon className="h-8 w-8 text-primary" />,
    title: 'Blockchain',
    description: 'Decentralized technologies',
  },
];

const MIN_SELECTIONS = 3;
const MAX_SELECTIONS = 5;

export default function InterestsPage() {
  const router = useRouter();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else if (prev.length < MAX_SELECTIONS) {
        return [...prev, id];
      }
      return prev;
    });
  };

  const handleNext = () => {
    // In a real app, save this data
    console.log(selectedInterests);
    router.push('/dashboard');
  };
  
  const handleBack = () => {
    router.back();
  }

  const isSelectionValid = selectedInterests.length >= MIN_SELECTIONS;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-headline mb-2">What interests you?</h1>
        <p className="text-muted-foreground">
          Select at least {MIN_SELECTIONS} areas you&apos;re passionate about. This helps us find projects that excite you.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10">
        {interests.map((interest) => (
          <Card
            key={interest.id}
            onClick={() => toggleInterest(interest.id)}
            className={cn(
              'cursor-pointer transition-all bg-card/50 hover:bg-card/90',
              selectedInterests.includes(interest.id) && 'ring-2 ring-primary border-primary'
            )}
          >
            <CardContent className="p-6 flex flex-col items-start gap-4">
              {interest.icon}
              <div className='text-left'>
                <h3 className="font-semibold">{interest.title}</h3>
                <p className="text-sm text-muted-foreground">{interest.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8">
        <Button variant="ghost" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{selectedInterests.length}/{MAX_SELECTIONS} selected</span>
            <Button onClick={handleNext} disabled={!isSelectionValid}>
                Finish & Go to Dashboard
            </Button>
        </div>
      </div>
    </div>
  );
}
