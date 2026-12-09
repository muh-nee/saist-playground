import org.springframework.web.bind.annotation.*
@RestController class PublicPageSize {
    @GetMapping("/page-size")
    fun pageSize(@RequestParam limit: Int): String {
        require(limit > 0)
        return (limit + 1).toString()
    }
}
