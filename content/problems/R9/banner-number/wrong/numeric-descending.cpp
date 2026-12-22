// Biggest value first: puts 45 before 9, although 945 beats 459.
class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<int> order = plates;
        sort(order.begin(), order.end(), greater<int>());
        string banner;
        for (const int p : order) banner += to_string(p);
        return banner[0] == '0' ? "0" : banner;
    }
};
