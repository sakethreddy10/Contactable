'use server';

/**
 * @fileOverview A flow to enhance contact information with AI-generated suggestions.
 *
 * - enhanceContactInfo - A function that takes contact details and returns enhanced information.
 * - EnhanceContactInfoInput - The input type for the enhanceContactInfo function.
 * - EnhanceContactInfoOutput - The return type for the enhanceContactInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceContactInfoInputSchema = z.object({
  name: z.string().describe('The name of the contact.'),
  email: z.string().describe('The email address of the contact.'),
  phone: z.string().describe('The phone number of the contact.'),
});
export type EnhanceContactInfoInput = z.infer<typeof EnhanceContactInfoInputSchema>;

const EnhanceContactInfoOutputSchema = z.object({
  interests: z.string().describe('Suggested interests of the contact.'),
  jobTitle: z.string().describe('Suggested job title of the contact.'),
  companyName: z.string().describe('Suggested company name of the contact.'),
});
export type EnhanceContactInfoOutput = z.infer<typeof EnhanceContactInfoOutputSchema>;

export async function enhanceContactInfo(input: EnhanceContactInfoInput): Promise<EnhanceContactInfoOutput> {
  return enhanceContactInfoFlow(input);
}

const enhanceContactInfoPrompt = ai.definePrompt({
  name: 'enhanceContactInfoPrompt',
  input: {schema: EnhanceContactInfoInputSchema},
  output: {schema: EnhanceContactInfoOutputSchema},
  prompt: `You are an AI assistant that suggests information about a person, based on their name, email and phone number.
  You will suggest their interests, job title, and company name based ONLY on publicly available information.
  You will not contact the person directly.

  Name: {{{name}}}
  Email: {{{email}}}
  Phone: {{{phone}}}

  Suggest information about this person:
  `,
});

const enhanceContactInfoFlow = ai.defineFlow(
  {
    name: 'enhanceContactInfoFlow',
    inputSchema: EnhanceContactInfoInputSchema,
    outputSchema: EnhanceContactInfoOutputSchema,
  },
  async input => {
    const {output} = await enhanceContactInfoPrompt(input);
    return output!;
  }
);
