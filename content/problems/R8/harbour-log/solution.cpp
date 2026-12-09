class HarbourLog {
public:
    void record(const string& ship, const string& port, int time) {
        // Times arrive strictly increasing, so appending keeps every ship's history sorted by time.
        history_[ship].emplace_back(time, port);
    }

    string lookup(const string& ship, int time) const {
        const auto found = history_.find(ship);
        if (found == history_.end()) return "";
        const auto& entries = found->second;
        // Half-open search for the first entry with a time strictly after `time` (an upper bound).
        // Everything before it is at or before `time`, so the answer is the entry just left of it.
        int lo = 0;
        int hi = static_cast<int>(entries.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (entries[mid].first <= time) lo = mid + 1;
            else hi = mid;
        }
        return lo == 0 ? "" : entries[lo - 1].second;
    }

private:
    // ship -> (time, port) entries in increasing time order
    unordered_map<string, vector<pair<int, string>>> history_;
};
