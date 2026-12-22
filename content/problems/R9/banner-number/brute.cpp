class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        sort(parts.begin(), parts.end());
        string best;
        do {
            string banner;
            for (const string& part : parts) banner += part;
            best = max(best, banner);  // Every order has the same length, so text order is numeric order.
        } while (next_permutation(parts.begin(), parts.end()));
        return best[0] == '0' ? "0" : best;
    }
};
