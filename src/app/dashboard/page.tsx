import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SkillsAssessmentForm } from "@/components/dashboard/skills-assessment-form";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's where your journey begins.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>AI Skills Assessment</CardTitle>
          <CardDescription>
            Let our AI analyze your profile to suggest relevant roles, suitable projects, and skills to learn next.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SkillsAssessmentForm />
        </CardContent>
      </Card>
    </div>
  );
}
