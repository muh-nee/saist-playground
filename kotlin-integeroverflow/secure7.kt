import java.nio.file.Path
import org.gradle.api.DefaultTask
abstract class DiffReportTask : DefaultTask() {
    fun changedLines(repo: Path): List<IntRange> {
        val diff = ProcessBuilder("git", "diff", "--unified=0", "HEAD", "--", "src")
            .directory(repo.toFile()).start().inputStream.bufferedReader().readText()
        val hunk = Regex("@@ -\\d+(?:,\\d+)? \\+(\\d+),(\\d+) @@")
        return hunk.findAll(diff).map { match ->
            val start = match.groupValues[1].toInt()
            val count = match.groupValues[2].toInt()
            start until (start + count)
        }.toList().also { logger.lifecycle("Changed-line report: {}", it) }
    }
}
