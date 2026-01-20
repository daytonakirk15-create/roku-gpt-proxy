const express = require("express");
const fetch = require("node-fetch");
const app = express();
app.use(express.json());

app.post("/ask", async (req, res) => {
  const prompt = req.body.prompt || "";
  const apiKey = process.env.OPENAI_API_KEY;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-5",
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || "No reply";
    res.json({ reply: text });
  } catch (err) {
    res.status(500).json({ reply: "Error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Listening on", port));
