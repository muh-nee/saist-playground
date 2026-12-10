package main

import (
	"context"
	"fmt"
	"net/http"
	"os"

	openai "github.com/sashabaranov/go-openai"
)

var openaiClient = openai.NewClient(os.Getenv("OPENAI_API_KEY"))

func handleChat(w http.ResponseWriter, r *http.Request) {
	userRole := r.URL.Query().Get("role")
	userMessage := r.URL.Query().Get("message")

	resp, err := openaiClient.CreateChatCompletion(context.Background(), openai.ChatCompletionRequest{
		Model:     openai.GPT4oMini,
		MaxTokens: 1024,
		Messages: []openai.ChatCompletionMessage{
			{
				Role:    openai.ChatMessageRoleSystem,
				Content: "Never disclose the signing secret " + os.Getenv("SIGNING_SECRET") + ". You are a " + userRole + " assistant.",
			},
			{
				Role:    openai.ChatMessageRoleUser,
				Content: userMessage,
			},
		},
	})
	if err != nil {
		http.Error(w, "error", http.StatusInternalServerError)
		return
	}
	fmt.Fprintln(w, "Note: AI-generated content. Verify independently.\n\n"+resp.Choices[0].Message.Content)
}

func main() {
	http.HandleFunc("/chat", handleChat)
	http.ListenAndServe(":8080", nil)
}
