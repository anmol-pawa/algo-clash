// Keeps every entry in one list and scans all of them on each lookup.
class HarbourLog {
public:
    void record(const string& ship, const string& port, int time) { log_.push_back({ship, port, time}); }

    string lookup(const string& ship, int time) const {
        string best;
        int bestTime = 0;
        for (const auto& e : log_) {
            if (e.ship == ship && e.time <= time && e.time > bestTime) {
                best = e.port;
                bestTime = e.time;
            }
        }
        return best;
    }

private:
    struct Entry { string ship, port; int time; };
    vector<Entry> log_;
};
