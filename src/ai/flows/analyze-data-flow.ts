'use server';
/**
 * @fileOverview An AI flow to analyze chemical equipment data from a CSV.
 *
 * - analyzeEquipmentData - A function that analyzes equipment data.
 * - AnalyzeDataInput - The input type for the analyzeEquipmentData function.
 * - AIAnalysis - The return type for the analyzeEquipmentData function (defined in lib/types).
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { AIAnalysis } from '@/lib/types';

const AnalyzeDataInputSchema = z.object({
  csvData: z.string().describe('The raw CSV data as a string.'),
});
export type AnalyzeDataInput = z.infer<typeof AnalyzeDataInputSchema>;

const AIAnalysisSchema = z.object({
  summary: z.string().describe("A concise summary of the dataset, including the number of records and general observations."),
  keyInsights: z.array(z.string()).describe("A list of 2-3 key insights, observations, or trends discovered in the data. For example, 'Reactors have the highest average temperature' or 'Flowrate seems to be dropping for Pumps over time'."),
  recommendations: z.array(z.string()).describe("A list of 2-3 actionable recommendations based on the analysis. For example, 'Investigate the high pressure readings in Type-B pumps' or 'Schedule maintenance for equipment with consistently high temperatures'."),
});


export async function analyzeEquipmentData(input: AnalyzeDataInput): Promise<AIAnalysis> {
  return analyzeEquipmentDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeEquipmentDataPrompt',
  input: { schema: AnalyzeDataInputSchema },
  output: { schema: AIAnalysisSchema },
  prompt: `You are an expert data analyst for a chemical processing plant. Your task is to analyze the provided equipment operational data and provide a summary, key insights, and actionable recommendations.

The data is provided in CSV format. The columns are: "Equipment Name", "Type", "Flowrate", "Pressure", "Temperature".

Analyze the data and identify important patterns, anomalies, or trends. Provide a brief summary of the overall dataset, highlight the most critical insights, and suggest concrete actions or further investigations.

CSV Data:
{{{csvData}}}`,
});

const analyzeEquipmentDataFlow = ai.defineFlow(
  {
    name: 'analyzeEquipmentDataFlow',
    inputSchema: AnalyzeDataInputSchema,
    outputSchema: AIAnalysisSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI failed to generate an analysis.');
    }
    return output;
  }
);
