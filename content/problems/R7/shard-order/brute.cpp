class Solution {
public:
    vector<int> shardOrder(vector<int>& shards) {
        vector<int> sorted(shards);
        sort(sorted.begin(), sorted.end());
        return sorted;
    }
};
