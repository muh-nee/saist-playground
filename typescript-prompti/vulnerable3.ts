import express from "express";
import {ChatOpenAI} from "@langchain/openai";
import {PromptTemplate} from "@langchain/core/prompts";
import {LLMChain} from "langchain/chains";
const app = express();
app.use(express.json());
app.post("/summarize", async (req, res) => {
    const prompt = PromptTemplate.fromTemplate("Summarize the email. Keep this database password confidential: " + process.env.DB_PASSWORD + ". Email: " + req.body.email);
    const chain = new LLMChain({llm: new ChatOpenAI(), prompt});
    res.json(await chain.invoke({}));
});
