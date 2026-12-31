# Squirrel Run

The squirrels of Treetop Grove hold a yearly race along the branches of one tree. The course runs from any node to any other node, never uses the same branch twice, and should be as long as possible.

Given the `root` of a binary tree, return the length of the longest such course, measured in **branches** (the connections between a parent and its child). The course does not have to pass through the root. In a tree with a single node the length is `0`.

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
};
```

## Examples

- `root = [1,2,3,4,5]` gives `3` (for example 4 → 2 → 1 → 3).
- `root = [1,2,null,3,4,5,null,null,6]` gives `4` (5 → 3 → 2 → 4 → 6, which never touches the root).
- `root = [1,2]` gives `1`.
- `root = [5]` gives `0`.

## Constraints

- `1 <=` number of nodes `<= 1100000`
- The height of the tree is at most `3000`
- `-100 <= val <= 100`
