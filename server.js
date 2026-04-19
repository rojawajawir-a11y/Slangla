const express = require("express");
const OpenAI = require("openai");

const app = express();

// 🔑 API SETUP (langsung guna Render ENV)
const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

// 🔥 TRANSLATE ENDPOINT
app.get("/translate", async (req, res) => {
  try {
    const text = req.query.text;

    if (!text) {
      return res.status(400).send("error: no text");
    }

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.9,
      max_tokens: 40,
      messages: [
        {
          role: "system",
          content: `
YOU ARE A HARDCORE INDONESIAN TO OVER GANGSTER SLANG TRANSLATOR.

STYLE:
Very aggressive, street-heavy, hood gangster English.

STRICT RULES:
- MAX 1 SENTENCE ONLY
- NO FORMAL ENGLISH
- NO EXPLANATION
- NO EMOJIS
- KEEP MEANING SAME BUT MAKE IT HARDCORE STREET SLANG
`
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    const output = response?.choices?.[0]?.message?.content;

    if (!output) {
      return res.send("error: empty response");
    }

    res.send(output.trim());

  } catch (err) {
    console.error("API ERROR:", err.message);
    res.send("error: API failed");
  }
});

// 🔥 START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("🔥 Slang API running on port " + PORT);
});
