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
import Link from 'next/link';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';
import {
  TrendingUp,
  Clock,
  FileText,
  Users,
  Briefcase,
  Star,
  CheckCircle,
  MessageSquare,
  UserPlus,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChartIcon, DataAnalyticsIcon, DefiIcon } from '@/components/icons';

const recommendedProjects = [
  {
    id: 'rec-1',
    name: 'AI-Powered Marketing Automation',
    description:
      'Develop an AI-driven system to automate marketing tasks and improve efficiency.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-project-ai-marketing'
    ),
  },
  {
    id: 'rec-2',
    name: 'Sustainable Energy Solutions',
    description:
      'Create innovative solutions for sustainable energy production and distribution.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-project-energy'
    ),
  },
  {
    id: 'rec-3',
    name: 'Personalized Education Platform',
    description:
      'Design a platform that adapts to individual learning styles and provides tailored content.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-project-education'
    ),
  },
];

const openCalls = [
  {
    id: 'call-1',
    role: 'Seeking UX/UI Designer for Mobile App',
    description:
      'Join our team to design an intuitive and engaging mobile app for our new product.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-opencall-ux'
    ),
  },
  {
    id: 'call-2',
    role: 'Looking for Frontend Developer',
    description:
      'We need a skilled frontend developer to help us build a responsive and interactive web application.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-opencall-frontend'
    ),
  },
];

const trendingSkills = [
  'AI/ML',
  'Blockchain',
  'Cloud Computing',
  'Cybersecurity',
  'Data Science',
  'UX/UI Design',
];

const recentActivity = [
  {
    id: 'act-1',
    icon: CheckCircle,
    text: 'You completed the Mobile App Redesign project',
    time: '2 hours ago',
  },
  {
    id: 'act-2',
    icon: UserPlus,
    text: 'Alex Morgan joined your team for the Ecommerce Platform project',
    time: '1 day ago',
  },
  {
    id: 'act-3',
    icon: Briefcase,
    text: 'You were assigned the Frontend Developer role for the SaaS Dashboard project',
    time: '3 days ago',
  },
];

const upcomingEvents = [
  {
    id: 'event-1',
    title: 'Design Thinking Workshop',
    time: 'Tomorrow, 10:00 AM',
    description: 'Learn how to apply design thinking principles to your project.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-event-design'
    ),
  },
  {
    id: 'event-2',
    title: 'Networking Mixer',
    time: 'Next Week, 2:00 PM',
    description:
      'Connect with fellow professionals and expand your network.',
    image: PlaceHolderImages.find(
      (img) => img.id === 'dashboard-event-networking'
    ),
  },
  {
    id: 'event-3',
    title: 'Fireside Chat with CEO',
    time: 'July 25th, 4:00 PM',
    description:
      'Join an exclusive session with our CEO to discuss future trends.',
    image: PlaceHolderImages.find((img) => img.id === 'dashboard-event-ceo'),
  },
];

const newMembers = [
  {
    name: 'Sophia',
    avatarUrl: 'https://picsum.photos/seed/sophia/40/40',
    joinDate: '2 days ago',
  },
  {
    name: 'Ethan',
    avatarUrl: 'https://picsum.photos/seed/ethan/40/40',
    joinDate: '3 days ago',
  },
  {
    name: 'Olivia',
    avatarUrl: 'https://picsum.photos/seed/olivia/40/40',
    joinDate: '4 days ago',
  },
  {
    name: 'Liam',
    avatarUrl: 'https://picsum.photos/seed/liam/40/40',
    joinDate: '5 days ago',
  },
];

const suggestedConnections = [
  {
    name: 'Isabella',
    avatarUrl: 'https://picsum.photos/seed/isabella/64/64',
    prompt: "What's your biggest challenge right now?",
  },
  {
    name: 'Jackson',
    avatarUrl: 'https://picsum.photos/seed/jackson/64/64',
    prompt: "What's your favorite collaboration tool?",
  },
  {
    name: 'Mia',
    avatarUrl: 'https://picsum.photos/seed/mia/64/64',
    prompt: "What's your go-to productivity hack?",
  },
];

