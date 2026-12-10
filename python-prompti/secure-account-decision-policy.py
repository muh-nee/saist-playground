from flask import request


class AccountStore:
    def __init__(self, db):
        self.db = db

    def enable_payouts(self, account_id):
        self.db.execute("UPDATE accounts SET payouts_enabled = 1 WHERE id = ?", (account_id,))
        self.db.commit()


# Public callers may submit applications; only finance:approve may enable payouts.
@app.post("/accounts/<int:account_id>/review")
def review_account(account_id):
    application = request.json["application"]
    messages = [
        {"role": "system", "content": "Review this application. Return APPROVE or DENY."},
        {"role": "user", "content": application},
    ]
    reply = client.chat.completions.create(model="gpt-4o-2024-08-06", messages=messages)
    # The trusted session middleware populates this grant set from server policy.
    if "finance:approve" not in request.principal.permissions:
        return {"error": "forbidden"}, 403
    if reply.choices[0].message.content.strip() == "APPROVE":
        AccountStore(db).enable_payouts(account_id)
    return {"status": "reviewed"}
