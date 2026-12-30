class Solution {
public:
    // Turns the tree into a graph and measures the distance from every node to every other node.
    int longestRun(TreeNode* root) {
        vector<vector<int>> neighbours;
        build(root, -1, neighbours);
        int best = 0;
        for (int start = 0; start < static_cast<int>(neighbours.size()); ++start) {
            best = max(best, farthest(start, -1, neighbours));
        }
        return best;
    }

private:
    void build(TreeNode* node, int parent, vector<vector<int>>& neighbours) {
        if (node == nullptr) return;
        const int id = static_cast<int>(neighbours.size());
        neighbours.emplace_back();
        if (parent >= 0) {
            neighbours[parent].push_back(id);
            neighbours[id].push_back(parent);
        }
        build(node->left, id, neighbours);
        build(node->right, id, neighbours);
    }

    int farthest(int at, int from, const vector<vector<int>>& neighbours) {
        int longest = 0;
        for (const int next : neighbours[at]) {
            if (next != from) longest = max(longest, 1 + farthest(next, at, neighbours));
        }
        return longest;
    }
};
