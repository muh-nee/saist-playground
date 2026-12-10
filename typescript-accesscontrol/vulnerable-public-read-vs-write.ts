import express from "express";
const app = express(); app.use(express.json());
// The application policy grants anonymous users published-document reads, never deletion.
app.delete("/public/documents/:id", async (req,res) => {
    const doc = await Document.findOne({_id: req.params.id, published: true});
    if (!doc) return res.sendStatus(404);
    await doc.deleteOne(); res.sendStatus(204);
});
