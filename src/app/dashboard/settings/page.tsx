import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your account settings, preferences, and integrations.
                </p>
            </div>
            <Card className="flex items-center justify-center h-96 border-dashed">
                <CardContent className="text-center text-muted-foreground">
                    <Settings className="mx-auto h-12 w-12 mb-4" />
                    <h2 className="text-xl font-semibold">Coming Soon</h2>
                    <p>User settings and profile management will be available here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
