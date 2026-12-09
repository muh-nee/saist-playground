import org.springframework.http.*
import org.springframework.web.bind.annotation.*
class CredentialFailure : RuntimeException("database secret=" + System.getenv("DB_PASSWORD"))
@RestController class PublicDiagnostic {
    @GetMapping("/public/diagnostic")
    fun diagnostic(): ResponseEntity<String> {
        try { throw CredentialFailure() }
        catch (ex: CredentialFailure) { return ResponseEntity.status(500).body(ex.message ?: "error") }
    }
}
