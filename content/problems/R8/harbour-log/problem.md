# Harbour Log

The harbour master keeps a log of where each ship was berthed. Every entry says "ship `s` was moved to port `p` at time `t`", and the master's clock only moves forward, so each new entry has a **later** time than every entry before it. Captains keep asking the same question: "where was my ship at time `t`?" The answer is the port from that ship's **most recent entry at or before `t`**.

Design `HarbourLog`:

- `HarbourLog()`: an empty log.
- `void record(string ship, string port, int time)`: add the entry "`ship` moved to `port` at `time`". Times passed to `record` are strictly increasing across all calls.
- `string lookup(string ship, int time)`: return the port of `ship`'s latest entry with a time `<= time`, or `""` (the empty string) if `ship` has no entry that early.

`record` should take O(1) amortised time and `lookup` O(log n), where `n` is the number of entries for that ship.

## Example

```
HarbourLog()
record("gull", "north", 3)
record("tern", "east", 5)
record("gull", "south", 8)
lookup("gull", 2)    -> ""        (no entry for gull before time 3)
lookup("gull", 3)    -> "north"   (an entry at exactly time 3 counts)
lookup("gull", 7)    -> "north"
lookup("gull", 8)    -> "south"
lookup("gull", 100)  -> "south"
lookup("tern", 4)    -> ""
lookup("skua", 9)    -> ""        (never logged)
```

## Constraints

- `1 <= ship.length, port.length <= 10`, lowercase English letters
- `1 <= time <= 10^9`
- times passed to `record` are strictly increasing; `lookup` times are arbitrary
- up to `200000` calls in total
