class Solution {
public:
    int longestRun(TreeNode* root) {
        int best = 0;
        height(root, best);
        return best;
    }

private:
    // Returns the number of nodes on the longest downward path from `node`, and raises `best`
    // to the longest course that turns at any node of this subtree.
    int height(const TreeNode* node, int& best) {
        if (node == nullptr) return 0;
        const int left = height(node->left, best);
        const int right = height(node->right, best);
        best = max(best, left + right);  // Branches down the left side plus branches down the right.
        return 1 + max(left, right);     // The parent can extend only one of the two sides.
    }
};
