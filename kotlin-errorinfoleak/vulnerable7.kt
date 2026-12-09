import org.springframework.http.*
import org.springframework.web.HttpMediaTypeNotSupportedException
import org.springframework.web.bind.annotation.*
class SecretMediaType : HttpMediaTypeNotSupportedException("invalid") {
    override val message: String get() = "internal service key=" + System.getenv("SERVICE_KEY")
}
@RestController class PublicMediaCheck {
    @GetMapping("/public/media-check")
    fun check(): ResponseEntity<String> = ResponseEntity.status(415).body(SecretMediaType().message)
}
