class Solution {
public:
    // Visits every node and measures both of its subtrees level by level.
    int countSwaying(TreeNode* root, int slack) {
        if (root == nullptr) return 0;
        const int difference = abs(levels(root->left) - levels(root->right));
        return (difference > slack ? 1 : 0) + countSwaying(root->left, slack) + countSwaying(root->right, slack);
    }

private:
    int levels(TreeNode* top) {
        queue<TreeNode*> waiting;
        if (top != nullptr) waiting.push(top);
        int count = 0;
        while (!waiting.empty()) {
            ++count;
            for (size_t left = waiting.size(); left > 0; --left) {
                TreeNode* node = waiting.front();
                waiting.pop();
                if (node->left != nullptr) waiting.push(node->left);
                if (node->right != nullptr) waiting.push(node->right);
            }
        }
        return count;
    }
};
