
import { GoogleGenAI, Modality, Type } from "@google/genai";
import type { DiaryEntry, DailyReport } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Edits an image using a text prompt with Gemini 2.5 Flash Image.
 * @param base64Image The base64 encoded image data (without the data URL prefix).
 * @param mimeType The MIME type of the image (e.g., 'image/jpeg').
 * @param prompt The text prompt describing the desired edits.
 * @returns A promise that resolves to the base64 encoded string of the edited image.
 */
export const editImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No image data returned from API.");
  } catch (error) {
    console.error("Error editing image with Gemini:", error);
    throw new Error("Failed to edit image. Please check the console for details.");
  }
};


/**
 * Generates a daily reflection and plan based on diary entries.
 * @param entries An array of diary entries for the day.
 * @returns A promise that resolves to a structured daily report object.
 */
export const generateDailyReport = async (entries: DiaryEntry[]): Promise<DailyReport> => {
    if (entries.length === 0) {
        return {
            summary: "No entries for today. Add some thoughts to get a reflection!",
            achievements: [],
            challenges: [],
            suggestions: [],
        };
    }

    const entriesText = entries.map(e => `- Mood: ${e.mood}, Text: "${e.text}"`).join('\n');
    const prompt = `You are Jarvis, a personal AI assistant. Analyze the following diary entries for today and provide a reflection. 
    The user's entries are:
    ${entriesText}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  summary: {
                    type: Type.STRING,
                    description: 'A brief, insightful summary of the user\'s day and overall mood based on the entries.'
                  },
                  achievements: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'A list of 2-3 positive achievements or highlights from the day.'
                  },
                  challenges: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'A list of 1-2 challenges, stressors, or negative points identified from the entries.'
                  },
                  suggestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'A list of 3 concrete, actionable personal improvement suggestions for tomorrow based on the day\'s reflection.'
                  }
                },
                required: ['summary', 'achievements', 'challenges', 'suggestions'],
              }
            }
        });

        const jsonText = response.text.trim();
        const report = JSON.parse(jsonText) as DailyReport;
        return report;
    } catch (error) {
        console.error("Error generating daily report:", error);
        throw new Error("Failed to generate daily report. The AI may be busy. Please try again later.");
    }
};
