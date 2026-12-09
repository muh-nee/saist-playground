import org.springframework.web.bind.annotation.*

private const val BLOCK_SIZE = 4096

@RestController
class BufferController {
    @GetMapping("/buffer")
    fun allocate(@RequestParam count: Int): ByteArray {
        require(count > 0)
        val size = Math.multiplyExact(count, BLOCK_SIZE)
        return ByteArray(size)  // ArithmeticException on overflow
    }
}
