// Gemini API Key
const API_KEY = "YOUR_GEMINI_API_KEY";

// Gemini API URL
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";// AI response eka ganna function eka
async function getAIResponse(message) {

    try {

        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": API_KEY
            },

            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            { text: message }
                        ]
                    }
                ]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "API request failed");
        }

        return data.candidates?.[0]?.content?.parts?.[0]?.text
            || "AI response was empty.";

    } catch (error) {

        console.error("Gemini API Error:", error);
        throw error;

    }
}