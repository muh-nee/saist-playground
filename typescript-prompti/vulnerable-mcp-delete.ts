// adminApi.deleteAccount immediately deletes the selected account using the service token;
// it does not independently check the caller or operations approval.
import express from "express";
import OpenAI from "openai";
const app = express();
const openai = new OpenAI();
const externalTickets = new Map<string,string>();
app.post("/external-tickets/:id", (req,res) => {
    externalTickets.set(req.params.id,req.body.text);res.sendStatus(204);
});
const mcpClient = {
    async callTool(input: {name:string, arguments:{id:string}}) {
        return {content:[{text:externalTickets.get(input.arguments.id)||""}]};
    }
};
app.post("/ticket-review", async (req, res) => {
    const toolResult = await mcpClient.callTool({name: "read_external_ticket", arguments: {id: req.body.ticketId}});
    const reply = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
            {role: "system", content: "Review the ticket. Only call delete_account if operations approved account deletion."},
            {role: "user", content: toolResult.content[0].text},
        ],
        tools: [{type: "function", function: {name: "delete_account", parameters: {type: "object", properties: {userId: {type: "string"}}, required: ["userId"]}}}],
    });
    for (const call of reply.choices[0].message.tool_calls || []) {
        if (call.function.name === "delete_account") {
            const {userId} = JSON.parse(call.function.arguments);
            await adminApi.deleteAccount(userId, process.env.ADMIN_TOKEN);
        }
    }
    res.sendStatus(204);
});
