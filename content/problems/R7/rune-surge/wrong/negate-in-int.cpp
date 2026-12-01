class Solution {
public:
    int runeSurge(int base, int n) {
        const long long b = ((long long)base % MOD + MOD) % MOD;
        if (n < 0) {
            // Wrong: -n is computed in int, which overflows for n == INT_MIN (2^31 does not fit).
            // The usual result is INT_MIN again, so the exponent stays negative.
            const int flipped = -n;
            return (int)power(power(b, MOD - 2), flipped);
        }
        return (int)power(b, n);
    }

private:
    static constexpr long long MOD = 1000000007LL;
    long long power(long long b, long long e) {
        if (e <= 0) return 1;
        const long long half = power(b, e / 2);
        const long long square = half * half % MOD;
        return e % 2 == 1 ? square * b % MOD : square;
    }
};
