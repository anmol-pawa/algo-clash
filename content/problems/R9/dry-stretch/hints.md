## Nudge
You only need one number, the largest gap, not the whole sorted order. If `n` wells are spread between the smallest and the largest position, how small can the largest gap possibly be?

## Approach
Cut the road into equal sections and drop each well into its section with one division. Choose the section length so that two wells in the same section can never be the answer. What do you still need to remember about each section?

## Key insight
The largest gap is at least `(max - min) / (n - 1)`, rounded up. Use that as the section length: two wells in one section are then closer than the answer. So the answer lies between the **highest well of one section** and the **lowest well of the next section that has any**. Keep only the lowest and highest of each section, and skip the empty ones.
