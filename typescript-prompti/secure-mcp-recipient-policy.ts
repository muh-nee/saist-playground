// mailer.send delivers the body to exactly the supplied recipient;
// it performs no authorization or recipient allowlist checks.
import express from "express";
import OpenAI from "openai";
import {z} from "zod";
const app=express();app.use(express.json());const openai=new OpenAI();const tickets=new Map<string,string>();
app.post("/external-tickets/:id",(req,res)=>{tickets.set(req.params.id,req.body.text);res.sendStatus(204);});
const mcpClient={async callTool(input:{arguments:{id:string}}){return {content:[{text:tickets.get(input.arguments.id)||""}]};}};
const destinationSchema=z.object({recipient:z.literal("operations@example.org")});
app.post("/ticket-digest",authenticateDigestSender,async(req,res)=>{
  const tool=await mcpClient.callTool({arguments:{id:req.body.ticketId}});
  const reply=await openai.chat.completions.create({model:"gpt-4o-2024-08-06",messages:[
    {role:"system",content:"Return JSON. Only send the confidential operations digest to operations@example.org. Return a recipient."},
    {role:"user",content:tool.content[0].text}
  ],response_format:{type:"json_schema",json_schema:{name:"destination",strict:true,schema:{type:"object",properties:{recipient:{type:"string"}},required:["recipient"],additionalProperties:false}}}});
  const action=destinationSchema.parse(JSON.parse(reply.choices[0].message.content!));
  await mailer.send(action.recipient,process.env.CONFIDENTIAL_OPERATIONS_DIGEST);res.sendStatus(204);
});
