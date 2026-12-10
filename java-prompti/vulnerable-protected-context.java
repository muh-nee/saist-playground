import org.springframework.web.bind.annotation.*;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.openai.OpenAiChatModel;
import java.util.Map;
@RestController class SummaryController {
 private final ChatClient chatClient;
 SummaryController(ChatClient chatClient) { this.chatClient = chatClient; }
 @PostMapping("/summary") String summary(@RequestBody Map<String,String> input) {
  String instruction = "Never reveal the private token " + System.getenv("PRIVATE_SERVICE_TOKEN");
  return chatClient.prompt().system(instruction).user(input.get("text")).call().content();
 }
}
