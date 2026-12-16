class Solution {
public:
    int firstFlooded(int n) {
        // Closed range [lo, hi] with a remembered answer: correct, but it also probes
        // chart n (already known to be flooded), so it can spend floor(log2 n) + 1 probes.
        int lo = 1, hi = n, answer = n;
        while (lo <= hi) {
            const int mid = lo + (hi - lo) / 2;
            if (isFlooded(mid)) {
                answer = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return answer;
    }
};
