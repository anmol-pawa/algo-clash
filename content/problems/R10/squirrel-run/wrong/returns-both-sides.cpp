// Returns the whole course to the parent, as if a course could use both sides and still go up.
class Solution {
public:
    int longestRun(TreeNode* root) {
        int best = 0;
        run(root, best);
        return best;
    }

private:
    int run(TreeNode* node, int& best) {
        if (node == nullptr) return 0;
        const int left = run(node->left, best);
        const int right = run(node->right, best);
        best = max(best, left + right);
        return 1 + left + right;
    }
};
