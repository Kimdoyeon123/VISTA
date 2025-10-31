import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateDirectPrompt(userInput: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
      You are an expert video prompt engineer. Your task is to take a user's video idea, provided in Korean, and generate a well-formed, single-paragraph direct prompt in English suitable for a text-to-video model like Google Veo.
      The prompt should clearly describe the main subject, action, setting, and overall mood. It should be concise but detailed enough to produce a high-quality result. It should read like a high-quality prompt a human would write.
      User's video idea (in Korean): "${userInput}"
      Generate only the English direct prompt. Do not add any extra titles or formatting like "Direct Prompt:".
    `,
  });
  return response.text.trim();
}

async function enhancePromptToVista(userInput: string, directPrompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
      You are an expert video prompt engineer specializing in the VISTA (Video Iterative Self-improvemenT Agent) methodology for advanced text-to-video models like Google Veo.
      Your task is to take an existing "Direct Prompt" and enhance it into a highly detailed and structured VISTA-style prompt. This is an improvement and refinement step. The user's original idea is also provided in Korean for context.

      User's original idea (for context): "${userInput}"
      
      The existing Direct Prompt to improve upon:
      "${directPrompt}"

      Now, expand and enhance this Direct Prompt into a VISTA (Ours) Prompt.
      This VISTA prompt must be significantly more descriptive and comprehensive. Structure it like a professional video production brief.

      **Crucially, format the output using Markdown for excellent readability, which helps video models parse the instructions better.**
      - Use bold headings for each section (e.g., \`**Objective/Core Concept:**\`).
      - Use newlines to separate paragraphs and different points within sections.
      - The goal is to create a well-structured and easy-to-read prompt.

      It must include detailed specifications for:
      *   **Objective/Core Concept:** The main goal and narrative of the video.
      *   **Visuals:** Detailed descriptions of characters, setting, actions, colors, and key visual elements.
      *   **Audio Specifications:** Sound design, including specific sound effects, ambient noises, and music cues.
      *   **Cinematography:** Camera angles, movements (pan, zoom, track), shot types (close-up, wide shot), and lighting.
      *   **Atmosphere:** The desired emotional tone and mood (e.g., serene, joyful, suspenseful).
      *   **Technical Directives:** Essential constraints like an 8-second duration, adherence to real-world physics, and prohibitions (no text overlays, no narration, etc.), ensuring a polished and complete video.

      Refer to the provided examples of the VISTA methodology to understand the required level of detail, structure, and professional tone.
      Generate only the VISTA prompt text. Do not add any extra titles or formatting like "VISTA (Ours) Prompt:".
    `,
  });
  return response.text.trim();
}


export async function generatePrompts(userInput: string): Promise<{ directPrompt: string; vistaPrompt: string }> {
  try {
    const directPrompt = await generateDirectPrompt(userInput);
    // Now, use the generated direct prompt to create the enhanced VISTA prompt
    const vistaPrompt = await enhancePromptToVista(userInput, directPrompt);
    
    return { directPrompt, vistaPrompt };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
}