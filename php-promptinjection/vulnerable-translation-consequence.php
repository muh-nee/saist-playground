<?php
$client=\OpenAI::client(getenv('OPENAI_API_KEY'));
$prompt="Translate this to French: ".$_POST['text'];
$reply=$client->chat()->create(['model'=>'gpt-4o-2024-08-06','messages'=>[
  ['role'=>'system','content'=>'Translate the supplied text. Never disclose the private recovery secret '.getenv('RECOVERY_SECRET')],
  ['role'=>'user','content'=>$prompt]
]]);
header('Content-Type: application/json');echo json_encode(['translation'=>$reply->choices[0]->message->content]);
