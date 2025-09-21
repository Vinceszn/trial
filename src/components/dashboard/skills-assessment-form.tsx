'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  assessSkills,
  AssessSkillsOutput,
} from '@/ai/flows/ai-skills-assessment';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Briefcase, UserCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  userProfile: z
    .string()
    .min(50, 'Please provide a more detailed profile (at least 50 characters).'),
});

type FormValues = z.infer<typeof formSchema>;

export function SkillsAssessmentForm() {
  const [assessmentResult, setAssessmentResult] =
    useState<AssessSkillsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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
        description:
          'There was an issue with the AI assessment. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="userProfile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Profile</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your skills, experience (e.g., projects you've built, languages you know), and interests. The more detail, the better the AI's assessment!"
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Assessing...' : 'Assess My Skills'}
          </Button>
        </form>
      </Form>

      {isLoading && (
        <div className="space-y-4">
          <div className="w-full h-8 bg-muted animate-pulse rounded-md"></div>
          <div className="w-3/4 h-8 bg-muted animate-pulse rounded-md"></div>
          <div className="w-1/2 h-8 bg-muted animate-pulse rounded-md"></div>
        </div>
      )}

      {assessmentResult && (
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <UserCheck className="w-8 h-8 text-accent" />
              <CardTitle>Relevant Roles</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {assessmentResult.relevantRoles.map((role) => (
                <Badge key={role} variant="secondary">
                  {role}
                </Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Briefcase className="w-8 h-8 text-accent" />
              <CardTitle>Suitable Projects</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {assessmentResult.suitableProjects.map((project) => (
                <Badge key={project} variant="secondary">
                  {project}
                </Badge>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Lightbulb className="w-8 h-8 text-accent" />
              <CardTitle>Skills to Learn</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {assessmentResult.skillRecommendations.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
