import org.springframework.web.bind.annotation.*
@RestController class WidenCount {
    @GetMapping("/widen")
    fun widen(@RequestParam count: Int): Long = count.toLong()
}
