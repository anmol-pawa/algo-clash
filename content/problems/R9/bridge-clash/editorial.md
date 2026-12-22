## Signals
Start and end times, one shared resource, and the question "do any two overlap?" The input is in no particular order, and that is the hint: **sort first**, then a single sweep over neighbours is enough. Sorting as a preprocessing step is the first move in most interval problems.

## Brute force
Compare every pair. Two crossings overlap when `max(starts) < min(ends)`, and they first overlap at `max(starts)`. Keep the smallest such time. That is O(n^2), about 5 * 10^9 pairs for 100000 bookings.

## Key insight
The bridge becomes doubly occupied at the moment some caravan steps on while another is still there, so the answer is always one of the start times. Go through the caravans in start order. As long as no clash has happened, each caravan left before the next one arrived, so the end times are in order too and the **previous** caravan is the last to leave. If it has gone, everyone has gone. So the first neighbour pair with `start < previous end` is the first clash.

## Optimal
1. Copy the bookings and sort them by start time.
2. For each booking after the first, if its start is less than the previous end, return that start.
3. If the loop finishes, return `-1`.

Sorting dominates: O(n log n) time. The sorted copy takes O(n) space.

## C++ walkthrough
The input is `const`, so the code copies it into a `vector<pair<int, int>>`. Pairs are compact, and `sort` compares them by `first`, then `second`, with no comparator to write. Equal starts need no special case: whichever comes second starts before the first one ends (every crossing has `start < end`), so the shared start time is returned. The loop index begins at `1`, so a single booking falls straight through to `-1`.

## Common bugs
Using `<=`, which reports caravans that only touch. Forgetting to sort, so that neighbours in the list are not neighbours in time. Sorting by end time: it still notices that a clash exists, but the start it reports can belong to the wrong caravan (`[1,10]` and `[2,3]` give 1 instead of 2). Continuing past the first clash while comparing only with the previous booking: after a clash you would need the running maximum of the end times.

## Follow-ups
How many bridges would let every caravan cross on time? (Sweep the starts and ends in time order, or keep a min-heap of end times.) What is the smallest number of bookings to cancel so that none clash? (Greedy by end time.) What if bookings arrive one at a time and each must be accepted or refused at once? (Keep a `std::map` from start to end and check the two neighbours in O(log n).)

## Similar problems
Meeting Rooms (LeetCode 252) asks the yes/no version. Meeting Rooms II (LeetCode 253) counts the rooms needed. Merge Intervals (LeetCode 56) and Non-overlapping Intervals (LeetCode 435) start with the same sort.
