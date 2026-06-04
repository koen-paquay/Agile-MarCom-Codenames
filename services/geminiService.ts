import { WORD_COUNT } from "../types";

export const generateGameWords = async (): Promise<string[]> => {
  try {
    const response = await fetch("/api/gemini/generate", {
      method: "GET",
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP-fout! Status: ${response.status}`);
    }

    const data = await response.json();
    const words: string[] = data.words;

    if (!words || words.length < WORD_COUNT) {
      console.warn("Server-side Gemini returned fewer words than requested. Using fallback.");
      return [];
    }

    // Ensure they are correctly formatted as uppercase strings
    return words.slice(0, WORD_COUNT).map(w => w.toUpperCase());
  } catch (error) {
    console.error("Failed to generate words via backend proxy:", error);
    return [];
  }
};
