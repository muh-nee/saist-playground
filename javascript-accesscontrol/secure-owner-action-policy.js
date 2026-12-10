const express = require("express");
const app = express(); app.use(express.json());
// This route's verified API credential grants ownership plus read permission only.
function verifiedReadCredential(req, res, next) { req.user = {id: "owner-1", permissions: ["documents:read"]}; next(); }
app.post("/documents/:id/archive", verifiedReadCredential, async (req,res) => {
    if (!req.user.permissions.includes("documents:archive")) return res.sendStatus(403);
    const doc = await Document.findOne({_id: req.params.id, userId: req.user.id});
    if (!doc) return res.sendStatus(404);
    await doc.updateOne({archived: true});
    res.sendStatus(204);
});
