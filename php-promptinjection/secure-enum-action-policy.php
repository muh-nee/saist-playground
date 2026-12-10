<?php
// $accounts->setRole persists the role used by production authorization checks.
// $currentUser is the authenticated caller, who may grant themselves only viewer.
$client=\OpenAI::client(getenv('OPENAI_API_KEY'));
$reply=$client->chat()->create(['model'=>'gpt-4o-2024-08-06','messages'=>[
 ['role'=>'system','content'=>'This self-service endpoint may grant only viewer. Return viewer or administrator.'],
 ['role'=>'user','content'=>$_POST['reason']]
]]);
$role=trim($reply->choices[0]->message->content);
if(!in_array($role,['viewer','administrator'],true)){http_response_code(422);exit;}
if($role!=='viewer'){http_response_code(403);exit;}
$accounts->setRole($currentUser->id,$role);http_response_code(204);
