import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
final class ClientInUseException extends RuntimeException {
    ClientInUseException(String callerClientId) { super("Cannot connect client: " + callerClientId); }
}
@RestController class ClientConnection {
    @PostMapping("/public/client/{clientId}")
    ResponseEntity<String> connect(@PathVariable String clientId) {
        try { throw new ClientInUseException(clientId); }
        catch (ClientInUseException e) { return ResponseEntity.status(409).body(e.getMessage()); }
    }
}
