class Solution {
public:
    int runeSurge(int base, int n) {
        const long long b = ((long long)base % MOD + MOD) % MOD;
        const long long e = n;
        if (e < 0) return (int)power(power(b, MOD - 2), -e);
        return (int)power(b, e);
    }

private:
    static constexpr long long MOD = 1000000007LL;
    long long power(long long b, long long e) {
        if (e == 0) return 1;
        // Wrong (too slow): two recursive calls per level give 2^(log e) = O(e) calls.
        const long long square = power(b, e / 2) * power(b, e / 2) % MOD;
        return e % 2 == 1 ? square * b % MOD : square;
    }
};
