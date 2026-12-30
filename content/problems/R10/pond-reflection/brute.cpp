class Solution {
public:
    // Writes the tree down twice, once left-first and once right-first, with missing children marked.
    bool isReflection(TreeNode* root) {
        string leftFirst, rightFirst;
        write(root, true, leftFirst);
        write(root, false, rightFirst);
        return leftFirst == rightFirst;
    }

private:
    void write(TreeNode* node, bool leftFirst, string& out) {
        if (node == nullptr) {
            out += "#,";
            return;
        }
        out += to_string(node->val) + ",";
        write(leftFirst ? node->left : node->right, leftFirst, out);
        write(leftFirst ? node->right : node->left, leftFirst, out);
    }
};
