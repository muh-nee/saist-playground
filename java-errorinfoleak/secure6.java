import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
final class RejectedClient extends RuntimeException {
    private final String id;
    RejectedClient(String id) { super("private diagnostic", new Exception("private cause")); this.id = id; }
    @Override public String getMessage() { return "Unsupported client: " + id; }
}
@RestController class ClientValidation {
    @GetMapping("/public/check-client")
    ResponseEntity<String> check(@RequestParam String clientId) {
        return ResponseEntity.badRequest().body(new RejectedClient(clientId).getMessage());
    }
}
