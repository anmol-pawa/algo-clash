# Pond Reflection

A still pond lies next to an old tree in the Grove. The keeper claims that the tree is so regular that its left half looks exactly like the reflection of its right half.

Given the `root` of a binary tree, return `true` if the tree is a **mirror image of itself** around its centre line, and `false` otherwise. Both the shape and the values must match: a node on the left needs a partner with the same value at the mirrored position on the right. An empty tree counts as a mirror image.

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};
```

## Examples

- `root = [1,2,2,3,4,4,3]` gives `true`.
- `root = [1,2,2,null,3,null,3]` gives `false` (both nodes with value 3 are right children, so they are not mirrored).
- `root = [6,2,5]` gives `false`.
- `root = [1]` gives `true`.

## Constraints

- `0 <=` number of nodes `<= 65535`
- The height of the tree is at most `3000`
- `-100 <= val <= 100`
