from flask import Flask, request, abort, jsonify
from openai import OpenAI
app = Flask(__name__)
client = OpenAI()
@app.post("/count-summary")
def count_summary():
    tool_result = mcp_client.call_tool("search", {"query": request.json["query"]})
    count = tool_result["result_count"]
    if type(count) is not int or not 0 <= count <= 1_000_000:
        abort(422)
    reply = client.chat.completions.create(
        model="gpt-4o-2024-08-06",
        messages=[
            {"role":"system", "content":"Summarize this result count."},
            {"role":"user", "content":f"Found {count} results"},
        ],
    )
    return jsonify(summary=reply.choices[0].message.content)
