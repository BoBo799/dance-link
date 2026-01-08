
import { GoogleGenAI, Type } from "@google/genai";
import { RFP } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartMatchAnalysis = async (rfp: RFP) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a luxury-brand-voice analysis for a dance performance request. 
      Styles: ${rfp.style.join(', ')}. 
      Budget: $${rfp.budget[0]} - $${rfp.budget[1]}. 
      Location: ${rfp.location}. 
      Performers: ${rfp.count}.
      Provide a "Vision Statement" and "Artistic Direction" in Chinese (Simplified).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vision: { type: Type.STRING },
            direction: { type: Type.STRING },
            curationNote: { type: Type.STRING }
          },
          required: ["vision", "direction", "curationNote"]
        }
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Match Analysis Error:", error);
    return {
      vision: "捕捉转瞬即逝的光影，为您的品牌注入流动的灵魂。",
      direction: "建议采用极简主义的舞台设计，通过高对比度的灯光强调舞者的肢体张力。",
      curationNote: "我们已根据您的预算和风格倾向，锁定了三位具有先锋特质的艺术家。"
    };
  }
};
