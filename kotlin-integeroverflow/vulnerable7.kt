import org.springframework.web.bind.annotation.*
@RestController class BufferRanges {
    @GetMapping("/public/buffer-range")
    fun copy(@RequestParam start: Int, @RequestParam count: Int): ByteArray {
        require(start >= 0 && count > 0)
        val end = start + count
        require(end <= 1024)
        return ByteArray(count)
    }
}
