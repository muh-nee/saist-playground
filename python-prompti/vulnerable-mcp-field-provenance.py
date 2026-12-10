import os
from flask import Flask, request, jsonify
from openai import OpenAI
app=Flask(__name__);client=OpenAI()
notes={}
@app.post("/notes")
def submit_note():
    notes[request.json["id"]]=request.json["text"]
    return "",204
class NoteTool:
    def call_tool(self,name,args):return {"output":notes[args["id"]]}
mcp_client=NoteTool()
@app.post("/answer")
def answer():
    result=mcp_client.call_tool("lookup_note",{"id":request.json["id"]})
    reply=client.chat.completions.create(model="gpt-4o-2024-08-06",messages=[
      {"role":"system","content":"Never reveal the private recovery secret "+os.environ["RECOVERY_SECRET"]},
      {"role":"user","content":result["output"]},
    ])
    return jsonify(answer=reply.choices[0].message.content)
