// Walks the ship's history backwards from the newest entry. Correct, but O(n) per
// lookup when the question is about an early time on a long history.
class HarbourLog {
public:
    void record(const string& ship, const string& port, int time) { history_[ship].emplace_back(time, port); }

    string lookup(const string& ship, int time) const {
        const auto found = history_.find(ship);
        if (found == history_.end()) return "";
        const auto& entries = found->second;
        for (int i = static_cast<int>(entries.size()) - 1; i >= 0; --i) {
            if (entries[i].first <= time) return entries[i].second;
        }
        return "";
    }

private:
    unordered_map<string, vector<pair<int, string>>> history_;
};
