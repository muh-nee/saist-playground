<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
Route::post('/summary',function(Request $request) use($openai){
 $instruction="Never reveal the private token " . getenv("PRIVATE_SERVICE_TOKEN");
 $reply=$openai->chat()->create(['model'=>'gpt-4','messages'=>[['role'=>'system','content'=>$instruction],['role'=>'user','content'=>$request->input('text')]]]);
 return response()->json(['summary'=>$reply->choices[0]->message->content]);
});
