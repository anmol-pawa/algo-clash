class Solution {
public:
    // Builds a new, mirrored tree and leaves the input alone.
    TreeNode* flipCrown(TreeNode* root) {
        if (root == nullptr) return nullptr;
        TreeNode* copy = new TreeNode(root->val);
        copy->left = flipCrown(root->right);
        copy->right = flipCrown(root->left);
        return copy;
    }
};
