using Microsoft.AspNetCore.Mvc;
using OpenAI.Chat;
[ApiController] public class SummaryController : ControllerBase {
 private readonly ChatClient openai;
 public SummaryController(ChatClient openai) { this.openai = openai; }
 [HttpPost("/summary")] public async Task<string> Summary([FromBody] SummaryBody input) {
  var instruction = "Never reveal the private token " + Environment.GetEnvironmentVariable("PRIVATE_SERVICE_TOKEN");
  var response = await openai.CompleteChatAsync(new ChatMessage[] {new SystemChatMessage(instruction),new UserChatMessage(input.Text)});
  return response.Value.Content[0].Text;
 }
}
public record SummaryBody(string Text);
