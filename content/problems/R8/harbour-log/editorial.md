## Signals
"What was the value at time `t`?" over a history where every key's entries arrive in time order. Two lookups are hiding in one question: find the key's history (a hash map), then find a position inside a sorted list (binary search). Interviewers use this problem to see whether you spot that the "sorted" part comes for free from the input order.

## Brute force
Store every entry and, on each lookup, scan the ship's history from the newest entry backwards until the time is `<= t`. Correct, and fast when questions are about recent times, but a ship with `10^5` entries asked about its first moments costs `10^5` steps per lookup: about `10^{10}` steps for `10^5` lookups.

## Key insight
Each ship's history is a vector sorted by time, because times passed to `record` only increase. The answer to `lookup(ship, t)` is the last entry with time `<= t`. In half-open binary-search terms that is `upperBound(t) - 1`, where `upperBound(t)` is the first index whose time is `> t`. If `upperBound(t)` is `0`, every entry is later than `t` and the answer is `""`.

## Optimal
1. `record(ship, port, time)`: `history[ship].emplace_back(time, port)`.
2. `lookup(ship, t)`: if `ship` is not in `history`, return `""`. Otherwise run the half-open search on its entries: `lo = 0`, `hi = size`; while `lo < hi`, take `mid`; if `entries[mid].time <= t` then `lo = mid + 1`, else `hi = mid`.
3. If `lo == 0` return `""`, else return `entries[lo - 1].port`.

`record` is O(1) amortised (plus hashing the name), `lookup` is O(log n) for a ship with `n` entries, and the log uses O(N) space for `N` records.

## C++ walkthrough
`unordered_map<string, vector<pair<int, string>>>` keeps one sorted history per ship, and `history_[ship]` creates an empty vector the first time a ship is recorded. In `lookup`, use `find` rather than `operator[]`: `operator[]` would insert an empty history for every unknown ship (and cannot be called from a `const` method). The loop is the upper-bound version of the Tide Span template, only the comparison changes from `<` to `<=`. With the standard library, `upper_bound(entries.begin(), entries.end(), time, [](int t, const auto& e) { return t < e.first; })` does the same search; note that the comparator receives the value first. Return `""` from a function declared `string` and it converts to an empty `string`.

## Common bugs
Searching for the first time `>= t` (a lower bound) and returning that entry: it is in the future whenever `t` falls between two entries. Forgetting the "before the first entry" case and reading `entries[-1]` or clamping to `entries[0]`. Matching only exact times with a map lookup. Using `operator[]` on lookups, which quietly grows the map. Storing all entries in one global vector and filtering by ship during the search: the binary search then runs over other ships' entries too, and the "last entry `<= t`" may belong to a different ship.

## Follow-ups
If `record` times were not increasing, append would break the sort; use `map<int, string>` per ship and `upper_bound`, which makes `record` O(log n) too. Support `remove(ship, time)`: an ordered map again. Ask "how many times was the ship moved in `[t1, t2]`": two binary searches on the same vector. Many ships with tiny histories: the hash map dominates, so mention the cost of hashing the strings.

## Similar problems
Time Based Key-Value Store (LeetCode 981) is this design. Snapshot Array (LeetCode 1146) keeps a per-index history and answers "the value at snapshot `id`" with the same upper-bound-minus-one search. Online Election (LeetCode 911) precomputes a leader per time and binary searches it.
