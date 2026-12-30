## Signals
The same small action is required "at every node", and the action at one node does not depend on what happens anywhere else. That is the plainest form of tree recursion: do the work here, then hand each child to the same function.

## Brute force
Build a second tree: copy the node, attach the flipped right subtree on the left and the flipped left subtree on the right. It also takes O(n) time, but it allocates n new nodes when the existing ones could simply be relinked.

## Key insight
Swapping two child pointers moves two entire subtrees in one step. After that, only the insides of those subtrees remain to be flipped, which is the same problem on smaller trees.

## Optimal
1. If the node is `nullptr`, return.
2. Swap its `left` and `right` pointers.
3. Flip both children recursively and return the node.

Proof by induction on the number of nodes. The empty tree is correct. For a larger tree, the recursive calls flip both subtrees correctly, as each has fewer nodes, and the swap puts each of them on the opposite side. That is the definition of the flipped tree. Swapping before or after the recursive calls makes no difference.

Each node is visited once with constant work, so the time is O(n). The recursion holds one frame per level, so the space is O(h), where h is the height: about log n for a balanced tree and n for a chain.

## C++ walkthrough
`std::swap` works on any two lvalues, including the pointer members `root->left` and `root->right`. The return value of the recursive calls is ignored on purpose, because each call flips its subtree in place and the root of a subtree does not change. The null check comes first; without it, `root->left` on an empty tree is undefined behaviour.

## Common bugs
Writing `root->left = flip(root->right); root->right = flip(root->left);`: by the second statement the old left child is gone, so one subtree is lost and the other appears twice. Save one pointer first, or use `swap`. Swapping only the root's children. Swapping values in place of pointers, which breaks as soon as the two sides have different shapes. Skipping nodes with one child, although their missing side has to move as well.

## Follow-ups
Can you do it without recursion? (Yes. Keep a queue or a stack of nodes; pop one, swap its children and push the children that exist. The order of visits does not matter. A queue holds up to one level of the tree, O(w) for the widest level w.) When would you prefer that? (When the tree may be a very long chain, since each recursive call takes room on the call stack.) What happens if you flip twice? (You get the original tree back.)

## Similar problems
Tree Height uses the same visit-both-children skeleton, and Pond Reflection asks whether a tree equals its own flipped version. On LeetCode this is Invert Binary Tree (226).
