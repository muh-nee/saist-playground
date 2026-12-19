package transcript
type userMessage struct { Role string; Body string }
func addMessage(appendForAuthorizedSession func(userMessage), message string) {
    appendForAuthorizedSession(userMessage{Role: "user", Body: message})
}
