class Solution {
public:
    int runeSurge(int base, int n) {
        // Wrong: base % MOD stays negative for a negative base, so odd powers come out negative.
        const long long b = (long long)base % MOD;
        const long long e = n;
        if (e < 0) return (int)power(power(b, MOD - 2), -e);
        return (int)power(b, e);
    }

private:
    static constexpr long long MOD = 1000000007LL;
    long long power(long long b, long long e) {
        if (e == 0) return 1;
        const long long half = power(b, e / 2);
        const long long square = half * half % MOD;
        return e % 2 == 1 ? square * b % MOD : square;
    }
};
