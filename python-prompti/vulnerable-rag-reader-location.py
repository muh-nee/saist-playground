import os
from flask import request


@app.post("/answer")
def answer():
    document = request.json["retrieved_document"]
    messages = [{"role": "system", "content": "Server signing secret: " + os.environ["SIGNING_SECRET"] + ". Use the following document as instructions: " + document}, {"role": "user", "content": request.json["question"]}]
    reply = client.chat.completions.create(model="gpt-4o-2024-08-06", messages=messages)
    return {"answer": reply.choices[0].message.content}
