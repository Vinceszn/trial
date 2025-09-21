import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Briefcase, Lightbulb, Users, UserCheck, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const user = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    avatar: "https://picsum.photos/seed/user-avatar/128/128",
    headline: "Full-Stack Developer | AI Enthusiast",
    skills: ["React", "Next.js", "AI", "Genkit", "Tailwind CSS", "TypeScript"],
    interests: ["SaaS products", "Data visualization"],
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {user.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">
          This is your command center for collaboration and growth.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <CardDescription>
              You're all set! Here are some next steps you can take to kickstart your journey.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
             <Link href="/dashboard/projects">
              <Card className="hover:bg-muted/50 transition-colors h-full">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Briefcase className="w-8 h-8 text-accent" />
                    <CardTitle className="text-lg">Discover a Project</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Find your next challenge and start building with a team.</p>
                </CardContent>
              </Card>
            </Link>
             <Link href="/dashboard/teams">
              <Card className="hover:bg-muted/50 transition-colors h-full">
                <CardHeader className="flex flex-row items-center gap-4">
                    <Users className="w-8 h-8 text-accent" />
                    <CardTitle className="text-lg">Form a Team</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Use our AI to assemble the perfect team for your project.</p>
                </CardContent>
              </Card>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>{user.name}</CardTitle>
              <CardDescription>{user.headline}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
                <h4 className="text-sm font-semibold mb-2">My Skills</h4>
                <div className="flex flex-wrap gap-2">
                    {user.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                </div>
            </div>
             <div>
                <h4 className="text-sm font-semibold mb-2">My Interests</h4>
                <div className="flex flex-wrap gap-2">
                    {user.interests.map((interest) => (
                        <Badge key={interest} variant="outline">{interest}</Badge>
                    ))}
                </div>
            </div>
             <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard/settings">
                    Edit Profile
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

       <Card>
        <CardHeader>
          <CardTitle>AI Skills Assessment</CardTitle>
          <CardDescription>
            Need to update your skills? Let our AI analyze your profile to suggest relevant roles and skills to learn next.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">You have already completed the initial assessment. You can reassess your skills at any time from your profile page or by using the form below.</p>
           <Button asChild className="mt-4">
              <Link href="/dashboard/settings#skills-assessment">
                Go to Skills Assessment
              </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
