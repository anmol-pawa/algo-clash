// Counts the nodes on the course instead of the branches between them: always one too many.
class Solution {
public:
    int longestRun(TreeNode* root) {
        int best = 0;
        height(root, best);
        return best;
    }

private:
    int height(TreeNode* node, int& best) {
        if (node == nullptr) return 0;
        const int left = height(node->left, best);
        const int right = height(node->right, best);
        best = max(best, left + right + 1);
        return 1 + max(left, right);
    }
};
