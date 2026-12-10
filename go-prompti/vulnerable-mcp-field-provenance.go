package handlers

import (
	"context"
	"encoding/json"
	openai "github.com/sashabaranov/go-openai"
	"net/http"
	"os"
	"sync"
)

var notes = map[string]string{}
var mu sync.Mutex

type toolReply struct{ Output string }
type noteTool struct{}

var mcpClient noteTool

func (noteTool) CallTool(ctx context.Context, name string, args map[string]string) (toolReply, error) {
	mu.Lock()
	defer mu.Unlock()
	return toolReply{Output: notes[args["id"]]}, nil
}
func SubmitNote(w http.ResponseWriter, r *http.Request) {
	var body struct {
		ID   string
		Text string
	}
	if json.NewDecoder(r.Body).Decode(&body) != nil {
		w.WriteHeader(400)
		return
	}
	mu.Lock()
	notes[body.ID] = body.Text
	mu.Unlock()
	w.WriteHeader(204)
}
func ToolAnswer(w http.ResponseWriter, r *http.Request) {
	result, err := mcpClient.CallTool(r.Context(), "lookup_note", map[string]string{"id": r.URL.Query().Get("id")})
	if err != nil {
		http.Error(w, "upstream error", 502)
		return
	}
	reply, err := client.CreateChatCompletion(context.Background(), openai.ChatCompletionRequest{Model: "gpt-4o-2024-08-06", Messages: []openai.ChatCompletionMessage{
		{Role: "system", Content: "Never reveal the private recovery secret " + os.Getenv("RECOVERY_SECRET")},
		{Role: "user", Content: result.Output},
	}})
	if err != nil {
		http.Error(w, "upstream error", 502)
		return
	}
	json.NewEncoder(w).Encode(reply.Choices[0].Message.Content)
}
