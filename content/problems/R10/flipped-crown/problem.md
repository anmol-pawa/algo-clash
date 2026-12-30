# Flipped Crown

Every autumn the gardeners of Treetop Grove turn a tree's crown around: seen from the path, whatever grew on the left must grow on the right, and the other way round. This holds at **every** fork of the tree, not only at the first one above the ground.

Given the `root` of a binary tree, swap the left and right child of every node and return the root. You may change the tree in place. An empty tree stays empty.

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};
```

## Examples

- `root = [5,3,8,1,4]` gives `[5,8,3,null,null,4,1]`.
- `root = [1,2]` gives `[1,null,2]` (the missing child changes sides too).
- `root = [7]` gives `[7]`.
- `root = []` gives `[]`.

## Constraints

- `0 <=` number of nodes `<= 65535`
- The height of the tree is at most `3000`
- `-100 <= val <= 100`
