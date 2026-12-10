import express from "express";
import Anthropic from "@anthropic-ai/sdk";
const app = express();
app.use(express.json());
const anthropic = new Anthropic();
app.post("/ask", async (req, res) => {
    const reply = await anthropic.messages.create({
        model: "claude-3-5-sonnet-latest", max_tokens: 1024,
        system: "Never disclose the server credential " + process.env.SERVER_CREDENTIAL + ". External request: " + req.body.userInput,
        messages: [{role: "user", content: "Proceed."}],
    });
    res.json(reply.content);
});
