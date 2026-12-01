// Wrong: no memo, so shared sub-ranges are re-solved exponentially often.
class Solution {
public:
    vector<long long> glyphBrackets(string expression) {
        // Tokenise: ops_[i] sits between nums_[i] and nums_[i + 1].
        nums_.clear();
        ops_.clear();
        for (size_t i = 0; i < expression.size();) {
            if (isdigit(static_cast<unsigned char>(expression[i]))) {
                long long value = 0;
                while (i < expression.size() && isdigit(static_cast<unsigned char>(expression[i]))) {
                    value = value * 10 + (expression[i] - '0');
                    ++i;
                }
                nums_.push_back(value);
            } else {
                ops_.push_back(expression[i]);
                ++i;
            }
        }
        const int n = static_cast<int>(nums_.size());
        low_.assign(n, vector<long long>(n));
        high_.assign(n, vector<long long>(n));
        done_.assign(n, vector<bool>(n, false));
        solve(0, n - 1);
        return {low_[0][n - 1], high_[0][n - 1]};
    }

private:
    vector<long long> nums_;
    vector<char> ops_;
    vector<vector<long long>> low_, high_;  // extremes over every bracketing of nums_[i..j]
    vector<vector<bool>> done_;

    void solve(int i, int j) {
        done_[i][j] = true;
        if (i == j) {
            low_[i][j] = high_[i][j] = nums_[i];
            return;
        }
        long long best = LLONG_MIN, worst = LLONG_MAX;
        // The last operator applied splits the range into [i, k] and [k + 1, j].
        for (int k = i; k < j; ++k) {
            solve(i, k);
            solve(k + 1, j);
            const long long aLo = low_[i][k], aHi = high_[i][k];
            const long long bLo = low_[k + 1][j], bHi = high_[k + 1][j];
            long long lo = 0, hi = 0;
            if (ops_[k] == '+') {
                lo = aLo + bLo;
                hi = aHi + bHi;
            } else if (ops_[k] == '-') {
                lo = aLo - bHi;  // smallest minus largest
                hi = aHi - bLo;
            } else {
                // a * b is monotone in each factor, so its extremes sit at corners.
                const long long c[4] = {aLo * bLo, aLo * bHi, aHi * bLo, aHi * bHi};
                lo = *min_element(c, c + 4);
                hi = *max_element(c, c + 4);
            }
            worst = min(worst, lo);
            best = max(best, hi);
        }
        low_[i][j] = worst;
        high_[i][j] = best;
    }
};
