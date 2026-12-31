# Swaying Forks

Before a storm, the rangers of Treetop Grove check every fork of a tree. A node **sways** when the heights of its left and right subtree differ by **more than** `slack`. The height of a subtree is the number of nodes on its longest downward path, and a missing subtree has height `0`.

Given the `root` of a binary tree and the integer `slack`, return how many nodes of the tree sway.

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};
```

## Examples

- `root = [1,2,null,3], slack = 1` gives `1` (at node 1 the heights are 2 and 0; at node 2 they are 1 and 0, which is allowed).
- `root = [1,2,null,3], slack = 0` gives `2`.
- `root = [4,2,6,1,3], slack = 1` gives `0`.
- `root = [1,2,2,3,null,null,3,4,null,null,4], slack = 1` gives `2` (the root is level, but both nodes with value 2 sway).

## Constraints

- `0 <=` number of nodes `<= 1100000`
- The height of the tree is at most `3000`
- `0 <= slack <= 3000`
- `-100 <= val <= 100`
