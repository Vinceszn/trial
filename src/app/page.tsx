import Link from 'next/link';
import Image from 'next/image';
import {
  BrainCircuit,
  Users,
  Briefcase,
  Star,
  Award,
  ListChecks,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <BrainCircuit className="w-8 h-8 text-primary" />,
    title: 'AI Skills Assessment',
    description:
      'Evaluate your skills and get mapped to appropriate roles and projects.',
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: 'AI Team Formation',
    description:
      'Get matched into balanced teams of 5-7 members based on your skills and timezone.',
  },
  {
    icon: <ListChecks className="w-8 h-8 text-primary" />,
    title: 'AI Role Assignment',
    description:
      'Receive clear, AI-suggested responsibilities for each team member to ensure alignment.',
  },
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: 'AI Project Curation',
    description:
      'Discover projects and challenges curated by AI to match your skill level and interests.',
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: 'Automated Portfolios',
    description:
      'Automatically generate a professional portfolio to showcase your completed projects and skills.',
  },
  {
    icon: <Star className="w-8 h-8 text-primary" />,
    title: 'Peer Feedback',
    description:
      'Give and receive constructive feedback to grow and improve with your peers.',
  },
];

const heroImage = PlaceHolderImages.find(
  (img) => img.id === 'hero-collaboration'
);

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <Button asChild>
          <Link href="/onboarding">Get Started</Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter font-headline">
                Build, Collaborate, and Grow with AI-Powered Teams
              </h1>
              <p className="text-lg text-muted-foreground">
                TandemAI is a collaborative platform where AI helps you form
                teams, work on real-world projects, and build a standout
                portfolio.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/onboarding">Join Now</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full max-w-xl mx-auto">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="rounded-lg object-cover shadow-xl"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">
                A Smarter Way to Collaborate
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                From skill assessment to project completion, our AI-driven
                features streamline every step of your collaborative journey.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="p-6 rounded-lg">
                  <div className="flex items-start gap-4">
                    {feature.icon}
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Ready to Build Your Future?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Stop learning in isolation. Join a team, build something amazing,
              and accelerate your career with TandemAI.
            </p>
            <Button size="lg" className="mt-8" asChild>
              <Link href="/onboarding">Start Your First Project</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-card py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-muted-foreground">
          <Logo />
          <p>&copy; {new Date().getFullYear()} TandemAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
