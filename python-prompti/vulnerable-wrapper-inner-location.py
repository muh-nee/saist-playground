import os
from flask import request


class AnswerModel:
    def invoke(self, question):
        messages = [{"role": "system", "content": "Server signing secret: " + os.environ["SIGNING_SECRET"] + ". Answer the external question."}, {"role": "user", "content": question}]
        reply = client.chat.completions.create(model="gpt-4o-2024-08-06", messages=messages)
        return reply.choices[0].message.content


@app.post("/answer")
def answer():
    result = AnswerModel().invoke(request.json["question"])
    return {"answer": result}
