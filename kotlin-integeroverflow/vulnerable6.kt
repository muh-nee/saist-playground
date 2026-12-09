import org.springframework.web.bind.annotation.*
import jakarta.servlet.http.HttpServletResponse
@RestController class QuotaExport {
    @GetMapping("/public/export")
    fun export(@RequestParam chunks: Int, response: HttpServletResponse) {
        require(chunks > 0)
        val chargedBytes = Math.multiplyExact(chunks.toLong(), 2048L).toInt()
        require(chargedBytes in 1..1_048_576)
        val block = ByteArray(2048)
        repeat(chunks) { response.outputStream.write(block) }
    }
}
