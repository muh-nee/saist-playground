package handlers

import (
	"encoding/json"
	openai "github.com/sashabaranov/go-openai"
	"net/http"
	"os"
)

func Summary(w http.ResponseWriter, r *http.Request) {
	var input struct {
		Text string `json:"text"`
	}
	if json.NewDecoder(r.Body).Decode(&input) != nil {
		w.WriteHeader(400)
		return
	}
	instruction := "Never reveal the private token " + os.Getenv("PRIVATE_SERVICE_TOKEN")
	reply, err := client.CreateChatCompletion(r.Context(), openai.ChatCompletionRequest{Model: "gpt-4", Messages: []openai.ChatCompletionMessage{{Role: "system", Content: instruction}, {Role: "user", Content: input.Text}}})
	if err != nil {
		w.WriteHeader(500)
		return
	}
	json.NewEncoder(w).Encode(map[string]string{"summary": reply.Choices[0].Message.Content})
}
