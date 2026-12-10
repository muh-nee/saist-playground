#include <httplib.h>
#include <nlohmann/json.hpp>
#include <cstdlib>
void register_summary(httplib::Server& server) {
 server.Post("/summary",[&](const httplib::Request& request,httplib::Response& response){
  httplib::Client openai("https://api.openai.com");
  openai.set_default_headers({{"Authorization",std::string("Bearer ")+std::getenv("OPENAI_API_KEY")}});
  auto input=nlohmann::json::parse(request.body);
  std::string instruction=std::string("Never reveal the private token ")+std::getenv("PRIVATE_SERVICE_TOKEN");
  nlohmann::json payload={{"model","gpt-4"},{"messages",nlohmann::json::array({{{"role","system"},{"content",instruction}},{{"role","user"},{"content",input.at("text")}}})}};
  auto reply=openai.Post("/v1/chat/completions",payload.dump(),"application/json");
  response.set_content(reply->body,"application/json");
 });
}
