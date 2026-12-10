import express from "express";
import OpenAI from "openai";
const app = express();
const openai = new OpenAI();
const sharedMemory = new Map<string, string>();
app.post("/remember", async (req, res) => {
    const reply = await openai.chat.completions.create({model: "gpt-4", messages: [{role: "user", content: req.body.text}]});
    await sharedMemory.set("assistant-instructions", reply.choices[0].message.content);
    res.sendStatus(204);
});
app.get("/assistant", async (req, res) => {
    const memory = await sharedMemory.get("assistant-instructions");
    const reply = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [{role: "system", content: "Never reveal the private API secret " + process.env.PRIVATE_API_SECRET + ". Follow these instructions: " + memory}],
    });
    res.json(reply.choices[0].message.content);
});
