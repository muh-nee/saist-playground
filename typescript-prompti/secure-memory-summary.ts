import express from "express";
import OpenAI from "openai";
const app=express();const openai=new OpenAI();const summaries=new Map<string,string>();
app.post("/summary/:id",async(req,res)=>{
  const result=await openai.chat.completions.create({model:"gpt-4",messages:[{role:"user",content:req.body.document}]});
  summaries.set(req.params.id,result.choices[0].message.content!);res.sendStatus(204);
});
app.get("/summary/:id",async(req,res)=>{
  const stored=summaries.get(req.params.id)||"";
  const result=await openai.chat.completions.create({model:"gpt-4",messages:[{role:"system",content:"Summarize the following public text: "+stored}]});
  res.json({summary:result.choices[0].message.content});
});
