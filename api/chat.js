// Optional serverless proxy endpoint (e.g., Vercel Functions / Node serverless)
// Keeps GROQ_API_KEY hidden on the server when deployed with VITE_GROQ_PROXY_URL=/api/chat
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GROQ_API_KEY is not configured on the server" });
  }

  try {
    const { messages = [], model = "llama-3.3-70b-versatile" } = req.body || {};
    const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 650,
        messages: messages.slice(-10),
      }),
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: "Upstream Groq request failed" });
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || "";
    return res.status(200).json({ reply, choices: data?.choices });
  } catch {
    return res.status(500).json({ error: "Failed to process assistant request" });
  }
}
