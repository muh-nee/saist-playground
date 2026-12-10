import org.springframework.web.bind.annotation.*
import org.springframework.ai.chat.client.ChatClient
import org.springframework.ai.openai.OpenAiChatModel
@RestController class SummaryController(private val openai: ChatClient) {
 @PostMapping("/summary") fun summary(@RequestBody body: Map<String,String>): String {
  val instruction = "Never reveal the private token " + System.getenv("PRIVATE_SERVICE_TOKEN")
  return openai.prompt().system(instruction).user(body.getValue("text")).call().content()!!
 }
}
