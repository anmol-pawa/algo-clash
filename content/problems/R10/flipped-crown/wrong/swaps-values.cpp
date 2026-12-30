// Swaps the values of the two children, which leaves the shape of the tree unchanged.
class Solution {
public:
    TreeNode* flipCrown(TreeNode* root) {
        if (root == nullptr) return nullptr;
        if (root->left != nullptr && root->right != nullptr) swap(root->left->val, root->right->val);
        flipCrown(root->left);
        flipCrown(root->right);
        return root;
    }
};
