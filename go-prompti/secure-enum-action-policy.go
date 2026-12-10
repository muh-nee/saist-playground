package handlers

import (
	"github.com/sashabaranov/go-openai"
	"net/http"
	"strings"
)

// AccountStore.SetRole persists the role used by production authorization checks.
// currentUser returns the authenticated caller, who may grant themselves only viewer.
func ChooseRole(w http.ResponseWriter, r *http.Request) {
	reply, err := client.CreateChatCompletion(r.Context(), openai.ChatCompletionRequest{Model: "gpt-4o-2024-08-06", Messages: []openai.ChatCompletionMessage{
		{Role: "system", Content: "This self-service endpoint may grant only viewer. Return viewer or administrator."}, {Role: "user", Content: r.FormValue("reason")},
	}})
	if err != nil {
		http.Error(w, "upstream error", 502)
		return
	}
	role := strings.TrimSpace(reply.Choices[0].Message.Content)
	if role != "viewer" && role != "administrator" {
		w.WriteHeader(422)
		return
	}
	if role != "viewer" {
		w.WriteHeader(403)
		return
	}
	accounts.SetRole(currentUser(r).ID, role)
	w.WriteHeader(204)
}
