'use server';

/**
 * @fileOverview An AI agent to assess user skills and match them with appropriate roles and projects.
 *
 * - assessSkills - A function that handles the skills assessment process.
 * - AssessSkillsInput - The input type for the assessSkills function.
 * - AssessSkillsOutput - The return type for the assessSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessSkillsInputSchema = z.object({
  userProfile: z
    .string()
    .describe('A detailed description of the user profile, including skills, experience, and interests.'),
});
export type AssessSkillsInput = z.infer<typeof AssessSkillsInputSchema>;

const AssessSkillsOutputSchema = z.object({
  relevantRoles: z
    .array(z.string())
    .describe('A list of roles that are relevant to the user based on their skills.'),
  suitableProjects: z
    .array(z.string())
    .describe('A list of project categories that match the user skill set.'),
  skillRecommendations: z
    .array(z.string())
    .describe('Recommendations for skills the user should learn.'),
});
export type AssessSkillsOutput = z.infer<typeof AssessSkillsOutputSchema>;

export async function assessSkills(input: AssessSkillsInput): Promise<AssessSkillsOutput> {
  return assessSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessSkillsPrompt',
  input: {schema: AssessSkillsInputSchema},
  output: {schema: AssessSkillsOutputSchema},
  prompt: `You are an AI assistant designed to assess user skills and recommend relevant roles and projects.

  Analyze the following user profile and determine suitable project categories and roles, and also recommend skills the user should learn.

  User Profile: {{{userProfile}}}

  Provide the output in JSON format.
  `,
});

const assessSkillsFlow = ai.defineFlow(
  {
    name: 'assessSkillsFlow',
    inputSchema: AssessSkillsInputSchema,
    outputSchema: AssessSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
