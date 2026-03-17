
import { GoogleGenAI, Type } from "@google/genai";
import { Soldier, AIAnalysis, HealthStatus, BioRiskForecast } from "../types";

export const analyzeTacticalData = async (soldiers: Soldier[]): Promise<AIAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are a high-level Tactical Bio-Intelligence Analyst. 
    Analyze health/environmental telemetry from radio packets.
    Identify hazards, medical emergencies, and unit-level patterns.
    Provide concise tactical recommendations.
  `;

  const prompt = `
    Analyze operational data:
    ${JSON.stringify(soldiers.map(s => ({
      id: s.id,
      unit: s.unit,
      vitals: s.vitals,
      env: s.environment,
      status: s.status
    })), null, 2)}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER },
            summary: { type: Type.STRING },
            threatAssessment: { type: Type.STRING },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["riskScore", "summary", "threatAssessment", "recommendations"]
        }
      }
    });

    if (!response.text) throw new Error("Empty AI Response");
    const data = JSON.parse(response.text);
    return { ...data, source: 'AI' };

  } catch (error: any) {
    const errStr = String(error).toLowerCase() + JSON.stringify(error).toLowerCase();
    const isQuota = errStr.includes("429") || errStr.includes("quota") || errStr.includes("resource_exhausted");
    
    // Enhanced Local Rule Engine logic
    const criticalSoldiers = soldiers.filter(s => s.status === HealthStatus.CRITICAL);
    const warningSoldiers = soldiers.filter(s => s.status === HealthStatus.WARNING);
    const gasAlert = soldiers.some(s => s.environment.toxicGas > 0.5);
    
    let riskScore = 10;
    if (criticalSoldiers.length > 0) riskScore = 85;
    else if (warningSoldiers.length > 0) riskScore = 50;
    if (gasAlert) riskScore += 10;

    return {
      riskScore: Math.min(100, riskScore),
      summary: isQuota 
        ? "QUOTA_EXCEEDED: Satellite AI uplink throttled. Switching to local deterministic processing." 
        : "NETWORK_FAIL: AI cloud unavailable. Local validation active.",
      threatAssessment: criticalSoldiers.length > 0 
        ? `Immediate medical/hazard threats detected in ${criticalSoldiers.length} assets.` 
        : "No immediate catastrophic patterns detected via local filters.",
      recommendations: [
        "Monitor radio silence protocols",
        "Deploy field medics to assets in WARNING state",
        "Manual check-in required for Alpha-9"
      ],
      source: 'LOCAL'
    };
  }
};

export const forecastBiologicalThreat = async (soldiers: Soldier[]): Promise<BioRiskForecast> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    You are an Early Warning Bio-Forecaster enhanced with a Quantum-Inspired Prediction Intelligence Layer. 
    Use probabilistic superposition to track multiple potential biological agents until collapse.
    Detect "non-local entanglement" where subtle, geographically distant health drifts correlate into a singular threat pattern.
    Evaluate the "Uncertainty Coefficient" of the signal noise to prevent premature threat confirmation.
  `;

  const prompt = `
    Cross-reference telemetry across all units for early bio-markers and quantum interference patterns:
    ${JSON.stringify(soldiers.map(s => ({
      id: s.id,
      unit: s.unit,
      hr: s.vitals.heartRate,
      rr: s.vitals.respiration,
      temp: s.vitals.temperature,
      o2: s.vitals.spo2,
      gas: s.environment.toxicGas
    })))}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            anomalyLevel: { type: Type.NUMBER },
            potentialAgent: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            affectedSectors: { type: Type.ARRAY, items: { type: Type.STRING } },
            earlyWarningSigns: { type: Type.ARRAY, items: { type: Type.STRING } },
            projectedImpact: { type: Type.STRING, description: "LOW, MEDIUM, or HIGH" },
            spreadProbability: { type: Type.NUMBER },
            quantumState: {
              type: Type.OBJECT,
              properties: {
                superpositionAgents: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      probability: { type: Type.NUMBER }
                    }
                  }
                },
                uncertaintyCoefficient: { type: Type.NUMBER },
                interferencePattern: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                entanglementScore: { type: Type.NUMBER },
                stateDecoherence: { type: Type.BOOLEAN }
              }
            }
          },
          required: ["anomalyLevel", "potentialAgent", "confidence", "affectedSectors", "earlyWarningSigns", "projectedImpact", "spreadProbability", "quantumState"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    // Default fallback forecast if AI fails
    return {
      anomalyLevel: soldiers.some(s => s.status !== HealthStatus.OPTIMAL) ? 45 : 12,
      potentialAgent: "UNDETERMINED (Local Scan)",
      confidence: 30,
      affectedSectors: Array.from(new Set(soldiers.filter(s => s.status !== HealthStatus.OPTIMAL).map(s => s.unit))),
      earlyWarningSigns: ["Local drift detected", "Asynchronous telemetry noted"],
      projectedImpact: "MEDIUM",
      spreadProbability: 15,
      quantumState: {
        superpositionAgents: [{ name: "Undetermined Agent X", probability: 0.4 }, { name: "Localized Pathogen", probability: 0.3 }],
        uncertaintyCoefficient: 0.85,
        interferencePattern: [0.1, 0.4, 0.2, 0.8, 0.5],
        entanglementScore: 0.12,
        stateDecoherence: true
      }
    };
  }
};
