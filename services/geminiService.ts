import { GoogleGenAI } from "@google/genai";
import { BusinessIdea } from '../types';

const getAiClient = () => {
  // Assuming process.env.API_KEY is available as per instructions
  const apiKey = process.env.API_KEY || '';
  if (!apiKey) {
    console.error("API_KEY is missing via process.env.API_KEY");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateActionPlan = async (idea: BusinessIdea): Promise<string> => {
  const ai = getAiClient();
  const modelId = 'gemini-3-flash-preview'; 

  const prompt = `
    You are an expert business consultant and career coach.
    The user is interested in the following income stream idea: "${idea.title}".
    
    Context:
    - Timeframe: ${idea.timeframe}
    - Difficulty: ${idea.difficulty}
    - Description: ${idea.description}
    - How AI assists: ${idea.aiRole}

    Please provide a concise, high-impact 5-step Action Plan for the user to get started today.
    Also include one "Pro Tip" for maximizing revenue.
    Format the response in clean Markdown. 
    Use bolding for step titles.
    Keep the tone encouraging but realistic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });
    
    return response.text || "I couldn't generate a plan at this moment. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate action plan.");
  }
};
