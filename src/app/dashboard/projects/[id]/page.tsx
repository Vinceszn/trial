

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  Briefcase,
  GitMerge,
  MessageSquareWarning,
  ShieldCheck,
  Flag,
  FileText,
  CheckCircle,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { JoinTeamDialog } from '@/components/dashboard/join-team-dialog';

const projectDetails = {
  id: '1',
  name: 'E-commerce Analytics Dashboard',
  description:
    'A real-time analytics dashboard designed to provide e-commerce businesses with actionable insights. The platform tracks key metrics like sales, user engagement, and conversion rates, helping stakeholders make data-driven decisions to optimize performance and drive growth.',
  image: PlaceHolderImages.find((img) => img.id === 'project-detail-banner'),
  tags: ['React', 'Next.js', 'Data Viz', 'Vercel', 'PostgreSQL', 'AI'],
  progress: 75,
};

const userSkills = ['React', 'Next.js', 'TypeScript', 'Node.js'];


const teamMembers = [
  {
    id: 'user-1',
    name: 'Alex Morgan',
    role: 'Frontend Lead',
    avatarUrl: 'https://picsum.photos/seed/alex/40/40',
  },
  {
    id: 'user-2',
    name: 'Jordan Lee',
    role: 'Backend Developer',
    avatarUrl: 'https://picsum.photos/seed/jordan/40/40',
  },
  {
    id: 'user-3',
    name: 'Casey Smith',
    role: 'UI/UX Designer',
    avatarUrl: 'https://picsum.photos/seed/casey/40/40',
  },
  {
    id: 'user-4',
    name: 'Taylor Green',
    role: 'Database Admin',
    avatarUrl: 'https://picsum.photos/seed/taylor/40/40',
  },
    {
    id: 'user-5',
    name: 'Guest',
    role: 'Product Manager',
    avatarUrl: 'https://picsum.photos/seed/user-avatar/40/40',
  },
];

const milestones = [
    { id: 'm-1', text: 'Project Kick-off and Requirement Gathering', completed: true },
    { id: 'm-2', text: 'UI/UX Design and Prototyping', completed: true },
    { id: 'm-3', text: 'Frontend Development and Component Integration', completed: true },
    { id: 'm-4', text: 'Backend API and Database Setup', completed: false },
    { id: 'm-5', text: 'Deployment and User Acceptance Testing', completed: false },
]

export default function ProjectDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="space-y-8">
      {/* Project Header */}
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full">
          {projectDetails.image && (
            <Image
              src={projectDetails.image.imageUrl}
              alt={projectDetails.image.description}
              fill
              className="object-cover"
              data-ai-hint={projectDetails.image.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        <CardHeader className="relative -mt-16 z-10 p-6 text-primary-foreground">
          <CardTitle className="text-3xl font-bold">
            {projectDetails.name}
          </CardTitle>
          <div className="flex flex-wrap gap-2 pt-2">
            {projectDetails.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className='text-xs'>
                {tag}
              </Badge>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><FileText /> Project Brief</h3>
            <p className="text-muted-foreground">{projectDetails.description}</p>
          </div>
           <div>
            <h3 className="font-semibold text-lg mb-2">Progress</h3>
             <div className="flex items-center gap-4">
                <Progress value={projectDetails.progress} className="w-full h-3" />
                <span className="text-lg font-bold">{projectDetails.progress}%</span>
            </div>
           </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Project Milestones</CardTitle>
              <CardDescription>Key deliverables and deadlines for this project.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className='space-y-4'>
                {milestones.map(milestone => (
                    <li key={milestone.id} className='flex items-center gap-4'>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${milestone.completed ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                           <CheckCircle className='w-5 h-5'/>
                        </div>
                        <p className={`flex-grow ${milestone.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                            {milestone.text}
                        </p>
                    </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          {/* AI Moderation */}
          <Card>
            <CardHeader>
              <CardTitle>AI Moderation & Health</CardTitle>
              <CardDescription>
                Tools to ensure a healthy and productive team environment.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 items-start whitespace-normal text-left">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <span className="font-semibold">Team Health Check</span>
                <span className="text-xs text-muted-foreground">Analyze team dynamics and collaboration patterns.</span>
              </Button>
               <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 items-start whitespace-normal text-left">
                <MessageSquareWarning className="w-6 h-6 text-primary" />
                <span className="font-semibold">Detect Misalignment</span>
                 <span className="text-xs text-muted-foreground">Identify potential conflicts or communication issues.</span>
              </Button>
               <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 items-start whitespace-normal text-left">
                <Flag className="w-6 h-6 text-primary" />
                <span className="font-semibold">Flag for Review</span>
                 <span className="text-xs text-muted-foreground">Request a review for inappropriate behavior.</span>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Team Overview */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Team Overview</CardTitle>
              <CardDescription>{teamMembers.length} members</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {teamMembers.map((member) => (
                <div key={member.id} className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>
                      {member.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{member.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
              <JoinTeamDialog projectSkills={projectDetails.tags} userSkills={userSkills} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
