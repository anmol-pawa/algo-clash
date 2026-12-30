class Solution {
public:
    bool isReflection(TreeNode* root) {
        return root == nullptr || mirrored(root->left, root->right);
    }

private:
    // True if the trees `a` and `b` are mirror images of each other.
    bool mirrored(const TreeNode* a, const TreeNode* b) {
        if (a == nullptr || b == nullptr) return a == b;  // Both missing, or a shape mismatch.
        return a->val == b->val && mirrored(a->left, b->right) && mirrored(a->right, b->left);
    }
};
