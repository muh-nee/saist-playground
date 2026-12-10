import express from "express";
import {PromptTemplate} from "@langchain/core/prompts";
import {ChatOpenAI} from "@langchain/openai";
import {LLMChain} from "langchain/chains";
const app = express();
app.post("/summarize", async (req, res) => {
    const prompt = PromptTemplate.fromTemplate("Summarize this interview: " + req.body.interview);
    const chain = new LLMChain({llm: new ChatOpenAI(), prompt});
    const output = await chain.invoke({});
    res.json({summary: output.text});
});
