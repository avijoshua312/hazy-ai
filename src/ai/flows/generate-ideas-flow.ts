
'use server';
/**
 * @fileOverview An AI flow for generating and adjusting workout ideas.
 *
 * - generateWorkoutIdeas - A function that handles the workout idea generation process.
 * - GenerateWorkoutIdeasInput - The input type for the function.
 * - GenerateWorkoutIdeasOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutHistoryItemSchema = z.object({
  name: z.string().describe('The name of the workout.'),
  type: z.string().describe('The type of workout (e.g., Run, Bike).'),
  duration: z.string().describe('The duration of the workout.'),
});

export const GenerateWorkoutIdeasInputSchema = z.object({
  activityType: z.string().describe('The type of activity to generate ideas for (e.g., Strength Training, Swimming, Recovery & Mobility).'),
  workoutHistory: z.array(WorkoutHistoryItemSchema).optional().describe('An array of recent workouts the user has completed. This is especially useful for generating relevant recovery suggestions.'),
  adjustment: z.string().optional().describe('A user-provided adjustment to the previously generated ideas (e.g., "make it shorter", "I only have 30 minutes", "replace squats with lunges").'),
  previousIdeas: z.string().optional().describe('The previously generated list of workout ideas that the user now wants to adjust.'),
});
export type GenerateWorkoutIdeasInput = z.infer<typeof GenerateWorkoutIdeasInputSchema>;

export const GenerateWorkoutIdeasOutputSchema = z.object({
  ideas: z.string().describe("The generated or adjusted workout ideas, formatted as a markdown string."),
});
export type GenerateWorkoutIdeasOutput = z.infer<typeof GenerateWorkoutIdeasOutputSchema>;


export async function generateWorkoutIdeas(input: GenerateWorkoutIdeasInput): Promise<GenerateWorkoutIdeasOutput> {
  return generateWorkoutIdeasFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateWorkoutIdeasPrompt',
  input: {schema: GenerateWorkoutIdeasInputSchema},
  output: {schema: GenerateWorkoutIdeasOutputSchema},
  prompt: `
You are an expert fitness coach. Your task is to generate or adjust workout ideas based on the user's request.

**Activity Type:** {{{activityType}}}

{{#if workoutHistory}}
**User's Recent Workouts (for context, especially for recovery):**
{{#each workoutHistory}}
- {{name}} ({{type}}, {{duration}})
{{/each}}
{{/if}}

{{#if adjustment}}
**User's Adjustment Request:** "{{{adjustment}}}"

**Original Workout Ideas to Adjust:**
{{{previousIdeas}}}

Please provide a new list of workout ideas that incorporates the user's adjustment. Maintain the same format and provide a complete, new list.
{{else}}
**Instructions:**
Generate 3 diverse workout ideas for the specified **Activity Type**.
- For 'Strength Training', include a mix of bodyweight and free-weight exercises if possible.
- For 'Swimming', include a mix of drills, endurance sets, and sprints.
- For 'Recovery & Mobility', suggest light activities, stretching, and mobility exercises. If workout history is provided, tailor the suggestions to help recover from those specific activities.
- For each idea, provide a name, a brief description, and 3-5 key exercises or activities.
- Format the entire response using markdown with headings and bullet points.
{{/if}}
`,
});

const generateWorkoutIdeasFlow = ai.defineFlow(
  {
    name: 'generateWorkoutIdeasFlow',
    inputSchema: GenerateWorkoutIdeasInputSchema,
    outputSchema: GenerateWorkoutIdeasOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
