class Solution {
public:
    int runeSurge(int base, int n) {
        const long long b = ((long long)base % MOD + MOD) % MOD;
        const long long e = n;
        // Wrong: an ebb should divide, but this multiplies |n| times instead.
        return (int)power(b, e < 0 ? -e : e);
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
