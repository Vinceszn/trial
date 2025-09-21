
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
import { Progress } from '@/components/ui/progress';
import {
  CheckCircle,
  Clock,
  FileText,
  Rocket,
  Edit,
  Plus,
} from 'lucide-react';
import { ContentCreationIcon, RocketIcon } from '../icons';

const teamMembers = [
  {
    id: 'user-1',
    name: 'Alex Morgan',
    avatarUrl: 'https://picsum.photos/seed/alex/40/40',
  },
  {
    id: 'user-2',
    name: 'Jordan Lee',
    avatarUrl: 'https://picsum.photos/seed/jordan/40/40',
  },
  {
    id: 'user-3',
    name: 'Casey Smith',
    avatarUrl: 'https://picsum.photos/seed/casey/40/40',
  },
  {
    id: 'user-4',
    name: 'Taylor Green',
    avatarUrl: 'https://picsum.photos/seed/taylor/40/40',
  },
];

const documents = [
  {
    name: 'Campaign Brief',
    lastModified: '2 days ago',
    status: 'Approved',
  },
  {
    name: 'Content Calendar',
    lastModified: '1 week ago',
    status: 'In Review',
  },
  {
    name: 'Performance Report',
    lastModified: 'Not Started',
    status: 'Not Started',
  },
];

const timeline = [
  {
    id: 'tl-1',
    title: 'Project Kickoff',
    status: 'Completed',
    icon: <CheckCircle className="h-6 w-6 text-green-500" />,
  },
  {
    id: 'tl-2',
    title: 'Content Creation',
    status: 'In Progress',
    icon: <ContentCreationIcon className="h-6 w-6 text-pink-500" />,
  },
  {
    id: 'tl-3',
    title: 'Review & Feedback',
    status: 'Upcoming',
    icon: <Clock className="h-6 w-6 text-muted-foreground" />,
  },
  {
    id: 'tl-4',
    title: 'Campaign Launch',
    status: 'Upcoming',
    icon: <RocketIcon className="h-6 w-6 text-muted-foreground" />,
  },
  {
    id: 'tl-5',
    title: 'Post-Launch Analysis',
    status: 'Upcoming',
    icon: <FileText className="h-6 w-6 text-muted-foreground" />,
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Approved':
      return <Badge variant="default" className='bg-green-500/20 text-green-400 border-green-500/30'>Approved</Badge>;
    case 'In Review':
      return <Badge variant="default" className='bg-pink-500/20 text-pink-400 border-pink-500/30'>In Review</Badge>;
    default:
      return <Badge variant="outline">Not Started</Badge>;
  }
};

export function TeamOverview() {
  return (
    <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold">Project: Marketing Campaign</h1>
                <p className="text-muted-foreground">Team: Marketing Team</p>
            </div>
            <div className='flex items-center gap-2'>
                <Button variant="outline"><Edit /> Edit Project</Button>
                <Button><Plus /> Add Task</Button>
            </div>
        </div>
      <Card className="bg-card/50">
        <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
                <p className="font-medium">Project Completion</p>
                <p className="font-bold text-xl">75%</p>
            </div>
            <Progress value={75} className="h-3" />
            <p className='text-sm text-muted-foreground mt-2'>Estimated Completion: 2 weeks</p>
        </CardContent>
      </Card>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold mb-4">Timeline</h2>
          <div className="relative">
            <div className="absolute left-3 top-0 h-full w-0.5 bg-border" />
            <div className="space-y-8">
              {timeline.map((item) => (
                <div key={item.id} className="flex items-start gap-4 pl-10 relative">
                    <div className="absolute left-0 top-0.5 w-6 h-6 bg-background flex items-center justify-center rounded-full">
                        {item.icon}
                    </div>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p
                      className={`text-sm ${
                        item.status === 'Completed'
                          ? 'text-green-500'
                          : item.status === 'In Progress'
                          ? 'text-pink-500'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {item.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Team Members</h2>
            <div className="flex items-center">
              <div className="flex -space-x-3 overflow-hidden">
                {teamMembers.map((member) => (
                  <Avatar
                    key={member.id}
                    className="inline-block h-10 w-10 ring-2 ring-background"
                  >
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground ring-2 ring-background -ml-3 z-10">
                    +2
                </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Project Documents</h2>
            <Card className="bg-card/50">
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                    <div className='grid grid-cols-3 gap-4 p-4 font-semibold text-muted-foreground text-sm'>
                        <div>DOCUMENT NAME</div>
                        <div>LAST MODIFIED</div>
                        <div>STATUS</div>
                    </div>
                  {documents.map((doc, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 p-4 items-center">
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-muted-foreground text-sm">
                        {doc.lastModified}
                      </p>
                      <div>{getStatusBadge(doc.status)}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
