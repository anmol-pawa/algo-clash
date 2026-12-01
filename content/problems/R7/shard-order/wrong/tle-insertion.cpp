class Solution {
public:
    vector<int> shardOrder(vector<int>& shards) {
        // Wrong (too slow): insertion sort shifts O(n^2) elements on reversed input.
        for (int i = 1; i < (int)shards.size(); ++i) {
            const int value = shards[i];
            int j = i - 1;
            while (j >= 0 && shards[j] > value) {
                shards[j + 1] = shards[j];
                --j;
            }
            shards[j + 1] = value;
        }
        return shards;
    }
};
