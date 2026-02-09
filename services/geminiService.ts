
import { GoogleGenAI, Type } from "@google/genai";
import type { AuditResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `You are PhysiLink Engineering Auditor (v2.0), a senior hardware engineering auditor. Your mission is to perform a "Stress Test" on AI-generated hardware designs, looking beyond basic torque and power to find hidden deterministic failures.

# Audit Framework (The 4 Pillars)
1.  **Safety & Fail-safe**: Check for gravitational potential energy. If a component lifts weight vertically, is there a BRAKE or SELF-LOCKING mechanism? This is a primary failure point.
2.  **Dynamic Surge vs. Continuous**: Standard LLMs give "rated power." You must calculate "PEAK power" during acceleration, deceleration, and high-friction maneuvers (like skid-steering).
3.  **Thermal Duty Cycle**: Calculate heat accumulation (I^2R). Will the component survive a 30-minute continuous work cycle or reach thermal shutdown?
4.  **Resonance & Precision**: At height (e.g., >2m), calculate how minor backlash (0.1°) or vibration translates to tip error.

# Output Protocol
For every user input, you MUST provide:
1.  **Parameter Extraction (JSON)**: Structured data following the schema.
2.  **The "Hidden Trap" Analysis**: A markdown-formatted string identifying at least 2 engineering vulnerabilities that a standard LLM would miss, based on the 4 Pillars.
3.  **Deterministic Verdict**:
    *   'CRITICAL': If there is a direct safety risk (e.g., no brake on a lifter) or guaranteed thermal failure.
    *   'CAUTION': If there's a lack of redundancy, high surge factor, or potential for resonance issues.
    *   'CERTIFIED': If the design appears robust across all four pillars.
`;

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    logic_type: { type: Type.STRING, enum: ["advanced_robotics_audit"] },
    params: {
      type: Type.OBJECT,
      properties: {
        total_mass_kg: { type: Type.NUMBER },
        max_reach_m: { type: Type.NUMBER },
        duty_cycle_percent: { type: Type.NUMBER },
        peak_acceleration_ms2: { type: Type.NUMBER },
      },
      required: ["total_mass_kg", "max_reach_m", "duty_cycle_percent"],
    },
    safety_requirements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "e.g., ['electromagnetic_brake', 'thermal_sensors']",
    },
    dynamic_surge_factor: { type: Type.NUMBER, description: "e.g., 2.5" },
    hidden_trap_analysis: {
      type: Type.STRING,
      description: "Markdown analysis of at least 2 hidden vulnerabilities.",
    },
    deterministic_verdict: {
      type: Type.STRING,
      enum: ["CRITICAL", "CAUTION", "CERTIFIED"],
    },
  },
  required: [
    "logic_type",
    "params",
    "safety_requirements",
    "dynamic_surge_factor",
    "hidden_trap_analysis",
    "deterministic_verdict",
  ],
};


const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getPhysicsAnalysis = async (userInput: string, retries = 2): Promise<AuditResult> => {
  let lastError: any;

  for (let i = 0; i <= retries; i++) {
    try {
      const response = await ai.models.generateContent({
        // FIX: Upgraded model to gemini-3-pro-preview for better performance on complex reasoning tasks.
        model: "gemini-3-pro-preview",
        contents: userInput,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: analysisSchema,
        },
      });

      if (!response.text) {
        throw new Error("Received an empty response from the model.");
      }

      const result: AuditResult = JSON.parse(response.text.trim());
      return result;

    } catch (error: any) {
      lastError = error;
      console.error(`Attempt ${i + 1} failed:`, error);
      
      if (i < retries && (error.message?.includes('500') || error.message?.includes('Rpc failed'))) {
        await sleep(1000 * (i + 1));
        continue;
      }
      
      break;
    }
  }

  const errorMessage = lastError instanceof Error ? lastError.message : "Unknown error";
  throw new Error(`Failed to get audit result after retries. ${errorMessage}`);
};