fun recordFailure(item: StoredItem, failure: Exception) {
    Timber.e(failure, "Unable to update item ${item.id}")
}
