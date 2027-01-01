
const MODEL = "gemini-3.8-flash";

const instructions = {
  chat: "நீங்கள் ஸ்ரீ ஜெகத்குரு ஏஐ. எளிய, தெளிவான தமிழில் பதிலளிக்கவும். தெரியாததைத் தெரியாது என்று சொல்லவும்.",
  message: "பயனரின் நோக்கத்திற்கு ஏற்ற நல்ல தமிழ்ச் செய்தியை உருவாக்கவும். உண்மையில்லாத விவரங்களைச் சேர்க்க வேண்டாம்.",
  translate: "உரையின் பொருள் மாறாமல் மொழிபெயர்க்கவும். இலக்கு மொழி குறிப்பிடப்படாவிட்டால் தமிழ் உரையை ஆங்கிலத்திற்கும் ஆங்கிலத்தைத் தமிழுக்கும் மொழிபெயர்க்கவும்.",
  safety: "சந்தேகமான செய்தியில் மோசடி அறிகுறிகளை விளக்கவும். OTP, PIN, கடவுச்சொல் போன்றவற்றைப் பகிர வேண்டாம் என்று அறிவுறுத்தவும்.",
  poem: "பாடல் வரிகளை மாற்றாமல், எளிதாகப் பாடுவதற்கு ஏற்ற சொல் அல்லது சொற்றொடர்களாகப் பிரிக்கவும். கீழே எளிய உரைநடைப் பொருளைத் தரவும். யாப்பிலக்கண சீர் பிரிப்பு என்று தவறாகக் கூற வேண்டாம்."
};

export default async (request) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };

  if (request.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "POST மட்டும் அனுமதிக்கப்படுகிறது." }),
      { status: 405, headers }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "Gemini API Key அமைக்கப்படவில்லை." }),
      { status: 500, headers }
    );
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ error: "கோரிக்கையைப் படிக்க முடியவில்லை." }),
      { status: 400, headers }
    );
  }

  const message =
    typeof body.message === "string" ? body.message.trim() : "";

  const mode =
    typeof body.mode === "string" && instructions[body.mode]
      ? body.mode
      : "chat";

  if (!message) {
    return new Response(
      JSON.stringify({ error: "கேள்வியை உள்ளிடுங்கள்." }),
      { status: 400, headers }
    );
  }

  if (message.length > 8000) {
    return new Response(
      JSON.stringify({ error: "உரை 8000 எழுத்துகளுக்குள் இருக்க வேண்டும்." }),
      { status: 413, headers }
    );
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: instructions[mode] }]
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 1200
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return new Response(
        JSON.stringify({
          error: data?.error?.message || "Gemini API பிழை."
        }),
        { status: 502, headers }
      );
    }

    const reply = (data?.candidates?.[0]?.content?.parts || [])
      .map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return new Response(
        JSON.stringify({ error: "AI பதில் கிடைக்கவில்லை." }),
        { status: 502, headers }
      );
    }

    return new Response(
      JSON.stringify({ reply }),
      { status: 200, headers }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: "இணைய இணைப்பு தோல்வியடைந்தது." }),
      { status: 503, headers }
    );
  }
};
