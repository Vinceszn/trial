'use client';

import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const summaryData = {
  skills: ['React', 'Node.js', 'UI/UX Design'],
  interests: ['Web Development', 'Mobile Development', 'Design'],
  availability: {
    commitment: '10-20 hours per week',
    workStyle: 'Flexible schedule, Async communication',
  },
  schedule: [
    'Mon, Wed, Fri: Morning',
    'Tue, Thu: Evening',
    'Sat: Morning, Afternoon',
  ],
};

const SummaryCard = ({
  title,
  editHref,
  children,
}: {
  title: string;
  editHref: string;
  children: React.ReactNode;
}) => (
  <Card className="bg-card/80">
    <CardHeader className="flex-row items-center justify-between pb-2">
      <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      <Button variant="ghost" size="sm" asChild>
        <Link href={editHref}>Edit</Link>
      </Button>
    </CardHeader>
    <CardContent>{children}</CardContent>
  </Card>
);

export default function ReviewPage() {
  const router = useRouter();
  const handleBack = () => router.back();
  const handleComplete = () => router.push('/dashboard');

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-headline mb-2">
          Review Your Profile
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a summary of your preferences. Make any changes before
          continuing.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <SummaryCard title="Skills" editHref="/onboarding/skills">
          <div className="flex flex-wrap gap-2">
            {summaryData.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </SummaryCard>

        <SummaryCard title="Interests" editHref="/onboarding/interests">
          <div className="flex flex-wrap gap-2">
            {summaryData.interests.map((interest) => (
              <Badge key={interest} variant="secondary">
                {interest}
              </Badge>
            ))}
          </div>
        </SummaryCard>

        <SummaryCard title="Availability" editHref="/onboarding/availability">
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <span className="font-semibold text-foreground">
                Time commitment:{' '}
              </span>
              {summaryData.availability.commitment}
            </p>
            <p>
              <span className="font-semibold text-foreground">
                Work style:{' '}
              </span>
              {summaryData.availability.workStyle}
            </p>
          </div>
        </SummaryCard>

        <Card className="bg-card/80">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">
              Schedule Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {summaryData.schedule.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-primary/10 border-primary/30">
        <CardContent className="p-6 flex items-center gap-4">
          <CheckCircle2 className="h-8 w-8 text-primary" />
          <div>
            <h3 className="font-semibold">Ready to Collaborate!</h3>
            <p className="text-sm text-muted-foreground">
              Your profile is set up and you&apos;re ready to start finding
              projects that match your skills and interests.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between mt-8">
        <Button variant="ghost" onClick={handleBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={handleComplete}>Complete Profile</Button>
      </div>
    </div>
  );
}
