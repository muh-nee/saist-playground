import java.nio.file.Path
import org.gradle.api.DefaultTask
abstract class DiffReportTask : DefaultTask() {
    fun changedLines(repo: Path): List<LongRange> {
        val diff = ProcessBuilder("git", "diff", "--unified=0", "HEAD", "--", "src")
            .directory(repo.toFile()).start().inputStream.bufferedReader().readText()
        val hunk = Regex("^@@ -\\d+(?:,\\d+)? \\+(\\d+)(?:,(\\d+))? @@")
        return diff.lineSequence().mapNotNull { line ->
            val match = hunk.find(line) ?: return@mapNotNull null
            val start = match.groupValues[1].toIntOrNull() ?: return@mapNotNull null
            val count = match.groupValues[2].ifEmpty { "1" }.toIntOrNull() ?: return@mapNotNull null
            start.toLong() until (start.toLong() + count.toLong())
        }.toList().also { logger.lifecycle("Changed-line report: {}", it) }
    }
}
