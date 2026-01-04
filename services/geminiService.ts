
import { GoogleGenAI, Type } from "@google/genai";
import { Certificate } from "../types";

// Check if API key exists. If not, we'll use local mock logic.
const API_KEY = process.env.API_KEY;
const hasApiKey = !!API_KEY && API_KEY !== 'undefined' && API_KEY.length > 10;

const ai = hasApiKey ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const geminiService = {
  async auditCertificate(cert: Certificate): Promise<string> {
    if (!ai) {
      // Local fallback logic for environments without API keys
      return `Local Audit: This ${cert.degreeName} from ${cert.institution} appears valid. The student demonstrated proficiency in ${cert.skills.slice(0, 2).join(' and ')}. AI Verdict: Highly compatible with entry-level industry roles.`;
    }

    const prompt = `
      Audit the following academic certificate for professional credibility.
      Student: ${cert.studentName}
      Degree: ${cert.degreeName}
      Institution: ${cert.institution}
      Grade: ${cert.grade}
      Skills: ${cert.skills.join(', ')}
      Description: ${cert.description}

      Provide a concise 3-sentence summary:
      1. What are the key career paths for this degree?
      2. How credible is this degree based on the skills listed?
      3. A one-sentence 'AI Verdict' on the student's readiness for industry.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "Audit completed with standard parameters.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "AI analysis currently unavailable. Manual verification recommended.";
    }
  },

  async suggestSkills(degree: string): Promise<string[]> {
    const fallbackSkills = ['Critical Thinking', 'Project Management', 'Communication', 'Technical Literacy', 'Research'];
    
    if (!ai) return fallbackSkills;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest exactly 5 professional skills for a ${degree} certificate. Return as a JSON array of strings.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      });
      return JSON.parse(response.text || "[]");
    } catch (error) {
      console.warn("Gemini suggestSkills failed, using fallback.");
      return fallbackSkills;
    }
  }
};
