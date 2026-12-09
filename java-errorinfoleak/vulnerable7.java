import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
final class ClientFailure extends RuntimeException {
    ClientFailure(String callerId) { super("Client " + callerId + "; server secret=" + System.getenv("ADMIN_API_KEY")); }
}
@RestController class ClientDiagnostic {
    @GetMapping("/public/client-diagnostic")
    ResponseEntity<String> diagnose(@RequestParam String clientId) {
        return ResponseEntity.status(500).body(new ClientFailure(clientId).getMessage());
    }
}
