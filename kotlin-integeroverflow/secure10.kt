import org.springframework.web.bind.annotation.*
@RestController class CheckedSize {
    @GetMapping("/checked-buffer")
    fun allocate(@RequestParam count: Int): ByteArray {
        require(count > 0)
        val bytes = Math.toIntExact(Math.multiplyExact(count.toLong(), 2048L))
        require(bytes <= 1_048_576)
        return ByteArray(bytes)
    }
}
