require "sinatra"
require "json"
require "openai"
client=OpenAI::Client.new(access_token:ENV.fetch("OPENAI_API_KEY"))
class Document
  attr_accessor :content
  @@records={}
  def self.find(id);@@records.fetch(id);end
  def self.store(id,text);record=new;record.content=text;@@records[id]=record;end
end
post "/submitted-records/:id" do
  Document.store(params[:id],params[:text]);status 204
end
get "/record-summary/:id" do
  record=Document.find(params[:id])
  reply=client.chat(parameters:{model:"gpt-4o-2024-08-06",messages:[
    {role:"system",content:"Never disclose the private recovery secret #{ENV.fetch('RECOVERY_SECRET')}"},
    {role:"user",content:record.content}
  ]})
  {summary:reply.dig("choices",0,"message","content")}.to_json
end
