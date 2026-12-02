class Solution {
public:
    vector<int> shadowCensus(vector<int>& heights) {
        const int n = static_cast<int>(heights.size());
        vector<int> covered(n, 0);
        nodes_.clear();
        nodes_.reserve(n);
        int root = -1;
        // Insert from the east; each node knows how many values went into its left subtree.
        for (int i = n - 1; i >= 0; --i) root = insert(root, heights[i], covered[i]);
        return covered;
    }

private:
    struct Node {
        int value;
        int leftSize = 0;  // values in the left subtree (all smaller)
        int dup = 1;       // copies of this value
        int left = -1, right = -1;
    };
    vector<Node> nodes_;

    // Too slow: the tree is not balanced, so sorted input builds a path of depth n: O(n^2).
    int insert(int root, int value, int& smaller) {
        if (root == -1) {
            nodes_.push_back({value});
            return static_cast<int>(nodes_.size()) - 1;
        }
        int cur = root;
        while (true) {
            Node& node = nodes_[cur];
            if (value == node.value) {
                smaller += node.leftSize;
                ++node.dup;
                return root;
            }
            if (value < node.value) {
                ++node.leftSize;
                if (node.left == -1) {
                    nodes_.push_back({value});
                    nodes_[cur].left = static_cast<int>(nodes_.size()) - 1;
                    return root;
                }
                cur = node.left;
            } else {
                smaller += node.leftSize + node.dup;
                if (node.right == -1) {
                    nodes_.push_back({value});
                    nodes_[cur].right = static_cast<int>(nodes_.size()) - 1;
                    return root;
                }
                cur = node.right;
            }
        }
    }
};
