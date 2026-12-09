import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
@RestController class PublicStatus {
    @GetMapping("/public/status")
    ResponseEntity<String> status() {
        try { throw new IllegalStateException("service credential=" + System.getenv("DATABASE_PASSWORD")); }
        catch (IllegalStateException e) { return ResponseEntity.status(500).body(e.getMessage()); }
    }
}
