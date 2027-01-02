(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,30869,a=>{"use strict";let b={id:"accumulate",cur:0,title:"Scroll of the Running Total",region:"R0",blurb:"Loop over a vector and accumulate into a long long.",problemId:"pouch-sum",template:`class Solution {
public:
    long long pouchSum(vector<int> coins, int minValue) {
        long long total = 0;  // 10^5 coins of 2 * 10^9 do not fit in int
        for (const auto& coin : coins) {
            if (coin >= minValue) total += coin;
        }
        return total;
    }
};
`,annotations:[{line:3,note:"The return type is the accumulator's type: long long, because the sum can pass 2^31."},{line:4,note:"Initialise the accumulator with its final type, at the identity value 0. An empty vector then returns 0 for free."},{line:5,note:"Range-for over const references: read every element once, no copy, no index to get wrong."},{line:6,note:'Filter first, then add. >= is "at least"; += promotes the int to long long before adding.'},{line:8,note:"Return the accumulator; nothing to narrow, no cast needed."}],traceCardIds:["forge-accumulate-trace-basic","forge-accumulate-trace-boundary","forge-accumulate-trace-wide","forge-accumulate-trace-adds","forge-accumulate-trace-empty"],commonBugs:["`int total` overflows silently once the sum passes about 2.1 billion.","`std::accumulate(..., 0)` also sums in int: the start value's type decides the sum's type (use `0LL`).","`>` instead of `>=` drops coins that equal the threshold.","Looping to `size() - 1` skips the last element."]},c={id:"prefix-hash",cur:5,title:"Scroll of the Earlier Prefix",region:"R2",blurb:"Count stretches with a given sum by looking up an earlier prefix in a hash map.",problemId:"exact-stretches",template:`class Solution {
public:
    long long countStretches(vector<int> nums, long long target) {
        // seen[p] = how many prefixes so far (including the empty one) have total p.
        unordered_map<long long, long long> seen;
        seen[0] = 1;
        long long prefix = 0, count = 0;
        for (const int x : nums) {
            prefix += x;
            // A stretch ending here sums to target iff an earlier prefix equals prefix - target.
            const auto it = seen.find(prefix - target);
            if (it != seen.end()) count += it->second;
            ++seen[prefix];
        }
        return count;
    }
};
`,annotations:[{line:5,note:"Key = a prefix total, value = how many times it has occurred. long long: prefixes of 10^5 values can pass 2^31."},{line:6,note:"Seed the empty prefix. Without it, stretches that start at index 0 are never counted."},{line:8,note:"Walk left to right; the prefix always describes nums[0..i]."},{line:9,note:"Update the running total before the lookup so the stretch may end at this element."},{line:11,note:"stretch (j, i] sums to target exactly when prefix[j] = prefix[i] - target. Use find, not operator[], so a miss inserts nothing."},{line:12,note:"Add how many earlier prefixes match, not just 1: duplicates are different start points."},{line:13,note:"Record this prefix only after the lookup, so an element never pairs with itself when target is 0."}],traceCardIds:["forge-prefix-hash-trace-basic","forge-prefix-hash-trace-zeros","forge-prefix-hash-trace-negative","forge-prefix-hash-trace-none","forge-prefix-hash-trace-wide"],commonBugs:["Forgetting `seen[0] = 1` misses every stretch that begins at the first element.","Inserting the current prefix before the lookup makes target 0 count empty stretches.","Using a sliding window here is wrong: negatives break the monotone shrink rule.","`int` prefixes overflow; keep the map and the running total in long long.","`seen[prefix - target]` in the lookup inserts junk keys; use `find`."]},d={id:"opposite-pointers",cur:3,title:"Scroll of the Closing Walls",region:"R2",blurb:"Start at both ends and always discard the weaker end.",problemId:"widest-basin",template:`class Solution {
public:
    long long bestBasin(vector<int> heights) {
        int left = 0, right = static_cast<int>(heights.size()) - 1;
        long long best = 0;
        while (left < right) {
            const long long width = right - left;
            best = max(best, width * min(heights[left], heights[right]));
            // The shorter wall caps every basin it forms with anything closer, so it can never do better.
            if (heights[left] < heights[right]) ++left;
            else --right;
        }
        return best;
    }
};
`,annotations:[{line:4,note:"One pointer per end. The cast keeps size() - 1 signed, so an empty vector gives -1, not a huge number."},{line:5,note:"long long: width times height can pass 2^31."},{line:6,note:"left < right: a basin needs two distinct walls; stop when the pointers meet."},{line:7,note:"Widen to long long before multiplying, otherwise the product overflows in int first."},{line:8,note:"The water level is set by the shorter wall."},{line:9,note:"The invariant that justifies skipping: the shorter wall can only get narrower from here, so no basin using it can beat the current one."},{line:10,note:"Move the shorter side inward. Moving the taller one can never help."}],traceCardIds:["forge-opposite-trace-basic","forge-opposite-trace-tie","forge-opposite-trace-single","forge-opposite-trace-valley","forge-opposite-trace-wide"],commonBugs:["Moving the taller wall instead of the shorter one can skip the optimal pair.","`left <= right` lets a wall pair with itself (width 0 is harmless, but it hides the real stop condition).","Computing `width * height` in int overflows for 10^5 walls of 10^5.","`size() - 1` on an unsigned size_t wraps for an empty vector."]},e={id:"two-way-map",cur:46,title:"Scroll of the Twin Ledgers",region:"R4",blurb:"Keep one map per direction so a pairing is checked as one-to-one both ways.",problemId:"verse-match",template:`class Solution {
public:
    int matchingPrefix(string pattern, vector<string> words) {
        const int n = static_cast<int>(min(pattern.size(), words.size()));
        unordered_map<char, string> wordOf;   // letter -> the word it stands for
        unordered_map<string, char> letterOf; // word -> the letter that stands for it
        for (int i = 0; i < n; ++i) {
            const auto w = wordOf.find(pattern[i]);
            const auto l = letterOf.find(words[i]);
            // Both directions must agree with what we already know, or line i breaks the fit.
            if (w != wordOf.end() && w->second != words[i]) return i;
            if (l != letterOf.end() && l->second != pattern[i]) return i;
            wordOf[pattern[i]] = words[i];
            letterOf[words[i]] = pattern[i];
        }
        return n;
    }
};
`,annotations:[{line:4,note:"Only the first n positions can be compared; the longer input simply has leftovers that never get a partner."},{line:5,note:"Ledger one: letter -> the word it stands for. Alone it would let two letters share a word."},{line:6,note:"Ledger two: word -> the letter that stands for it. This second map is what makes the pairing one-to-one."},{line:8,note:"Look both entries up with find. operator[] would insert a default entry and silently pretend a pairing exists."},{line:10,note:"The invariant: before line i, both ledgers describe a perfect pairing of the first i lines."},{line:11,note:"Letter seen before but with a different word: the same letter would stand for two words."},{line:12,note:"Word seen before but with a different letter: two letters would stand for the same word."},{line:13,note:"Only after both checks pass do we record the pairing, so a failing line never pollutes the ledgers."},{line:16,note:"Every compared line fit, so the answer is the number we compared, n."}],traceCardIds:["forge-two-way-map-trace-basic","forge-two-way-map-trace-letter-clash","forge-two-way-map-trace-word-clash","forge-two-way-map-trace-short-words","forge-two-way-map-trace-empty"],commonBugs:["Using only the letter -> word map accepts a pattern where two different letters share one word.","Using operator[] for the lookups inserts empty entries, so the first sighting looks like a clash.","Recording the pairing before both checks lets a failing line corrupt the ledgers.","Comparing pattern.size() against words.size() with an int cast on only one side is a signed/unsigned trap; take the min first.","Returning i + 1 on a clash counts the offending line as fitting; the answer is the number of lines before it."]},f={id:"rolling-key",cur:32,title:"Scroll of the Sliding Key",region:"R4",blurb:"Encode a fixed-length window as one integer and slide it in O(1) per step.",problemId:"echo-strand",template:`class Solution {
public:
    vector<string> echoes(string strand, int k) {
        const int n = static_cast<int>(strand.size());
        vector<string> answer;
        if (k > n) return answer;

        const auto code = [](char c) -> long long {
            switch (c) {
                case 'A': return 0;
                case 'C': return 1;
                case 'G': return 2;
                default:  return 3;  // 'T'
            }
        };

        // Each letter is 2 bits, so a block of k letters is 2k <= 60 bits: exact, no collisions.
        const long long mask = (1LL << (2 * k)) - 1;
        unordered_map<long long, int> seen;  // block key -> how many starts so far
        seen.reserve(n * 2);
        long long key = 0;
        for (int i = 0; i < n; ++i) {
            key = ((key << 2) | code(strand[i])) & mask;  // slide: add the new letter, drop the oldest
            if (i < k - 1) continue;                      // window not full yet
            if (++seen[key] == 2) answer.push_back(strand.substr(i - k + 1, k));  // report on the 2nd sighting only
        }
        sort(answer.begin(), answer.end());
        return answer;
    }
};
`,annotations:[{line:6,note:"If k is longer than the strand there are no blocks at all. Return early so the window logic never indexes out of range."},{line:8,note:"Map each of the four letters to 0..3, which fits in 2 bits. A switch on a char is the idiomatic, branch-friendly way."},{line:17,note:"k letters at 2 bits each is 2k <= 60 bits, so the key is an exact encoding. Equal key means equal block; no collisions to verify."},{line:18,note:"mask keeps the lowest 2k bits. Write 1LL, not 1: shifting a 32-bit int by 2k >= 32 is undefined behaviour."},{line:19,note:"Count how many starting positions have produced each key so far."},{line:20,note:"reserve avoids rehashing while the map grows to up to n entries."},{line:23,note:"Slide in O(1): shift everything up by one letter, OR in the new letter, and mask away the letter that fell out of the window."},{line:24,note:"Until k letters have been read the key is only a partial block. Do not count it."},{line:25,note:"Report on the second sighting only, so a block that occurs five times is pushed once. substr rebuilds the text from its start index."},{line:27,note:"Hash-map iteration order is unspecified, so sort for the required alphabetical output."}],traceCardIds:["forge-rolling-key-trace-basic","forge-rolling-key-trace-overlap","forge-rolling-key-trace-none","forge-rolling-key-trace-too-long","forge-rolling-key-trace-thrice"],commonBugs:["Writing 1 << (2 * k) overflows a 32-bit int once k >= 16; use 1LL.","Forgetting the mask lets old letters stay in the key, so the key stops describing a window of k letters.","Counting blocks before the window is full inserts partial blocks that can collide with real ones.","Pushing on every sighting after the first reports a block that occurs three times twice.","Building each block with substr and hashing the string is O(n * k); the rolling key makes it O(n)."]},g={id:"list-reversal",cur:25,title:"Scroll of the Turned Chain",region:"R5",blurb:"Walk the list once with three pointers, saving the way forward before turning each link around.",problemId:"flip-chain",template:`class Solution {
public:
    ListNode* flipChain(ListNode* head) {
        ListNode* reversed = nullptr;  // the already-flipped prefix, newest node first
        while (head != nullptr) {
            ListNode* rest = head->next;  // save the way forward before overwriting it
            head->next = reversed;
            reversed = head;
            head = rest;
        }
        return reversed;
    }
};
`,annotations:[{line:4,note:"reversed is the part already turned around. It starts empty (nullptr), which is also what the old head must point to at the end."},{line:5,note:"Loop while there is a node left to turn. An empty list never enters, and nullptr is returned, which is the correct empty answer."},{line:6,note:"Save head->next first. The next line overwrites it, and without this copy the rest of the list is lost for good."},{line:7,note:"The one real rewiring: point the current node back at the turned prefix."},{line:8,note:"The current node is now the front of the turned prefix."},{line:9,note:"Step forward using the saved pointer, not head->next, which now points backwards."},{line:11,note:"When head falls off the end, reversed holds the old tail: the new head. Returning head here would return nullptr."}],traceCardIds:["forge-list-reversal-trace-basic","forge-list-reversal-trace-single","forge-list-reversal-trace-old-head","forge-list-reversal-trace-twice","forge-list-reversal-trace-prefix"],commonBugs:["Overwriting head->next before saving it cuts the list after the first node.","Returning head instead of reversed returns nullptr, because head has walked off the end.","Starting reversed at head instead of nullptr makes the old head point at itself: a one-node cycle.","Stepping with head = head->next after the rewiring follows the new backward link (nullptr on the first pass), so only one node is returned.","Copying the values into a vector and writing them back works but is not the in-place rewiring the interview asks for, and uses O(n) space."]},h={id:"lru-cache",cur:27,title:"Scroll of the Fresh Front",region:"R5",blurb:"Keep items in a list with the freshest at the front and a hash map of iterators, so lookup, refresh and eviction are all O(1).",problemId:"burrow-cache",template:`class BurrowCache {
public:
    explicit BurrowCache(int capacity) : capacity_(capacity) {}

    int get(int key) {
        const auto found = index_.find(key);
        if (found == index_.end()) return -1;
        touch(found->second);
        return found->second->second;
    }

    void put(int key, int value) {
        const auto found = index_.find(key);
        if (found != index_.end()) {  // update: no eviction, just refresh
            found->second->second = value;
            touch(found->second);
            return;
        }
        if (static_cast<int>(items_.size()) == capacity_) {
            index_.erase(items_.back().first);  // the node carries its key for exactly this
            items_.pop_back();
        }
        items_.emplace_front(key, value);
        index_[key] = items_.begin();
    }

private:
    using Item = pair<int, int>;  // key, value

    // Moves one node to the front in O(1); iterators stay valid after splice.
    void touch(list<Item>::iterator it) { items_.splice(items_.begin(), items_, it); }

    int capacity_;
    list<Item> items_;  // freshest at the front, stalest at the back
    unordered_map<int, list<Item>::iterator> index_;
};
`,annotations:[{line:3,note:"explicit stops an int from silently converting into a cache. The capacity is fixed for the cache's lifetime."},{line:6,note:"One hash lookup finds the key and, through the stored iterator, the list node itself: no list walk."},{line:7,note:"A miss returns -1 and must not change the order: nothing was touched."},{line:8,note:"A hit counts as a touch, so move the node to the front before answering. Forgetting this is the most common LRU bug."},{line:14,note:"Updating an existing key never evicts: the size does not grow."},{line:16,note:"An update is also a touch, so the node moves to the front."},{line:19,note:"Evict only when a new key would push the size past capacity. The stalest item is at the back."},{line:20,note:"Erase from the map first, using the key stored in the node. This is why the list holds (key, value) and not just the value."},{line:21,note:"Then drop the node itself. Doing it in the other order would read back() after it is gone."},{line:23,note:"A new item is the freshest, so it goes to the front."},{line:24,note:"Store the iterator to the new front node. std::list iterators stay valid while other nodes are inserted, erased or spliced."},{line:31,note:"splice relinks one node to the front in O(1) without copying or invalidating its iterator, so the map entry stays correct."},{line:34,note:"Invariant: front = most recently touched, back = least recently touched."}],traceCardIds:["forge-lru-cache-trace-basic","forge-lru-cache-trace-get-refresh","forge-lru-cache-trace-update","forge-lru-cache-trace-cap-one","forge-lru-cache-trace-miss"],commonBugs:["get returns the value but does not move the node to the front, so a hot key is evicted.","put on an existing key updates the value but does not refresh it.","Evicting before checking whether the key already exists throws out an item on a plain update.","Storing only values in the list means eviction cannot find the key to erase from the map.","Scanning a vector for the stalest key is O(capacity) per operation and times out on large caches."]},i={id:"lower-bound",cur:1,title:"Scroll of the Half-Open Bound",region:"R8",blurb:"Keep [lo, hi) so that everything left of lo is too small and everything from hi on is big enough; shrink until they meet, and lo is the first index that qualifies.",problemId:"tide-span",template:`class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        spans.reserve(queries.size());
        const int n = static_cast<int>(readings.size());
        for (const int h : queries) {
            const int first = firstAtLeast(readings, h);
            if (first == n || readings[first] != h) {
                spans.push_back({-1, -1});
                continue;
            }
            // The run of h ends just before the first reading that is strictly greater.
            spans.push_back({first, firstGreater(readings, h) - 1});
        }
        return spans;
    }

private:
    // Half-open search over [lo, hi): everything left of lo is < h, everything from hi on is >= h.
    static int firstAtLeast(const vector<int>& a, int h) {
        int lo = 0;
        int hi = static_cast<int>(a.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] < h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Same template, but equal readings now belong to the left side.
    static int firstGreater(const vector<int>& a, int h) {
        int lo = 0;
        int hi = static_cast<int>(a.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] <= h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
};
`,annotations:[{line:5,note:"Reserve once: one pair per query, so push_back never reallocates mid-loop."},{line:8,note:"One O(log n) search per query. Expanding left and right from any hit would cost O(run length), which is the whole log when one reading repeats."},{line:9,note:"The lower bound is only a position. Check it is inside the array before reading it, then check the value really is h: an absent h still gets a position, the place it would be inserted."},{line:14,note:"The last h sits just before the first reading greater than h. Two searches with the same shape, differing only in < versus <=."},{line:22,note:"lo starts at 0: nothing is known yet, and no index is ruled out on the left."},{line:23,note:"hi starts at size(), one past the end. It is never read, so it is a safe sentinel meaning 'no index qualifies'. The answer is always in [0, n]."},{line:24,note:"lo < hi, not lo <= hi. The window [lo, hi) is empty exactly when they meet, and then lo is the answer."},{line:25,note:"lo + (hi - lo) / 2 never overflows, and because it rounds down, mid < hi always holds, so a[mid] is a real element."},{line:26,note:"a[mid] is too small, so mid and everything before it is too small: move lo past it. The + 1 is what guarantees progress."},{line:27,note:"a[mid] is big enough, so it might be the answer: keep it inside the window by setting hi = mid, not mid - 1."},{line:29,note:"When the loop ends lo == hi, and the invariant says lo is the first index that is not too small (or n if none is)."},{line:38,note:"<= moves equal readings to the left side, so this search returns the first index strictly greater than h: an upper bound."}],traceCardIds:["forge-lower-bound-trace-basic","forge-lower-bound-trace-edges","forge-lower-bound-trace-run","forge-lower-bound-trace-window","forge-lower-bound-trace-extremes"],commonBugs:["Writing while (lo <= hi) with hi = n reads a[n] once the window closes on the right edge.","Setting hi = mid - 1 after a yes throws away the index that might be the answer.","Setting lo = mid (without + 1) loops forever when hi = lo + 1, because mid rounds down to lo.","Reading readings[first] before checking first < n: an h larger than every reading puts first at n, one past the end.","Treating the lower bound as 'found': an absent h still gets its insertion point, so the value must be compared.","Computing (lo + hi) / 2 in int overflows once both are near 2^31; lo + (hi - lo) / 2 does not."]},j={id:"answer-search",cur:2,title:"Scroll of the Answer Probe",region:"R8",blurb:"When a yes/no check flips only once as the answer grows, binary search the answer itself: O(log range) checks instead of trying every value.",problemId:"ferry-ledger",template:`class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        // Below the heaviest crate nothing works; at the total weight one crossing is enough.
        long long lo = *max_element(crates.begin(), crates.end());
        long long hi = accumulate(crates.begin(), crates.end(), 0LL);
        // Invariant: hi always works, and every capacity below lo fails.
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            if (crossingsNeeded(crates, mid) <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

private:
    // Greedy check: fill each crossing as far as the capacity allows. Needs capacity >= max crate.
    static int crossingsNeeded(const vector<int>& crates, long long capacity) {
        int crossings = 1;
        long long load = 0;
        for (const int w : crates) {
            if (load + w > capacity) {
                ++crossings;
                load = 0;
            }
            load += w;
        }
        return crossings;
    }
};
`,annotations:[{line:5,note:"Lower end: a capacity below the heaviest crate can never carry it, so every value under max_element fails."},{line:6,note:"Upper end: the total weight carries everything in one crossing, so it always works. 0LL makes accumulate add in long long; with 0 it adds in int and overflows."},{line:8,note:"Same half-open shape as a lower bound: the window holds the first capacity that works, and it closes when lo meets hi."},{line:9,note:"mid is a long long. Capacities go up to 10^14 here, far past INT_MAX."},{line:10,note:"A yes keeps mid as a candidate (hi = mid). This is only correct because the check is monotone: if a capacity works, every larger one works too."},{line:11,note:"A no rules out mid and everything smaller, so lo jumps past it."},{line:13,note:"lo == hi: the smallest capacity that works. It is a real capacity because hi always pointed at one that works."},{line:18,note:"The check is its own function. Saying 'here is my check, and here is why it is monotone' out loud is half the interview answer."},{line:19,note:"Count crossings starting at 1: the first crossing exists before any crate is loaded."},{line:20,note:"The running load is long long, so load + w cannot overflow even when it holds many crates near 10^9."},{line:22,note:"Greedy is optimal: loading as much as fits now never makes a later crossing worse, because the crates must stay in order."},{line:26,note:"The crate always goes on board, onto the current load or as the first crate of a new crossing. That relies on capacity >= every crate, which lo guarantees."}],traceCardIds:["forge-answer-search-trace-basic","forge-answer-search-trace-every-day","forge-answer-search-trace-overflow","forge-answer-search-trace-check-table","forge-answer-search-trace-probes"],commonBugs:["Starting lo at 0 or 1 instead of the heaviest crate: the greedy check then loads a crate that does not fit and reports too few crossings.","Summing with accumulate(..., 0) adds in int and overflows; the initial value must be 0LL.","Keeping mid in int: the search range runs up to n * 10^9.","Flipping the branches (hi = mid on a no) searches for the wrong boundary.","Starting the crossing count at 0 undercounts by one, so every answer comes out too small.","Trying capacities upward one at a time is correct but O(n * S): the TLE trap this scroll exists to avoid."]},k={id:"fast-power",cur:24,title:"Scroll of the Halved Exponent",region:"R7",blurb:"Square the answer for e / 2 and fix up one odd factor, so b^e mod p takes O(log e) multiplications instead of e.",problemId:"rune-surge",template:`class Solution {
public:
    int runeSurge(int base, int n) {
        // C++ % keeps the sign of the left operand, so normalise the base into [0, MOD).
        const long long b = (static_cast<long long>(base) % MOD + MOD) % MOD;
        const long long e = n;  // widen before negating: -n overflows int when n == INT_MIN
        if (e < 0) return static_cast<int>(power(power(b, MOD - 2), -e));  // b^n = (b^-1)^|n|
        return static_cast<int>(power(b, e));
    }

private:
    static constexpr long long MOD = 1'000'000'007LL;

    // Returns b^e mod MOD for e >= 0. One recursive call per level, so O(log e) depth and work.
    long long power(long long b, long long e) {
        if (e == 0) return 1;
        const long long half = power(b, e / 2);
        const long long square = half * half % MOD;  // both factors < MOD, product < 2^63
        return e % 2 == 1 ? square * b % MOD : square;
    }
};
`,annotations:[{line:5,note:"C++ % keeps the sign of the left operand, so -7 % MOD is negative. Adding MOD and taking % again lands every base in [0, MOD)."},{line:6,note:"Widen n to long long before any negation. -n overflows int when n is INT_MIN, which is undefined behaviour."},{line:7,note:"A negative exponent is the inverse raised to |n|. MOD is prime, so Fermat gives the inverse as b^(MOD-2): the same power function, reused."},{line:12,note:"Write the modulus as an integer literal. 1e9 + 7 is a double, and brace-initialising a long long from it does not compile."},{line:16,note:"Base case: anything to the power 0 is 1, including 0^0 here. Every recursion bottoms out here after about log2(e) halvings."},{line:17,note:"Exactly one recursive call, stored in a local. Calling power(b, e / 2) twice gives the same answer but does O(e) work."},{line:18,note:"Reduce after every multiply. Both factors are below MOD < 2^30, so the product fits in a long long (below 2^60) but not in an int."},{line:19,note:"Odd exponents need one extra factor of b: b^e = (b^(e/2))^2 * b when e is odd, because e / 2 rounds down."}],traceCardIds:["forge-fast-power-trace-basic","forge-fast-power-trace-wrap","forge-fast-power-trace-negative-base","forge-fast-power-trace-inverse","forge-fast-power-trace-int-min"],commonBugs:["Calling power(b, e / 2) twice instead of storing it once turns O(log e) into O(e) calls.","Multiplying two values below MOD in int overflows: the product needs long long, and needs reducing before the next multiply.","Forgetting the odd-exponent fix-up returns b^(e - 1) for odd e.","Negating n while it is still an int overflows for INT_MIN; widen first.","Taking base % MOD without adding MOD back leaves negative bases negative, and the final answer falls outside [0, MOD).","Writing MOD as 1e9 + 7 makes it a double: comparisons and % stop working as integer arithmetic."]},l={id:"merge-count",cur:23,title:"Scroll of the Counted Merge",region:"R7",blurb:"Sort both halves, then count every cross pair in one merge: when a right element wins, it beats everything still waiting on the left.",problemId:"toppled-pillars",template:`class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        buffer_.assign(heights.size(), 0);
        return sortAndCount(heights, 0, static_cast<int>(heights.size()));
    }

private:
    vector<int> buffer_;

    // Sorts heights[lo, hi) and returns the number of inversions inside it.
    long long sortAndCount(vector<int>& a, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        const int mid = lo + (hi - lo) / 2;
        long long count = sortAndCount(a, lo, mid) + sortAndCount(a, mid, hi);
        // Both halves are sorted. When a right element is placed first, it is smaller than
        // every element still waiting on the left: that is (mid - i) cross inversions.
        int i = lo, j = mid, out = lo;
        while (i < mid && j < hi) {
            if (a[i] <= a[j]) {
                buffer_[out++] = a[i++];  // ties go left: equal heights are not an inversion
            } else {
                count += mid - i;
                buffer_[out++] = a[j++];
            }
        }
        while (i < mid) buffer_[out++] = a[i++];
        while (j < hi) buffer_[out++] = a[j++];
        copy(buffer_.begin() + lo, buffer_.begin() + hi, a.begin() + lo);
        return count;
    }
};
`,annotations:[{line:4,note:"One scratch buffer allocated once and shared by every merge. Allocating a fresh vector per call is correct but slow."},{line:9,note:"The buffer is a member so the recursive helper can reach it without passing it through every call."},{line:12,note:"Half-open range [lo, hi): the halves [lo, mid) and [mid, hi) never overlap and never need a +1 or -1."},{line:13,note:"Base case: a range of 0 or 1 elements is sorted and holds no inversions."},{line:14,note:"lo + (hi - lo) / 2 avoids overflowing lo + hi on huge indices; the halves differ in size by at most one."},{line:15,note:"Inversions inside each half are counted by the recursive calls. Only cross pairs (left element, right element) are left for the merge."},{line:19,note:"Standard merge loop: take the smaller front. It runs while both halves still have elements."},{line:20,note:"<= sends ties left. Equal values are not an inversion, and taking the left one first means they are never counted."},{line:23,note:"a[j] is smaller than a[i], and the left half is sorted, so it is smaller than all mid - i elements still waiting: that many inversions at once."},{line:27,note:"Drain whichever half is left over. Neither drain adds to the count: leftover left elements were already credited, leftover right elements beat no one."},{line:29,note:"Copy the merged run back so the caller sees a sorted range. Forgetting this leaves the halves unsorted for the next merge."}],traceCardIds:["forge-merge-count-trace-basic","forge-merge-count-trace-ties","forge-merge-count-trace-reversed","forge-merge-count-trace-sorted-after","forge-merge-count-trace-one-merge"],commonBugs:["Using < instead of <= in the merge counts equal pairs as inversions.","Adding 1 instead of mid - i when a right element wins undercounts: it beats every remaining left element, not just one.","Counting during the leftover drains double counts pairs already credited in the main loop.","Storing the count in an int overflows: n = 200000 reversed has about 2 * 10^10 inversions.","Forgetting to copy the buffer back means the halves are not sorted when the parent merges them, and both the order and the count go wrong."]},m={id:"quickselect",cur:22,title:"Scroll of the Single Side",region:"R7",blurb:"Partition around a random pivot into less, equal and greater, then keep only the side that holds the target index: expected O(n).",problemId:"relic-rank",template:`class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // In ascending order the k-th largest sits at index n - k.
        const int target = static_cast<int>(relics.size()) - k;
        int lo = 0;
        int hi = static_cast<int>(relics.size()) - 1;
        mt19937 rng(20261201);  // random pivots make adversarial orderings unlikely to hurt
        // Quickselect: recursion into one side only, written as a loop (it is a tail call).
        while (true) {
            const int pivot = relics[uniform_int_distribution<int>(lo, hi)(rng)];
            // Three-way partition of [lo, hi]:
            // [lo, lt) < pivot, [lt, gt] == pivot, (gt, hi] > pivot, [i, gt] still unseen.
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (relics[i] < pivot) swap(relics[lt++], relics[i++]);
                else if (relics[i] > pivot) swap(relics[i], relics[gt--]);
                else ++i;
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;  // target lands inside the block of values equal to the pivot
        }
    }
};
`,annotations:[{line:5,note:"Translate k-th largest into an ascending index once: n - k. Every later comparison is against this fixed target."},{line:8,note:"A seeded generator: random enough that sorted or adversarial inputs do not hit the O(n^2) worst case, and reproducible for debugging."},{line:10,note:"Quickselect recurses into one side only, which is a tail call, so a loop replaces the recursion and the extra space is O(1)."},{line:11,note:"Copy the pivot value, not its index. The partition moves elements around, so an index would soon point at something else."},{line:14,note:"Three regions plus an unseen middle: [lo, lt) less, [lt, i) equal, [i, gt] unseen, (gt, hi] greater."},{line:16,note:"Smaller: swap it into the less region. Both lt and i advance, because the element swapped in from lt is either itself or one already known to equal the pivot."},{line:17,note:"Greater: swap it to the back and shrink gt, but do not advance i. The element that arrives at i has not been looked at yet."},{line:20,note:"The target is left of the equal block: discard everything from lt onwards."},{line:21,note:"The target is right of the equal block: discard everything up to gt."},{line:22,note:"The target is inside the equal block, so the answer is the pivot. With many duplicates this ends the search early instead of looping."}],traceCardIds:["forge-quickselect-trace-basic","forge-quickselect-trace-all-ranks","forge-quickselect-trace-duplicates","forge-quickselect-trace-smallest","forge-quickselect-trace-negatives"],commonBugs:["Using k - 1 as the ascending index finds the k-th smallest, not the k-th largest.","Advancing i after swapping with gt skips the unseen element that just arrived.","A two-way partition with a fixed pivot loops forever or degrades to O(n^2) when every value is equal.","Always picking relics[lo] or relics[hi] as the pivot makes sorted input O(n^2).","Remembering the pivot by index instead of value compares against a moving target once the partition starts swapping."]},n={id:"three-way-partition",cur:48,title:"Scroll of the Three Pens",region:"R9",blurb:"Grow a low pen from the front and a high pen from the back while one pointer walks the unseen middle: three groups in one pass, in place.",problemId:"three-herds",template:`class Solution {
public:
    void threeHerds(vector<int>& line) {
        // Invariant: [0, low) holds goats (0), [low, mid) sheep (1), (high, end] yaks (2).
        // Everything in [mid, high] has not been looked at yet.
        int low = 0;
        int mid = 0;
        int high = static_cast<int>(line.size()) - 1;
        while (mid <= high) {
            if (line[mid] == 0) {
                swap(line[low++], line[mid++]);
            } else if (line[mid] == 1) {
                ++mid;
            } else {
                // The animal swapped in from the back is unknown, so mid stays put.
                swap(line[mid], line[high--]);
            }
        }
    }
};
`,annotations:[{line:3,note:"The array comes in by reference and nothing is returned: the judge reads the same vector after the call."},{line:4,note:"Say this invariant before you code. Four regions: 0s, then 1s, then unseen, then 2s. Every branch below only has to keep it true."},{line:6,note:"low is where the next 0 goes. Everything before it is already a 0."},{line:7,note:"mid is the first unseen element. At the start the whole array is unseen, so low and mid are both 0."},{line:8,note:"high is the last unseen element, an inclusive bound. The 2s live strictly after it."},{line:9,note:"mid <= high, because high is inclusive: when they are equal, one element is still unseen."},{line:11,note:"Both pointers move. What comes back from low is either a 1 that was already seen or, when low == mid, the 0 itself, so mid has nothing left to check."},{line:13,note:"A 1 is already in the right place: the block of 1s simply grows by one."},{line:16,note:"Only high moves. The element that arrives from the back has never been looked at, so the next round must test it at the same mid."}],traceCardIds:["forge-three-way-partition-trace-basic","forge-three-way-partition-trace-edges","forge-three-way-partition-trace-steps","forge-three-way-partition-trace-pens","forge-three-way-partition-trace-bug"],commonBugs:["Advancing mid after swapping with high skips an element nobody has looked at: [1,2,0] then ends as [1,0,2].","Looping while mid < high leaves the last unseen element untested: [1,0] is never fixed.","Forgetting to advance mid after a swap with low lets low overtake mid, and the invariant breaks.","Starting high at size() instead of size() - 1 reads one past the end on the first 2.","Counting the three values and rewriting the array is correct, but it takes two passes and cannot carry records along with their keys."]},o={id:"pairwise-order",cur:49,title:"Scroll of the Better Pair",region:"R9",blurb:"When no single key gives the order, ask which of two items should stand first when they are side by side, and let sort use that rule.",problemId:"banner-number",template:`class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        // a goes before b exactly when "ab" beats "ba". Equal-length strings compare like numbers.
        sort(parts.begin(), parts.end(), [](const string& a, const string& b) { return a + b > b + a; });

        // The biggest part leads, so a leading zero means every plate is 0.
        if (parts.front() == "0") return "0";
        string banner;
        for (const string& part : parts) banner += part;
        return banner;
    }
};
`,annotations:[{line:4,note:"Work with text: the rule is about gluing digits together, and the final answer can have far more digits than any integer type holds."},{line:5,note:"One string per plate, so reserve once and push_back never reallocates."},{line:6,note:"Convert before sorting. Calling to_string inside the comparator would repeat the work O(n log n) times."},{line:7,note:"ab and ba always have the same length, so comparing them as text gives the same result as comparing them as numbers, with no overflow."},{line:8,note:"Strictly greater, never >=. For equal pairs both a + b > b + a and its mirror must be false, or sort's behaviour is undefined. The parameters are const references, so no string is copied per call."},{line:11,note:"The largest part comes first. If that is 0, every plate is 0, and the answer is one 0 instead of a row of them."},{line:13,note:"Join in sorted order. If any two neighbours were the wrong way round, swapping them would give a larger number: that exchange argument is why the sort is optimal."}],traceCardIds:["forge-pairwise-order-trace-basic","forge-pairwise-order-trace-prefixes","forge-pairwise-order-trace-text-order","forge-pairwise-order-trace-zeros","forge-pairwise-order-trace-ties"],commonBugs:["Sorting the numbers in descending order: 12 then 3 gives 123, but 312 is larger.","Sorting the strings in descending text order: 30 is placed before 3, but 330 beats 303.","Writing >= in the comparator breaks strict weak ordering: two equal plates each claim to go first, which is undefined behaviour in std::sort.","Forgetting the all-zero case returns 000 instead of 0.","Comparing stoi(a + b) overflows int: two ten-digit plates glue into twenty digits."]},p={id:"next-greater",cur:6,title:"Scroll of the Waiting Stack",region:"R6",blurb:"Keep a stack of items still waiting for something bigger; each newcomer settles the ones it beats.",problemId:"heat-wave",template:`class Solution {
public:
    vector<int> waitDays(vector<int>& temps) {
        const int n = static_cast<int>(temps.size());
        vector<int> wait(n, 0);
        vector<int> pending;  // indices still waiting for a hotter day; their temps never increase
        for (int i = 0; i < n; ++i) {
            while (!pending.empty() && temps[pending.back()] < temps[i]) {
                wait[pending.back()] = i - pending.back();
                pending.pop_back();
            }
            pending.push_back(i);
        }
        return wait;
    }
};
`,annotations:[{line:4,note:"Take the size once, as an int, so the loop compares like with like and never mixes signed and unsigned."},{line:5,note:"Zero is the answer for a day nobody ever beats, so every slot starts at 0 and only the settled days are overwritten."},{line:6,note:"Indices, not values: a value alone could not tell us how far away the day is. Invariant: the temperatures at these indices never increase from bottom to top."},{line:8,note:"Strict less-than: an equal reading is not hotter, so it stays waiting. Test the stack for empty first, or back() is undefined behaviour."},{line:9,note:"The top day has just met its first hotter day, i, so its wait is the distance i - top."},{line:10,note:"Pop only after reading back(); each index is pushed once and popped at most once, which is why the whole sweep is O(n) despite the nested loop."},{line:12,note:"Push today after settling everyone it beats; today now waits for its own hotter day, and the order of the stack stays non-increasing."},{line:14,note:"Days still on the stack never met a hotter day, and their slots already hold the required 0."}],traceCardIds:["forge-next-greater-trace-basic","forge-next-greater-trace-equal","forge-next-greater-trace-dip","forge-next-greater-trace-empty","forge-next-greater-trace-rising"],commonBugs:["Using <= in the while condition settles equal readings, but equal is not hotter.","Storing values on the stack loses the index, so the distance cannot be computed.","Calling pending.back() on an empty stack is undefined behaviour; test empty() first, in that order.","Popping before reading back() writes the answer for the wrong day.","Scanning forward from every day for a hotter one is O(n^2) and times out on a long falling run."]},q={id:"sentinel-sweep",cur:6,title:"Scroll of the Zero Sentinel",region:"R6",blurb:"Sweep one step past the end with a height of zero so the stack flushes and every bar gets its widest rectangle.",problemId:"skyline-hall",template:`class Solution {
public:
    long long largestHall(vector<int>& heights) {
        const int n = static_cast<int>(heights.size());
        vector<int> stack;  // indices with non-decreasing heights
        long long best = 0;
        for (int i = 0; i <= n; ++i) {
            const long long cur = (i == n) ? 0 : heights[i];  // height 0 sentinel flushes the stack
            while (!stack.empty() && heights[stack.back()] > cur) {
                const long long h = heights[stack.back()];
                stack.pop_back();
                const int left = stack.empty() ? -1 : stack.back();  // nearest shorter-or-equal on the left
                best = max(best, h * (i - left - 1));
            }
            stack.push_back(i);
        }
        return best;
    }
};
`,annotations:[{line:4,note:"Cast the size once. The loop below runs to n inclusive, so the type has to be signed."},{line:5,note:"Indices of bars whose heights never decrease from bottom to top: a bar stays here while it can still stretch to the right."},{line:6,note:"long long: a 2e9-high bar of width 3 is 6e9, which overflows a 32-bit int."},{line:7,note:"i <= n on purpose: step n is a virtual bar that is not in the array."},{line:8,note:"The sentinel has height 0, lower than any real bar, so it pops everything left. This replaces a second cleanup loop after the sweep."},{line:9,note:"Pop while the top is strictly taller than the newcomer; that newcomer is the first bar on the right that is shorter, so it is the top's right wall."},{line:10,note:"Read the height before popping; afterwards the top is a different bar."},{line:12,note:"After the pop, the new top (or -1 if none) is the nearest bar on the left that is not taller: the left wall of the rectangle."},{line:13,note:"Width is the open gap between the two walls, i - left - 1; the rectangle is as tall as the popped bar. Keep the maximum."},{line:15,note:"Push the newcomer after the pops, keeping the stack non-decreasing. Equal heights stay: the older equal bar still gives the same, wider rectangle."}],traceCardIds:["forge-sentinel-sweep-trace-basic","forge-sentinel-sweep-trace-empty","forge-sentinel-sweep-trace-flat","forge-sentinel-sweep-trace-rising","forge-sentinel-sweep-trace-big"],commonBugs:["Forgetting the sentinel leaves bars on the stack unprocessed, so a rising histogram returns 0 or too little.","Computing width as i - left instead of i - left - 1 counts the wall itself.","Treating an empty stack's left wall as 0 instead of -1 loses one column of width.","int for the area overflows for tall, wide histograms.","Trying every pair of bars with a running minimum is O(n^2) and times out."]},r={id:"variable-window",cur:4,title:"Scroll of the Elastic Frame",region:"R3",blurb:"Grow the right edge every step, shrink the left edge only while the window is broken.",problemId:"tidy-tape",template:`class Solution {
public:
    int longestTidy(string tape, int m) {
        int count[26] = {};  // occurrences of each letter inside the window [left, right]
        int left = 0;
        int best = 0;
        for (int right = 0; right < static_cast<int>(tape.size()); ++right) {
            const int c = tape[right] - 'a';
            ++count[c];
            while (count[c] > m) {  // only the new letter can be over the limit
                --count[tape[left] - 'a'];
                ++left;
            }
            best = max(best, right - left + 1);
        }
        return best;
    }
};
`,annotations:[{line:4,note:"The count map: one counter per letter for exactly the letters inside the window. A fixed array beats unordered_map when the alphabet is small."},{line:5,note:"left is the first index inside the window. right is the last. The window is always [left, right]."},{line:7,note:"Every index becomes right exactly once: the right edge only moves forward."},{line:9,note:"Add the new element to the window before checking whether the window is still valid."},{line:10,note:"Shrink while broken. The window was valid before this step, so only the new letter can be over the limit."},{line:11,note:"Remove the element at left from the counts first, then move left past it. Reversing the two lines removes the wrong letter."},{line:12,note:"left only moves forward too, so left and right together make at most 2n moves: O(n) overall, not O(n^2)."},{line:14,note:"Record the answer after the window is valid again. The window [left, right] is the longest valid one ending at right."}],traceCardIds:["forge-variable-window-trace-basic","forge-variable-window-trace-limit","forge-variable-window-trace-all-same","forge-variable-window-trace-empty","forge-variable-window-trace-tight"],commonBugs:["Using `if` instead of `while` to shrink: one removal may not be enough, so the window stays broken.","Updating `best` before shrinking records a broken window as the answer.","Moving `left` before decrementing `count[tape[left]]` removes the wrong letter.","Re-counting the whole window every step turns O(n) into O(n^2).","A variable window needs a monotone rule (shrinking never makes it worse). With negative numbers and sums it breaks; use prefix sums there."]},s={id:"monotonic-deque",cur:7,title:"Scroll of the Hot Front",region:"R3",blurb:"Keep a deque of indices whose values fall from front to back; the front is always the window maximum.",problemId:"pane-peaks",template:`class Solution {
public:
    vector<int> paneMaxima(vector<int> heat, int width) {
        const int n = static_cast<int>(heat.size());
        vector<int> answer;
        answer.reserve(n - width + 1);
        deque<int> window;  // indices; heat[] strictly non-increasing from front to back, front is the max
        for (int i = 0; i < n; ++i) {
            // A smaller pane to the left of i can never be the maximum again: i is hotter and leaves later.
            while (!window.empty() && heat[window.back()] <= heat[i]) window.pop_back();
            window.push_back(i);
            // The front may have slid out of the frame [i - width + 1, i].
            if (window.front() <= i - width) window.pop_front();
            if (i >= width - 1) answer.push_back(heat[window.front()]);
        }
        return answer;
    }
};
`,annotations:[{line:6,note:"Reserve the exact number of frame positions, n - width + 1, so the vector never reallocates."},{line:7,note:"Store indices, not values: the index tells you both the value (heat[idx]) and when it expires."},{line:9,note:"Dominance: an older value that is not larger than the new one can never win again. It leaves the window sooner and is no bigger."},{line:10,note:"Pop from the back while the back is dominated. Using <= (not <) keeps equal values from piling up."},{line:11,note:"The new index always joins at the back, so indices increase from front to back and values decrease."},{line:13,note:"Expiry: only the front can be out of the frame, because indices increase. One `if` is enough since at most one index leaves per step."},{line:14,note:"The first full frame ends at index width - 1; before that there is no answer to record. The front is the maximum."}],traceCardIds:["forge-monotonic-deque-trace-basic","forge-monotonic-deque-trace-equal","forge-monotonic-deque-trace-width-one","forge-monotonic-deque-trace-rising","forge-monotonic-deque-trace-falling"],commonBugs:["Storing values instead of indices makes expiry impossible to detect.","Popping with `<` instead of `<=` keeps duplicates; the deque still works but grows, and mistakes appear if you later rely on strict order.","Checking expiry with `front() < i - width` is off by one: the frame is [i - width + 1, i], so index i - width has already left.","Recording answers before `i >= width - 1` emits partial frames.","Scanning the frame for its maximum at each step is O(n * width) and times out on large inputs."]};a.s(["f",0,[b,c,d,r,s,e,f,g,h,p,q,k,l,m,i,j,n,o]],30869)}]);