'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { assessSkills, AssessSkillsOutput } from '@/ai/flows/ai-skills-assessment';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Loader2, Lightbulb, Briefcase, UserCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  userProfile: z.string().min(50, 'Please provide a more detailed profile (at least 50 characters).'),
});

type FormValues = z.infer<typeof formSchema>;

export default function SkillsPage() {
  const [assessmentResult, setAssessmentResult] = useState<AssessSkillsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userProfile: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAssessmentResult(null);
    try {
      const result = await assessSkills({ userProfile: data.userProfile });
      setAssessmentResult(result);
    } catch (error) {
      console.error('Error assessing skills:', error);
      toast({
        title: 'Error',
        description: 'There was an issue with the AI assessment. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinish = () => {
    // In a real app, you would save the assessment results.
    router.push('/dashboard');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Skills Assessment</CardTitle>
        <CardDescription>
          Now, let's figure out your strengths. Describe your technical skills, experience, and interests below. The more detail, the better!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!assessmentResult ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="userProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Skills & Experience</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I have 2 years of experience with React and TypeScript. I've built a full-stack e-commerce site with Next.js and Firebase. I'm also familiar with Python and data analysis libraries like Pandas. I'm interested in building AI-powered applications.'"
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Assessing...' : 'Assess My Skills'}
              </Button>
            </form>
          </Form>
        ) : (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-center">Assessment Complete!</h3>
            <div className="grid gap-6 sm:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <UserCheck className="w-8 h-8 text-accent" />
                  <CardTitle className="text-base">Relevant Roles</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {assessmentResult.relevantRoles.map((role) => (
                    <Badge key={role} variant="secondary">{role}</Badge>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <Briefcase className="w-8 h-8 text-accent" />
                  <CardTitle className="text-base">Suitable Projects</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {assessmentResult.suitableProjects.map((project) => (
                    <Badge key={project} variant="secondary">{project}</Badge>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <Lightbulb className="w-8 h-8 text-accent" />
                  <CardTitle className="text-base">Skills to Learn</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {assessmentResult.skillRecommendations.map((skill) => (
                    <Badge key={skill} variant="outline">{skill}</Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </CardContent>
      {assessmentResult && (
        <CardFooter className="flex justify-end">
            <Button onClick={handleFinish}>Finish Onboarding & Go to Dashboard</Button>
        </CardFooter>
      )}
    </Card>
  );
}
