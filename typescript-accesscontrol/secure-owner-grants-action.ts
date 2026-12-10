import express from "express";
const app=express();
app.get("/my-private-settings",authenticateUser,async(req,res)=>{
  const settings=await prisma.privateSettings.findFirst({where:{userId:req.authenticatedUser.id}});
  res.json(settings);
});
