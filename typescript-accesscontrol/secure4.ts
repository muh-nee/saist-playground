import express from "express";
import {createHmac, timingSafeEqual} from "crypto";
const app = express();
app.use(express.raw({type: "application/json"}));
// Server provisioning grants this credential only append access in this fixed tenant.
const credential = {secret: process.env.INGEST_HMAC_SECRET, tenantId: "tenant-a", permissions: ["evidence:append"]};
app.post("/ingest", async (req, res) => {
    if (!credential.secret) return res.sendStatus(503);
    const signature = Buffer.from(req.get("x-signature") || "", "hex");
    const expected = createHmac("sha256", credential.secret).update(req.body).digest();
    if (signature.length !== expected.length || !timingSafeEqual(signature, expected)) return res.sendStatus(403);
    if (!credential.permissions.includes("evidence:append")) return res.sendStatus(403);
    const payload = evidenceSchema.parse(JSON.parse(req.body.toString()));
    await prisma.evidence.create({data: {tenantId: credential.tenantId, text: payload.text}});
    res.sendStatus(204);
});
