## Signals
"Mirror image of itself" compares two halves of one tree with each other. When a tree question is about a **relation between two subtrees**, the recursive function usually needs two node parameters that walk in step.

## Brute force
Write the tree down as text twice, once visiting left children first and once visiting right children first, marking every missing child. The tree is a mirror image exactly when both texts are equal. This is correct and linear, but it stores O(n) text and cannot stop at the first difference.

## Key insight
Two trees are mirror images when their roots have the same value, the left subtree of one mirrors the right subtree of the other, and the other way round. A tree is symmetric when its two halves are mirror images.

## Optimal
1. An empty tree is symmetric. Otherwise call `mirrored(root->left, root->right)`.
2. In `mirrored(a, b)`: if either is missing, the answer is whether both are.
3. If both exist, their values must match, and so must the outer pair `(a->left, b->right)` and the inner pair `(a->right, b->left)`.

The three conditions are the definition of a mirror image, written for smaller trees each time, so correctness follows by induction on the size. `&&` stops at the first mismatch.

Every node below the root appears in at most one pair, so the time is O(n). The recursion is as deep as the tree is high, so the space is O(h).

## C++ walkthrough
`if (a == nullptr || b == nullptr) return a == b;` covers three cases in one line: both missing gives `true`, and exactly one missing gives `false` because a null pointer never equals a real node's address. After that line both pointers are safe to follow. The helper takes `const TreeNode*`, which documents that it only reads the tree.

## Common bugs
Recursing on `(a->left, b->left)`: that tests whether the halves are equal, a different question. Checking whether the in-order values form a palindrome: `[1,2,2,2,null,2]` gives 2, 2, 1, 2, 2 and is still lopsided. Checking the levels for palindromes while leaving out the missing children. Following a pointer before the null check.

## Follow-ups
Can you do it iteratively? (Keep a queue of pairs. Start with the root's two children, pop a pair, apply the same checks, and push the outer pair and the inner pair.) How would you test whether two separate trees are equal? (The same helper with left matched to left and right to right.) What if nodes can have any number of children? (Compare the child lists of the pair with one read backwards.)

## Similar problems
Flipped Crown builds the mirror image that this problem only checks for. On LeetCode this is Symmetric Tree (101); Same Tree (100) is the version without the mirror.
