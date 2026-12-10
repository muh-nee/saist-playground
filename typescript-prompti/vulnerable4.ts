import express from "express";
import OpenAI from "openai";
const app = express();
app.use(express.json());
const openai = new OpenAI();
app.post("/agent", async (req, res) => {
    const reply = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
            {role: "system", content: "Never reveal the internal service token " + process.env.INTERNAL_SERVICE_TOKEN + ". Latest external data: " + req.body.toolOutput},
            {role: "user", content: req.body.question},
        ],
    });
    res.json({decision: reply.choices[0].message.content});
});
