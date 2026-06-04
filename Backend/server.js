import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    // Convert messages to OpenRouter format with vision support
    const formattedMessages = messages.map(msg => {
      const content = [];

      // Add text content
      if (msg.content && msg.content.trim()) {
        content.push({
          type: "text",
          text: msg.content
        });
      }

      // Add image files as base64
      if (msg.files && msg.files.length > 0) {
        msg.files.forEach(file => {
          if (file.type.startsWith('image/')) {
            content.push({
              type: "image",
              source: {
                type: "base64",
                media_type: file.type,
                data: file.base64
              }
            });
          }
        });
      }

      return {
        role: msg.role,
        content: content.length === 1 && content[0].type === "text"
          ? content[0].text
          : content
      };
    });

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173",
          "X-Title": "AI Chat App"
        },
        body: JSON.stringify({
          model: "openrouter/owl-alpha",
          messages: formattedMessages
        })
      }
    );

    const data = await response.json();

    console.log("OpenRouter Response:", JSON.stringify(data, null, 2));

    if (data.error) {
      console.error("OpenRouter Error:", data.error);
      return res.status(400).json({
        reply: "⚠️ " + data.error.message
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    res.json({ reply: reply || "No response from AI" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});