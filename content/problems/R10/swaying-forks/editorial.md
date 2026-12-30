## Signals
The condition at a node compares facts about its two subtrees, and the question covers **all** nodes. Whenever a node's test needs something its children can compute, let the children report it: a bottom-up traversal.

## Brute force
Visit each node, compute the height of both subtrees with a separate function, and compare. Each node is measured once for every ancestor it has, which is O(n * h). On a balanced tree this is a harmless n log n. On a stem of 2900 nodes with a crown of 262143 nodes it is about 760 million steps, nearly all of them repeats.

## Key insight
The height function already visits every node and holds both child heights at the moment it combines them. Put the test at that spot, and counting costs nothing extra.

## Optimal
1. A missing node has height 0.
2. Get `left` and `right` recursively.
3. If `abs(left - right) > slack`, add 1 to the shared counter.
4. Return `1 + max(left, right)`.

Each call returns the true height of its subtree, by induction from the empty tree upwards. So every test compares the true heights, and every node is tested exactly once.

Constant work per node gives O(n) time, and the call stack takes O(h) space.

## C++ walkthrough
The counter travels as `int&`, so each call adds to the same variable. The alternative is to return a `pair<int, int>` with height and count, which avoids shared state at the cost of a little more code. `abs` on two `int` values is safe here, because heights are at most 3000. The function takes `const TreeNode*`, since it only reads.

## Common bugs
Using `>=` where the statement says "more than". Skipping the subtrees of a node that does not sway: the root in the last example is level and both of its children sway. Taking `min` in place of `max`, which measures the nearest gap and not the height. Calling a separate height function at every node.

## Follow-ups
What if the question is only whether **any** node sways by more than 1? (That is the classic balanced-tree check. Return -1 as a "found one" signal and pass it straight up, so the search stops early.) Is the repeated-height version really slow for that question? (Not when it tests the root before going down: it only descends below a node whose two sides are within 1 of each other, which keeps the total at O(n log n). If it recurses before testing, a long chain costs O(n^2).) Why do libraries care about balance? (Search, insert and delete in a search tree take O(h) steps. AVL and red-black trees keep h proportional to log n by rotating after updates.)

## Similar problems
Squirrel Run records `left + right` at the same spot where this problem tests `abs(left - right)`, and Tree Height is the function underneath both. On LeetCode, Balanced Binary Tree (110) asks the yes/no version with a slack of 1.
