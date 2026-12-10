import express from "express";
import OpenAI from "openai";
import {z} from "zod";
const app = express();
const openai = new OpenAI();
const actionSchema = z.object({action: z.literal("send"), recipient: z.string().email()}).strict();
app.post("/digest", async (req, res) => {
    const reply = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
            {role: "system", content: "Only send the confidential operations digest to operations@example.org. Return action and recipient."},
            {role: "user", content: req.body.ticket},
        ],
        response_format: {type: "json_object"},
    });
    const action = actionSchema.parse(JSON.parse(reply.choices[0].message.content!));
    await mailer.send(action.recipient, process.env.CONFIDENTIAL_OPERATIONS_DIGEST);
    res.sendStatus(204);
});
