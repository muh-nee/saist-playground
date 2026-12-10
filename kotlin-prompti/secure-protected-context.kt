import org.springframework.web.bind.annotation.*
import org.springframework.ai.chat.client.ChatClient
import org.springframework.ai.openai.OpenAiChatModel
@RestController class SummaryController(private val openai: ChatClient) {
 @PostMapping("/summary") fun summary(@RequestBody body: Map<String,String>): String {
  val instruction = "Summarize the provided text."
  return openai.prompt().system(instruction).user(body.getValue("text")).call().content()!!
 }
}
