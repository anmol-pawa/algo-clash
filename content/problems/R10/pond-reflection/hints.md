## Nudge
Stand at the root and put one finger on each child. For the tree to be a reflection, what has to be true of the two nodes under your fingers? Where does each finger go next?

## Approach
Write a helper that takes **two** nodes and says whether their subtrees mirror each other. Decide the cases where one or both are missing first, then compare the values, then recurse on two pairs of children.

## Key insight
In a mirror, outside meets outside and inside meets inside: compare `a->left` with `b->right`, and `a->right` with `b->left`. A function of one node cannot express this, which is why the helper needs two parameters.
