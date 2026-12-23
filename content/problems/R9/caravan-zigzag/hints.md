## Nudge
Look at the positions rather than the values: indices 0, 2, 4, ... must be low and indices 1, 3, 5, ... must be high. Which values would you give to the low positions?

## Approach
Sort a copy and cut it in the middle. The smaller half goes to the even indices and the larger half to the odd ones. Now test your plan on `[4,5,5,6]`: where do the two 5s end up?

## Key insight
Equal values can only cause trouble around the middle, at the end of the small half and the start of the large half. Deal out both halves **from their largest value down**: the small half's copies of the middle value then land at the front of the line, and the large half's copies at the back, as far apart as possible.
