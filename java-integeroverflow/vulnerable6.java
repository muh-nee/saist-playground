import org.springframework.web.bind.annotation.*;
import jakarta.validation.constraints.Positive;
@RestController class PublicAllocation {
    @PostMapping("/allocate")
    byte[] allocate(@RequestParam @Positive int count) {
        return new byte[count * 16];
    }
}
