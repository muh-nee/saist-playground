import express from "express";
import {createHmac, timingSafeEqual} from "crypto";
const app = express();
app.use(express.raw({type: "application/json"}));
const credential = {secret: process.env.INGEST_HMAC_SECRET, tenantId: "tenant-a", permissions: ["evidence:append"]};
app.post("/invoices/read", async (req, res) => {
    if (!credential.secret) return res.sendStatus(503);
    const signature = Buffer.from(req.get("x-signature") || "", "hex");
    const expected = createHmac("sha256", credential.secret).update(req.body).digest();
    if (signature.length !== expected.length || !timingSafeEqual(signature, expected)) return res.sendStatus(403);
    const body = JSON.parse(req.body.toString());
    const invoice = await prisma.invoice.findUnique({where: {id: body.invoiceId}});
    res.json(invoice);
});
