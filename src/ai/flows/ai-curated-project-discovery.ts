'use server';
/**
 * @fileOverview AI-curated project discovery flow.
 *
 * - aiCuratedProjectDiscovery - A function that suggests relevant and challenging projects based on user skills and interests.
 * - AICuratedProjectDiscoveryInput - The input type for the aiCuratedProjectDiscovery function.
 * - AICuratedProjectDiscoveryOutput - The return type for the aiCuratedProjectDiscovery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICuratedProjectDiscoveryInputSchema = z.object({
  userSkills: z
    .array(z.string())
    .describe('A list of skills the user possesses.'),
  userInterests: z
    .string()
    .describe('A description of the users interests'),
  numberOfProjects: z
    .number()
    .default(3)
    .describe('The number of projects to return.'),
});
export type AICuratedProjectDiscoveryInput = z.infer<
  typeof AICuratedProjectDiscoveryInputSchema
>;

const AICuratedProjectDiscoveryOutputSchema = z.object({
  projects: z.array(
    z.object({
      projectName: z.string().describe('The name of the project.'),
      projectDescription: z
        .string()
        .describe('A brief description of the project.'),
      requiredSkills: z.array(
        z.string().describe('A list of skills required for the project.')
      ),
    })
  ),
});
export type AICuratedProjectDiscoveryOutput = z.infer<
  typeof AICuratedProjectDiscoveryOutputSchema
>;

export async function aiCuratedProjectDiscovery(
  input: AICuratedProjectDiscoveryInput
): Promise<AICuratedProjectDiscoveryOutput> {
  return aiCuratedProjectDiscoveryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCuratedProjectDiscoveryPrompt',
  input: {schema: AICuratedProjectDiscoveryInputSchema},
  output: {schema: AICuratedProjectDiscoveryOutputSchema},
  prompt: `You are an AI project curator. Given a user's skills and interests, you will suggest a list of relevant and challenging projects.

User Skills: {{userSkills}}
User Interests: {{userInterests}}
Number of Projects: {{numberOfProjects}}

Here are the projects:
{{#each projects}}
Project Name: {{this.projectName}}
Project Description: {{this.projectDescription}}
Required Skills: {{this.requiredSkills}}
{{/each}}`,
});

const aiCuratedProjectDiscoveryFlow = ai.defineFlow(
  {
    name: 'aiCuratedProjectDiscoveryFlow',
    inputSchema: AICuratedProjectDiscoveryInputSchema,
    outputSchema: AICuratedProjectDiscoveryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
