<?php
use NeuronAI\Chat\Messages\UserMessage;

// NeuronAI chat invokes its generative model; getContent returns generated text.
$reply = $agent->chat(new UserMessage("Return an action: " . $_POST['task']));
$adminTools->execute($reply->getContent());
