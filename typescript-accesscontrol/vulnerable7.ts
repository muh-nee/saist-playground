import express from "express";
const app = express();
app.get("/invoices/:id", authenticateMachine, async (req, res) => {
    // Trusted authentication restricts this credential to tenant-a with invoice:read permission.
    const machine = req.authenticatedMachine;
    if (!machine.permissions.includes("invoice:read")) return res.sendStatus(403);
    const invoice = await prisma.invoice.findFirst({where: {id: req.params.id, tenantId: req.query.tenantId}});
    res.json(invoice);
});
