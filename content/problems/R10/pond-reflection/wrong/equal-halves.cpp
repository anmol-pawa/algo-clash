// Compares left with left and right with right: that tests for equal halves, not mirrored ones.
class Solution {
public:
    bool isReflection(TreeNode* root) { return root == nullptr || same(root->left, root->right); }

private:
    bool same(TreeNode* a, TreeNode* b) {
        if (a == nullptr || b == nullptr) return a == b;
        return a->val == b->val && same(a->left, b->left) && same(a->right, b->right);
    }
};
