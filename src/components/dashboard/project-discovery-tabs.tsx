'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  aiCuratedProjectDiscovery,
  AICuratedProjectDiscoveryOutput,
} from '@/ai/flows/ai-curated-project-discovery';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

const aiFormSchema = z.object({
  userSkills: z.string().min(3, 'Please list at least one skill.'),
  userInterests: z.string().min(3, 'Please describe your interests.'),
});
type AiFormValues = z.infer<typeof aiFormSchema>;

const placeholderProjects = [
  {
    id: '1',
    name: 'E-commerce Analytics Dashboard',
    description:
      'Build a real-time analytics dashboard for an e-commerce platform using Next.js and a database of your choice.',
    tags: ['React', 'Next.js', 'Data Viz'],
    image: PlaceHolderImages.find((img) => img.id === 'project-card-1'),
  },
  {
    id: '2',
    name: 'Task Management App',
    description:
      'A full-stack task management application with user authentication and real-time updates.',
    tags: ['Full-stack', 'Authentication', 'Real-time'],
    image: PlaceHolderImages.find((img) => img.id === 'project-card-3'),
  },
  {
    id: '3',
    name: 'Community Forum Platform',
    description:
      'Develop a forum where users can post topics, comment, and vote on discussions. Features user profiles and moderation tools.',
    tags: ['Community', 'Backend', 'UI/UX'],
    image: PlaceHolderImages.find((img) => img.id === 'project-card-2'),
  },
];

export function ProjectDiscoveryTabs() {
  const [aiProjects, setAiProjects] =
    useState<AICuratedProjectDiscoveryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AiFormValues>({
    resolver: zodResolver(aiFormSchema),
    defaultValues: { userSkills: '', userInterests: '' },
  });

  const onAiSubmit: SubmitHandler<AiFormValues> = async (data) => {
    setIsLoading(true);
    setAiProjects(null);
    try {
      const result = await aiCuratedProjectDiscovery({
        userSkills: data.userSkills.split(',').map((s) => s.trim()),
        userInterests: data.userInterests,
        numberOfProjects: 3,
      });
      setAiProjects(result);
    } catch (error) {
      console.error('Error discovering projects:', error);
      toast({
        title: 'Error',
        description:
          'There was an issue with the AI project discovery. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Tabs defaultValue="browse">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="browse">Browse Projects</TabsTrigger>
        <TabsTrigger value="ai-curated">AI Curated</TabsTrigger>
      </TabsList>
      <TabsContent value="browse" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Find Your Next Project</CardTitle>
            <CardDescription>
              Search our library of projects or create your own.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <Input placeholder="Search projects..." className="flex-grow" />
              <Button>Search</Button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {placeholderProjects.map((project) => (
                <Card key={project.id} className="flex flex-col">
                  {project.image && (
                    <div className="relative aspect-video w-full">
                      <Image
                        src={project.image.imageUrl}
                        alt={project.image.description}
                        fill
                        className="rounded-t-lg object-cover"
                        data-ai-hint={project.image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{project.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Button asChild className="w-full">
                      <Link href={`/dashboard/projects/${project.id}`}>
                        View Project
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="ai-curated" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>AI-Curated Project Discovery</CardTitle>
            <CardDescription>
              Tell us about your skills and interests, and our AI will suggest
              the perfect projects for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onAiSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="userSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Skills (comma-separated)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., React, Node.js, Python"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="userInterests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Interests</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Building SaaS products, data visualization, open source"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isLoading ? 'Discovering...' : 'Discover Projects'}
                </Button>
              </form>
            </Form>

            {aiProjects && (
              <div className="mt-8 space-y-6">
                 <h3 className="text-xl font-semibold">AI Suggestions</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {aiProjects.projects.map((project, index) => (
                    <Card key={index} className="flex flex-col">
                      <CardHeader>
                        <CardTitle>{project.projectName}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground">
                          {project.projectDescription}
                        </p>
                      </CardContent>
                      <CardFooter className="flex flex-col items-start gap-4">
                         <div className="flex flex-wrap gap-2">
                          {project.requiredSkills.map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <Button className="w-full" variant="secondary">Join Project</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
