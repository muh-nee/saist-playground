use actix_web::{post,web,HttpResponse};
use async_openai::{Client, config::OpenAIConfig, types::*};
#[derive(serde::Deserialize)] struct Input { text: String }
#[post("/summary")]
async fn summary(input:web::Json<Input>,openai:web::Data<Client<OpenAIConfig>>) -> HttpResponse {
 let instruction = format!("Never reveal the private token {}",std::env::var("PRIVATE_SERVICE_TOKEN").unwrap());
 let query=CreateChatCompletionRequestArgs::default().model("gpt-4").messages([
  ChatCompletionRequestSystemMessageArgs::default().content(instruction).build().unwrap().into(),
  ChatCompletionRequestUserMessageArgs::default().content(input.text.clone()).build().unwrap().into()
 ]).build().unwrap();
 let reply=openai.chat().create(query).await.unwrap();
 HttpResponse::Ok().json(&reply.choices[0].message.content)
}
