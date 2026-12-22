class Solution {
public:
    vector<int> corralCall(const vector<int>& brands, const vector<int>& called) {
        vector<int> left(brands);
        vector<int> entry;
        const auto letIn = [&](int brand) {
            for (const int b : left) {
                if (b == brand) entry.push_back(b);
            }
            left.erase(remove(left.begin(), left.end(), brand), left.end());
        };
        for (const int brand : called) letIn(brand);
        while (!left.empty()) {
            // Recount every remaining herd to find the next one.
            int best = left[0];
            for (const int b : left) {
                const auto size = count(left.begin(), left.end(), b);
                const auto bestSize = count(left.begin(), left.end(), best);
                if (size > bestSize || (size == bestSize && b < best)) best = b;
            }
            letIn(best);
        }
        return entry;
    }
};
