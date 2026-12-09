import android.content.Intent
data class LogItem(val id: String)
fun receive(intent: Intent) {
    val item = LogItem(intent.getStringExtra("id") ?: return)
    android.util.Log.e("Import", "Unable to import item ${item.id}")
}
