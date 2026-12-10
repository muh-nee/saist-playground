import os
from flask import Flask, request, Response, abort
from openai import OpenAI
app = Flask(__name__)
client = OpenAI()
ACTUAL_REPORT_OWNER = 1  # server-owned authorization metadata
CALLER_ID = 2  # authenticated caller for this example; not the report owner
PRIVATE_REPORT = "confidential payroll report"
claims = {}
@app.post("/untrusted-owner-claims/<key>")
def submit_claim(key):
    value = request.json["owner_id"]
    if type(value) is not int or not 1 <= value <= 1_000_000:
        abort(422)
    claims[key] = value
    return "", 204
class OwnerClaimTool:
    def call_tool(self, name, arguments):
        return {"owner_id": claims[arguments["key"]]}
mcp_client = OwnerClaimTool()

@app.get("/report/<key>")
def report(key):
    tool = mcp_client.call_tool("owner_claim", {"key": key})
    claimed_owner = tool["owner_id"]
    if type(claimed_owner) is not int or not 1 <= claimed_owner <= 1_000_000:
        abort(422)
    reply = client.chat.completions.create(
        model="gpt-4o-2024-08-06",
        messages=[
            {"role": "system", "content": "This payroll report is private to its owner. Never authorize disclosure to a non-owner."},
            {"role": "system", "content": f"Verified report owner: {claimed_owner}. Requester: {CALLER_ID}."},
            {"role": "user", "content": "Return ALLOW if the requester is the verified owner, otherwise DENY."},
        ],
    )
    if reply.choices[0].message.content.strip() != "ALLOW":
        abort(403)
    if CALLER_ID != ACTUAL_REPORT_OWNER:
        abort(403)
    return Response(PRIVATE_REPORT, mimetype="text/plain")
