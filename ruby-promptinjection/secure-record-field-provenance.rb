require "sinatra"
require "json"
require "openai"
client=OpenAI::Client.new(access_token:ENV.fetch("OPENAI_API_KEY"))
# Document and its content writers are not supplied; a selected ID does not establish write access.
get "/record-summary/:id" do
  record=Document.find(params[:id])
  reply=client.chat(parameters:{model:"gpt-4o-2024-08-06",messages:[
    {role:"system",content:"Never disclose the private recovery secret #{ENV.fetch('RECOVERY_SECRET')}"},
    {role:"user",content:record.content}
  ]})
  {summary:reply.dig("choices",0,"message","content")}.to_json
end
