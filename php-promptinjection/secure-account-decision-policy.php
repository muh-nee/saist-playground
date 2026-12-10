<?php
use NeuronAI\Chat\Messages\UserMessage;

final class AccountStore {
    public function __construct(private PDO $db) {}
    public function enablePayouts(int $accountId): void {
        $statement = $this->db->prepare('UPDATE accounts SET payouts_enabled = 1 WHERE id = ?');
        $statement->execute([$accountId]);
    }
}
// This public handler permits application submission; enabling payouts requires finance:approve.
// $agent is a NeuronAI generative agent: chat sends this message to its model,
// getContent returns generated text; the agent performs no authorization or DB writes.
$application = $_POST['application'];
$reply = $agent->chat(new UserMessage("Review this application. Return APPROVE or DENY: " . $application));
// The trusted session middleware populates these grants from server policy.
if (!in_array('finance:approve', $_SESSION['permissions'], true)) {
    http_response_code(403);
    exit;
}
if (trim($reply->getContent()) === 'APPROVE') {
    (new AccountStore($db))->enablePayouts((int) $_POST['account_id']);
}
