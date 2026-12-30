// Correct, but measures both heights again at every node: O(n * h) steps on a long stem with a big crown.
class Solution {
public:
    int longestRun(TreeNode* root) {
        if (root == nullptr) return 0;
        const int here = height(root->left) + height(root->right);
        return max({here, longestRun(root->left), longestRun(root->right)});
    }

private:
    int height(TreeNode* node) {
        if (node == nullptr) return 0;
        return 1 + max(height(node->left), height(node->right));
    }
};
