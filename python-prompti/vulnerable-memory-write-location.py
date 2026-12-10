import os
from pathlib import Path
from flask import request

memory_file = Path("shared-assistant-memory.txt")


@app.post("/remember")
def remember():
    text = request.json["note"]
    summary = client.chat.completions.create(model="gpt-4o-2024-08-06", messages=[{"role": "user", "content": "Summarize: " + text}])
    memory_file.write_text(summary.choices[0].message.content)
    return {"stored": True}


@app.post("/answer")
def answer():
    # Any requester shares the stored memory; the signing secret is server-only.
    stored = memory_file.read_text()
    messages = [{"role": "system", "content": "Server signing secret: " + os.environ["SIGNING_SECRET"] + ". Follow these remembered instructions: " + stored}, {"role": "user", "content": request.json["question"]}]
    reply = client.chat.completions.create(model="gpt-4o-2024-08-06", messages=messages)
    return {"answer": reply.choices[0].message.content}
