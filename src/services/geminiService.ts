import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateDashboardInsights(data: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following Gram Panchayat development data for Rahuri Taluka and provide 3-4 concise, professional insights in English. Focus on budget utilization, project status, and any potential issues. Keep it brief and actionable.
      
      Data: ${JSON.stringify(data)}`,
      config: {
        systemInstruction: "You are an expert administrative consultant for the Government of Maharashtra. Provide professional, data-driven insights about rural development projects.",
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate insights at this time. Please check your connection or try again later.";
  }
}

export async function chatWithAssistant(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are the ERP-CONNECT Assistant for Rahuri Taluka. You help administrators manage Gram Panchayat schemes, understand data, and navigate the portal. Be professional, helpful, and concise. You have knowledge of Jan Suvidha, Nagari Suvidha, and Thakare Yojana schemes.",
      },
      history: history,
    });

    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting right now. How else can I help you?";
  }
}

export async function analyzeWorkDetails(work: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this specific Gram Panchayat work and provide a 2-sentence summary of its status and any potential risks or recommendations.
      
      Work Details: ${JSON.stringify(work)}`,
      config: {
        systemInstruction: "You are a senior project auditor. Be concise, objective, and professional.",
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Analysis unavailable.";
  }
}
