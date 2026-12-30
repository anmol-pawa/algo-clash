## Signals
"Longest path between any two nodes" together with "does not have to pass through the root" means every node is a possible turning point. The value at a node depends only on facts about its two subtrees, which points to a **bottom-up** (post-order) traversal.

## Brute force
For each node, compute the height of its left and right subtree from scratch and add them up. A node is measured again by each of its ancestors, so the cost is O(n * h): about n log n on a balanced tree, but about 760 million steps on a stem of 2900 nodes that carries a crown of 262143.

## Key insight
A course has exactly one highest node. For a fixed highest node the best course has `height(left) + height(right)` branches. A single post-order pass that returns heights can evaluate this sum at every node along the way.

## Optimal
1. Define `height(node)` as the number of nodes on the longest downward path, with 0 for a missing node.
2. Get `left` and `right` from the children.
3. Raise `best` to `left + right`.
4. Return `1 + max(left, right)`.

Why `left + right` counts branches: a left subtree of height `left` offers a downward path with `left` nodes, and the branch from the current node to the first of them brings it to exactly `left` branches. The same holds on the right.

Why it is correct: every course turns at some node, and at that node it cannot beat `left + right`, so `best` is never too small. Every recorded sum belongs to a real course, so `best` is never too large.

Each node is handled once, which gives O(n) time. The call stack uses O(h) space.

## C++ walkthrough
`best` is passed as `int&`, so all calls update the same variable and there is no global state. A member variable works too, but then it has to be reset if the judge calls the method twice on one object. The two heights are stored in `const int` before they are used: calling `height` twice inside one expression would double the work at every level.

## Common bugs
Returning `height(root->left) + height(root->right)`, which only considers courses through the root. Counting nodes where the statement asks for branches. Returning `left + right + 1` to the parent: a course that already uses both sides cannot be continued upwards. Computing heights in a separate function at each node, which is correct and too slow.

## Follow-ups
What if the branches have lengths? (Return the longest weighted downward path; add each branch's length when a child's result is used.) What if nodes have any number of children? (Keep the two largest child results at each node.) How do you return the course itself? (Record the turning node when `best` improves, then walk down the deeper child on each side.) What about a tree given as an undirected graph? (Run a search from any node to find a farthest node, then a second search from there. The second distance is the answer, provided no branch has a negative length.)

## Similar problems
Tree Height supplies the function that is extended here, and Swaying Forks uses the same return-one-thing, record-another idea. On LeetCode this is Diameter of Binary Tree (543); Binary Tree Maximum Path Sum (124) is the harder relative with node values.
