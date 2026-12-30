// Checks that the in-order values read the same both ways. Different shapes can share one in-order sequence.
class Solution {
public:
    bool isReflection(TreeNode* root) {
        vector<int> values;
        collect(root, values);
        return equal(values.begin(), values.end(), values.rbegin());
    }

private:
    void collect(TreeNode* node, vector<int>& values) {
        if (node == nullptr) return;
        collect(node->left, values);
        values.push_back(node->val);
        collect(node->right, values);
    }
};
