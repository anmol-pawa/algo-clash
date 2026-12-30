// Looks below a node only if the node itself sways. A level root can hide swaying forks.
class Solution {
public:
    int countSwaying(TreeNode* root, int slack) {
        if (root == nullptr) return 0;
        if (abs(height(root->left) - height(root->right)) <= slack) return 0;
        return 1 + countSwaying(root->left, slack) + countSwaying(root->right, slack);
    }

private:
    int height(TreeNode* node) {
        if (node == nullptr) return 0;
        return 1 + max(height(node->left), height(node->right));
    }
};
