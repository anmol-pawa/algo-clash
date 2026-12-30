class Solution {
public:
    TreeNode* flipCrown(TreeNode* root) {
        if (root == nullptr) return nullptr;  // An empty crown is its own mirror image.
        swap(root->left, root->right);
        flipCrown(root->left);
        flipCrown(root->right);
        return root;
    }
};
