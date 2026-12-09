// Lower bound instead of "last at or before": returns the first entry at or after
// the asked time, which is the future, not the past.
class HarbourLog {
public:
    void record(const string& ship, const string& port, int time) { history_[ship].emplace_back(time, port); }

    string lookup(const string& ship, int time) const {
        const auto found = history_.find(ship);
        if (found == history_.end()) return "";
        const auto& entries = found->second;
        int lo = 0;
        int hi = static_cast<int>(entries.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (entries[mid].first < time) lo = mid + 1;
            else hi = mid;
        }
        return lo == static_cast<int>(entries.size()) ? "" : entries[lo].second;
    }

private:
    unordered_map<string, vector<pair<int, string>>> history_;
};
