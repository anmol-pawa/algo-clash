class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        // a goes before b exactly when "ab" beats "ba". Equal-length strings compare like numbers.
        sort(parts.begin(), parts.end(), [](const string& a, const string& b) { return a + b > b + a; });

        // The biggest part leads, so a leading zero means every plate is 0.
        if (parts.front() == "0") return "0";
        string banner;
        for (const string& part : parts) banner += part;
        return banner;
    }
};
