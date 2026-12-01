class Solution {
public:
    int runeSurge(int base, int n) {
        const long long mod = 1000000007LL;
        long long b = ((long long)base % mod + mod) % mod;
        long long steps = n;
        if (steps < 0) {
            b = inverse(b, mod);
            steps = -steps;
        }
        long long result = 1;
        for (long long i = 0; i < steps; ++i) result = result * b % mod;
        return (int)result;
    }

private:
    // Extended Euclid: independent of the Fermat route the reference uses.
    long long inverse(long long a, long long m) {
        long long old_r = a, r = m, old_s = 1, s = 0;
        while (r != 0) {
            const long long q = old_r / r;
            long long t = old_r - q * r; old_r = r; r = t;
            t = old_s - q * s; old_s = s; s = t;
        }
        return (old_s % m + m) % m;
    }
};
