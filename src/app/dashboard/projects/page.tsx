import { ProjectDiscoveryTabs } from "@/components/dashboard/project-discovery-tabs";

export default function ProjectsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                <p className="text-muted-foreground">
                    Find your next challenge or create a new project from scratch.
                </p>
            </div>
            <ProjectDiscoveryTabs />
        </div>
    );
}
