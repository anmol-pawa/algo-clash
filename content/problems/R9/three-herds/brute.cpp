class Solution {
public:
    void threeHerds(vector<int>& line) {
        vector<int> sorted;
        for (int tag = 0; tag <= 2; ++tag) {
            for (const int animal : line) {
                if (animal == tag) sorted.push_back(animal);
            }
        }
        line = sorted;
    }
};
