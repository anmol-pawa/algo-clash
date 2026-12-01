class Solution {
public:
    vector<long long> glyphBrackets(string expression) {
        const vector<long long> all = every(expression);
        return {*min_element(all.begin(), all.end()), *max_element(all.begin(), all.end())};
    }

private:
    // Every value of every bracketing, by splitting the text at each operator (no memo).
    vector<long long> every(const string& s) {
        vector<long long> out;
        for (size_t i = 0; i < s.size(); ++i) {
            const char c = s[i];
            if (c != '+' && c != '-' && c != '*') continue;
            for (const long long a : every(s.substr(0, i)))
                for (const long long b : every(s.substr(i + 1)))
                    out.push_back(c == '+' ? a + b : c == '-' ? a - b : a * b);
        }
        if (out.empty()) out.push_back(stoll(s));
        return out;
    }
};
