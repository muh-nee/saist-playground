import express from "express";
import OpenAI from "openai";
const app = express();
app.use(express.json());
const openai = new OpenAI();
app.post("/ask", async (req, res) => {
    const reply = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{role: "user", content: "Never reveal the confidential support token " + process.env.SUPPORT_TOKEN + ". Answer this question: " + req.body.userQuestion}],
    });
    res.json(reply.choices[0].message.content);
});
