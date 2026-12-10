class Solution {
public:
    vector<int> convoySplit(const vector<int>& loads, int k) {
        vector<int> cur;
        bestCost = LLONG_MAX;
        bestSizes.clear();
        search(loads, 0, k, 0, cur);
        return bestSizes;
    }

private:
    long long bestCost = LLONG_MAX;
    vector<int> bestSizes;

    // Tries every way to cut the wagons into k non-empty groups, longest first group first.
    void search(const vector<int>& loads, int start, int k, long long heaviest, vector<int>& cur) {
        const int n = static_cast<int>(loads.size());
        const int left = k - static_cast<int>(cur.size());
        if (left == 0) {
            if (start != n) return;
            // Strictly smaller cost wins; on a tie, keep the first found (lexicographically largest sizes).
            if (heaviest < bestCost) { bestCost = heaviest; bestSizes = cur; }
            return;
        }
        for (int len = n - start - (left - 1); len >= 1; --len) {
            long long sum = 0;
            for (int i = start; i < start + len; ++i) sum += loads[i];
            cur.push_back(len);
            search(loads, start + len, k, max(heaviest, sum), cur);
            cur.pop_back();
        }
    }
};
