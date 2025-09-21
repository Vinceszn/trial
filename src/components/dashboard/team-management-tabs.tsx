'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  aiTeamFormation,
  AiTeamFormationOutput,
  aiRoleAssignment,
  AIRoleAssignmentOutput,
} from '@/ai/flows';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Loader2, User, Users, MapPin } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

// Schemas for forms
const teamFormationSchema = z.object({
  userSkills: z.string().min(1, 'Required'),
  timezone: z.string().min(1, 'Required'),
  projectDescription: z.string().min(20, 'Provide more detail.'),
  numberOfTeamMembers: z.coerce.number().min(5).max(7),
});
type TeamFormationValues = z.infer<typeof teamFormationSchema>;

const roleAssignmentSchema = z.object({
  projectGoals: z.string().min(20, 'Provide more detail.'),
  teamMemberSkills: z.string().min(10, 'Provide team skills.'),
  desiredRoles: z.string().min(3, 'Required'),
});
type RoleAssignmentValues = z.infer<typeof roleAssignmentSchema>;

export function TeamManagementTabs() {
  const [teamResult, setTeamResult] = useState<AiTeamFormationOutput | null>(
    null
  );
  const [roleResult, setRoleResult] = useState<AIRoleAssignmentOutput | null>(
    null
  );
  const [isTeamLoading, setIsTeamLoading] = useState(false);
  const [isRoleLoading, setIsRoleLoading] = useState(false);
  const { toast } = useToast();

  const teamForm = useForm<TeamFormationValues>({
    resolver: zodResolver(teamFormationSchema),
    defaultValues: {
      userSkills: '',
      timezone: 'UTC-0',
      projectDescription: '',
      numberOfTeamMembers: 5,
    },
  });

  const roleForm = useForm<RoleAssignmentValues>({
    resolver: zodResolver(roleAssignmentSchema),
    defaultValues: {
      projectGoals: '',
      teamMemberSkills:
        'member-1: React, TypeScript; member-2: Node.js, SQL; member-3: Figma, UI/UX',
      desiredRoles: '',
    },
  });

  const onTeamSubmit = async (data: TeamFormationValues) => {
    setIsTeamLoading(true);
    setTeamResult(null);
    try {
      const result = await aiTeamFormation({
        ...data,
        userSkills: data.userSkills.split(',').map((s) => s.trim()),
      });
      setTeamResult(result);
    } catch (error) {
      toast({
        title: 'Team Formation Error',
        description: 'Failed to generate a team. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsTeamLoading(false);
    }
  };

  const onRoleSubmit = async (data: RoleAssignmentValues) => {
    setIsRoleLoading(true);
    setRoleResult(null);
    try {
      const teamMemberSkills = data.teamMemberSkills
        .split(';')
        .map((memberStr) => {
          const [memberId, skillsStr] = memberStr.split(':');
          return {
            memberId: memberId.trim(),
            skills: skillsStr.split(',').map((s) => s.trim()),
          };
        });

      const result = await aiRoleAssignment({
        projectGoals: data.projectGoals,
        desiredRoles: data.desiredRoles.split(',').map((r) => r.trim()),
        teamMemberSkills,
      });
      setRoleResult(result);
    } catch (error) {
      toast({
        title: 'Role Assignment Error',
        description: 'Failed to assign roles. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsRoleLoading(false);
    }
  };

  return (
    <Tabs defaultValue="team-formation">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="team-formation">AI Team Formation</TabsTrigger>
        <TabsTrigger value="role-assignment">AI Role Assignment</TabsTrigger>
      </TabsList>
      <TabsContent value="team-formation" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>AI Team Formation</CardTitle>
            <CardDescription>
              Describe your project and needs, and let AI build a balanced team
              for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-8">
            <Form {...teamForm}>
              <form
                onSubmit={teamForm.handleSubmit(onTeamSubmit)}
                className="space-y-4"
              >
                {/* Form fields... */}
                <FormField
                  control={teamForm.control}
                  name="projectDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., A web app for tracking fitness goals..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={teamForm.control}
                  name="userSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Skills (comma-separated)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., JavaScript, Product Management"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={teamForm.control}
                  name="timezone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Timezone</FormLabel>
                      <Input placeholder="e.g., UTC-5" {...field} />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={teamForm.control}
                  name="numberOfTeamMembers"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Team Size</FormLabel>
                      <Select
                        onValueChange={(val) => field.onChange(Number(val))}
                        defaultValue={String(field.value)}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select team size" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="5">5 members</SelectItem>
                          <SelectItem value="6">6 members</SelectItem>
                          <SelectItem value="7">7 members</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isTeamLoading}>
                  {isTeamLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Generate Team
                </Button>
              </form>
            </Form>
            <div className="rounded-lg border bg-card p-4 space-y-4 h-full">
              <h3 className="text-lg font-semibold">Generated Team</h3>
              {isTeamLoading && <p>Generating team...</p>}
              {!isTeamLoading && !teamResult && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                  <Users className="h-12 w-12 mb-4" />
                  <p>Your AI-generated team will appear here.</p>
                </div>
              )}
              {teamResult && (
                <ScrollArea className="h-[400px]">
                  <div className="space-y-4 pr-4">
                    {teamResult.teamMembers.map((member, i) => (
                      <Card key={i}>
                        <CardHeader className="p-4">
                          <CardTitle className="text-base flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            Team Member {i + 1}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            {member.timezone}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {member.skills.map((skill) => (
                              <Badge key={skill} variant="secondary">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="role-assignment" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>AI Role Assignment</CardTitle>
            <CardDescription>
              Define project goals and team skills to get AI-suggested roles
              and responsibilities.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-8">
            <Form {...roleForm}>
              <form
                onSubmit={roleForm.handleSubmit(onRoleSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={roleForm.control}
                  name="projectGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project Goals</FormLabel>
                      <Textarea
                        placeholder="e.g., Launch an MVP by Q3, achieve 1000 signups..."
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={roleForm.control}
                  name="teamMemberSkills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Team Members & Skills</FormLabel>
                      <Textarea
                        placeholder="Format: member-id: skill1, skill2; member-id: skill3..."
                        className="min-h-[120px] font-mono text-xs"
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={roleForm.control}
                  name="desiredRoles"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Desired Roles (comma-separated)</FormLabel>
                      <Input
                        placeholder="e.g., Frontend Lead, Backend Dev, UI/UX Designer"
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isRoleLoading}>
                  {isRoleLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Assign Roles
                </Button>
              </form>
            </Form>
            <div className="rounded-lg border bg-card p-4 space-y-4 h-full">
              <h3 className="text-lg font-semibold">Role Assignments</h3>
              {isRoleLoading && <p>Assigning roles...</p>}
              {!isRoleLoading && !roleResult && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                  <Users className="h-12 w-12 mb-4" />
                  <p>Role assignments will appear here.</p>
                </div>
              )}
              {roleResult && (
                 <ScrollArea className="h-[400px]">
                  <div className="space-y-4 pr-4">
                  {roleResult.map((role, i) => (
                    <Card key={i}>
                      <CardHeader className="p-4">
                        <CardTitle className="text-base">{role.role}</CardTitle>
                        <CardDescription>
                          Assigned to: <Badge>{role.memberId}</Badge>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-sm font-medium mb-2">Responsibilities:</p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                          {role.responsibilities.map((resp, j) => (
                            <li key={j}>{resp}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                  </div>
                </ScrollArea>
              )}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

// Helper to use flows from client components
const useAiFlows = () => {
    return { aiTeamFormation, aiRoleAssignment };
};

// Add this to your AI flows index to export them correctly for client use
// src/ai/flows/index.ts
// export * from './ai-team-formation';
// export * from './ai-role-assignment';
// ...etc
declare module '@/ai/flows' {
    export { aiTeamFormation, AiTeamFormationOutput } from '@/ai/flows/ai-team-formation';
    export { aiRoleAssignment, AIRoleAssignmentOutput } from '@/ai/flows/ai-role-assignment';
}
