private suspend fun collectPage(limit: Int, cursor: Cursor): Page {
    val records = repository.readPage(cursor, limit + 1)
    return Page(records.take(limit), records.size > limit)
}
