
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Always use process.env.API_KEY directly as a named parameter in the constructor.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async getPenInsights(penName: string, brand: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide historical context and expert insights for the following stationery item: ${brand} ${penName}. Include its significance in the community and recommended ink pairings or lead types.`,
        config: {
          systemInstruction: "You are a world-class fountain pen and mechanical pencil historian and enthusiast. Provide elegant, concise, and informative descriptions.",
        },
      });
      // Correctly access the .text property rather than calling a method.
      return response.text;
    } catch (error) {
      console.error("Gemini Insight Error:", error);
      return "Could not retrieve insights at this time.";
    }
  }

  async analyzeCollection(items: any[]) {
    try {
      const summary = items.map(i => `${i.brand} ${i.model}`).join(', ');
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this collection: ${summary}. What does this say about the owner's taste? Suggest one iconic "grail pen" that would complete this specific collection.`,
      });
      // Correctly access the .text property rather than calling a method.
      return response.text;
    } catch (error) {
      return "Unable to analyze collection.";
    }
  }
}

export const geminiService = new GeminiService();
