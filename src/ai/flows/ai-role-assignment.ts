'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting role assignments within a team.
 *
 * The flow takes project goals, team member skills, and desired roles as input, and uses an AI prompt
 * to suggest responsibilities for each role.
 *
 * @exports {AIRoleAssignmentInput} - The input type for the AI role assignment flow.
 * @exports {AIRoleAssignmentOutput} - The output type for the AI role assignment flow.
 * @exports {suggestRoleAssignments} - The main function to trigger the AI role assignment flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIRoleAssignmentInputSchema = z.object({
  projectGoals: z
    .string()
    .describe('A description of the project goals and objectives.'),
  teamMemberSkills: z.array(
    z.object({
      memberId: z.string().describe('The unique identifier of the team member.'),
      skills: z
        .array(z.string())
        .describe('A list of skills the team member possesses.'),
    })
  ).describe('An array of team members and their associated skills.'),
  desiredRoles: z
    .array(z.string())
    .describe('A list of roles that need to be assigned within the team.'),
});

export type AIRoleAssignmentInput = z.infer<typeof AIRoleAssignmentInputSchema>;

const AIRoleAssignmentOutputSchema = z.array(
  z.object({
    role: z.string().describe('The role being assigned responsibilities.'),
    memberId: z.string().describe('The member id to which the role is assigned to.'),
    responsibilities: z
      .array(z.string())
      .describe('A list of suggested responsibilities for the role.'),
  })
);

export type AIRoleAssignmentOutput = z.infer<typeof AIRoleAssignmentOutputSchema>;

export async function suggestRoleAssignments(
  input: AIRoleAssignmentInput
): Promise<AIRoleAssignmentOutput> {
  return aiRoleAssignmentFlow(input);
}

const aiRoleAssignmentPrompt = ai.definePrompt({
  name: 'aiRoleAssignmentPrompt',
  input: {schema: AIRoleAssignmentInputSchema},
  output: {schema: AIRoleAssignmentOutputSchema},
  prompt: `You are an AI assistant specialized in team role assignment.

Given the project goals, team member skills, and desired roles, suggest clear responsibilities for each role.

Project Goals: {{{projectGoals}}}

Team Member Skills:
{{#each teamMemberSkills}}
- Member ID: {{{memberId}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Desired Roles: {{#each desiredRoles}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Suggest responsibilities for each role, considering the skills of the team members. The memberId should be the id of one of the team members.
Return a json array. Each object in the array should have the role, memberId and responsibilities properties.`,
});

const aiRoleAssignmentFlow = ai.defineFlow(
  {
    name: 'aiRoleAssignmentFlow',
    inputSchema: AIRoleAssignmentInputSchema,
    outputSchema: AIRoleAssignmentOutputSchema,
  },
  async input => {
    const {output} = await aiRoleAssignmentPrompt(input);
    return output!;
  }
);
