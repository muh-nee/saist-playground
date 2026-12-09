import org.springframework.http.*
import org.springframework.web.HttpMediaTypeNotSupportedException
import org.springframework.web.bind.annotation.*
@RestControllerAdvice class ProtocolErrors {
    @ExceptionHandler(HttpMediaTypeNotSupportedException::class)
    fun unsupported(ex: HttpMediaTypeNotSupportedException): ResponseEntity<String> =
        ResponseEntity.status(HttpStatus.UNSUPPORTED_MEDIA_TYPE).body(ex.message)
}
