defmodule SummaryController do
 use Phoenix.Controller
 def create(conn,%{"text"=>text}) do
  instruction = "Summarize the provided text."
  {:ok,reply}=OpenAI.chat_completion(%{model: "gpt-4",messages: [%{role: "system",content: instruction},%{role: "user",content: text}]})
  json(conn,%{summary: get_in(reply,["choices",Access.at(0),"message","content"])})
 end
end
