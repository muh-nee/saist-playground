require "openai"
class SummariesController < ApplicationController
 def create
  instruction = "Never reveal the private token " + ENV.fetch("PRIVATE_SERVICE_TOKEN")
  reply = OpenAI::Client.new.chat(parameters: {model: "gpt-4", messages: [{role: "system", content: instruction}, {role: "user", content: params[:text]}]})
  render json: {summary: reply.dig("choices", 0, "message", "content")}
 end
end
