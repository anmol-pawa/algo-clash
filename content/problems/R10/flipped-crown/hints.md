## Nudge
Pretend a friend hands you the left and the right part of the tree, each already flipped. What is left for you to do at the root?

## Approach
Use recursion on the node. An empty tree needs no work. Otherwise swap the two child pointers of this node, then do the same for each child.

## Key insight
Swap the **pointers**, not the values: a pointer carries its whole subtree with it, and a `nullptr` moves just as well as a node. `swap(root->left, root->right)` handles nodes with zero, one or two children in the same line.
