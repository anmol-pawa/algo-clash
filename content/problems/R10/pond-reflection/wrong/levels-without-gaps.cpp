// Checks that every level is a palindrome, but skips the missing children, so the gaps are never compared.
class Solution {
public:
    bool isReflection(TreeNode* root) {
        vector<TreeNode*> level;
        if (root != nullptr) level.push_back(root);
        while (!level.empty()) {
            for (size_t i = 0, j = level.size() - 1; i < j; ++i, --j) {
                if (level[i]->val != level[j]->val) return false;
            }
            vector<TreeNode*> next;
            for (TreeNode* node : level) {
                if (node->left != nullptr) next.push_back(node->left);
                if (node->right != nullptr) next.push_back(node->right);
            }
            level = next;
        }
        return true;
    }
};
