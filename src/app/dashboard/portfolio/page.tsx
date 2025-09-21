import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

const completedProjects = [
    {
        id: "1",
        name: "E-commerce Analytics Dashboard",
        description: "Successfully built and deployed a real-time analytics dashboard, leading to a 20% increase in data-driven decisions.",
        tags: ["React", "Next.js", "Data Viz", "Vercel"],
        image: PlaceHolderImages.find((img) => img.id === 'project-card-1'),
        repoUrl: "#",
        liveUrl: "#",
    },
    {
        id: "2",
        name: "Full-Stack Task Management App",
        description: "Developed a task management app with user authentication and real-time collaboration features using Firebase.",
        tags: ["Full-stack", "Firebase", "Real-time", "Auth"],
        image: PlaceHolderImages.find((img) => img.id === 'project-card-3'),
        repoUrl: "#",
        liveUrl: "#",
    },
    {
        id: "3",
        name: "Community Forum Platform",
        description: "Designed and implemented a scalable community forum with moderation tools and rich user profiles.",
        tags: ["Community", "Backend", "UI/UX", "Scaling"],
        image: PlaceHolderImages.find((img) => img.id === 'project-card-2'),
        repoUrl: "#",
        liveUrl: "#",
    },
];


export default function PortfolioPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Portfolio</h1>
                <p className="text-muted-foreground">
                    A showcase of your projects, skills, and accomplishments.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {completedProjects.map((project) => (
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
                        <CardContent className="flex-grow space-y-4">
                            <p className="text-sm text-muted-foreground">
                                {project.description}
                            </p>
                             <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-2">
                             <Button asChild className="w-full"><a href={project.liveUrl} target="_blank">View Live</a></Button>
                             <Button asChild variant="secondary" className="w-full"><a href={project.repoUrl} target="_blank">View Code</a></Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
