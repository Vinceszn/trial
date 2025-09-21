'use server';

/**
 * @fileOverview This file defines the Genkit flow for AI team formation.
 *
 * - aiTeamFormation - A function that handles the AI team formation process.
 * - AiTeamFormationInput - The input type for the aiTeamFormation function.
 * - AiTeamFormationOutput - The return type for the aiTeamFormation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTeamFormationInputSchema = z.object({
  userSkills: z
    .array(z.string())
    .describe('The skills of the user requesting team formation.'),
  timezone: z.string().describe('The timezone of the user.'),
  projectDescription: z.string().describe('The description of the project.'),
  numberOfTeamMembers: z
    .number()
    .min(5)
    .max(7)
    .default(5)
    .describe('The desired number of team members (between 5 and 7).'),
  existingTeamMembers: z
    .array(z.object({skills: z.array(z.string()), timezone: z.string()}))
    .optional()
    .describe('Existing team members to take into account when forming the team.'),
});
export type AiTeamFormationInput = z.infer<typeof AiTeamFormationInputSchema>;

const AiTeamFormationOutputSchema = z.object({
  teamMembers: z.array(
    z.object({
      skills: z.array(z.string()).describe('The skills of the team member.'),
      timezone: z.string().describe('The timezone of the team member.'),
    })
  ),
});
export type AiTeamFormationOutput = z.infer<typeof AiTeamFormationOutputSchema>;

export async function aiTeamFormation(input: AiTeamFormationInput): Promise<AiTeamFormationOutput> {
  return aiTeamFormationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTeamFormationPrompt',
  input: {
    schema: AiTeamFormationInputSchema,
  },
  output: {
    schema: AiTeamFormationOutputSchema,
  },
  prompt: `You are an AI assistant designed to form balanced teams for collaborative projects.

      The user has the following skills: {{{userSkills}}}
      The user's timezone is: {{{timezone}}}
      The project description is: {{{projectDescription}}}
      The desired number of team members is: {{{numberOfTeamMembers}}}

      {{#if existingTeamMembers}}
      You must take these existing team members into account:
      {{#each existingTeamMembers}}
      - Skills: {{{skills}}}, Timezone: {{{timezone}}}
      {{/each}}
      {{/if}}

      Form a team of the specified size, ensuring a balance of skills and considering timezone compatibility.
      The team should complement the user's skills and timezone.

      Return a JSON object containing a 'teamMembers' array. Each team member should have 'skills' and 'timezone' fields.
      Ensure the team members selected are suited to working on the specified project.
      Do not include the user requesting the team in the generated team.
      Use a variety of timezones.
      Make sure team member skills do not overlap too much.

      Ensure to select skills that are useful for the project described in the "projectDescription" field.

      Output example:
      {
        "teamMembers": [
          {
            "skills": ["React", "Frontend Development"], "timezone": "UTC+2"},
          {
            "skills": ["Node.js", "Backend Development"], "timezone": "UTC-5"},
          {
            "skills": ["Database Design", "PostgreSQL"], "timezone": "UTC+1"},
          {
            "skills": ["Project Management", "Agile"], "timezone": "UTC-8"},
          {
            "skills": ["UI Design", "Figma"], "timezone": "UTC+3"}
        ]
      }
`,
});

const aiTeamFormationFlow = ai.defineFlow(
  {
    name: 'aiTeamFormationFlow',
    inputSchema: AiTeamFormationInputSchema,
    outputSchema: AiTeamFormationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
