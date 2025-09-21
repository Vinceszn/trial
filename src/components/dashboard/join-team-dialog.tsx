
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import Link from 'next/link';

interface JoinTeamDialogProps {
  userSkills: string[];
  projectSkills: string[];
}

export function JoinTeamDialog({
  userSkills,
  projectSkills,
}: JoinTeamDialogProps) {
  const { matchedSkills, missingSkills } = useMemo(() => {
    const matched = userSkills.filter((skill) =>
      projectSkills.includes(skill)
    );
    const missing = projectSkills.filter(
      (skill) => !userSkills.includes(skill)
    );
    return { matchedSkills: matched, missingSkills: missing };
  }, [userSkills, projectSkills]);

  const isEligible = matchedSkills.length > 0;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full mt-4">Join Team</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Join Project: E-commerce Analytics Dashboard</DialogTitle>
          <DialogDescription>
            Let&apos;s check if your skills are a good match for this project.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Your Skills</h4>
            <div className="flex flex-wrap gap-2">
              {userSkills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">Required Project Skills</h4>
            <div className="flex flex-wrap gap-2">
              {projectSkills.map((skill) => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-lg border p-4">
            <h4 className="font-semibold text-sm">Skill Match Analysis</h4>
            {matchedSkills.length > 0 && (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <p className="font-medium">Matched Skills</p>
                  <p className="text-xs text-muted-foreground">
                    You have the following required skills.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {matchedSkills.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
             {missingSkills.length > 0 && (
              <div className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <p className="font-medium">Missing Skills</p>
                  <p className="text-xs text-muted-foreground">
                    You may need to learn or partner with someone for these skills.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {missingSkills.map((skill) => (
                      <Badge key={skill} variant="destructive">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <DialogFooter>
          {isEligible ? (
            <Button type="button">
              Request to Join
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
             <Button type="button" asChild>
                <Link href="/dashboard/explore">
                 Explore Other Projects
                </Link>
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
