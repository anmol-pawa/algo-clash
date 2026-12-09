// Answers only when an entry has exactly the asked time; misses "at or before".
class HarbourLog {
public:
    void record(const string& ship, const string& port, int time) { history_[ship][time] = port; }

    string lookup(const string& ship, int time) const {
        const auto found = history_.find(ship);
        if (found == history_.end()) return "";
        const auto entry = found->second.find(time);
        return entry == found->second.end() ? "" : entry->second;
    }

private:
    unordered_map<string, map<int, string>> history_;
};
