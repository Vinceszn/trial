import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

const upcomingEvents = [
  {
    id: 'evt-1',
    title: 'Building a Collaborative Culture',
    description:
      'Learn how to foster a collaborative environment within your team, enhancing communication and productivity.',
    attendees: '100+ attendees',
    image: PlaceHolderImages.find((img) => img.id === 'explore-event-1'),
  },
  {
    id: 'evt-2',
    title: 'Mastering Remote Team Dynamics',
    description:
      'Explore essential tools and techniques for managing remote teams effectively, ensuring seamless workflow.',
    attendees: '50+ attendees',
    image: PlaceHolderImages.find((img) => img.id === 'explore-event-2'),
  },
];

export default function ExplorePage() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter font-headline">
          Explore Tandem
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover events, workshops, and connect with our growing community of
          professionals
        </p>
      </div>
      <Tabs defaultValue="events" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="workshops">Workshops</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>
        <TabsContent value="events" className="mt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Upcoming Events</h2>
            <Link
              href="#"
              className="text-sm font-medium text-primary hover:underline"
            >
              View All Events
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className="bg-card/50 hover:bg-card/90 transition-colors overflow-hidden"
              >
                <div className="relative aspect-video w-full bg-muted">
                  {/* Placeholder for an image */}
                </div>
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {event.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <span className="text-sm text-muted-foreground">{event.attendees}</span>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
         <TabsContent value="workshops" className="mt-10 text-center">
            <p className="text-muted-foreground">Workshop content coming soon.</p>
         </TabsContent>
         <TabsContent value="community" className="mt-10 text-center">
            <p className="text-muted-foreground">Community content coming soon.</p>
         </TabsContent>
      </Tabs>
    </div>
  );
}
