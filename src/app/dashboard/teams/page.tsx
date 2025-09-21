import { TeamManagementTabs } from "@/components/dashboard/team-management-tabs";

export default function TeamsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
                <p className="text-muted-foreground">
                    Use AI to form balanced teams and assign clear roles and responsibilities.
                </p>
            </div>
            <TeamManagementTabs />
        </div>
    );
}
