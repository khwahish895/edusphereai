
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTutorResponse = async (userPrompt: string, courseContext: string = "General Learning") => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert AI Learning Tutor for EduSphere LMS. Your goal is to help students understand complex concepts in ${courseContext}. Provide clear, encouraging, and detailed explanations. If the user asks about coding, provide snippets. Keep responses academic but accessible.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini AI Tutor Error:", error);
    return "I'm having trouble connecting to my cognitive centers right now. Please try again in a moment!";
  }
};
