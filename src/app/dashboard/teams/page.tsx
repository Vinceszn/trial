import { TeamWorkspace } from "@/components/dashboard/team-workspace";

export default function TeamsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Team Workspace</h1>
                <p className="text-muted-foreground">
                    Collaborate with your team, manage tasks, and track progress.
                </p>
            </div>
            <TeamWorkspace />
        </div>
    );
}
