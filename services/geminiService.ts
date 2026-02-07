
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCurriculumSuggestion = async (major: string, lang: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest a comprehensive curriculum for a 4-year ${major} program in a Vietnamese university context. 
      Output the courses, their credits, and a brief description in ${lang === 'vi' ? 'Vietnamese' : 'English'}. 
      Focus on modernity and industry requirements.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini curriculum error:", error);
    return "Failed to fetch AI suggestions.";
  }
};

export const getTuitionInsights = async (studentCount: number, averageCredits: number, costPerCredit: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the following tuition data: Total Students: ${studentCount}, Average Credits per student: ${averageCredits}, Cost per Credit: ${costPerCredit} VND. 
      Provide a short strategic insight on revenue and financial planning for the university.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini tuition error:", error);
    return null;
  }
};
