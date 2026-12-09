## Nudge
Look at one ship on its own. Its entries arrive in time order and are never changed. What does that make its history, and what kind of question is "the latest entry at or before `t`" on such a list?

## Approach
Keep a hash map from ship name to a `vector` of `(time, port)` pairs. `record` appends: the clock only moves forward, so each vector stays sorted by time with no extra work. `lookup` binary searches that ship's vector for the first entry with time **greater than** `t`; the entry just before it is the answer, and if there is none, return `""`.

## Key insight
"Latest at or before `t`" is an **upper bound minus one**. Search for the first time `> t` (not `>= t`, which is the future), then step one left. If the step lands before index 0, the ship had not been logged yet. Appending is O(1) amortised and each lookup is O(log n), so no balanced tree is needed when times arrive in order.
