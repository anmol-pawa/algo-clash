class Solution {
public:
    long long shatteredMirrors(vector<int>& shards, int k) {
        // Too slow: about 5 * 10^9 pair checks when n = 10^5.
        long long count = 0;
        for (size_t i = 0; i < shards.size(); ++i)
            for (size_t j = i + 1; j < shards.size(); ++j)
                if (shards[i] > static_cast<long long>(k) * shards[j]) ++count;
        return count;
    }
};
