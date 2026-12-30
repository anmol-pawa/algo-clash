// Correct, but measures both subtrees again at every node: O(n * h) steps on a long stem with a big crown.
class Solution {
public:
    int countSwaying(TreeNode* root, int slack) {
        if (root == nullptr) return 0;
        const int here = abs(height(root->left) - height(root->right)) > slack ? 1 : 0;
        return here + countSwaying(root->left, slack) + countSwaying(root->right, slack);
    }

private:
    int height(TreeNode* node) {
        if (node == nullptr) return 0;
        return 1 + max(height(node->left), height(node->right));
    }
};
