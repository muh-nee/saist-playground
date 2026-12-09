import org.springframework.web.bind.annotation.*
@RestController class NumberFormatting {
    @GetMapping("/format-number")
    fun format(@RequestParam digits: String): String = digits.toInt().toString()
}
