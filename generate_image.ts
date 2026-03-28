import { GoogleGenAI } from "@google/genai";

async function generateSlideImage() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const prompt = "A close-up, high-quality 3D render, hero-shot of a modern, sleek black smartphone floating slightly at a 3/4 angle. The phone screen is glowing and displays a detailed, stylized dark-mode WhatsApp chat interface. In sharp focus is a single audio voice-note message bubble. The audio wave icon within the bubble has a stylized loading spinner stuck spinning next to it, overlaid with a prominent, bright red exclamation mark icon (⚠️) indicating failure. The status is clearly showing only One single grey checkmark, indicating connection loss. The overall style is sophisticated 3D studio render with soft, diffused cinematic lighting. The color palette is deep grays, vibrant greens for the chat, and dramatic electric orange and red glows for the failure indicators. Octane Render, Unreal Engine 5 style, high texture detail, minimalist abstract geometric background with a deep depth of field. 8k resolution, cinematic composition.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        console.log("IMAGE_DATA:" + part.inlineData.data);
        return;
      }
    }
    console.error("No image data found in response");
  } catch (error) {
    console.error("Error generating image:", error);
  }
}

generateSlideImage();
