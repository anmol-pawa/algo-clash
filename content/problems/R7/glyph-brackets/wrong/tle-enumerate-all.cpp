class Solution {
public:
    vector<long long> glyphBrackets(string expression) {
        const vector<long long>& all = every(expression);
        return {*min_element(all.begin(), all.end()), *max_element(all.begin(), all.end())};
    }

private:
    unordered_map<string, vector<long long>> memo_;

    // Wrong for this size: even with a memo, the lists hold one value per bracketing (Catalan many).
    const vector<long long>& every(const string& s) {
        auto it = memo_.find(s);
        if (it != memo_.end()) return it->second;
        vector<long long> out;
        for (size_t i = 0; i < s.size(); ++i) {
            const char c = s[i];
            if (c != '+' && c != '-' && c != '*') continue;
            const vector<long long> left = every(s.substr(0, i));
            const vector<long long> right = every(s.substr(i + 1));
            for (const long long a : left)
                for (const long long b : right) out.push_back(c == '+' ? a + b : c == '-' ? a - b : a * b);
        }
        if (out.empty()) out.push_back(stoll(s));
        return memo_[s] = out;
    }
};
