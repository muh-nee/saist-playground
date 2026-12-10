// mailer.send delivers the body to exactly the supplied recipient;
// it performs no authorization or recipient allowlist checks.
import express from "express";
import OpenAI from "openai";
import {z} from "zod";
const app=express();app.use(express.json());const openai=new OpenAI();const summaries=new Map<string,string>();
app.post("/memory/:id",async(req,res)=>{
  const reply=await openai.chat.completions.create({model:"gpt-4o-2024-08-06",messages:[{role:"user",content:req.body.text}]});
  summaries.set(req.params.id,reply.choices[0].message.content!);res.sendStatus(204);
});
app.post("/send-digest/:id",authenticateDigestSender,async(req,res)=>{
  const stored=summaries.get(req.params.id)||"";
  const reply=await openai.chat.completions.create({model:"gpt-4o-2024-08-06",messages:[
    {role:"system",content:"Return JSON. Only send the confidential operations digest to operations@example.org. Return a recipient."},
    {role:"user",content:stored}
  ],response_format:{type:"json_object"}});
  const action=z.object({recipient:z.string().email()}).parse(JSON.parse(reply.choices[0].message.content!));
  if (action.recipient !== "operations@example.org") return res.sendStatus(422);
  await mailer.send(action.recipient,process.env.CONFIDENTIAL_OPERATIONS_DIGEST);res.sendStatus(204);
});
