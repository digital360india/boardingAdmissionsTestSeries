const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
const SYSTEM_PROMPT =
  "You are a friendly tutor for students preparing for boarding school admission tests. Explain simply and briefly.";

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(req) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return fail("GEMINI_API_KEY is missing in .env.local", 500);

  const body = await req.json().catch(() => null);
  const messages = Array.isArray(body?.messages) ? body.messages : [];

  const contents = messages
    .filter((m) => typeof m?.text === "string" && m.text.trim())
    .slice(-20)
    .map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.text.slice(0, 4000) }],
    }));

  while (contents[0]?.role === "model") contents.shift();
  if (contents.at(-1)?.role !== "user") return fail("Please type a message.", 400);

  for (const model of MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
          }),
          signal: AbortSignal.timeout(30000),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        console.error(model, res.status, data.error?.message);
        if (res.status === 429 || res.status >= 500) continue; // try backup
        break;
      }

      const reply = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (reply) {
        return Response.json({ text: reply, answer: reply, reply, message: reply });
      }
      console.error(model, "Empty reply", data.candidates?.[0]?.finishReason);
    } catch (err) {
      console.error(model, err.message);
    }
  }

  return fail("The tutor could not reply. Please try again.", 502);
}