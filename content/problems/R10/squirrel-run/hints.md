## Nudge
Every course climbs for a while, turns at one highest node, and goes down again. If you knew which node that was, how long would the best course be?

## Approach
At a fixed turning node, the best course goes as deep as possible on both sides: height of the left subtree plus height of the right subtree. You need this for every node, and you need the heights anyway. Can one traversal deliver both?

## Key insight
Let the recursive function **return** one thing and **record** another. It returns the height, because that is what the parent needs. On the way it updates a shared `best` with `left + right`. Children finish before their parent, so both heights are ready when the node needs them.
