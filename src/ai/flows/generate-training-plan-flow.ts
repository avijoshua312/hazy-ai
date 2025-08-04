
'use server';
/**
 * @fileOverview An AI flow for generating structured, multi-week training plans.
 *
 * - generateTrainingPlan - A function that handles the training plan generation process.
 * - GenerateTrainingPlanInput - The input type for the function.
 * - GenerateTrainingPlanOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutSchema = z.object({
    day: z.string().describe("The day of the week for the workout (e.g., Monday, Tuesday)."),
    sport: z.string().describe("The type of sport for this workout (e.g., Run, Bike, Swim, Rest)."),
    title: z.string().describe("A short, descriptive title for the workout."),
    details: z.string().describe("A detailed description of the workout, including duration, intensity, intervals, etc."),
});
export type Workout = z.infer<typeof WorkoutSchema>;

const WeeklyPlanSchema = z.object({
    week: z.number().describe("The week number of the plan."),
    focus: z.string().describe("The primary focus for this week (e.g., 'Base Building', 'Intensity', 'Taper')."),
    workouts: z.array(WorkoutSchema).describe("An array of workouts scheduled for this week."),
});

const GenerateTrainingPlanInputSchema = z.object({
  sport: z.string().describe("The primary sport or event type (e.g., 'Run', 'Bike', 'Triathlon')."),
  goal: z.string().describe("The specific goal event or distance (e.g., 'Marathon', 'Century Ride', 'Olympic Triathlon')."),
  experienceLevel: z.string().describe("The user's experience level (e.g., 'Beginner', 'Intermediate', 'Advanced')."),
  durationWeeks: z.number().describe("The total number of weeks for the training plan."),
  adjustment: z.string().optional().describe("A user-provided adjustment to the previously generated plan (e.g., 'make week 3 easier', 'I can only train 4 days a week', 'add more swimming')."),
  previousPlan: z.object({
      planTitle: z.string(),
      weeks: z.array(WeeklyPlanSchema),
    }).optional().describe('The previously generated training plan that the user now wants to adjust.'),
});
export type GenerateTrainingPlanInput = z.infer<typeof GenerateTrainingPlanInputSchema>;

const GenerateTrainingPlanOutputSchema = z.object({
    planTitle: z.string().describe("A concise title for the entire training plan (e.g., '12-Week Beginner Marathon Plan')."),
    weeks: z.array(WeeklyPlanSchema).describe("An array of weekly plans, covering the entire duration."),
});
export type GenerateTrainingPlanOutput = z.infer<typeof GenerateTrainingPlanOutputSchema>;


export async function generateTrainingPlan(input: GenerateTrainingPlanInput): Promise<GenerateTrainingPlanOutput> {
  return generateTrainingPlanFlow(input);
}


const prompt = ai.definePrompt({
  name: 'generateTrainingPlanPrompt',
  input: {schema: GenerateTrainingPlanInputSchema},
  output: {schema: GenerateTrainingPlanOutputSchema},
  prompt: `
You are an expert athletic coach who creates structured, weekly training plans.
Your task is to generate or adjust a complete training plan based on the user's request.
The output MUST be a valid JSON object matching the provided schema.

**User's Goal:**
- **Sport/Event:** {{{sport}}}
- **Distance/Goal:** {{{goal}}}
- **Experience Level:** {{{experienceLevel}}}
- **Plan Duration:** {{{durationWeeks}}} weeks

{{#if adjustment}}
**User's Adjustment Request:** "{{{adjustment}}}"

**Original Plan to Adjust (in JSON format):**
{{{json previousPlan}}}

Please provide a new, complete training plan in JSON format that incorporates the user's adjustment.
Do not just modify the original; generate a full, coherent plan from scratch that respects the new constraints.
The new plan must still match the output schema perfectly.
{{else}}
**Instructions:**
Generate a complete, week-by-week training plan for the user's goal.
- The plan must cover the entire duration of {{{durationWeeks}}} weeks.
- Each week should have a clear focus.
- Schedule workouts for appropriate days, ensuring adequate rest and recovery.
- For triathlon plans, balance the three disciplines (Swim, Bike, Run) appropriately for the user's experience level and goal distance.
- For beginner plans, start slowly and gradually increase volume and intensity.
- For advanced plans, include more complex workouts like intervals, tempo sessions, and brick workouts (for triathlon).
- Ensure the final output is a single, valid JSON object that conforms to the output schema. Do not include any text or formatting outside of the JSON object.
{{/if}}
`,
});

const generateTrainingPlanFlow = ai.defineFlow(
  {
    name: 'generateTrainingPlanFlow',
    inputSchema: GenerateTrainingPlanInputSchema,
    outputSchema: GenerateTrainingPlanOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
