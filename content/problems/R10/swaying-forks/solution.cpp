class Solution {
public:
    int countSwaying(TreeNode* root, int slack) {
        int swaying = 0;
        height(root, slack, swaying);
        return swaying;
    }

private:
    // Returns the height of the subtree and adds its swaying nodes to `swaying`.
    int height(const TreeNode* node, int slack, int& swaying) {
        if (node == nullptr) return 0;
        const int left = height(node->left, slack, swaying);
        const int right = height(node->right, slack, swaying);
        if (abs(left - right) > slack) ++swaying;
        return 1 + max(left, right);
    }
};
