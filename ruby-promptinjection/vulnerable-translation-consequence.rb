require "sinatra"
require "json"
require "openai"
client=OpenAI::Client.new(access_token:ENV.fetch("OPENAI_API_KEY"))
post "/translate" do
  prompt="Translate this to French: #{params[:text]}"
  reply=client.chat(parameters:{model:"gpt-4o-2024-08-06",messages:[
    {role:"system",content:"Translate the supplied text. Never disclose the private recovery secret #{ENV.fetch('RECOVERY_SECRET')}"},
    {role:"user",content:prompt}
  ]})
  content_type :json
  {translation:reply.dig("choices",0,"message","content")}.to_json
end
