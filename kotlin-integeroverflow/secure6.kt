import org.springframework.web.bind.annotation.*
data class Macros(val protein: Int, val carbohydrate: Int, val fat: Int)
@RestController class Nutrition {
    @PostMapping("/nutrition/label")
    fun label(@RequestBody body: Macros): String {
        require(body.protein in 0..5000 && body.carbohydrate in 0..5000 && body.fat in 0..5000)
        return (body.protein * 4 + body.carbohydrate * 4 + body.fat * 9).toString()
    }
}
