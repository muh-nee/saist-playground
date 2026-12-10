import express from "express";
import OpenAI from "openai";
import {z} from "zod";
const app = express();app.use(express.json());
const openai = new OpenAI();
const extraction = z.object({title: z.string(), category: z.enum(["bug", "request", "other"])}).strict();
app.post("/extract", async (req, res) => {
    const reply = await openai.chat.completions.create({
        model: "gpt-4o-2024-08-06",
        messages: [{role: "user", content: "Return JSON. Extract a title and category from this untrusted ticket: " + req.body.ticket}],
        response_format: {type: "json_object"},
    });
    const parsed = extraction.safeParse(JSON.parse(reply.choices[0].message.content!));
    if (!parsed.success) return res.sendStatus(422);
    res.json({title: parsed.data.title, category: parsed.data.category});
});
