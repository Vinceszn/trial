import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GalleryHorizontal } from "lucide-react";

export default function PortfolioPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Portfolio</h1>
                <p className="text-muted-foreground">
                    A showcase of your projects, skills, and accomplishments.
                </p>
            </div>
            <Card className="flex items-center justify-center h-96 border-dashed">
                <CardContent className="text-center text-muted-foreground">
                    <GalleryHorizontal className="mx-auto h-12 w-12 mb-4" />
                    <h2 className="text-xl font-semibold">Coming Soon</h2>
                    <p>Your auto-generated portfolio will be displayed here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
