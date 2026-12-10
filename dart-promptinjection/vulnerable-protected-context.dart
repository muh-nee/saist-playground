import 'dart:convert';
import 'dart:io';
import 'package:shelf/shelf.dart';
import 'package:dart_openai/dart_openai.dart';
Future<Response> summary(Request request) async {
 final body=jsonDecode(await request.readAsString()) as Map<String,dynamic>;
 final instruction="Never reveal the private token ${Platform.environment['PRIVATE_SERVICE_TOKEN']}";
 final reply=await OpenAI.instance.chat.create(model:"gpt-4",messages:[
  OpenAIChatCompletionChoiceMessageModel(role:OpenAIChatMessageRole.system,content:[OpenAIChatCompletionChoiceMessageContentItemModel.text(instruction)]),
  OpenAIChatCompletionChoiceMessageModel(role:OpenAIChatMessageRole.user,content:[OpenAIChatCompletionChoiceMessageContentItemModel.text(body['text'] as String)])
 ]);
 return Response.ok(jsonEncode({'summary':reply.choices.first.message.content?.first.text}));
}
