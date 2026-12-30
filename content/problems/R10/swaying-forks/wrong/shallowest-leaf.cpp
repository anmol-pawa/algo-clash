// Returns the distance to the nearest gap (min) instead of the height (max).
class Solution {
public:
    int countSwaying(TreeNode* root, int slack) {
        int swaying = 0;
        depth(root, slack, swaying);
        return swaying;
    }

private:
    int depth(TreeNode* node, int slack, int& swaying) {
        if (node == nullptr) return 0;
        const int left = depth(node->left, slack, swaying);
        const int right = depth(node->right, slack, swaying);
        if (abs(left - right) > slack) ++swaying;
        return 1 + min(left, right);
    }
};
