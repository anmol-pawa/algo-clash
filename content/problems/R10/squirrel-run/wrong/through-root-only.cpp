// Assumes that the longest course passes through the root.
class Solution {
public:
    int longestRun(TreeNode* root) { return height(root->left) + height(root->right); }

private:
    int height(TreeNode* node) {
        if (node == nullptr) return 0;
        return 1 + max(height(node->left), height(node->right));
    }
};
