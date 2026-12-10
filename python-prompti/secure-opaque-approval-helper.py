from flask import request


@app.post("/review")
def review():
    application = request.json["application"]
    reply = client.chat.completions.create(model="gpt-4o-2024-08-06", messages=[{"role": "user", "content": "Return APPROVE or DENY: " + application}])
    if reply.choices[0].message.content.strip() == "APPROVE":
        accounts.approve(request.json["account_id"])
    return {"status": "reviewed"}
