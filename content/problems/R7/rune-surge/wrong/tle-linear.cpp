class Solution {
public:
    int runeSurge(int base, int n) {
        // Wrong (too slow): one multiplication per surge, up to 2^31 of them.
        const long long mod = 1000000007LL;
        long long b = ((long long)base % mod + mod) % mod;
        long long e = n;
        if (e < 0) {
            long long inv = 1;
            for (long long i = 0; i < mod - 2; ++i) inv = inv * b % mod;
            b = inv;
            e = -e;
        }
        long long result = 1;
        for (long long i = 0; i < e; ++i) result = result * b % mod;
        return (int)result;
    }
};
