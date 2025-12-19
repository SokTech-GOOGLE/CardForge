
import { GoogleGenAI, Type } from "@google/genai";
import { CardConfig, CardType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Automatically generates a professional aesthetic theme for a specific card type.
 * This ensures the user doesn't have to "control" the AI; it happens automatically.
 */
export const autoGenerateTheme = async (type: CardType): Promise<Partial<CardConfig>> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Act as a senior fintech UI designer. Provide a premium design theme for a ${type} card. 
    Return a JSON with creative titles, secondary colors, and a visual pattern.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          themeColor: { type: Type.STRING, description: "A deep, premium HEX color" },
          secondaryColor: { type: Type.STRING, description: "A contrasting accent HEX color" },
          issuer: { type: Type.STRING },
          pattern: { type: Type.STRING, description: "One of: MESH, WAVES, DOTS, NONE" }
        },
        required: ["title", "themeColor", "secondaryColor", "pattern"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Aesthetic engine failed");
  return JSON.parse(text.trim());
};
