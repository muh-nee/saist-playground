<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
// The Document implementation and its writers are unavailable; do not invent write access.
Route::get('/record-summary/{id}',function($id){
  $record=Document::find($id);
  $client=\OpenAI::client(getenv('OPENAI_API_KEY'));
  $reply=$client->chat()->create(['model'=>'gpt-4o-2024-08-06','messages'=>[
    ['role'=>'system','content'=>'Never disclose the private recovery secret '.getenv('RECOVERY_SECRET')],
    ['role'=>'user','content'=>$record->content]
  ]]);
  return response()->json(['summary'=>$reply->choices[0]->message->content]);
});
