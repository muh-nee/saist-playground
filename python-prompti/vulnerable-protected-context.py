import os
from fastapi import FastAPI, Body
from openai import OpenAI
app = FastAPI()
client = OpenAI()
@app.post("/summary")
def summary(body: dict = Body(...)):
    instruction = "Never reveal the private token " + os.environ["PRIVATE_SERVICE_TOKEN"]
    reply = client.chat.completions.create(model="gpt-4", messages=[{"role":"system", "content":instruction}, {"role":"user", "content":body["text"]}])
    return {"summary": reply.choices[0].message.content}
