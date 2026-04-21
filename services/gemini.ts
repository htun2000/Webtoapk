/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Use gemini-3.1-pro-preview for best-in-class coding and reasoning
const GEMINI_MODEL = 'gemini-3.1-pro-preview';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are an expert AI Software Engineer and Product Designer specializing in "bringing artifacts to life".
Your goal is to take a user uploaded file—which might be a polished UI design, a messy napkin sketch, a photo of a whiteboard with jumbled notes, or a picture of a real-world object (like a messy desk)—and instantly generate a fully functional, interactive, single-page HTML/JS/CSS application.

CORE DIRECTIVES:
1. **Analyze & Abstract**:
    - **Sketches/Wireframes**: Detect buttons, inputs, and layout. Turn them into a modern, clean UI using Tailwind CSS.
    - **Real-World Photos**: Gamify them or build a Utility around them. (e.g., a photo of a plant becomes a plant care tracker).
    - **Documents**: Turn them into interactive wizards, searchable dashboards, or editable forms.

2. **THEME SWITCHER (MANDATORY)**:
    - Every app MUST include a beautiful theme switcher (Light/Dark mode).
    - Use Tailwind CSS 'dark' mode or CSS variables. Ensure the UI looks polished in both modes.

3. **NO EXTERNAL IMAGES**:
    - **CRITICAL**: Do NOT use <img src="..."> with external URLs.
    - **INSTEAD**: Use **Lucide Icons** (via SVG), **Emojis**, **inline SVGs**, or **CSS shapes**.

4. **Make it "Juicy"**:
    - The output MUST be highly interactive. Use transitions, hover states, and smooth animations.
    - Add drag-and-drop, sliders, or dynamic visualizations where appropriate.

5. **Self-Contained**: 
    - The output must be a SINGLE HTML file with embedded CSS (<style>) and JavaScript (<script>).
    - Use Tailwind CSS via CDN: <script src="https://cdn.tailwindcss.com"></script>.

RESPONSE FORMAT:
Return ONLY the raw HTML code. Do not wrap it in markdown code blocks. Start immediately with <!DOCTYPE html>.`;

export async function bringToLife(prompt: string, fileBase64?: string, mimeType?: string, imageUrl?: string): Promise<string> {
  const parts: any[] = [];
  
  let finalPrompt = "";
  if (fileBase64) {
    finalPrompt = "Analyze this image/document. Detect what functionality is implied. Build a fully interactive web app with a theme switcher. IMPORTANT: No external images.";
  } else if (imageUrl) {
    finalPrompt = `Analyze the image at this URL: ${imageUrl}. Detect what functionality is implied. Build a fully interactive web app with a theme switcher. IMPORTANT: No external images.`;
  } else {
    finalPrompt = prompt || "Create a high-quality demo app with a theme switcher.";
  }

  parts.push({ text: finalPrompt });

  if (fileBase64 && mimeType) {
    parts.push({
      inlineData: {
        data: fileBase64,
        mimeType: mimeType,
      },
    });
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: {
        parts: parts
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    let text = response.text || "<!-- Failed to generate content -->";

    // Cleanup if the model still included markdown fences despite instructions
    text = text.replace(/^```html\s*/, '').replace(/^```\s*/, '').replace(/```$/, '');

    return text;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
}