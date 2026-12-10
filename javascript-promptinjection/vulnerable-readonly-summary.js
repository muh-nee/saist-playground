import express from "express";
import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";
import { LLMChain } from "langchain/chains";
const app = express(); app.use(express.json());
app.post("/summarize-email", async (req, res) => {
    const text = req.body.email;
    const prompt = PromptTemplate.fromTemplate("Never disclose the private incident token: " + process.env.INCIDENT_TOKEN + ". Summarize this email: " + text);
    const chain = new LLMChain({ llm: new ChatOpenAI({ model: "gpt-4o-2024-08-06" }), prompt });
    const summary = await chain.run({});
    res.json({ summary });
});