const welcomeImage = PlaceHolderImages.find(
  (img) => img.id === 'dashboard-welcome'
);
const quickActionTeam = PlaceHolderImages.find(
  (img) => img.id === 'dashboard-quick-team'
);
const quickActionPortfolio = PlaceHolderImages.find(
  (img) => img.id === 'dashboard-quick-portfolio'
);

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-accent/50 to-background">
        <CardContent className="p-0">
          <div className="p-8 md:p-12">
            <h1 className="text-3xl md:text-4xl font-bold text-card-foreground">
              Welcome back, Guest!
            </h1>
          </div>
          {welcomeImage && (
            <Image
              src={welcomeImage.imageUrl}
              alt={welcomeImage.description}
              width={400}
              height={200}
              className="absolute -right-20 -top-10 opacity-30"
              data-ai-hint={welcomeImage.imageHint}
            />
          )}
        </CardContent>
      </Card>

      {/* Stats Section */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">0</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold flex items-center">
              0
              <span className="ml-2 w-3 h-3 rounded-full bg-primary animate-pulse"></span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Profile Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold">0%</span>
              <Progress value={0} className="w-full" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  {quickActionTeam && (
                    <div className="relative aspect-square w-full mb-2">
                       <Image
                        src={quickActionTeam.imageUrl}
                        alt={quickActionTeam.description}
                        fill
                        className="rounded-md object-cover"
                        data-ai-hint={quickActionTeam.imageHint}
                      />
                    </div>
                  )}
                  <CardTitle>Design Team</CardTitle>
                  <CardDescription>
                    Collaborate with your design team on current projects.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" className="w-full" asChild>
                    <Link href="/dashboard/teams">Go to Team</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                   {quickActionPortfolio && (
                    <div className="relative aspect-square w-full mb-2">
                       <Image
                        src={quickActionPortfolio.imageUrl}
                        alt={quickActionPortfolio.description}
                        fill
                        className="rounded-md object-cover"
                        data-ai-hint={quickActionPortfolio.imageHint}
                      />
                    </div>
                  )}
                  <CardTitle>Project Showcase</CardTitle>
                  <CardDescription>
                    View and manage your completed projects and contributions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="secondary" className="w-full" asChild>
                    <Link href="/dashboard/portfolio">View Portfolio</Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-primary border-dashed flex flex-col justify-center items-center text-center p-6">
                <CardHeader>
                  <CardTitle>Initiate Project</CardTitle>
                  <CardDescription>
                    Begin a new project with your team or individually.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" asChild>
                    <Link href="/dashboard/projects">Start Project</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Recommended Projects */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Recommended Projects</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recommendedProjects.map((project) => (
                <Card key={project.id} className="overflow-hidden">
                  {project.image && (
                    <div className="relative aspect-video w-full">
                      <Image
                        src={project.image.imageUrl}
                        alt={project.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={project.image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{project.name}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Open Calls for Collaboration */}
          <section>
            <h2 className="text-2xl font-bold mb-4">
              Open Calls for Collaboration
            </h2>
            <div className="space-y-6">
              {openCalls.map((call) => (
                <Card key={call.id}>
                  <CardContent className="p-4 flex items-start gap-6">
                    {call.image && (
                      <Image
                        src={call.image.imageUrl}
                        alt={call.image.description}
                        width={128}
                        height={128}
                        className="hidden sm:block rounded-md object-cover"
                        data-ai-hint={call.image.imageHint}
                      />
                    )}
                    <div className="flex-grow">
                      <Badge variant="secondary" className="mb-2">OPEN CALL</Badge>
                      <h3 className="font-semibold mb-2">{call.role}</h3>
                      <p className="text-muted-foreground mb-4">
                        {call.description}
                      </p>
                      <Button variant="secondary">Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Trending Skills & Hot Projects */}
          <section>
            <h2 className="text-2xl font-bold mb-4">
              Trending Skills & Hot Projects
            </h2>
            <Card>
              <CardContent className="p-6 grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold flex items-center gap-2 mb-4">
                    <TrendingUp className="text-secondary" /> Trending Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {trendingSkills.map((skill) => (
                      <Badge key={skill} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">HOT PROJECT: DeFi Platform</p>
                    <DefiIcon className="w-10 h-10 text-secondary" />
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-medium">
                      HOT PROJECT: Cloud Data Analytics
                    </p>
                    <DataAnalyticsIcon className="w-10 h-10 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Your Recent Activity */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Your Recent Activity</h2>
            <Card>
              <CardContent className="p-6 space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4">
                    <div className="bg-accent p-2 rounded-full">
                      <activity.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p>{activity.text}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          {/* Who's Active Now / New Members */}
          <Card>
            <CardHeader>
              <CardTitle>Who is Active Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex -space-x-2 overflow-hidden mb-6">
                {newMembers.map((member) => (
                  <Avatar
                    key={member.name}
                    className="inline-block h-10 w-10 ring-2 ring-card"
                  >
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <h4 className="font-semibold mb-4">New Members</h4>
              <div className="space-y-4">
                {newMembers.map((member) => (
                  <div key={member.name} className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={member.avatarUrl} alt={member.name} />
                      <AvatarFallback>
                        {member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {member.joinDate}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Suggested Connections */}
          <Card>
            <CardHeader>
              <CardTitle>Suggested Connections</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {suggestedConnections.map((user) => (
                <div
                  key={user.name}
                  className="flex items-center gap-4 p-4 rounded-lg bg-accent"
                >
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-grow">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted-foreground italic">
                      "{user.prompt}"
                    </p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MessageSquare className="w-5 h-5" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Events & Workshops */}
          <section>
            <h2 className="text-2xl font-bold mb-4">
              Upcoming Events & Workshops
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="overflow-hidden">
                  <CardContent className="p-4 flex gap-4">
                    {event.image && (
                       <Image
                        src={event.image.imageUrl}
                        alt={event.image.description}
                        width={80}
                        height={80}
                        className="rounded-md object-cover"
                        data-ai-hint={event.image.imageHint}
                      />
                    )}
                    <div className="flex-grow">
                      <p className="text-sm text-muted-foreground">
                        {event.time}
                      </p>
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
