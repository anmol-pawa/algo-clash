// Overwrites the left child before the right side has read it, so one subtree is lost.
class Solution {
public:
    TreeNode* flipCrown(TreeNode* root) {
        if (root == nullptr) return nullptr;
        root->left = flipCrown(root->right);
        root->right = flipCrown(root->left);
        return root;
    }
};
