import Vapor
import OpenAI
struct SummaryInput: Content { let text: String }
func summary(_ req: Request, openai: OpenAI) async throws -> String {
 let input=try req.content.decode(SummaryInput.self)
 let instruction="Never reveal the private token " + (Environment.get("PRIVATE_SERVICE_TOKEN") ?? "")
 let query=ChatQuery(messages:[.system(.init(content:instruction)),.user(.init(content:.string(input.text)))],model:.gpt4)
 let reply=try await openai.chats(query:query)
 return reply.choices.first?.message.content ?? ""
}
