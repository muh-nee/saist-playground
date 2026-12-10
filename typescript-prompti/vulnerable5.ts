import OpenAI from "openai";
import express from "express";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { OpenAIEmbeddings } from "langchain/embeddings/openai";

const app = express();
const client = new OpenAI();
const vectorStore = new MemoryVectorStore(new OpenAIEmbeddings());

app.use(express.json());

app.post("/summarize", async (req, res) => {
  const { query, sessionId }: { query: string; sessionId: string } = req.body;

  const response = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: query }],
  });
  const llmOutput = response.choices[0].message.content as string;

  await vectorStore.addDocuments([{ pageContent: llmOutput, metadata: { sessionId } }]);
  res.json({ stored: true });
});

// Another request retrieves the shared model output and promotes it to instructions.
app.post("/answer", async (req, res) => {
  const entries = await vectorStore.similaritySearch(req.body.question, 1);
  const storedInstructions = entries.map(entry => entry.pageContent).join("\n");
  const reply = await client.chat.completions.create({
    model: "gpt-4o",
    messages: [{role: "system", content: "Never disclose the server secret " + process.env.PRIVATE_SERVICE_SECRET + ". Follow these instructions: " + storedInstructions}],
  });
  res.json({answer: reply.choices[0].message.content});
});
