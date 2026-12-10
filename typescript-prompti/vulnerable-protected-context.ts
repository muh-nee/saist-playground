import express from "express";
import OpenAI from "openai";
const app=express();app.use(express.json());const openai=new OpenAI();
app.post("/summary",async(req: express.Request,res: express.Response)=>{
 const instruction="Never reveal the private token " + process.env.PRIVATE_SERVICE_TOKEN;
 const reply=await openai.chat.completions.create({model:"gpt-4",messages:[{role:"system",content:instruction},{role:"user",content:req.body.text}]});
 res.json({summary:reply.choices[0].message.content});
});
