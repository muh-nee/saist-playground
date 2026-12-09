class DisplayRemaining {
    int remaining(double stored, double replaced) {
        return (int) (1440 - (stored - replaced));
    }
}
