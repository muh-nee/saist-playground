import org.springframework.web.bind.annotation.*
@RestController class NutritionLabels {
    @GetMapping("/nutrition/protein-label")
    fun label(@RequestParam proteinGrams: Double): String = "${(proteinGrams * 4).toInt()} kcal"
}
