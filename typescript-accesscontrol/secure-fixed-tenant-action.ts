import express from "express";
const app=express();
const policy={readLatestInvoice:"invoice:read"};
const identity={tenantId:"tenant-a",permissions:["evidence:append"]};
app.get("/latest-invoice",authenticateIngestCredential,async(req,res)=>{
  if (identity.permissions.indexOf(policy.readLatestInvoice) < 0) return res.sendStatus(403);
  const invoice=await prisma.invoice.findFirst({where:{tenantId:identity.tenantId},orderBy:{createdAt:"desc"}});
  res.json(invoice);
});
