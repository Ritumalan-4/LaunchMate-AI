import dotenv from 'dotenv';
dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

/**
 * Checks if live Gemini API key is configured.
 */
export const isGeminiConfigured = () => {
  return Boolean(GEMINI_API_KEY && GEMINI_API_KEY.trim().length > 5 && !GEMINI_API_KEY.includes('your_api_key'));
};

/**
 * Calls Gemini API if configured; otherwise returns null to trigger fallback engine.
 */
export const callGeminiAPI = async (prompt, systemInstruction = '', jsonMode = false) => {
  if (!isGeminiConfigured()) {
    return null;
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    
    const contents = [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ];

    const body = {
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
        ...(jsonMode ? { responseMimeType: "application/json" } : {})
      }
    };

    if (systemInstruction) {
      body.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn(`[Gemini API Warning] ${response.status}: ${errText}. Falling back to high-fidelity simulation engine.`);
      return null;
    }

    const result = await response.json();
    const candidateText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!candidateText) {
      return null;
    }

    if (jsonMode) {
      try {
        // Strip markdown code fences if any
        const cleaned = candidateText.replace(/```json\n?|\n?```/g, '').trim();
        return JSON.parse(cleaned);
      } catch (parseErr) {
        console.warn("[Gemini API Warning] Failed to parse JSON response:", parseErr);
        return null;
      }
    }

    return candidateText;
  } catch (error) {
    console.warn("[Gemini API Error] Connection or network error, falling back:", error.message);
    return null;
  }
};
