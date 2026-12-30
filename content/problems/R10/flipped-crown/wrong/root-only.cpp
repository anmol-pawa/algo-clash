// Swaps the two children of the root and stops there.
class Solution {
public:
    TreeNode* flipCrown(TreeNode* root) {
        if (root != nullptr) swap(root->left, root->right);
        return root;
    }
};
