import express from "express";
const app = express();
app.get("/invoices/:id", authenticateMachine, async (req, res) => {
    // authenticateMachine validates the signed token and loads this identity from the server credential store.
    const machine = req.authenticatedMachine;
    if (!machine.permissions.includes("invoice:read")) return res.sendStatus(403);
    const invoice = await prisma.invoice.findFirst({where: {id: req.params.id, tenantId: machine.tenantId}});
    if (!invoice) return res.sendStatus(404);
    res.json(invoice);
});
