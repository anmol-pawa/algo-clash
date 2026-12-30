## Nudge
To judge one node you need two heights. To judge its parent you need the height of the node itself. How much of that work have you already done?

## Approach
Start from a plain recursive height function. At the moment it has the heights of both children in hand, it knows everything needed to judge the current node.

## Key insight
Do the check **inside** the height function. It still returns the height to its parent, and it also adds 1 to a shared counter when `abs(left - right) > slack`. One post-order pass then judges every node, and no height is ever computed twice.
