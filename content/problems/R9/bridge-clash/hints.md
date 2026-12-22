## Nudge
If the bookings were listed in the order the caravans arrive, which earlier caravan could the next one possibly bump into?

## Approach
Sort the bookings by start time and walk through them once. For each caravan, check whether the one before it is still on the bridge.

## Key insight
Until the first clash, the caravans in start order never overlap, so the previous one is also the last to leave: one comparison, `start < previous end`, is enough. Use a strict `<`, because touching is allowed. The answer is the later caravan's start time.
