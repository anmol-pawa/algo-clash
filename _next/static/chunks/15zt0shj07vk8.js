(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,7584,14284,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(93432),e=a.i(55105),f=a.i(7103);let g={idiom:{label:"Idiom",cls:"border-emerald-400/60 bg-emerald-500/10"},pitfall:{label:"Pitfall",cls:"border-rose-400/60 bg-rose-500/10"},interview:{label:"Interview",cls:"border-sky-400/60 bg-sky-500/10"}};function h({block:a,output:c}){switch(a.kind){case"text":return(0,b.jsx)("p",{className:"text-sm leading-6",children:(0,b.jsx)(e.f,{text:a.text})});case"code":return(0,b.jsxs)("figure",{className:"flex flex-col gap-1",children:[(0,b.jsx)("pre",{className:"overflow-x-auto rounded border border-white/10 bg-black/40 p-3 font-mono text-[13px] leading-5 [font-variant-ligatures:none]","aria-label":"code",children:a.code.replace(/\n$/,"")}),a.run&&void 0!==c?(0,b.jsxs)("pre",{className:"overflow-x-auto rounded border border-emerald-400/30 bg-emerald-500/10 p-2 font-mono text-xs leading-5","aria-label":"program output","data-testid":"lesson-output",children:[(0,b.jsx)("span",{className:"mb-1 block font-display text-[10px] uppercase tracking-wider opacity-60",children:"Output"}),c.replace(/\n$/,"")]}):null,a.caption?(0,b.jsx)("figcaption",{className:"text-xs opacity-70",children:a.caption}):null]});default:{let c=g[a.kind];return(0,b.jsxs)("aside",{className:`rounded border p-3 text-sm leading-6 ${c.cls}`,children:[(0,b.jsxs)("strong",{className:"mr-1 font-display text-xs uppercase tracking-wider",children:[c.label,"title"in a?`: ${a.title}`:""]}),(0,b.jsx)(e.f,{text:a.text})]})}}}a.s(["f",0,function({lesson:a,cards:e,computed:g,outputs:i,onComplete:j}){let[k,l]=(0,c.useState)(0),m=a.pages.length,n=k>=m,o=e.filter(b=>a.cardIds.includes(b.id));if((0,c.useEffect)(()=>{n&&j?.()},[n,j]),n)return(0,b.jsxs)("div",{className:"mx-auto flex w-full min-w-0 max-w-2xl flex-col gap-3","data-testid":"lesson-practice",children:[(0,b.jsx)(d.f,{cards:o,computed:g,size:Math.min(5,o.length),seed:11}),(0,b.jsxs)("div",{className:"panel p-3 text-sm",children:[(0,b.jsx)("h3",{className:"font-display text-xs uppercase tracking-wider text-[var(--gold)]",children:"Exercises that use this"}),(0,b.jsx)("ul",{className:"mt-1 flex flex-wrap gap-2",children:a.problemIds.map(a=>(0,b.jsx)("li",{className:"rounded border border-white/15 bg-black/30 px-2 py-1 font-mono text-xs",children:a},a))})]}),(0,b.jsx)("button",{className:"px-btn min-h-11 self-start px-4",onClick:()=>l(0),children:"Read the lesson again"})]});let p=a.pages[k];return(0,b.jsxs)("section",{className:"panel mx-auto flex w-full min-w-0 max-w-2xl flex-col gap-3 p-4","aria-label":"Lesson",children:[(0,b.jsxs)("header",{className:"flex flex-col gap-1",children:[(0,b.jsxs)("span",{className:"font-display text-[10px] uppercase tracking-wider opacity-60",children:[a.section," · ",a.title]}),(0,b.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:p.title})]}),(0,b.jsx)("div",{className:"flex flex-col gap-3","data-testid":"lesson-page",children:p.blocks.map((c,d)=>(0,b.jsx)(h,{block:c,output:i[(0,f.K)(a.id,k,d)]},`${k}-${d}`))}),(0,b.jsxs)("footer",{className:"flex items-center justify-between gap-2",children:[(0,b.jsx)("button",{className:"px-btn min-h-11 px-4",disabled:0===k,onClick:()=>l(k-1),children:"Back"}),(0,b.jsxs)("span",{className:"text-xs opacity-70","aria-live":"polite",children:["Page ",k+1," / ",m]}),(0,b.jsx)("button",{className:"px-btn px-btn-primary min-h-11 px-4",onClick:()=>l(k+1),children:k+1===m?"Practice":"Next"})]})]})}],7584);var i=a.i(59808);let j=[{id:"r1-reading-cost",region:"R1",section:"R1",title:"Reading the cost of code",summary:"Count loops, drop constants, add sequential steps and multiply nested ones. Know what amortised means.",cardIds:["r1-drop-constants","r1-triangle-loop","r1-halving-loop","r1-sqrt-loop","r1-amortized-push","r1-sort-then-scan","r1-bsearch-in-loop","r1-recursion-space","r1-which-linear"],problemIds:[],pages:[{title:"Big-O in practice",blocks:[{kind:"text",text:"Big-O describes how the work grows with the input size `n`. You keep the fastest-growing term and drop constants: `3n² + 50n + 7` is `O(n²)`. `O` is an upper bound, `Ω` a lower bound and `Θ` means both, but interviewers say 'O' and mean the tight bound for the worst case unless you say otherwise."},{kind:"text",text:"Two rules read almost any code. **Sequential steps add** (a sort then a scan is `O(n log n) + O(n) = O(n log n)`). **Nested steps multiply** (`n` iterations each doing a binary search is `O(n log n)`). A loop whose variable is divided or multiplied by a constant each pass runs `O(log n)` times, and a loop that stops when `d * d > n` runs `O(√n)` times."},{kind:"code",run:!0,caption:"A dependent inner loop: count the work.",code:`#include <iostream>

int main() {
    int n = 10, count = 0;
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < i; ++j)
            ++count;
    std::cout << count << '\\n';   // n(n-1)/2
}
`},{kind:"pitfall",title:"Hidden linear work",text:"`v.insert(v.begin(), x)`, `s.substr(i)` in a loop, `s += s2` copies and `std::find` on a vector each cost `O(n)`. Put one inside an `O(n)` loop and the program is `O(n²)`. Check what each library call costs before you total the loop."},{kind:"interview",text:"State the time and the space complexity without being asked, and name the dominant step ('the sort dominates'). Interviewers score that habit under Communication."}]},{title:"Amortised cost and space",blocks:[{kind:"text",text:"Some operations are cheap almost always and expensive rarely. `vector::push_back` doubles the capacity when full: the copy costs `O(n)` once, but it happens after 1, 2, 4, 8, … pushes, so `n` pushes copy fewer than `2n` elements in total. The **amortised** cost per push is `O(1)`, while the worst single push is `O(n)`."},{kind:"text",text:"Space complexity counts what you allocate **beyond the input**, including the recursion stack. A recursive walk of a linked list with `n` nodes keeps `n` frames alive, so it uses `O(n)` space even though it allocates nothing; the loop version uses `O(1)`. Recursion depth also decides whether the stack can overflow."},{kind:"code",caption:"Same answer, different space.",code:`int lengthRec(const ListNode* p) {      // O(n) stack frames
    return p ? 1 + lengthRec(p->next) : 0;
}

int lengthLoop(const ListNode* p) {     // O(1) extra space
    int n = 0;
    for (; p; p = p->next) ++n;
    return n;
}
`},{kind:"idiom",title:"Say the assumption",text:"'Average O(1) for the hash map; worst case O(n) if everything collides.' Naming the assumption beats a bare O(1)."}]}]},{id:"r1-budgets-recurrences",region:"R1",section:"R1",title:"Constraints and recurrences",summary:"Turn the input limits into the complexity you can afford, and solve divide-and-conquer recurrences with the master theorem.",cardIds:["r1-budget-1","r1-budget-2","r1-budget-3","r1-budget-4","r1-budget-5","r1-budget-6","r1-recurrence-1","r1-recurrence-2","r1-recurrence-3","r1-recurrence-4","r1-recurrence-5","r1-recurrence-6"],problemIds:[],pages:[{title:"The constraint table",blocks:[{kind:"text",text:"A judge runs roughly `10⁸` simple operations per second natively (less in WebAssembly). Divide the time limit by that and you know the complexity the setter expects. Read the constraints **before** you think about the algorithm."},{kind:"text",text:"`n ≤ 10` allows `O(n!)`; `n ≤ 20` allows `O(2ⁿ)` (subsets, bitmasks); `n ≤ 500` allows `O(n³)`; `n ≤ 5 000` allows `O(n²)`; `n ≤ 10⁶` allows `O(n log n)`; `n ≤ 10⁸` allows `O(n)`; anything bigger needs `O(log n)` or `O(1)`. Several limits can appear in one problem, and the tightest one names the pattern."},{kind:"idiom",title:"Constraint-first reading",text:"Write the largest `n` on the board and the budget it implies before you propose anything. 'n is 2·10⁵, so I need O(n log n) or better, which rules out the pair loop.'"},{kind:"pitfall",title:"Overflow hides in the constraints",text:"If values reach `10⁹` and you add or multiply two of them, `int` overflows. A sum of `n = 10⁵` values of `10⁹` needs `long long`. Note the value range as well as `n`."},{kind:"interview",text:"Quoting the budget shows you can pick an algorithm from the limits instead of guessing. It is the quickest way to rule out brute force out loud."}]},{title:"Recurrences and the master theorem",blocks:[{kind:"text",text:"A divide-and-conquer algorithm splits into `a` subproblems of size `n/b` and spends `f(n)` combining them: `T(n) = a·T(n/b) + f(n)`. Compare the combine cost with the leaf cost `n^(log_b a)`."},{kind:"text",text:"If the combine step is **smaller** than the leaf cost, the leaves dominate and `T(n) = Θ(n^(log_b a))`. If they are **equal** (every level of the recursion tree does the same work), multiply by the number of levels: `Θ(f(n) · log n)`. If the combine step is **larger**, the root dominates and `T(n) = Θ(f(n))`."},{kind:"text",text:"Merge sort: `T(n) = 2T(n/2) + n`. Here `log₂ 2 = 1`, the combine cost `n` equals the leaf cost `n¹`, so every level costs `n` and there are `log n` levels: `Θ(n log n)`. Binary search: `T(n) = T(n/2) + 1` gives `Θ(log n)`. Karatsuba: `T(n) = 3T(n/2) + n` gives `Θ(n^1.585)` because the leaves dominate."},{kind:"pitfall",title:"Unbalanced splits",text:"The master theorem needs equal-sized subproblems. Quicksort with a bad pivot is `T(n) = T(n-1) + n = Θ(n²)`, which is why random or median-of-three pivots matter. For `T(n) = T(n-1) + …`, unroll the sum instead."},{kind:"interview",text:"Draw the recursion tree: levels, work per level, number of levels. It earns the same marks as quoting the theorem and works when the theorem does not apply."}]}]}],k=[{id:"r2-hash-lookup",region:"R2",section:"R2",title:"Hash lookup: have I seen it before?",summary:"Trade memory for time: store what you have seen in an unordered_map or unordered_set and answer pair, duplicate and grouping questions in one pass.",cardIds:["r2-hash-signal","r2-hash-cost","r2-map-bracket-insert","r2-count-loop","r2-pair-complement","r2-set-insert-result","r2-hash-pair-order","r2-find-vs-count","r2-hash-key-sorted","r2-hash-const-bracket","r2-hash-chain-start","r2-hash-iteration-order"],problemIds:["matching-pairs","echo-gate","scramble-check","badge-chain","scramble-clans"],pages:[{title:"The lookup habit",blocks:[{kind:"text",text:"The brute force for 'is there a pair that sums to `t`?' tries every pair: `O(n²)`. The hash version asks a different question at each element: has the partner I need already appeared? A lookup in `unordered_map` or `unordered_set` is `O(1)` on average, so one pass gives `O(n)` time and `O(n)` extra space."},{kind:"text",text:"Order matters: look the partner up before you insert the current element. That is what stops an element from pairing with itself, and it still finds every pair because the earlier element of the pair is already stored when the later one arrives."},{kind:"code",run:!0,caption:"Count pairs that add to a target, one pass.",code:`#include <iostream>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> a = {3, 1, 4, 1, 5, 9, 2, 6};
    int target = 7;
    std::unordered_map<int, int> seen;   // value -> how many times so far
    long long pairs = 0;
    for (int x : a) {
        auto it = seen.find(target - x);  // look up first
        if (it != seen.end()) pairs += it->second;
        ++seen[x];                         // then insert
    }
    std::cout << pairs << '\\n';
}
`},{kind:"pitfall",title:"operator[] inserts",text:"`seen[k]` on a missing key creates it with value `0`. Reading with `[]` while you are also testing membership silently grows the map and can change a later `size()` or iteration. Use `find`, `count` or `contains` (C++20) to ask without inserting."},{kind:"interview",text:"Say the trade out loud: 'I spend O(n) memory to turn an O(n) inner scan into an O(1) lookup, so the pair search drops from O(n²) to O(n).' Then state the average-versus-worst-case caveat for hashing."}]},{title:"Keys, grouping and chain starts",blocks:[{kind:"text",text:"Hashing is not only 'seen it'. Frequency maps answer 'how many'. Canonical keys answer 'same group': two words are anagrams exactly when their sorted letters match, so the sorted word is the map key and the value is the list of words. When the alphabet is small and fixed, a 26-slot count array is both the fastest map and the key."},{kind:"text",text:"A hash set can also replace sorting. To find the longest run of consecutive integers, put every value in a set, then only start counting from values whose predecessor `x - 1` is not in the set. Each run is walked once, so the total work is `O(n)` even though there is a loop inside the loop."},{kind:"code",run:!0,caption:"Longest run of consecutive values; only chain starts walk.",code:`#include <algorithm>
#include <iostream>
#include <unordered_set>
#include <vector>

int main() {
    std::vector<int> a = {100, 4, 200, 1, 3, 2, 101, 102};
    std::unordered_set<int> s(a.begin(), a.end());
    int best = 0;
    for (int x : s) {
        if (s.count(x - 1)) continue;      // not the start of a run
        int len = 1;
        while (s.count(x + len)) ++len;
        best = std::max(best, len);
    }
    std::cout << best << '\\n';
}
`},{kind:"idiom",title:"C++ Corner: the unordered_map API",text:"`m[k]` read-or-insert, `m.find(k)` returns an iterator (`it->second`), `m.count(k)` is 0 or 1, `m.emplace(k, v)` and `m.insert({k, v})` do not overwrite an existing key, `m.erase(k)` removes it. Iterate with `for (const auto& [key, value] : m)`. The iteration order is unspecified: never print a map's order and call it an answer."},{kind:"pitfall",title:"No hash for pair or vector",text:"`unordered_map<pair<int,int>, int>` does not compile because the standard provides no hash for `pair`. Encode the pair into one `long long` (`(long long)a * M + b`), build a string key, or use `map` (`O(log n)` but always legal). Hashwood Harbor goes deeper on custom hashes."},{kind:"interview",text:"Name the signal before the code: 'seen before', 'pair summing to', 'group by', 'count frequency'. Then mention the worst case: adversarial keys can degrade a hash table to O(n) per operation."}]}]},{id:"r2-two-pointers",region:"R2",section:"R2",title:"Two pointers: let order do the work",summary:"On sorted input or in-place rewriting, two indices that only move forward replace a nested loop with a single pass.",cardIds:["r2-tp-signal","r2-tp-why-move","r2-tp-sorted-pair","r2-tp-compact","r2-tp-compact-order","r2-tp-dedupe-3sum","r2-tp-water-move","r2-tp-trap-cost","r2-tp-dutch","r2-tp-boats","r2-tp-palindrome-skip","r2-tp-sort-cost"],problemIds:["mirror-check","triple-tally","widest-basin","ferry-pairs","tide-pools"],pages:[{title:"Opposite ends",blocks:[{kind:"text",text:"When the array is sorted and you want a pair with a target sum, put `l` at the left end and `r` at the right end. If `a[l] + a[r]` is too small, the only way to grow it is to move `l` right; if too large, move `r` left. Every step discards one element that can no longer be part of an answer, so the scan is `O(n)` after the sort."},{kind:"code",run:!0,caption:"Sorted pair sum with no extra memory.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {1, 3, 4, 6, 8, 11};
    int target = 14;
    int l = 0, r = static_cast<int>(a.size()) - 1;
    while (l < r) {
        int s = a[l] + a[r];
        if (s == target) { std::cout << l << ' ' << r << '\\n'; return 0; }
        if (s < target) ++l; else --r;
    }
    std::cout << "none\\n";
}
`},{kind:"text",text:"The same shape solves *three sum*: sort, fix the first value, run the pair scan on the rest, and skip equal neighbours after each hit so a repeated value does not report the same trio twice. Container-with-most-water uses it too: the area is limited by the shorter wall, so only moving the shorter pointer can ever help. Trapping rain water keeps the running maximum from each side and always advances the side with the smaller maximum."},{kind:"pitfall",title:"Two pointers needs a reason to move",text:"Before you write the loop, be able to say why discarding one end is safe. If you cannot, the pattern does not apply (unsorted input with negatives usually wants a hash map or prefix sums instead)."},{kind:"interview",text:"Argue correctness in one sentence: 'if the sum is too small, a[l] paired with anything left of r is even smaller, so a[l] can never be in an answer, and I can drop it.'"}]},{title:"Same direction: read and write pointers",blocks:[{kind:"text",text:"For in-place filtering, a read pointer scans every element and a write pointer marks where the next kept element goes. Keep it when it passes the test, copy it to `write`, advance `write`. At the end `write` is the new length. Order is preserved and no extra array is used."},{kind:"code",run:!0,caption:"Move zeros to the back, keeping the order of the rest.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {0, 4, 0, 5, 7, 0, 2};
    int write = 0;
    for (int read = 0; read < static_cast<int>(a.size()); ++read)
        if (a[read] != 0) a[write++] = a[read];
    while (write < static_cast<int>(a.size())) a[write++] = 0;
    for (int x : a) std::cout << x << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"Three pointers give the Dutch national flag: `lo` marks the end of the zeros, `hi` the start of the twos, `i` scans. Swap a `0` to `lo` and advance both; swap a `2` to `hi` and move only `hi` (the swapped-in value is unchecked); step past a `1`. It sorts three values in one pass and `O(1)` space."},{kind:"idiom",title:"Greedy pairing on sorted weights",text:"To fit the most boats with a weight limit and at most two people each, sort, then try to pair the heaviest remaining with the lightest. If they do not fit together, the heaviest travels alone. This is two pointers plus an exchange argument."},{kind:"interview",text:"Mention the cost of getting the order: 'sorting is O(n log n), so the whole solution is O(n log n) even though the scan is O(n).' Forgetting this is a common slip."}]}]},{id:"r2-prefix-kadane",region:"R2",section:"R2",title:"Prefix sums, difference arrays and Kadane",summary:"Precompute running totals so any range sum is a subtraction, turn range updates into two point updates, and find the best subarray in one pass.",cardIds:["r2-ps-signal","r2-ps-build","r2-ps-range","r2-ps-subk-seed","r2-ps-subk-trace","r2-ps-negatives","r2-diff-array","r2-diff-order","r2-kadane-restart","r2-kadane-negative","r2-circular","r2-ps-overflow"],problemIds:["range-ledger","hot-streak","exact-stretches","sprinkler-lanes","ring-gain"],pages:[{title:"Prefix sums",blocks:[{kind:"text",text:"Let `pre[i]` be the sum of the first `i` elements, with `pre[0] = 0`. Then the sum of `a[l..r]` (inclusive) is `pre[r + 1] - pre[l]`. Building the table costs `O(n)` once; each of `q` queries is `O(1)`, so `q` queries cost `O(n + q)` instead of `O(n·q)`."},{kind:"text",text:"For 'count subarrays whose sum is `k`' with negative values allowed, a sliding window breaks because extending the window no longer makes the sum monotone. Use prefix sums instead: a subarray ending here sums to `k` exactly when some earlier prefix equals `current - k`. Keep a map of prefix → count and seed it with `{0: 1}` so subarrays that start at index 0 are counted."},{kind:"code",run:!0,caption:"Count subarrays with sum k, negatives allowed.",code:`#include <iostream>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> a = {1, -1, 0, 3, -3, 3};
    int k = 0;
    std::unordered_map<long long, int> count{{0, 1}};   // the empty prefix
    long long pre = 0, answer = 0;
    for (int x : a) {
        pre += x;
        auto it = count.find(pre - k);
        if (it != count.end()) answer += it->second;
        ++count[pre];
    }
    std::cout << answer << '\\n';
}
`},{kind:"pitfall",title:"Overflow and the missing seed",text:"Sums of `10⁵` values up to `10⁹` need `long long`. Forgetting the `{0, 1}` seed loses every subarray that starts at the front: the bug passes small hand tests and fails the hidden ones."},{kind:"interview",text:"Tell the interviewer why not a window: 'negatives mean the sum is not monotone, so I use prefix sums with a hash map'. It signals you understand when each pattern is valid."}]},{title:"Difference arrays and Kadane",blocks:[{kind:"text",text:"A difference array is the prefix sum in reverse. To add `v` to every cell in `[l, r]`, do `d[l] += v` and `d[r + 1] -= v`, which is `O(1)` per update. After all updates, a running sum over `d` rebuilds the final array in `O(n)`. Many range updates followed by one read is its signal (sprinklers, bookings, car pooling)."},{kind:"code",run:!0,caption:"Three range additions, one rebuild.",code:`#include <iostream>
#include <vector>

int main() {
    int n = 6;
    std::vector<long long> d(n + 1, 0);
    auto add = [&](int l, int r, int v) { d[l] += v; d[r + 1] -= v; };
    add(1, 3, 5);
    add(2, 5, 2);
    add(0, 0, 1);
    long long run = 0;
    for (int i = 0; i < n; ++i) { run += d[i]; std::cout << run << ' '; }
    std::cout << '\\n';
}
`},{kind:"text",text:"Kadane's algorithm finds the best non-empty subarray sum in one pass. At each element decide: extend the run that ends at the previous element, or restart here. `cur = max(x, cur + x)`, `best = max(best, cur)`. Start from the first element (not `0`), or an all-negative array returns a wrong `0`."},{kind:"code",run:!0,caption:"Kadane with the correct start.",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {-4, -2, -7, -3};
    int cur = a[0], best = a[0];
    for (std::size_t i = 1; i < a.size(); ++i) {
        cur = std::max(a[i], cur + a[i]);   // extend or restart
        best = std::max(best, cur);
    }
    std::cout << best << '\\n';
}
`},{kind:"idiom",title:"Circular arrays",text:"The best circular subarray is either an ordinary one or the total minus the worst ordinary one (the wrapped part is everything outside a minimum stretch). Take the larger. If every value is negative the 'total minus min' case would be empty, so return the plain Kadane answer."},{kind:"interview",text:"Name the invariant: 'cur is the best sum of a subarray ending at i'. Interviewers listen for a stated invariant, then ask about the all-negative case."}]}]}],l=[{id:"r3-sliding-window",region:"R3",section:"R3",title:"Sliding window: grow, shrink, never look back",summary:"A contiguous stretch with a rule becomes one pass: a right edge that only grows, a left edge that only follows, and a running summary of what is inside.",cardIds:["r3-win-signal","r3-win-fixed-cost","r3-win-fixed-sums","r3-win-monotone","r3-win-cost","r3-win-longest-trace","r3-win-update-spot","r3-win-shortest-parsons","r3-win-negatives","r3-win-counts","r3-win-exactly-k","r3-win-atmost-count","r3-win-count-add","r3-win-long-long","r3-win-lambda-capture","r3-win-fixed-cloze","r3-win-shrink-cloze","r3-win-multi-signal","r3-win-anagram"],problemIds:["peak-stretch","calm-window","tidy-tape","tight-patch","flip-budget","shuffle-spotter","odd-picks","cover-strip","distinct-picks"],pages:[{title:"Fixed window: slide, don't recompute",blocks:[{kind:"text",text:"When the question is about every stretch of exactly `k` neighbours (the best sum, the number of distinct letters, whether it is a rearrangement of a pattern), recomputing each stretch costs `O(n·k)`. Slide instead: when the window moves one step right, one element enters and one leaves, so update the summary by those two changes in `O(1)`."},{kind:"code",run:!0,caption:"Largest sum of k consecutive values; one element in, one out.",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {2, 1, 5, 1, 3, 2, 8, 1};
    const int k = 3;
    long long window = 0;
    for (int i = 0; i < k; ++i) window += a[i];   // first window
    long long best = window;
    for (int i = k; i < static_cast<int>(a.size()); ++i) {
        window += a[i] - a[i - k];                 // enter a[i], leave a[i-k]
        best = std::max(best, window);
    }
    std::cout << best << '\\n';
}
`},{kind:"idiom",title:"Index of the leaver",text:"The element that leaves when the window ends at `i` is `a[i - k]`. Write that expression once and check it on the first step: the window `[0, k-1]` becomes `[1, k]`, so `a[0]` leaves when `i = k`."},{kind:"pitfall",title:"Short input",text:"If `k > n` there is no window at all. Decide the answer (often 0 or 'none') before the first loop, or the initial `for (i < k)` reads past the end."},{kind:"interview",text:"Name the signal: 'fixed size, contiguous, every window'. Then say the update rule in one sentence: 'add the entering element, remove the leaving one'. That sentence is most of the solution."}]},{title:"Variable window: expand right, shrink left",blocks:[{kind:"text",text:"When the window length is part of the answer ('longest ... such that', 'shortest ... with at least'), keep two indices `l` and `r`. Move `r` right one step at a time to add an element. If the rule is now broken, move `l` right until it holds again. Neither index ever moves backwards, so each element enters once and leaves once: `O(n)` total even though a `while` sits inside a `for`."},{kind:"text",text:"This only works when the rule is monotone: if a window is valid, every smaller window inside it is valid too (or the mirror image for a 'sum at least' rule). Then the shrink loop has a clear stopping point and nothing to the left of `l` is worth revisiting."},{kind:"code",run:!0,caption:"Longest stretch with no repeated letter.",code:`#include <algorithm>
#include <iostream>
#include <string>

int main() {
    std::string s = "abcabcbb";
    int cnt[128] = {};            // letters currently inside the window
    int best = 0, l = 0;
    for (int r = 0; r < static_cast<int>(s.size()); ++r) {
        ++cnt[static_cast<unsigned char>(s[r])];                 // expand
        while (cnt[static_cast<unsigned char>(s[r])] > 1) {      // rule broken: shrink
            --cnt[static_cast<unsigned char>(s[l])];
            ++l;
        }
        best = std::max(best, r - l + 1);                        // window is valid here
    }
    std::cout << best << '\\n';
}
`},{kind:"code",run:!0,caption:"Shortest stretch whose sum reaches a target (all values positive).",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {2, 3, 1, 2, 4, 3};
    const long long target = 7;
    long long sum = 0;
    int best = static_cast<int>(a.size()) + 1, l = 0;
    for (int r = 0; r < static_cast<int>(a.size()); ++r) {
        sum += a[r];
        while (sum >= target) {                  // valid: try to make it shorter
            best = std::min(best, r - l + 1);    // record INSIDE the loop
            sum -= a[l++];
        }
    }
    std::cout << (best > static_cast<int>(a.size()) ? 0 : best) << '\\n';
}
`},{kind:"idiom",title:"Where the answer is recorded",text:"For a 'longest valid' window, record after the shrink loop, when the window is valid. For a 'shortest valid' window, record inside the shrink loop, while it is still valid and you are trying to make it smaller."},{kind:"pitfall",title:"Negative numbers break the window",text:"With negatives in a 'sum at least' rule, adding an element can lower the sum and removing one can raise it, so the rule is no longer monotone and shrinking from the left can skip the true answer. That is the case for prefix sums plus a deque (next lesson)."},{kind:"interview",text:"Before coding, state why the window is legal: 'the rule only gets harder as the window grows, so once it breaks, only moving the left edge can repair it'. Interviewers listen for that argument, not just the loop."}]},{title:"At most K, exactly K, and counting windows",blocks:[{kind:"text",text:"Counting windows is a variable window with one change: for each right edge `r`, every start from `l` to `r` gives a valid stretch ending at `r`, so add `r - l + 1`. That is 'count of subarrays with at most K ...'. The 'exactly K' version is not monotone, but it is a difference of two monotone ones: `exactly(K) = atMost(K) - atMost(K - 1)`."},{kind:"code",run:!0,caption:"Count subarrays containing at most k odd numbers.",code:`#include <iostream>
#include <vector>

long long atMostOdd(const std::vector<int>& a, int k) {
    if (k < 0) return 0;
    long long total = 0;
    int odd = 0, l = 0;
    for (int r = 0; r < static_cast<int>(a.size()); ++r) {
        odd += a[r] % 2;
        while (odd > k) odd -= a[l++] % 2;
        total += r - l + 1;                 // starts l..r all end at r
    }
    return total;
}

int main() {
    std::vector<int> a = {1, 1, 2, 1, 1};
    int k = 3;
    std::cout << atMostOdd(a, k) - atMostOdd(a, k - 1) << '\\n';
}
`},{kind:"pitfall",title:"Counts overflow int",text:"A window count can reach about `n²/2`. With `n = 10^5` that is `5·10^9`, past the range of `int`. Make the total `long long` even when every input fits in `int`."},{kind:"idiom",title:"Counting table for small alphabets",text:"For lowercase letters use `int cnt[26]` or `std::array<int, 26>`: faster than `unordered_map` and comparable with `==` for fixed-window anagram checks. Keep a separate `distinct` or `missing` counter when the rule needs 'how many kinds are inside' so you never rescan the table."},{kind:"interview",text:"Say 'at most is monotone, exactly is not, so I subtract two at-most passes' and show the small example. It signals you know why the trick works, not just that it does."}]}]},{id:"r3-monotonic-deque",region:"R3",section:"R3",title:"Monotonic deque: the window's champion",summary:"Keep candidates in a deque that stays sorted, so the best value in the window is always at the front and each index is pushed and popped once.",cardIds:["r3-dq-signal","r3-dq-why-pop","r3-dq-indices","r3-dq-cost","r3-dq-window-max","r3-dq-front-trace","r3-dq-equal","r3-dq-slide-parsons","r3-dq-expire","r3-dq-api","r3-dq-empty","r3-dq-min-cloze","r3-dq-prefix-why","r3-dq-prefix-rules","r3-dq-prefix-shortest","r3-dq-prefix-ll","r3-dq-no-push","r3-dq-vs-heap"],problemIds:["pane-peaks","quota-run"],pages:[{title:"Window maximum in O(n)",blocks:[{kind:"text",text:"A window of size `k` slides over the array and you need the maximum of every window. Scanning each is `O(n·k)`; a heap with lazy deletion is `O(n log n)`. A deque does it in `O(n)`. Keep indices in the deque in decreasing order of value. Before pushing index `i`, pop from the back every index whose value is `<= a[i]`: those elements are older and no bigger, so they can never be the maximum of any later window. The front is always the champion; drop it when it falls out of the window."},{kind:"code",run:!0,caption:"Maximum of every window of size k.",code:`#include <deque>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {1, 3, -1, -3, 5, 3, 6, 7};
    const int k = 3;
    std::deque<int> dq;                          // indices, values decreasing
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front(); // champion left the window
        if (i >= k - 1) std::cout << a[dq.front()] << ' ';
    }
    std::cout << '\\n';
}
`},{kind:"idiom",title:"Store indices, not values",text:"You need the index to know when the front has expired (`dq.front() <= i - k`) and you can always get the value back with `a[idx]`. Storing values loses the expiry information."},{kind:"pitfall",title:"Empty deque",text:"`front()` and `back()` on an empty `std::deque` are undefined behaviour. The `while` guard checks `!dq.empty()` first; after popping the expired front the deque still contains `i`, so reading the front for the answer is safe."},{kind:"interview",text:"Give the amortised argument: 'every index is pushed once and popped at most once, so the inner while loop costs O(n) in total'. That sentence is what separates a deque solution from a quadratic one."}]},{title:"Negatives: prefix sums plus a deque",blocks:[{kind:"text",text:"Shortest subarray with sum at least `K`, with negatives allowed, cannot use a plain window. Use prefix sums `P[0..n]` where `P[j] - P[i]` is the sum of `a[i..j-1]`. For each `j` you want the largest `i < j` with `P[i] <= P[j] - K`. Keep candidate starts in a deque with increasing prefix values."},{kind:"text",text:"Two pops keep it correct. Pop the front while `P[j] - P[front] >= K`: that start has answered for `j`, and any later `j` would only make the stretch longer, so it is finished. Pop the back while `P[back] >= P[j]`: a later start with a smaller or equal prefix is better for every future end. Then push `j`."},{kind:"code",run:!0,caption:"Shortest subarray with sum >= K, negatives allowed.",code:`#include <algorithm>
#include <deque>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {2, -1, 2};
    const long long K = 3;
    const int n = static_cast<int>(a.size());
    std::vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; ++i) P[i + 1] = P[i] + a[i];
    int best = n + 1;
    std::deque<int> dq;                                  // starts, P increasing
    for (int j = 0; j <= n; ++j) {
        while (!dq.empty() && P[j] - P[dq.front()] >= K) {
            best = std::min(best, j - dq.front());
            dq.pop_front();
        }
        while (!dq.empty() && P[dq.back()] >= P[j]) dq.pop_back();
        dq.push_back(j);
    }
    std::cout << (best > n ? -1 : best) << '\\n';
}
`},{kind:"pitfall",title:"Prefix sums need long long",text:"Even when every value fits in `int`, a prefix sum of 10^5 values of 10^5 is 10^10. Store `P` as `long long`, and make `K` `long long` too so the comparison does not overflow."},{kind:"interview",text:"Explain why the plain window fails (not monotone with negatives) and why each pop is safe. Then give `O(n)` time and `O(n)` space and mention that prefix sums turn a range question into a two-index difference."}]}]}],m=[{id:"r4-hash-internals",region:"R4",section:"R4",title:"Inside the hash table: buckets, load and rehash",summary:"A hash map is an array of buckets plus a function that picks one. Knowing where it stays fast and where it quietly degrades is what lets you trust it in a loop.",cardIds:["r4-hash-signal","r4-hash-avg","r4-hash-chain-trace","r4-hash-load","r4-hash-rehash","r4-hash-openaddr","r4-hash-subscript","r4-hash-order","r4-hash-pair-error","r4-hash-anti","r4-hash-set-cloze","r4-hash-freq-parsons"],problemIds:["locker-board","drum-bag"],pages:[{title:"Buckets and chains",blocks:[{kind:"text",text:"A hash table keeps an array of buckets. To store a key, compute `hash(key) % bucketCount` and put the entry in that bucket. Two keys can land in the same bucket (a collision), so each bucket holds a small chain. A lookup hashes once, jumps to one bucket and walks its chain. If chains stay short, that is `O(1)` on average."},{kind:"code",run:!0,caption:"A toy chained table with 4 buckets: key % 4 picks the bucket.",code:`#include <iostream>
#include <list>
#include <vector>

int main() {
    std::vector<std::list<int>> bucket(4);
    for (int key : {3, 7, 11, 2, 6}) bucket[key % 4].push_back(key);
    for (int b = 0; b < 4; ++b) {
        std::cout << b << ':';
        for (int key : bucket[b]) std::cout << ' ' << key;
        std::cout << '\\n';
    }
}
`},{kind:"text",text:"Bucket 3 holds three keys, so finding `11` walks three nodes. A good hash function spreads keys evenly; a bad one (or hostile input) piles them into one chain and a lookup becomes `O(n)`."},{kind:"idiom",title:"Say 'average' and 'worst'",text:"Hash map insert, find and erase are `O(1)` on average and `O(n)` in the worst case. In an interview say both, and say what the average rests on: a spread-out hash and a bounded load factor."},{kind:"interview",text:"When you reach for a map, name the job: 'I need to ask have-I-seen-this or what-is-its-count in constant time'. That is the signal that a hash map or set replaces a nested loop."}]},{title:"Load factor, rehash and open addressing",blocks:[{kind:"text",text:"The load factor is `size / bucketCount`. When it passes a limit (`std::unordered_map` defaults to 1.0), the table allocates a bigger bucket array and re-inserts every entry: a rehash. One rehash costs `O(n)`, but growing by a constant factor makes the total over many inserts `O(n)`, so each insert is amortized `O(1)`."},{kind:"code",run:!0,caption:"Doubling the buckets whenever size passes the bucket count: count the moves.",code:`#include <cstddef>
#include <iostream>

int main() {
    std::size_t buckets = 8, size = 0;
    long long moved = 0;
    int rehashes = 0;
    for (int i = 0; i < 1000; ++i) {
        ++size;
        if (size > buckets) {          // load factor passed 1.0
            moved += static_cast<long long>(size - 1);
            buckets *= 2;
            ++rehashes;
        }
    }
    std::cout << rehashes << " rehashes moved " << moved << " entries for 1000 inserts\\n";
}
`},{kind:"text",text:"The moved entries add up to less than twice the inserts: 8 + 16 + 32 + ... is a geometric series. Expensive single steps, cheap on average."},{kind:"text",text:"Open addressing is the other design. There are no chains: every entry lives in the array itself, and on a collision you probe the next slot (linear probing) until you find a free one. It is cache friendly, but it needs a lower load factor, and erasing leaves a tombstone so later probes do not stop early. `std::unordered_map` uses chaining; many hand-written tables (and the Locker Board exercise) are free to choose."},{kind:"pitfall",title:"A rehash invalidates iterators",text:"After an insert that triggers a rehash, iterators into the table are invalid (references to elements stay valid for `std::unordered_map`). Do not hold an iterator across inserts. If you know the size, call `reserve(n)` first to avoid rehashes."}]},{title:"Using unordered_map and unordered_set well",blocks:[{kind:"code",run:!0,caption:"operator[] inserts a default value; count and find do not.",code:`#include <iostream>
#include <unordered_map>

int main() {
    std::unordered_map<int, int> m;
    if (m[5] == 0) std::cout << "zero ";
    std::cout << m.size() << ' ' << m.count(9) << ' ' << m.size() << '\\n';
}
`},{kind:"text",text:"Reading `m[5]` created the entry `5 -> 0`. Use `count` or `find` to test for presence, and `m[key]` when you want 'insert if missing, then use'. That is exactly what you want for `++freq[x]`."},{kind:"text",text:"Keys must be hashable. `int`, `long long`, `char`, `std::string` work out of the box; `std::pair` and `std::vector` do not. Supply a hash functor as the third template argument. Mix the bits well: the finaliser below (splitmix64) also protects against inputs built to collide."},{kind:"code",run:!0,caption:"A pair key with a custom hash.",code:`#include <cstddef>
#include <cstdint>
#include <iostream>
#include <unordered_map>
#include <utility>

struct PairHash {
    std::size_t operator()(const std::pair<int, int>& p) const {
        std::uint64_t x = (static_cast<std::uint64_t>(static_cast<std::uint32_t>(p.first)) << 32)
                        | static_cast<std::uint32_t>(p.second);
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return static_cast<std::size_t>(x ^ (x >> 31));
    }
};

int main() {
    std::unordered_map<std::pair<int, int>, int, PairHash> seen;
    seen[{1, 2}] = 5;
    seen[{2, 1}] += 7;
    std::cout << seen.size() << ' ' << seen[{1, 2}] << ' ' << seen[{2, 1}] << '\\n';
}
`},{kind:"pitfall",title:"Iteration order is unspecified",text:"Never print or return the contents of an `unordered_map` in iteration order and expect the same order on another machine or compiler. Copy to a vector and sort, or use `std::map` when order is part of the answer."},{kind:"interview",text:"If asked why not an identity hash for `int`: an adversary can send keys that are all multiples of the bucket count and force one long chain. Mention a randomised or mixed hash and that you would not worry on a trusted judge. It shows you know the cost model, not just the API."}]}]},{id:"r4-key-design",region:"R4",section:"R4",title:"Designing keys: what should equal what?",summary:"Most hash-map problems are won or lost in the key. Choose a key so that two things are equal exactly when the problem says they are the same.",cardIds:["r4-key-def","r4-key-anagram","r4-key-delim","r4-key-delim-trace","r4-key-cell-cloze","r4-key-bijection","r4-key-bijection-trace","r4-key-prefix-predict","r4-key-prefix-parsons","r4-key-multi","r4-key-ordered","r4-key-const-error"],problemIds:["twin-scripts","verse-match","brick-gap","crate-variety"],pages:[{title:"Canonical forms: sorted and counted signatures",blocks:[{kind:"text",text:"Ask: what do two items have in common when the problem calls them 'the same'? Build a key from only that. Words that are rearrangements of each other share their sorted letters, so the sorted word is a canonical key. For long words with a small alphabet, a count array is faster than sorting."},{kind:"code",run:!0,caption:"A sorted signature: rearrangements collapse to one key.",code:`#include <algorithm>
#include <iostream>
#include <string>

std::string signature(std::string w) {   // by value: we sort our own copy
    std::sort(w.begin(), w.end());
    return w;
}

int main() {
    std::string a = signature("listen"), b = signature("silent"), c = signature("enlist!");
    std::cout << a << ' ' << (a == b) << ' ' << (a == c) << '\\n';
}
`},{kind:"text",text:"When the signature is a list of numbers, turn it into a string with a **separator**. Plain concatenation merges different lists into the same text."},{kind:"code",run:!0,caption:"Without a separator, {1, 11} and {11, 1} become the same key.",code:`#include <iostream>
#include <string>
#include <vector>

std::string bad(const std::vector<int>& v) {
    std::string s;
    for (int x : v) s += std::to_string(x);
    return s;
}

std::string good(const std::vector<int>& v) {
    std::string s;
    for (int x : v) s += std::to_string(x) + '#';   // '#' ends every number
    return s;
}

int main() {
    std::cout << (bad({1, 11}) == bad({11, 1})) << ' ' << (good({1, 11}) == good({11, 1})) << '\\n';
}
`},{kind:"pitfall",title:"Ambiguous encodings",text:"A key encoding must be injective: different inputs, different keys. Fixed width, a separator that cannot appear in the data, or a length prefix all work. 'Just glue them together' does not."},{kind:"interview",text:"State the key out loud and justify it: 'two words are anagrams exactly when their sorted forms match, so the sorted word is my key'. Then give the cost of building it, `O(L log L)` for length `L`, or `O(L + 26)` with counts."}]},{title:"Pairs, cells and bijections",blocks:[{kind:"text",text:"A grid cell `(r, c)` becomes one integer `r * cols + c`. It is reversible: `r = id / cols`, `c = id % cols`. The multiplier must be the number of columns (the range of `c`); any smaller value makes different cells collide. A `long long` key lets you pack two 32-bit values. Fixed-width packing is faster than a `std::pair` with a custom hash."},{kind:"text",text:"Pattern matching problems ask for a **bijection**: each symbol maps to one symbol, and no two symbols share a target. One map checks the first half only (`ab` to `aa` passes it). Keep a second map in the other direction, or store the index of the last occurrence per symbol."},{kind:"code",run:!0,caption:"Two maps give a two-way check.",code:`#include <iostream>
#include <string>
#include <unordered_map>

bool isomorphic(const std::string& s, const std::string& t) {
    if (s.size() != t.size()) return false;
    std::unordered_map<char, char> fwd, back;
    for (std::size_t i = 0; i < s.size(); ++i) {
        auto f = fwd.find(s[i]);
        auto b = back.find(t[i]);
        if (f == fwd.end() && b == back.end()) {      // both new: pair them up
            fwd[s[i]] = t[i];
            back[t[i]] = s[i];
        } else if (f == fwd.end() || b == back.end() || f->second != t[i]) {
            return false;                              // one side seen, the other not, or a mismatch
        }
    }
    return true;
}

int main() {
    std::cout << isomorphic("paper", "title") << isomorphic("badc", "baba") << isomorphic("ab", "aa") << '\\n';
}
`},{kind:"idiom",title:"Find, don't subscript, when absence matters",text:"`fwd.find(x)` tells you 'never seen' without inserting. `fwd[x]` would create an entry and make the next check lie."},{kind:"interview",text:"Word-pattern and isomorphic-string questions are the same bijection in different clothes. Say 'I need the mapping to be one-to-one in both directions' and you have shown the key insight."}]},{title:"State in a map: prefix sums and counts",blocks:[{kind:"text",text:"A hash map can also hold running state for another pattern. For 'how many subarrays sum to `k`', let `sum` be the prefix total after each element. A subarray ending here sums to `k` when an earlier prefix equals `sum - k`. So keep a map from prefix value to how often it occurred, and add that count. This works with negatives, where a sliding window does not."},{kind:"code",run:!0,caption:"Count subarrays with sum k: prefix value to number of times seen.",code:`#include <iostream>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> a = {3, 4, -7, 1, 3, 3};
    const int k = 7;
    std::unordered_map<int, int> seen;
    seen[0] = 1;                       // the empty prefix
    int sum = 0;
    long long ways = 0;
    for (int x : a) {
        sum += x;
        auto it = seen.find(sum - k);
        if (it != seen.end()) ways += it->second;
        ++seen[sum];                   // record AFTER counting
    }
    std::cout << ways << '\\n';
}
`},{kind:"pitfall",title:"Seed the empty prefix",text:"Without `seen[0] = 1`, subarrays that start at index 0 are never counted. And record the current prefix after you look up `sum - k`, or `k = 0` counts an empty subarray."},{kind:"pitfall",title:"const maps and subscript",text:"`operator[]` may insert, so it does not compile on a `const` map. Use `find` or `at` in functions that take `const std::unordered_map<...>&`."},{kind:"idiom",title:"Pick the container by the question",text:"Need only equal/not equal and fast average time: `unordered_map`. Need keys in order, `lower_bound`, or a worst-case bound: `std::map` at `O(log n)`. Brick Wall is the first kind: count how many rows share each edge position."}]}]},{id:"r4-rolling-hash",region:"R4",section:"R4",title:"Rolling hash: fingerprints that slide",summary:"Turn a window of text into a number you can update in O(1). Compare numbers instead of strings, verify the rare match, and binary search on length for the hard problems.",cardIds:["r4-rh-signal","r4-rh-update","r4-rh-collision","r4-rh-cost","r4-rh-negative","r4-rh-overflow","r4-rh-2bit-predict","r4-rh-mask-cloze","r4-rh-bsearch-why","r4-rh-bsearch-trace","r4-rh-bsearch-parsons","r4-rh-anti","r4-rh-words"],problemIds:["echo-strand","longest-echo","word-chain-window"],pages:[{title:"A hash you can update in O(1)",blocks:[{kind:"text",text:"Comparing a pattern of length `m` against every window of a text costs `O(n·m)`. Give every window a fingerprint instead. Treat the window as a number in base `B`: `h = s[i]·B^(m-1) + ... + s[i+m-1]`, taken modulo a large prime. Sliding by one character is then `O(1)`: remove the leaving character's term, multiply by `B`, add the entering character."},{kind:"code",run:!0,caption:"Rabin-Karp: count the starts of a pattern, verifying every fingerprint match.",code:`#include <iostream>
#include <string>

int main() {
    const long long MOD = 1'000'000'007, BASE = 131;
    std::string s = "ababa", p = "aba";
    const int n = static_cast<int>(s.size()), m = static_cast<int>(p.size());
    long long top = 1;                           // BASE^(m-1) mod MOD
    for (int i = 1; i < m; ++i) top = top * BASE % MOD;
    long long hp = 0, hw = 0;
    for (int i = 0; i < m; ++i) {
        hp = (hp * BASE + p[i]) % MOD;
        hw = (hw * BASE + s[i]) % MOD;
    }
    int found = 0;
    for (int i = 0; i + m <= n; ++i) {
        if (hw == hp && s.compare(i, m, p) == 0) ++found;   // verify: equal hashes may collide
        if (i + m < n) {
            hw = (hw - s[i] * top % MOD + MOD) % MOD;       // + MOD keeps it non-negative
            hw = (hw * BASE + s[i + m]) % MOD;
        }
    }
    std::cout << found << '\\n';
}
`},{kind:"pitfall",title:"Negative remainders",text:"In C++ `%` of a negative number is negative. After subtracting the leaving term, add `MOD` before taking `% MOD`, or the fingerprint of a valid window goes wrong."},{kind:"pitfall",title:"Overflow in the product",text:"With `MOD` near `10^9`, `hash * BASE` fits in `long long`. With a 61-bit modulus the product needs `__int128`. A modulus of `2^64` (unsigned overflow) looks free but can be broken by structured strings such as Thue-Morse sequences."},{kind:"interview",text:"Say the guarantee honestly: 'equal strings always have equal fingerprints; equal fingerprints are only probably equal strings, so I verify, or use two moduli and accept a tiny failure chance'."}]},{title:"Exact keys: packing small alphabets",blocks:[{kind:"text",text:"When the alphabet is tiny and the window is short, you do not need a probabilistic hash at all. DNA letters need 2 bits each, so a 10-letter window is a 20-bit integer. Shift left by 2, OR in the new letter, and mask off the oldest bits. The key is exact: equal keys mean equal windows, no verification needed."},{kind:"code",run:!0,caption:"Rolling 2-bit key of width k = 4: A=0, C=1, G=2, T=3.",code:`#include <iostream>
#include <string>

int code(char c) { return c == 'A' ? 0 : c == 'C' ? 1 : c == 'G' ? 2 : 3; }

int main() {
    std::string s = "ACGTAC";
    const int k = 4;
    const int mask = (1 << (2 * k)) - 1;      // keep the newest 2k bits
    int key = 0;
    for (int i = 0; i < static_cast<int>(s.size()); ++i) {
        key = ((key << 2) | code(s[i])) & mask;
        if (i >= k - 1) std::cout << key << ' ';
    }
    std::cout << '\\n';
}
`},{kind:"text",text:"A `std::unordered_map<int, int>` or `unordered_set<int>` of these keys finds repeated windows in `O(n)`. Compare that with storing every `substr` of length 10: the same time but 10× the memory and a heap allocation per window."},{kind:"idiom",title:"Mask from the width",text:"`(1 << (2 * k)) - 1` for 2-bit letters, `(1 << (5 * k)) - 1` for 5-bit letters. Use `long long` (and `1LL`) once `2k` or `5k` reaches 31 bits."}]},{title:"Binary search on length, and hashing words",blocks:[{kind:"text",text:"To find the longest substring that appears twice, check a fixed length `L` with a rolling hash in `O(n)`. If some repeat has length `L`, trimming one letter gives a repeat of length `L-1`, so the question is monotone: binary search the largest `L` that passes. Total `O(n log n)`."},{kind:"code",run:!0,caption:"Binary search on the repeat length (the check here is exact and simple; the real exercise swaps in a rolling hash).",code:`#include <iostream>
#include <string>
#include <unordered_set>

bool hasRepeat(const std::string& s, int len) {
    std::unordered_set<std::string> seen;
    for (int i = 0; i + len <= static_cast<int>(s.size()); ++i)
        if (!seen.insert(s.substr(i, len)).second) return true;
    return false;
}

int main() {
    std::string s = "banana";
    int lo = 0, hi = static_cast<int>(s.size()) - 1;   // answer is in [lo, hi]
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;                   // round up so the range always shrinks
        if (hasRepeat(s, mid)) lo = mid; else hi = mid - 1;
    }
    std::cout << lo << '\\n';
}
`},{kind:"text",text:"Hashing also works above the character level. For 'find windows made of every given word exactly once', give each distinct word a small integer id, then run a count-based sliding window over the ids. Words of equal length `w` mean there are only `w` alignments to try, each a plain window over word-sized steps."},{kind:"pitfall",title:"Anti-hash tests",text:"One fixed base with one modulus can be attacked if tests are built against it. Use two moduli, or a random base chosen at run time, and verify candidate matches when the cost is acceptable."},{kind:"interview",text:"For a hard 'duplicate substring' prompt, outline: 'binary search on length, rolling hash to test a length in `O(n)`, verify or double-hash, total `O(n log n)`'. Then mention the suffix array as the alternative that avoids probability."}]}]}],n=[{id:"r5-pointer-rewiring",region:"R5",section:"R5",title:"Linked lists: rewire the pointers",summary:"A linked list is nodes joined by next pointers. Almost every list problem is a careful rewiring: save what you are about to lose, change one pointer, move on. A dummy node removes the special case at the head.",cardIds:["r5-ptr-signal","r5-ptr-save-next","r5-ptr-predict","r5-ptr-reverse-trace","r5-ptr-arrow-error","r5-ptr-dummy-uses","r5-ptr-reverse-parsons","r5-ptr-reverse-cloze","r5-ptr-null-loop","r5-ptr-dummy-trace","r5-ptr-complexity","r5-ptr-partial-predict"],problemIds:["flip-chain","tail-snip","spin-chain","parity-rails","relay-flip"],pages:[{title:"Nodes and next pointers",blocks:[{kind:"text",text:"A node holds a value and a pointer to the next node. The list itself is just the pointer to the first node, the `head`. The last node's `next` is `nullptr`. There is no index: to reach the fifth node you must walk four `next` pointers, which is `O(n)`. In return, inserting or removing after a node you already hold is `O(1)`, because only pointers change and nothing shifts."},{kind:"code",run:!0,caption:"Build 1 -> 2 -> 3 by hand, then walk it with a cursor.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3)));
    int count = 0, sum = 0;
    for (ListNode* cur = head; cur != nullptr; cur = cur->next) {
        ++count;
        sum += cur->val;
    }
    std::cout << count << ' ' << sum << '\\n';
    while (head != nullptr) {          // free the nodes
        ListNode* gone = head;
        head = head->next;
        delete gone;
    }
}
`},{kind:"text",text:"The walking loop is `for (cur = head; cur != nullptr; cur = cur->next)`. Use `->` on a pointer and `.` on an object. The condition `cur != nullptr` visits every node; the condition `cur->next != nullptr` stops on the last node instead, which is what you want when you must edit that node (append, or look one ahead)."},{kind:"pitfall",title:"Dereferencing nullptr",text:"`cur->next` when `cur` is `nullptr` is undefined behaviour, usually a crash. Every time you write `a->next->val`, ask what happens when the list is empty, has one node, or ends there. Guard the empty list first."}]},{title:"Reversal: save, point back, move on",blocks:[{kind:"text",text:"To reverse a list you flip every `next` to point backwards. Keep two cursors: `prev` (the already reversed part, starting empty) and `cur` (the first node not yet handled). For each node: remember `cur->next` (or you lose the rest of the list), point `cur->next` at `prev`, then step both cursors forward. When `cur` falls off the end, `prev` is the new head."},{kind:"code",run:!0,caption:"Iterative reversal. Time O(n), extra space O(1).",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* reverse(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* cur = head;
    while (cur != nullptr) {
        ListNode* nxt = cur->next;   // save before we overwrite it
        cur->next = prev;            // flip one link
        prev = cur;
        cur = nxt;
    }
    return prev;                     // the old tail
}

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4))));
    head = reverse(head);
    for (ListNode* p = head; p != nullptr; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"Check the edges before you trust it: an empty list returns `nullptr` (the loop never runs and `prev` is `nullptr`), and a one-node list returns that node with `next == nullptr`. The old head ends up as the tail, and its `next` was set to `prev == nullptr` on the first step, so the new list is properly terminated."},{kind:"pitfall",title:"Overwriting next too early",text:"If you write `cur->next = prev` before saving `cur->next`, the rest of the list is unreachable and the loop ends after one node. Order matters: save, rewire, advance. Drawing three boxes and their arrows on the whiteboard and re-drawing after every line catches this in seconds."},{kind:"interview",text:"Say the invariant while you code: 'prev is the head of the reversed prefix, cur is the head of the untouched suffix'. Then mention that the recursive version is also `O(n)` time but uses `O(n)` stack, which matters for a list of a million nodes."}]},{title:"The dummy node",blocks:[{kind:"text",text:"Removing a node needs the node before it, so that one `next` can skip it. The head has no node before it, which makes the head a special case: `if (head->val == target) head = head->next;` and then a separate loop. A dummy node removes the special case. Create a throwaway node whose `next` is the head. Now every real node has a predecessor, the code is uniform, and the answer is `dummy.next`."},{kind:"code",run:!0,caption:"Remove every node with value 2, including at the head. Stack-allocated dummy, one loop.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* removeAll(ListNode* head, int target) {
    ListNode dummy(0, head);
    ListNode* prev = &dummy;                 // always the last node we keep
    while (prev->next != nullptr) {
        if (prev->next->val == target) {
            ListNode* gone = prev->next;
            prev->next = gone->next;         // skip it
            delete gone;
        } else {
            prev = prev->next;
        }
    }
    return dummy.next;
}

int main() {
    ListNode* head = new ListNode(2, new ListNode(2, new ListNode(5, new ListNode(2, new ListNode(7)))));
    head = removeAll(head, 2);
    for (ListNode* p = head; p != nullptr; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"Notice that `prev` does not advance after a removal: the new `prev->next` has not been looked at yet. Advancing there would skip a node and fail on two equal values in a row. The dummy node is also the tool for building a result list (keep a `tail`, append, return `dummy.next`) and for any operation that may change which node is first, such as removing the n-th from the end, merging, or reversing a block."},{kind:"idiom",title:"Reach for a dummy when the head can change",text:"If the answer's first node might not be the input's first node, start with `ListNode dummy(0, head)` and return `dummy.next`. It costs one line and removes the empty-list and head-removal branches."},{kind:"interview",text:"Interviewers often pass an empty list, a single node and a removal at the head on purpose. Walk through those three by hand before you say 'done'."}]}]},{id:"r5-fast-slow",region:"R5",section:"R5",title:"Fast and slow pointers",summary:"Two cursors that walk at different speeds answer questions a single walk cannot: where the middle is, whether the list loops, where the loop starts, where two lists meet. The speed gap does the counting for you, in O(1) extra space.",cardIds:["r5-fs-signal","r5-fs-middle-predict","r5-fs-floyd-trace","r5-fs-no-skip","r5-fs-entry-reset","r5-fs-decl-error","r5-fs-which-problems","r5-fs-hascycle-parsons","r5-fs-middle-cloze","r5-fs-intersect-why","r5-fs-intersect-predict","r5-fs-palindrome-cost"],problemIds:["mid-link","chain-loop","loop-gate","twin-beacon","fork-point","mirror-chain","weave-ends"],pages:[{title:"The middle in one pass",blocks:[{kind:"text",text:"To find the middle of a list you could count the nodes and walk again, which is two passes. With two cursors you need one. `slow` moves one node per step and `fast` moves two. When `fast` reaches the end, `slow` has covered half the distance, so it stands on the middle."},{kind:"code",run:!0,caption:"Middle of a list. For an even length this returns the second of the two middle nodes.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* middle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

int main() {
    ListNode* odd = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
    ListNode* even = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4))));
    std::cout << middle(odd)->val << ' ' << middle(even)->val << '\\n';
}
`},{kind:"text",text:"The loop condition has two parts for a reason. `fast->next->next` needs both `fast` and `fast->next` to exist, and the check `fast != nullptr` must come first so that `fast->next` is never read through a null pointer. With `fast->next != nullptr` alone the loop is wrong for an even length: it would stop one node early and give the first middle. Which middle you want is part of the problem statement; ask, and then pick the condition. For a list of length n, the loop body runs `n / 2` times."},{kind:"pitfall",title:"Condition order and the empty list",text:"`while (fast->next && fast)` crashes on an empty list because `fast->next` is read before `fast` is checked. Always test the pointer, then its `next`. Also run your loop by hand on lengths 0, 1, 2 and 3: those four cases catch almost every off-by-one."},{kind:"interview",text:"Say what you return for an even length before you write the loop. 'Second middle' is the natural result of `fast && fast->next`. Splitting a list into two halves for merge sort needs the first middle instead, so you start `fast` at `head->next`."}]},{title:"Cycles: Floyd's tortoise and hare",blocks:[{kind:"text",text:"If a list has a cycle, walking it with a single cursor never ends. Run the same two cursors instead. Without a cycle, `fast` falls off the end and you answer 'no'. With a cycle both cursors end up inside it, and then `fast` closes the gap to `slow` by exactly one node per step (it gains two, slow moves one). A gap that shrinks by one each step cannot jump over zero, so the cursors must land on the same node. That is the whole proof that they meet, and it takes at most about one lap of the cycle."},{kind:"text",text:"Finding where the cycle begins needs one more fact. Let `a` be the number of steps from the head to the cycle entry, `b` the steps from the entry to the meeting node, and `c` the length of the cycle. When they meet, slow has walked `a + b` and fast has walked `2(a + b)`, which is `a + b` plus some whole number `k` of laps: `a + b = k * c`. Rearranged, `a = k * c - b = (k - 1) * c + (c - b)`. So walking `a` steps from the head lands on the entry, and walking `a` steps from the meeting node also lands on the entry (it goes the remaining `c - b` to the entry, then whole laps). Start one cursor at the head, keep the other at the meeting node, move both one step at a time, and they meet exactly on the entry node."},{kind:"code",run:!0,caption:"Cycle entry. Nodes 0..6; node 6 links back to node 2. Time O(n), extra space O(1).",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
};

ListNode* cycleEntry(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {                  // phase 1: they met inside the cycle
            ListNode* p = head;              // phase 2: head and meeting point
            while (p != slow) {              // move at the same speed
                p = p->next;
                slow = slow->next;
            }
            return p;
        }
    }
    return nullptr;                          // fast fell off the end: no cycle
}

int main() {
    ListNode node[7];
    for (int i = 0; i < 7; ++i) node[i] = {i, i + 1 < 7 ? &node[i + 1] : &node[2]};
    ListNode* entry = cycleEntry(&node[0]);
    std::cout << (entry ? entry->val : -1) << '\\n';
    node[6].next = nullptr;                  // cut the loop
    entry = cycleEntry(&node[0]);
    std::cout << (entry ? entry->val : -1) << '\\n';
}
`},{kind:"text",text:"The same idea works on any 'follow the pointer' structure. In an array of `n + 1` values from `1` to `n`, treat `i -> a[i]` as a next pointer. Two indexes cannot map to the same value without creating a node with two predecessors, so the duplicated value is exactly where the walk enters a cycle, and Floyd finds it with no extra memory and without modifying the array."},{kind:"idiom",title:"Name the three distances",text:"When you explain Floyd, say `a`, `b` and `c` out loud and write `a + b = k * c` on the board. Interviewers do not want 'I memorised it'; they want to hear why the second phase works."}]},{title:"Meeting lists, palindromes and reordering",blocks:[{kind:"text",text:"Intersection: two lists may share a tail (the same nodes, not equal values). Walk `pa` along list A and `pb` along list B; when a cursor falls off the end, send it to the head of the other list. Each cursor then walks `lenA + lenB` nodes in total, so both arrive at the shared node at the same step. If the lists share nothing, both reach `nullptr` together, the loop ends, and you return `nullptr`. It is the fast/slow idea without speeds: switching lists cancels the length difference."},{kind:"text",text:"Palindrome list: find the middle with fast and slow, reverse the second half in place with the reversal loop from the last lesson, then walk both halves together and compare values. That is O(n) time and O(1) extra space, where copying the values into a vector costs O(n) space. A careful answer mentions that the list is now damaged, and says you could reverse the second half back before returning if the caller still needs it."},{kind:"code",run:!0,caption:"Palindrome check: middle, reverse second half, compare.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

bool isPalindrome(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* prev = nullptr;                // reverse from the middle on
    while (slow != nullptr) {
        ListNode* nxt = slow->next;
        slow->next = prev;
        prev = slow;
        slow = nxt;
    }
    for (ListNode* a = head, *b = prev; b != nullptr; a = a->next, b = b->next) {
        if (a->val != b->val) return false;
    }
    return true;
}

int main() {
    ListNode* x = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(2, new ListNode(1)))));
    ListNode* y = new ListNode(1, new ListNode(2, new ListNode(2, new ListNode(3))));
    std::cout << isPalindrome(x) << ' ' << isPalindrome(y) << '\\n';
}
`},{kind:"text",text:"The loop compares only until the reversed half ends. For an odd length the middle node belongs to the reversed half and is compared with itself, which is harmless. Reorder-list problems use the same three moves, middle, reverse the second half, then interleave the halves node by node, so once you can write these three helpers you can assemble a whole family of problems from them."},{kind:"interview",text:"State the cost before coding: 'O(n) time, O(1) extra space, and it mutates the list; I can restore it if you want.' That one sentence covers the space-versus-mutation trade-off most interviewers probe."}]}]},{id:"r5-merge-sort-lists",region:"R5",section:"R5",title:"Merge, sort and cache with lists",summary:"Merging two sorted lists is the one building block behind adding numbers digit by digit, sorting a list in O(n log n), combining k lists with a heap and keeping a cache in recency order. Learn it once, with a dummy node, and reuse it everywhere.",cardIds:["r5-ms-dummy-why","r5-ms-merge-predict","r5-ms-carry-trace","r5-ms-split-why","r5-ms-sort-cost","r5-ms-decl-error","r5-ms-kway-cost","r5-ms-merge-parsons","r5-ms-lru-cloze","r5-ms-lru-predict","r5-ms-copy-why","r5-ms-which-structure"],problemIds:["zipper-merge","carry-chain","chain-sort","tunnel-council","mirror-twins","burrow-cache"],pages:[{title:"Merging and carrying with a dummy node",blocks:[{kind:"text",text:"Two sorted lists become one sorted list by repeating a single decision: compare the two front nodes and relink the smaller one onto the tail of the answer. No values are copied; only `next` pointers change. The awkward part is the very first node, because the answer has no tail yet. A dummy node solves it: start with a stack-allocated `ListNode dummy` and a `tail` pointer to it, and return `dummy.next` at the end. The loop then has no special case for the head."},{kind:"code",run:!0,caption:"Merge two sorted lists by relinking nodes. Time O(m + n), extra space O(1).",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v = 0, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* merge(ListNode* a, ListNode* b) {
    ListNode dummy;
    ListNode* tail = &dummy;
    while (a != nullptr && b != nullptr) {
        if (b->val < a->val) {               // strict < keeps equal values in a-first order (stable)
            tail->next = b;
            b = b->next;
        } else {
            tail->next = a;
            a = a->next;
        }
        tail = tail->next;
    }
    tail->next = (a != nullptr) ? a : b;     // splice the leftover run in one move
    return dummy.next;
}

int main() {
    ListNode* a = new ListNode(1, new ListNode(4, new ListNode(9)));
    ListNode* b = new ListNode(2, new ListNode(4, new ListNode(5, new ListNode(11))));
    for (ListNode* cur = merge(a, b); cur != nullptr; cur = cur->next) std::cout << cur->val << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"The leftover run needs no loop: when one list is empty, the other is already sorted and already linked, so one assignment attaches all of it. Adding two numbers stored as digit lists uses the same skeleton. Walk both lists together, and at each step add the two digits (a missing digit counts as 0) plus a `carry`, write `sum % 10` into a new node on the tail and keep `sum / 10` as the next carry. The loop condition is `a || b || carry`, so a final carry of 1 still produces a node, which is the case most first attempts forget."},{kind:"pitfall",title:"The dummy lives on the stack",text:"`ListNode dummy;` is fine here because you return `dummy.next`, a heap node, never the address of `dummy`. Returning `&dummy` would hand back a dangling pointer. Also write `ListNode* tail = &dummy;`: declaring `ListNode* tail = dummy;` does not compile because `dummy` is an object, not a pointer."},{kind:"interview",text:"Name the invariant out loud: 'everything before tail is final and sorted, and both remaining lists are sorted'. It shows why the leftover splice is correct and lets you handle empty inputs without extra branches."}]},{title:"Sorting a list and merging k lists",blocks:[{kind:"text",text:"Arrays are sorted with random access, which a list lacks, so heap sort and quicksort partitioning are awkward. Merge sort fits perfectly: split the list in half, sort each half recursively, merge the halves with the function above. The split uses fast and slow pointers. To cut the list into a first half and a second half you need the first middle, so start `fast` at `head->next`; with the second middle a list of two nodes would split into the whole list and an empty one, and the recursion would never shrink."},{kind:"code",run:!0,caption:"Merge sort on a singly linked list. Time O(n log n), extra space O(log n) for the recursion.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v = 0, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* merge(ListNode* a, ListNode* b) {
    ListNode dummy;
    ListNode* tail = &dummy;
    while (a != nullptr && b != nullptr) {
        ListNode*& smaller = (b->val < a->val) ? b : a;
        tail->next = smaller;
        smaller = smaller->next;
        tail = tail->next;
    }
    tail->next = (a != nullptr) ? a : b;
    return dummy.next;
}

ListNode* sortList(ListNode* head) {
    if (head == nullptr || head->next == nullptr) return head;
    ListNode* slow = head;
    ListNode* fast = head->next;             // first middle: slow ends on the last node of the left half
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* right = slow->next;
    slow->next = nullptr;                    // cut the list in two
    return merge(sortList(head), sortList(right));
}

int main() {
    ListNode* head = new ListNode(5, new ListNode(1, new ListNode(4, new ListNode(2, new ListNode(3, new ListNode(1))))));
    for (ListNode* cur = sortList(head); cur != nullptr; cur = cur->next) std::cout << cur->val << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"The recursion depth is log n and every level touches each node once, so the time is O(n log n) and the extra space is O(log n) for the call stack. A bottom-up version merges runs of length 1, 2, 4, and so on, and reaches O(1) extra space; mention it when the interviewer asks for constant space."},{kind:"text",text:"Now k sorted lists with N nodes in total. Merging them one after another into a growing answer re-walks the answer every time and costs O(N * k). Two better ways cost O(N log k). Keep a min-heap holding the current front node of every list: pop the smallest, append it, push its successor. Or merge the lists pairwise in rounds, which is the merge sort recursion over the list of lists. The heap holds at most k nodes, so its operations cost log k, and each of the N nodes passes through it once. With `std::priority_queue` you need a comparator that makes the smallest value the top, because the default is a max-heap."},{kind:"idiom",title:"Heap of fronts",text:"Push only non-null nodes. A comparator `[](ListNode* x, ListNode* y) { return x->val > y->val; }` gives a min-heap; flipping the sign is the single most common bug in this problem."}]},{title:"Caches and copies: lists plus a hash map",blocks:[{kind:"text",text:"A least-recently-used cache needs two operations in O(1): find an entry by key, and move an entry to the front of the recency order. A hash map alone finds in O(1) but has no order; a list alone keeps order and moves in O(1) once you hold the node, but finding it costs O(n). Together they give both: the list stores (key, value) pairs from most to least recent, and the map stores, for each key, an iterator to its list node. In C++ `std::list::splice` moves a node to the front without invalidating iterators or copying, so a hit is a map lookup plus one splice. When the cache is full, evict `list.back()` and erase its key from the map, which is why the list must keep the key as well as the value."},{kind:"code",run:!0,caption:"LRU cache with std::list and an unordered_map of iterators. get and put are O(1) on average.",code:`#include <iostream>
#include <list>
#include <unordered_map>
#include <utility>

class LRUCache {
public:
    explicit LRUCache(int capacity) : capacity_(capacity) {}

    int get(int key) {
        auto it = index_.find(key);
        if (it == index_.end()) return -1;
        order_.splice(order_.begin(), order_, it->second);   // mark as most recent
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = index_.find(key);
        if (it != index_.end()) {
            it->second->second = value;
            order_.splice(order_.begin(), order_, it->second);
            return;
        }
        if (static_cast<int>(order_.size()) == capacity_) {
            index_.erase(order_.back().first);               // evict the least recent
            order_.pop_back();
        }
        order_.emplace_front(key, value);
        index_[key] = order_.begin();
    }

private:
    int capacity_;
    std::list<std::pair<int, int>> order_;                   // front = most recent
    std::unordered_map<int, std::list<std::pair<int, int>>::iterator> index_;
};

int main() {
    LRUCache cache(2);
    cache.put(1, 10);
    cache.put(2, 20);
    cache.get(1);                                            // 1 is now fresher than 2
    cache.put(3, 30);                                        // evicts 2
    std::cout << cache.get(2) << ' ' << cache.get(1) << ' ' << cache.get(3) << '\\n';
}
`},{kind:"text",text:"The same pairing idea copies a list whose nodes also carry a `random` pointer to any node. A hash map from each original node pointer to its clone lets you build all clones in one pass and wire `next` and `random` in a second pass: the map answers 'which clone corresponds to this original?' in O(1). Key the map by node pointer, never by value, because values repeat. The O(1)-space alternative weaves each clone between its original and the next original, sets each clone's random through `orig->random->next`, and then unzips the two lists; it is trickier, so offer the map first and the weave as the follow-up."},{kind:"interview",text:"For the cache, say the invariant: 'the map and the list always contain exactly the same keys'. Every bug in this problem breaks it: forgetting to erase the evicted key from the map, or updating a key without refreshing its position."}]}]}],o=[{id:"r6-stack-basics",region:"R6",section:"R6",title:"Stacks and queues: last in, first out",summary:"A stack hands back the newest item first. Whenever the problem says nesting, matching or undo, the stack is the data structure, and a queue is its first-in, first-out twin.",cardIds:["r6-stk-signal","r6-stk-pop-void","r6-stk-predict","r6-stk-depth-trace","r6-stk-match-checks","r6-stk-pop-error","r6-stk-uses","r6-stk-reverse-parsons","r6-stk-match-cloze","r6-stk-two-stack","r6-stk-ring-trace","r6-stk-ring-full"],problemIds:["crate-brackets","score-tape","gauge-stack","twin-stack-line","ring-lane"],pages:[{title:"Last in, first out",blocks:[{kind:"text",text:"A stack has one open end. `push` adds an item on top, `pop` removes the top item, `top` looks at it. The item you added last is the first one you get back. Picture a pile of crates: you can only touch the top one."},{kind:"code",run:!0,caption:"std::stack: push, top, pop and size.",code:`#include <iostream>
#include <stack>

int main() {
    std::stack<int> st;
    st.push(4);
    st.push(9);
    st.push(2);
    std::cout << st.top() << ' ' << st.size() << '\\n';
    st.pop();
    std::cout << st.top() << ' ' << st.size() << '\\n';
}
`},{kind:"text",text:"All three operations are `O(1)`. The signal words in a problem are: nested, matching, most recent, undo, backtrack, evaluate. Each says 'the thing I must deal with next is the newest unfinished thing'."},{kind:"pitfall",title:"pop returns nothing, top on empty is undefined",text:"`std::stack::pop()` returns `void`: read with `top()` first, then `pop()`. Calling `top()` or `pop()` on an empty stack is undefined behaviour, not an exception. Check `empty()` before you touch it."},{kind:"idiom",title:"A vector is a fine stack",text:"`push_back`, `back` and `pop_back` on a `std::vector` do the same job, and you can also peek at the item below the top or print the whole stack. Many answers use a vector when they need to index into the stack."}]},{title:"Matching pairs",blocks:[{kind:"text",text:"Bracket checking is the classic stack job. Walk the string. An opener is unfinished business: push it. A closer must match the most recent unfinished opener, which is exactly the top. If the stack is empty or the top is the wrong kind, the string is broken. At the end the stack must be empty, or some opener was never closed."},{kind:"code",run:!0,caption:"Balanced brackets with a stack of expected closers.",code:`#include <iostream>
#include <stack>
#include <string>

bool balanced(const std::string& s) {
    std::stack<char> want;                 // closers we still owe
    for (char c : s) {
        if (c == '(') want.push(')');
        else if (c == '[') want.push(']');
        else if (c == '{') want.push('}');
        else {
            if (want.empty() || want.top() != c) return false;
            want.pop();
        }
    }
    return want.empty();
}

int main() {
    std::cout << balanced("{[()]}") << balanced("([)]") << balanced("((") << balanced(")(") << '\\n';
}
`},{kind:"text",text:"Pushing the closer you expect (instead of the opener) removes a lookup table: the comparison is just `want.top() != c`. There are three ways to fail, and you should be able to name all three: wrong kind on top, closer with nothing open, and openers left over at the end."},{kind:"interview",text:"Say the invariant out loud: 'the stack holds the closers I still owe, innermost on top'. Then state the edge cases (empty string is balanced, odd length can never be balanced) before you write the loop."}]},{title:"Queues, rings and two stacks",blocks:[{kind:"text",text:"A queue is first in, first out: `push` at the back, `front` and `pop` at the front. Use it when the oldest item must be served first (level-by-level search, scheduling). `std::deque` allows both ends. All are `O(1)` per operation."},{kind:"text",text:"To build a queue of capacity `cap` in a fixed array, keep `head` (index of the front) and `size`. The next free slot is `(head + size) % cap`, and removing the front moves `head` to `(head + 1) % cap`. The modulo makes the array behave like a ring. Tracking `size` (not just head and tail) removes the classic confusion where an empty ring and a full ring look the same."},{kind:"code",run:!0,caption:"A ring of 4 slots: where does each item land?",code:`#include <iostream>
#include <vector>

int main() {
    const int cap = 4;
    std::vector<int> slot(cap, 0);
    int head = 0, size = 0;
    auto push = [&](int x) { slot[(head + size) % cap] = x; ++size; };
    auto pop = [&]() { head = (head + 1) % cap; --size; };
    push(10); push(20); push(30);
    pop(); pop();
    push(40); push(50); push(60);
    for (int i = 0; i < size; ++i) std::cout << slot[(head + i) % cap] << ' ';
    std::cout << "| head=" << head << '\\n';
}
`},{kind:"text",text:"A queue from two stacks: push onto an 'in' stack. To pop or peek, if the 'out' stack is empty, pour every item from 'in' to 'out' (which reverses the order), then use the top of 'out'. Each item is moved at most once, so any single operation can cost `O(n)` but a sequence of `n` operations costs `O(n)` in total: amortized `O(1)`."},{kind:"pitfall",title:"Pour only when out is empty",text:"If you pour while 'out' still holds items, the new items land under the old ones and the order breaks. Pour only when 'out' is empty."}]}]},{id:"r6-monotonic-stack",region:"R6",section:"R6",title:"Monotonic stacks: the next bigger thing",summary:"When each item needs the nearest larger or smaller neighbour, keep a stack whose values only go one way. Every item is pushed once and popped once, so a loop inside a loop still costs O(n).",cardIds:["r6-mono-signal","r6-mono-invariant","r6-mono-predict","r6-mono-pops-trace","r6-mono-uses","r6-mono-vector-error","r6-mono-parsons","r6-mono-cloze","r6-mono-amortized","r6-mono-ties","r6-mono-hist-trace","r6-mono-sentinel"],problemIds:["heat-wave","convoy-count","drift-rocks","valley-tally","skyline-hall","smallest-seal","cistern-rows","lantern-wall"],pages:[{title:"Waiting for something bigger",blocks:[{kind:"text",text:"Problem: for every day, how many days until a warmer one? The slow answer scans right from each day, `O(n^2)`. The fast answer notices that a day only needs to wait while nothing warmer has shown up. Keep those waiting days on a stack of indices. When a new day arrives, every waiting day that is colder than it is finally answered, and since the newest waiting days are on top, you pop exactly those."},{kind:"code",run:!0,caption:"Days to wait for a warmer day; the stack holds indices still waiting.",code:`#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> temp = {50, 40, 45, 60, 30, 35, 36, 20};
    std::vector<int> wait(temp.size(), 0);
    std::stack<int> pending;               // indices with no warmer day yet
    for (int i = 0; i < static_cast<int>(temp.size()); ++i) {
        while (!pending.empty() && temp[pending.top()] < temp[i]) {
            wait[pending.top()] = i - pending.top();
            pending.pop();
        }
        pending.push(i);
    }
    for (int w : wait) std::cout << w << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"Look at the stack between iterations: the temperatures from bottom to top never increase. That is the invariant, and it is why the structure is called monotonic. A new value that breaks it pops until it holds again. An index that is popped has found its answer and never returns; an index still on the stack at the end has no warmer day, so its answer stays `0` (or `-1`)."},{kind:"interview",text:"Name the pattern before you code: 'for each element I need the next greater one to the right, so I keep a decreasing stack of indices and resolve elements as they get popped'. Store indices, not values, so you can compute distances and write results into the right slot."}]},{title:"Why it is O(n), and which way to point it",blocks:[{kind:"text",text:"A `while` inside a `for` looks quadratic, but count the work differently: each index is pushed exactly once and popped at most once. Over the whole run the pops total at most `n`, so the loop is `O(n)` time with `O(n)` extra space. One iteration may pop many items; the average is constant. This is the same amortized argument as the two-stack queue."},{kind:"text",text:"The same skeleton answers four questions, depending on the comparison and the scan direction. Next greater to the right: pop while the top is smaller. Next smaller to the right: pop while the top is larger. Previous greater or smaller to the left: read the top before you push (it is the nearest survivor). Pick the question first, then the comparison, then check what happens on equal values."},{kind:"code",run:!0,caption:"Sum of the minimum of every subarray, one pass. Each value counts for the stretch where it is the minimum.",code:`#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> a = {2, 5, 2};
    const int n = static_cast<int>(a.size());
    long long total = 0;
    std::stack<int> st;                      // values rise from bottom to top
    for (int i = 0; i <= n; ++i) {
        const int cur = (i == n) ? -1 : a[i];  // -1 sentinel flushes everything
        while (!st.empty() && a[st.top()] >= cur) {
            const int mid = st.top();
            st.pop();
            const int left = st.empty() ? -1 : st.top();
            total += static_cast<long long>(a[mid]) * (mid - left) * (i - mid);
        }
        st.push(i);
    }
    std::cout << total << '\\n';
}
`},{kind:"pitfall",title:"Ties must be broken on exactly one side",text:"With equal values, a subarray has several 'minimum' positions. If both sides stop on equal values you count it twice; if neither does you miss it. Make one side strict and the other non-strict (above: pop on `>=`, so the left boundary is strictly smaller and the right boundary may be equal). Test with a tiny array of equal numbers before you trust the code."},{kind:"text",text:"Other problems in this region reuse the idea with a twist. Asteroid collisions pop weaker rocks as a heavier one arrives. Car fleets sort by position and keep a stack of arrival times. Removing `k` digits to make the smallest number pops a larger digit whenever a smaller one comes next."}]},{title:"Rectangles and water: the sentinel",blocks:[{kind:"text",text:"For the largest rectangle under a histogram, each bar can stretch left and right until a shorter bar stops it. Keep a stack of bars with rising heights. When a shorter bar arrives, the top bar can stretch no further to the right: pop it, and it spans from the new top (the nearest shorter bar on the left) to the current index, so its width is `i - left - 1`."},{kind:"code",run:!0,caption:"Largest rectangle in a histogram. The trailing 0 forces every remaining bar to be measured.",code:`#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> h = {2, 1, 5, 6, 2, 3};
    h.push_back(0);                          // sentinel: shorter than every real bar
    std::stack<int> st;
    int best = 0;
    for (int i = 0; i < static_cast<int>(h.size()); ++i) {
        while (!st.empty() && h[st.top()] > h[i]) {
            const int height = h[st.top()];
            st.pop();
            const int left = st.empty() ? -1 : st.top();
            best = std::max(best, height * (i - left - 1));
        }
        st.push(i);
    }
    std::cout << best << '\\n';
}
`},{kind:"text",text:"Without the sentinel, bars still on the stack at the end are never measured, and that is the most common bug. Adding a height `0` at the end (or flushing after the loop) fixes it. The maximal-rectangle grid problem is this routine run once per row on column heights, `O(rows * cols)` overall."},{kind:"text",text:"Trapping rain water also has a stack form: keep non-increasing walls. When a taller wall arrives, pop a floor, and the water above it is a horizontal layer of width `i - left - 1` and height `min(left wall, new wall) - floor`. Use `long long` for the total: a deep, wide well overflows 32 bits."},{kind:"interview",text:"State the complexity with the reason: 'each index is pushed and popped once, so O(n) time and O(n) space'. Then walk a small example with a duplicate value and with a strictly increasing input (nothing pops until the sentinel)."}]}]},{id:"r6-expressions",region:"R6",section:"R6",title:"Expressions on a stack: postfix, brackets and nesting",summary:"Evaluating arithmetic, decoding nested repeat codes and simplifying paths are the same trick: keep the unfinished work on a stack and finish the newest piece first.",cardIds:["r6-expr-signal","r6-expr-operand-order","r6-expr-predict","r6-expr-div-trace","r6-expr-prec","r6-expr-uses","r6-expr-switch-error","r6-expr-path-parsons","r6-expr-cloze","r6-expr-unary","r6-expr-decode-trace","r6-expr-depth"],problemIds:["tape-calculator","ledger-fold","unroll-banner","tidy-route"],pages:[{title:"Postfix: the stack does the work",blocks:[{kind:"text",text:"In postfix (reverse Polish) notation the operator comes after its operands: `2 3 +` means `2 + 3`. There are no brackets and no precedence rules, because the order of the tokens already says what happens first. A stack evaluates it in one pass: a number is pushed; an operator pops two values, combines them and pushes the result."},{kind:"code",run:!0,caption:"Evaluate a postfix tape. The first pop is the RIGHT operand.",code:`#include <iostream>
#include <stack>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> tape = {"2", "3", "+", "10", "4", "-", "*"};
    std::stack<int> vals;
    for (const auto& tok : tape) {
        if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
            const int right = vals.top();
            vals.pop();
            const int left = vals.top();
            vals.pop();
            if (tok == "+") vals.push(left + right);
            else if (tok == "-") vals.push(left - right);
            else if (tok == "*") vals.push(left * right);
            else vals.push(left / right);
        } else {
            vals.push(std::stoi(tok));
        }
    }
    std::cout << vals.top() << '\\n';
}
`},{kind:"pitfall",title:"Operand order and negative numbers",text:"The value popped first is the right-hand operand, so `10 4 -` is `10 - 4`, not `4 - 10`. Subtraction and division care. C++ integer division truncates toward zero (`-7 / 2` is `-3`), which is what most interview statements want, but not what floor division gives. Also, `-3` is a number token while `-` alone is an operator: test the whole token, not its first character."},{kind:"text",text:"The loop runs in `O(n)` time and `O(n)` space for `n` tokens. In an interview, say the validity assumption out loud ('the tape is well formed, so an operator always finds two values') and ask whether you must handle malformed input."}]},{title:"Infix: two stacks and precedence",blocks:[{kind:"text",text:"People write infix: `2*(3+4)-10/5`. Now the order depends on precedence and brackets. Use two stacks: one for values, one for operators waiting for their right operand. When a new operator arrives, first finish every waiting operator that binds at least as tightly (higher precedence, or equal precedence because `-` and `/` group to the left). Then push the new one. `(` is pushed and acts as a wall; `)` finishes everything back to the wall."},{kind:"code",run:!0,caption:"Infix evaluator for + - * / and brackets on non-negative numbers.",code:`#include <cctype>
#include <iostream>
#include <stack>
#include <string>

int prec(char op) { return (op == '*' || op == '/') ? 2 : 1; }

void applyTop(std::stack<long long>& vals, std::stack<char>& ops) {
    const long long b = vals.top();
    vals.pop();
    const long long a = vals.top();
    vals.pop();
    const char op = ops.top();
    ops.pop();
    switch (op) {
        case '+': vals.push(a + b); break;
        case '-': vals.push(a - b); break;
        case '*': vals.push(a * b); break;
        default:  vals.push(a / b); break;
    }
}

int main() {
    const std::string s = "2*(3+4)-10/5";
    std::stack<long long> vals;
    std::stack<char> ops;
    for (size_t i = 0; i < s.size(); ++i) {
        const char c = s[i];
        if (std::isdigit(static_cast<unsigned char>(c))) {
            long long v = 0;
            while (i < s.size() && std::isdigit(static_cast<unsigned char>(s[i]))) v = v * 10 + (s[i++] - '0');
            --i;                                  // the for loop will step past the number
            vals.push(v);
        } else if (c == '(') {
            ops.push(c);
        } else if (c == ')') {
            while (ops.top() != '(') applyTop(vals, ops);
            ops.pop();                            // discard the '('
        } else {
            while (!ops.empty() && ops.top() != '(' && prec(ops.top()) >= prec(c)) applyTop(vals, ops);
            ops.push(c);
        }
    }
    while (!ops.empty()) applyTop(vals, ops);
    std::cout << vals.top() << '\\n';
}
`},{kind:"pitfall",title:"Unary minus is not a binary minus",text:"A `-` at the start, after `(`, or right after another operator has no left operand: `2 * -3`. The popular trick of inserting a `0` before such a minus works after `(` but breaks after `*` or `/`: `2 * 0 - 3` is `-3`, not `-6`. The robust fix is to mark that minus as a separate unary operator with the highest precedence that applies to the next value, and to decide 'unary or binary' by looking at the previous token."},{kind:"text",text:"Use `long long` for values if the input can approach the `int` range, and iterate with explicit stacks. A recursive-descent evaluator is just as correct, but a bracket depth of `100000` overflows the call stack; the explicit stack lives on the heap and does not."},{kind:"interview",text:"Narrate the invariant: 'the value stack holds finished sub-results, the operator stack holds operators whose right side is still unknown, in increasing precedence from bottom to top'. Then test `2-3-4` (left grouping), `2*(3+4)` and a single number."}]},{title:"Nesting without arithmetic: repeat codes and paths",blocks:[{kind:"text",text:"The same shape appears with no numbers to add. A repeat code like `3[a2[c]]` nests: when a `[` opens, park what you have built so far and the repeat count on stacks, and start fresh inside. When the matching `]` closes, pop the parked text, append the inner text `count` times, and carry on. The newest unfinished bracket is always the one that closes first."},{kind:"code",run:!0,caption:"Decode nested repeat codes with a stack of counts and a stack of parked text.",code:`#include <cctype>
#include <iostream>
#include <stack>
#include <string>

int main() {
    const std::string code = "3[a2[c]]";
    std::string cur;                          // text built at the current depth
    int num = 0;                              // count being read
    std::stack<int> counts;
    std::stack<std::string> parked;
    for (const char c : code) {
        if (std::isdigit(static_cast<unsigned char>(c))) {
            num = num * 10 + (c - '0');       // counts can have several digits
        } else if (c == '[') {
            counts.push(num);
            parked.push(cur);
            num = 0;
            cur.clear();
        } else if (c == ']') {
            std::string outer = parked.top();
            parked.pop();
            for (int r = counts.top(); r > 0; --r) outer += cur;
            counts.pop();
            cur = outer;
        } else {
            cur += c;
        }
    }
    std::cout << cur << '\\n';
}
`},{kind:"text",text:"Simplifying a file-style path is the lightest version: split on `/`, ignore empty names and `.`, pop on `..` if there is something to pop (going up from the top stays at the top), and push everything else, including odd names such as `...`. Join what is left with `/`. A `std::vector<std::string>` works as the stack and is easy to join afterwards."},{kind:"pitfall",title:"Size and cost of the output",text:"Decoding builds the full output, so the cost is proportional to the output length, not the input length. Check the constraints for the maximum output size before you copy strings freely, and move the inner text rather than copying it where you can."},{kind:"interview",text:"When a problem mixes brackets with something to compute, say: 'brackets mean nesting, nesting means a stack; I will push the context when I enter a bracket and restore it when I leave'. That sentence names the pattern and the invariant in one go."}]}]}],p=[{id:"r7-recursion-induction",region:"R7",section:"R7",title:"Recursion: trust the smaller case",summary:"A recursive function is a proof by induction that runs. Handle the smallest input directly, assume the call works on anything smaller, and build the answer from it. Then draw the recursion tree: its node count is the time, its height is the stack space.",cardIds:["r7-rec-signal","r7-rec-order-predict","r7-rec-missing-base","r7-rec-calls-trace","r7-rec-two-calls-predict","r7-rec-memo-trace","r7-rec-sum-parsons","r7-rec-sum-cloze","r7-rec-lambda-error","r7-rec-depth","r7-rec-tail","r7-rec-glyph-state"],problemIds:["glyph-brackets"],pages:[{title:"Recursion is induction",blocks:[{kind:"text",text:"Write down what the function promises before you write its body, for example 'sumFrom(v, i) returns the sum of v[i] to the end'. Then you need two things. A base case answers the smallest input with no call at all (here, `i == v.size()` is the empty suffix, whose sum is 0). A step that answers a bigger input by calling the function on a strictly smaller one, and trusts the promise for that call. If every call shrinks the input toward a base case, the function is correct by induction. You never trace the whole chain in your head."},{kind:"code",run:!0,caption:"Two small recursions. Each call shrinks the input: one index further, one digit shorter.",code:`#include <iostream>
#include <vector>

// Promise: returns v[i] + v[i + 1] + ... + v.back().
long long sumFrom(const std::vector<int>& v, std::size_t i) {
    if (i == v.size()) return 0;  // base case: empty suffix
    return v[i] + sumFrom(v, i + 1);  // trust the promise for i + 1
}

// Promise: the number of decimal digits of n, for n >= 0.
int digitCount(int n) {
    if (n < 10) return 1;  // base case: one digit
    return 1 + digitCount(n / 10);  // drop the last digit
}

int main() {
    std::vector<int> v{4, 8, 15, 16, 23, 42};
    std::cout << sumFrom(v, 0) << ' ' << digitCount(90210) << '\\n';
}
`},{kind:"text",text:"Where you put work relative to the call decides when it happens. Work before the call runs on the way down, in the order the calls are made. Work after the call runs on the way back up, in reverse order, once the smaller problem is solved. Printing before and after the same call shows both."},{kind:"code",run:!0,caption:"Work before the call runs on the way down; work after it runs on the way back up.",code:`#include <iostream>

void echo(int n) {
    if (n == 0) return;
    std::cout << "down " << n << '\\n';
    echo(n - 1);
    std::cout << "up " << n << '\\n';
}

int main() { echo(3); }
`},{kind:"pitfall",title:"A base case the input can skip",text:"`if (n == 1) return 1; return n * f(n - 2);` works for odd `n` and never stops for even `n`: 4, 2, 0, -2 ... jumps past 1. The calls never end, the stack overflows and the program crashes. Make the base case cover every way the input can shrink (`n <= 1`), and check that each step really moves toward it."}]},{title:"The recursion tree",blocks:[{kind:"text",text:"Draw each call as a node and each call it makes as a child. That is the recursion tree, and it answers both cost questions. Time is the total work over all nodes. Extra space is the height of the tree, because only one root-to-leaf path of frames is on the call stack at any moment. A function that makes one call per level (like `sumFrom`) has a path for a tree: n nodes and depth n. A function that makes two calls per level can have exponentially many nodes while the depth stays n."},{kind:"code",run:!0,caption:"Naive Fibonacci: count the nodes of the recursion tree and its height.",code:`#include <iostream>

struct Stats {
    long long calls = 0;
    int depth = 0;
    int maxDepth = 0;
};

long long fib(int n, Stats& s) {
    ++s.calls;
    ++s.depth;
    if (s.depth > s.maxDepth) s.maxDepth = s.depth;
    long long result = (n < 2) ? n : fib(n - 1, s) + fib(n - 2, s);
    --s.depth;
    return result;
}

int main() {
    for (int n : {10, 20, 30}) {
        Stats s;
        long long f = fib(n, s);
        std::cout << "fib(" << n << ") = " << f << "  calls = " << s.calls
                  << "  depth = " << s.maxDepth << '\\n';
    }
}
`},{kind:"text",text:"Adding 10 to n multiplies the calls by about 123, while the depth only grows by 10. The calls grow like 1.618^n (the golden ratio), because the tree recomputes the same small values again and again: `fib(n - 2)` is computed once by the root and again inside `fib(n - 1)`. The depth is n, so the stack is never the problem here; the time is."},{kind:"idiom",title:"Count the tree before you code",text:"Before writing a recursion, say three numbers: how many calls each node makes (the branching), how deep the tree goes, and how much work one node does outside its calls. Branching b and depth d give up to b^d nodes. If that is too big, look for repeated subproblems."},{kind:"pitfall",title:"Stack overflow from depth, not from work",text:"Each frame costs stack memory, and the default stack is a few megabytes (often 1 MB on Windows and 8 MB on Linux). A recursion that is n deep for n = 10^6, such as a recursive walk down a long linked list or a degenerate tree, can crash even though it does only O(n) work. If the depth can reach about 10^5 or more, write a loop or keep an explicit stack."},{kind:"interview",text:"State the complexity from the tree: 'two calls per level and depth n, so up to 2^n calls; the stack holds n frames'. Interviewers listen for both time and the recursion's space, which candidates often forget."}]},{title:"Memoisation and tail calls",blocks:[{kind:"text",text:"When the tree repeats subproblems, remember each answer the first time you compute it and return it from the memo after that. Now each distinct argument does its work once, so the time is (number of distinct subproblems) x (work per subproblem). For Fibonacci that is n + 1 values with O(1) work each. This is the bridge to dynamic programming, which later regions build on."},{kind:"code",run:!0,caption:"The same Fibonacci with a memo: each distinct n is expanded once.",code:`#include <iostream>
#include <vector>

long long fib(int n, std::vector<long long>& memo, long long& calls) {
    ++calls;
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n];  // already solved
    memo[n] = fib(n - 1, memo, calls) + fib(n - 2, memo, calls);
    return memo[n];
}

int main() {
    for (int n : {10, 30, 90}) {
        std::vector<long long> memo(n + 1, -1);
        long long calls = 0;
        long long f = fib(n, memo, calls);
        std::cout << "fib(" << n << ") = " << f << "  calls = " << calls << '\\n';
    }
}
`},{kind:"text",text:"Glyph Brackets is the same move on a bigger state. 'Every bracketing' means: pick the operator that runs last, solve the left and the right sides recursively, and combine. Each side is a contiguous range of numbers, so there are only O(n^2) distinct ranges even though the number of bracketings grows like the Catalan numbers. Memoise on the range (i, j) and the work collapses to O(n^3)."},{kind:"text",text:"A tail call is a recursive call that is the very last thing the function does, with nothing left to combine afterwards: `return gcd(b, a % b);` is one, while `return n * fact(n - 1);` is not (the multiply waits for the result). A tail-recursive function turns into a loop mechanically: replace the call with 'update the parameters and jump to the top'."},{kind:"code",run:!0,caption:"A tail-recursive gcd and the loop it becomes.",code:`#include <iostream>

long long gcdRec(long long a, long long b) {
    if (b == 0) return a;
    return gcdRec(b, a % b);  // tail call: nothing to do afterwards
}

long long gcdLoop(long long a, long long b) {
    while (b != 0) {  // same parameters, updated in place
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    std::cout << gcdRec(1071, 462) << ' ' << gcdLoop(1071, 462) << '\\n';
}
`},{kind:"pitfall",title:"C++ does not promise tail-call elimination",text:"Optimising compilers often turn a tail call into a jump at `-O2`, but the standard does not require it, and debug builds usually keep every frame. Never rely on it for deep recursion. If the depth can be large, write the loop yourself."},{kind:"interview",text:"When you write a recursive solution, offer the follow-up before you are asked: 'this is O(n) deep; if the input can be a million long I would convert it to a loop or an explicit stack'. That one sentence shows you know where the code breaks."}]}]},{id:"r7-divide-conquer",region:"R7",section:"R7",title:"Divide and conquer: split, solve, combine",summary:"Cut the input into parts, solve each part recursively, then combine the answers. Merge sort combines in O(n) per level over log n levels. The merge is also the place to count pairs across the two halves. Quickselect recurses into one side only, so its expected work is a shrinking series that adds up to O(n).",cardIds:["r7-dc-signal","r7-dc-merge-cost","r7-dc-merge-predict","r7-dc-inversions-trace","r7-dc-ties","r7-dc-merge-parsons","r7-dc-count-cloze","r7-dc-sort-error","r7-dc-reverse-pairs","r7-dc-census","r7-dc-partition-trace","r7-dc-quickselect"],problemIds:["shard-order","chain-sort","toppled-pillars","shattered-mirrors","shadow-census","relic-rank"],pages:[{title:"Merge sort and its recursion tree",blocks:[{kind:"text",text:"Divide and conquer has three steps. Split the input into parts that are smaller copies of the same problem. Solve each part recursively. Combine the part answers into the whole answer. All the cleverness is in the combine step: if it is cheap, the whole algorithm is fast. Merge sort splits a range in half, sorts each half, and merges the two sorted halves in one pass with two pointers."},{kind:"code",run:!0,caption:"Top-down merge sort on half-open ranges [lo, hi) with one shared buffer. It also adds up how many elements each level of the recursion tree merges.",code:`#include <iostream>
#include <vector>

// Sorts v[lo, hi). work[d] counts the elements merged at recursion depth d.
void mergeSort(std::vector<int>& v, std::vector<int>& buf, int lo, int hi,
               int depth, std::vector<int>& work) {
    if (hi - lo <= 1) return;  // base case: 0 or 1 element is sorted
    const int mid = lo + (hi - lo) / 2;
    mergeSort(v, buf, lo, mid, depth + 1, work);
    mergeSort(v, buf, mid, hi, depth + 1, work);
    // Combine: both halves are sorted; take the smaller front each time.
    int i = lo, j = mid, out = lo;
    while (i < mid && j < hi) buf[out++] = (v[i] <= v[j]) ? v[i++] : v[j++];
    while (i < mid) buf[out++] = v[i++];  // leftovers of the left half
    while (j < hi) buf[out++] = v[j++];   // leftovers of the right half
    for (int k = lo; k < hi; ++k) v[k] = buf[k];
    work[depth] += hi - lo;
}

int main() {
    std::vector<int> v{38, 27, 43, 3, 9, 82, 10, 3};
    std::vector<int> buf(v.size()), work(4, 0);
    mergeSort(v, buf, 0, static_cast<int>(v.size()), 0, work);
    for (const int x : v) std::cout << x << ' ';
    std::cout << '\\n';
    for (int d = 0; d < 3; ++d) std::cout << "depth " << d << ": " << work[d] << " merged\\n";
}
`},{kind:"text",text:"Read the cost off the recursion tree. Each level splits the ranges again, but together the ranges at one level still cover all n elements, so every level merges n elements in total. The ranges halve each time, so there are about log2 n levels. Total: O(n log n) time. The extra space is the O(n) buffer plus O(log n) stack frames. In recurrence form this is T(n) = 2T(n/2) + O(n); the Master theorem lesson turns that pattern into a rule."},{kind:"idiom",title:"Half-open ranges and one buffer",text:"Use [lo, hi) with `mid = lo + (hi - lo) / 2`: the halves [lo, mid) and [mid, hi) never overlap, a range of size 1 is the natural base case, and the midpoint cannot overflow. Allocate the buffer once and pass it down. A new vector in every call costs an allocation per node of the tree."},{kind:"pitfall",title:"Forgetting the leftovers",text:"The main merge loop stops as soon as one half runs out. The other half still has elements, already sorted and all larger than what was taken. Forgetting the two leftover loops silently drops them. Taking ties from the left (`<=`) also keeps the sort stable: equal elements stay in their original order."}]},{title:"Counting pairs during the merge",blocks:[{kind:"text",text:"Many 'count the pairs i < j with some relation' problems are divide and conquer in disguise. Every pair is either inside the left half, inside the right half, or crosses the middle. The recursive calls count the first two kinds. The crossing pairs are the combine step's job, and they are easy to count because both halves are sorted at that point."},{kind:"text",text:"Counting inversions (pairs with `a[i] > a[j]`): during the merge, when the right element `v[j]` is taken first, it is smaller than the left element `v[i]` and therefore smaller than everything still waiting in the left half, `v[i..mid)`. That is `mid - i` crossing inversions found in one step. When the left element is taken, it forms no inversion with the rest of the right half."},{kind:"code",run:!0,caption:"Count inversions in the merge, checked against the O(n^2) count of all pairs.",code:`#include <iostream>
#include <vector>

long long sortCount(std::vector<int>& v, std::vector<int>& buf, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    const int mid = lo + (hi - lo) / 2;
    long long count = sortCount(v, buf, lo, mid) + sortCount(v, buf, mid, hi);
    int i = lo, j = mid, out = lo;
    while (i < mid && j < hi) {
        if (v[i] <= v[j]) {
            buf[out++] = v[i++];  // ties go left: an equal pair is not an inversion
        } else {
            count += mid - i;     // v[j] is smaller than every v[i..mid)
            buf[out++] = v[j++];
        }
    }
    while (i < mid) buf[out++] = v[i++];
    while (j < hi) buf[out++] = v[j++];
    for (int k = lo; k < hi; ++k) v[k] = buf[k];
    return count;
}

int main() {
    const std::vector<int> original{5, 3, 8, 3, 1, 9, 2};
    long long brute = 0;
    for (std::size_t i = 0; i < original.size(); ++i)
        for (std::size_t j = i + 1; j < original.size(); ++j)
            if (original[i] > original[j]) ++brute;
    std::vector<int> v = original, buf(v.size());
    std::cout << sortCount(v, buf, 0, static_cast<int>(v.size())) << ' ' << brute << '\\n';
}
`},{kind:"text",text:"Variants change what you count, not the shape. Shattered Mirrors counts pairs with `a[i] > k * a[j]`. That condition is not the merge's ordering, so count first with a separate two-pointer pass over the two sorted halves (both pointers only move forward, so it is O(n) per level), and only then merge normally. Shadow Census needs a count for every position, not one total. Sort an array of original indices instead of values, and when a left element leaves the merge, credit it with the number of right elements already taken: those are exactly the smaller values to its right."},{kind:"pitfall",title:"Counting inside the merge when the condition differs",text:"Driving the merge itself with `a[i] > k * a[j]` decides which element to output by the counting rule, not by value. For k > 1 the merged range is then no longer sorted, and every count above it is wrong. Count and merge are two passes whenever the counted relation is not the sort order."},{kind:"interview",text:"Say the split out loud: 'every pair is left-left, right-right or crossing; recursion counts the first two; both halves are sorted, so the crossing pairs take one linear pass'. Then mention the alternative (a Fenwick tree over compressed values, also O(n log n)) to show you know more than one tool."}]},{title:"Quickselect: recurse into one side",blocks:[{kind:"text",text:"To find the k-th largest element you do not need the whole array sorted. Partition around a pivot: smaller values to the left, equal values in the middle, larger values to the right. The target index now falls into exactly one of the three blocks. If it is in the middle block, the pivot is the answer. Otherwise recurse into the one side that contains it and ignore the other side completely."},{kind:"code",run:!0,caption:"Quickselect with a random pivot and a three-way partition, compared with std::nth_element.",code:`#include <algorithm>
#include <iostream>
#include <random>
#include <vector>

// Returns the value that would sit at index target if v were sorted ascending.
int select(std::vector<int> v, int target, std::mt19937& rng) {
    int lo = 0, hi = static_cast<int>(v.size()) - 1;
    while (true) {
        const int pivot = v[std::uniform_int_distribution<int>(lo, hi)(rng)];
        // [lo, lt) < pivot, [lt, gt] == pivot, (gt, hi] > pivot
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (v[i] < pivot) std::swap(v[lt++], v[i++]);
            else if (v[i] > pivot) std::swap(v[i], v[gt--]);
            else ++i;
        }
        if (target < lt) hi = lt - 1;        // answer is in the smaller block
        else if (target > gt) lo = gt + 1;   // answer is in the larger block
        else return pivot;                    // answer equals the pivot
    }
}

int main() {
    std::mt19937 rng(7);
    const std::vector<int> v{7, 2, 9, 4, 7, 7, 1, 8, 7, 3};
    const int n = static_cast<int>(v.size());
    for (const int k : {1, 3, 6}) {
        std::vector<int> w = v;
        std::nth_element(w.begin(), w.begin() + (n - k), w.end());
        std::cout << "k = " << k << ": " << select(v, n - k, rng) << ' ' << w[n - k] << '\\n';
    }
}
`},{kind:"text",text:"Why is this fast? A random pivot lands in the middle half of the values about half the time, and then the side you keep has at most 3/4 of the elements. So the expected work is n + (3/4)n + (3/4)^2 n + ..., a geometric series bounded by a constant times n: expected O(n). On average it behaves like T(n) = T(n/2) + O(n): one call instead of merge sort's two. The worst case is still O(n^2), when the pivot is the smallest or largest value again and again. A fixed first-element pivot hits that on sorted input; a random pivot makes it vanishingly unlikely."},{kind:"pitfall",title:"Two-way partitions and many duplicates",text:"With a two-way partition (< pivot versus >= pivot), an array where most values are equal keeps all the duplicates on one side, so each round removes almost nothing and the time degrades to O(n^2). The three-way partition puts every copy of the pivot in the middle block in one pass, and the loop stops the moment the target lands there."},{kind:"idiom",title:"Know the library call",text:"`std::nth_element(first, nth, last)` does this in average linear time: afterwards `*nth` is the element a full sort would put there, and the elements before it are no larger. For the k-th largest use the position `n - k`, or pass `std::greater<>()` and the position `k - 1`."},{kind:"interview",text:"For 'k-th largest', give the options with their costs: sort, O(n log n); a min-heap of size k, O(n log k) and good for streams; quickselect, expected O(n) but O(n^2) worst case and it reorders the input. Pick one and say why. Interviewers want the trade-off, not just the fastest name."}]}]},{id:"r7-fast-power-master",region:"R7",section:"R7",title:"Fast power and the Master theorem",summary:"Halve the exponent instead of counting it down: one recursive call per level gives b^e in O(log e) multiplications. Keep every value reduced modulo a prime, divide with Fermat inverses, and widen to long long before you multiply or negate. Then read the cost of any halving recursion off one rule: compare the combine work n^d with the number of leaves n^(log_b a).",cardIds:["r7-fp-signal","r7-fp-two-calls","r7-fp-calls-trace","r7-fp-mod-predict","r7-fp-int-min","r7-fp-overflow","r7-fp-inverse","r7-fp-iter-parsons","r7-fp-half-cloze","r7-fp-narrow-error","r7-fp-master-case","r7-fp-master-limits"],problemIds:["rune-surge"],pages:[{title:"Fast power: halve the exponent",blocks:[{kind:"text",text:"Multiplying b by itself e times costs e - 1 multiplications, which is hopeless when e is a billion. Use the shape of the exponent instead. If e is even, b^e = (b^(e/2))^2. If e is odd, b^e = (b^(e/2))^2 * b, with e/2 rounded down. The promise is 'power(b, e) returns b^e'; the base case is e == 0, which returns 1; the step calls power on e/2, which is strictly smaller. Each level halves e, so there are about log2 e + 1 levels."},{kind:"code",run:!0,caption:"The same recursion written two ways. One computes the half once and squares it; the other calls itself twice for the same half. Both count their calls.",code:`#include <iostream>

long long calls = 0;

// Promise: b^e for e >= 0 (small values here, so no modulus yet).
long long powFast(long long b, long long e) {
    ++calls;
    if (e == 0) return 1;                      // base case: b^0 = 1
    const long long half = powFast(b, e / 2);  // one call, its result used twice
    return e % 2 == 1 ? half * half * b : half * half;
}

// Same maths, but the half is computed twice, so the tree doubles at every level.
long long powSlow(long long b, long long e) {
    ++calls;
    if (e == 0) return 1;
    if (e % 2 == 1) return powSlow(b, e / 2) * powSlow(b, e / 2) * b;
    return powSlow(b, e / 2) * powSlow(b, e / 2);
}

int main() {
    std::cout << powFast(3, 13) << ' ' << powFast(2, 30) << '\\n';
    for (const long long e : {10LL, 1000LL, 1000000LL}) {
        calls = 0;
        powFast(1, e);
        const long long fast = calls;
        calls = 0;
        powSlow(1, e);
        std::cout << "e = " << e << ": " << fast << " calls vs " << calls << " calls\\n";
    }
}
`},{kind:"text",text:"The one-call version makes floor(log2 e) + 2 calls: the recursion tree is a path. The two-call version computes the same answer, but its tree is a full binary tree floor(log2 e) + 2 levels deep, so it has 2^(floor(log2 e) + 2) - 1 nodes: between 2e and 4e. Halving the input did not help at all, because the doubled branching undid it. The difference is one local variable."},{kind:"text",text:"The loop version reads the exponent's bits from lowest to highest. Keep `base` equal to b^(2^k) at bit k by squaring it every round, and multiply it into the result exactly when bit k of e is set. For 13 = 1101 in binary that is b^1 * b^4 * b^8. It uses O(1) extra space instead of O(log e) stack frames."},{kind:"code",run:!0,caption:"Iterative binary exponentiation modulo a prime, printing the state after each bit of 13.",code:`#include <iostream>

constexpr long long MOD = 1'000'000'007LL;

int main() {
    long long base = 3, e = 13, result = 1;
    while (e > 0) {
        if (e & 1) result = result * base % MOD;  // bit set: include base = 3^(2^k)
        base = base * base % MOD;                 // move to the next bit: 3^(2^(k+1))
        std::cout << "bit " << (e & 1) << ": result = " << result << ", base = " << base << '\\n';
        e >>= 1;
    }
    std::cout << result << '\\n';
}
`},{kind:"idiom",title:"Recursive or iterative?",text:"Both are O(log e) time. The recursive form is easier to derive and explain at the whiteboard; the loop uses O(1) space and is the one to memorise for contest-style speed. In an interview, write whichever you can get right first, then mention the other."},{kind:"pitfall",title:"Calling yourself twice for the same half",text:"`power(b, e / 2) * power(b, e / 2)` looks like it halves the problem, but it solves the same half twice at every level, and the call count grows back to O(e). Store the half in a variable and square it. This is the most common way a 'log n' power function times out."}]},{title:"Modular arithmetic without surprises",blocks:[{kind:"text",text:"Problems that ask for an answer 'modulo 1,000,000,007' (a prime just above 10^9) want you to reduce after every addition and multiplication. That is allowed because (a + b) mod m and (a * b) mod m depend only on a mod m and b mod m. Three C++ details decide whether the reduced values are right."},{kind:"text",text:"First, `%` keeps the sign of its left operand, so `-7 % 3` is -1, not 2. Normalise with `(x % m + m) % m`. Second, two values below m multiply to nearly 10^18, far past `int`'s limit of about 2.1 * 10^9 but below `long long`'s 9.2 * 10^18, so do every product in `long long` and reduce straight away. Third, there is no `/` modulo m. For a prime p and a value a that p does not divide, Fermat's little theorem says a^(p-1) = 1 (mod p), so a^(p-2) is the inverse of a: multiplying by it is how you divide. A negative exponent then works too: b^(-n) = (b^(-1))^n."},{kind:"code",run:!0,caption:"Sign of %, a product that only fits in long long, a Fermat inverse, division by multiplying, and a negative exponent.",code:`#include <iostream>

constexpr long long MOD = 1'000'000'007LL;

// b^e mod MOD for e >= 0.
long long powMod(long long b, long long e) {
    long long result = 1;
    b %= MOD;
    while (e > 0) {
        if (e & 1) result = result * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return result;
}

long long normalise(long long x) { return (x % MOD + MOD) % MOD; }

long long inverse(long long a) { return powMod(a, MOD - 2); }  // MOD is prime, a % MOD != 0

int main() {
    std::cout << -7 % 3 << ' ' << (-7 % 3 + 3) % 3 << ' ' << normalise(-5) << '\\n';
    const long long big = MOD - 1;
    std::cout << big * big << ' ' << big * big % MOD << '\\n';  // (-1)^2 = 1 (mod p)
    const long long inv3 = inverse(3);
    std::cout << inv3 << ' ' << 3 * inv3 % MOD << '\\n';
    std::cout << 12 * inverse(4) % MOD << '\\n';               // 12 / 4, done modulo p
    std::cout << powMod(inverse(2), 3) * 8 % MOD << '\\n';     // 2^-3 times 2^3
}
`},{kind:"pitfall",title:"Negating INT_MIN",text:"Rune Surge allows n = -2^31. In `int`, `-n` is then 2^31, one more than `INT_MAX`: signed overflow, which is undefined behaviour. Widen first (`const long long e = n;`) and negate the `long long`. The same goes for `abs(n)`."},{kind:"idiom",title:"Write the modulus as an integer",text:"Spell it `constexpr long long MOD = 1'000'000'007LL;` (the quotes are C++14 digit separators). `1e9 + 7` is a double; brace-initialising an integer from it is a narrowing error, and plain `=` converts it silently, which is easy to get wrong for larger constants."},{kind:"interview",text:"Say why each step is safe: 'both factors are below the modulus, so the product is below 10^18 and fits in long long; the modulus is prime, so every non-zero value has an inverse and I get it with Fermat in O(log p)'. If the modulus is not prime, say you would use the extended Euclidean algorithm instead, which needs gcd(a, m) = 1."}]},{title:"The Master theorem",blocks:[{kind:"text",text:"Most divide-and-conquer costs have the shape T(n) = a T(n/b) + O(n^d): a recursive calls, each on 1/b of the input, plus n^d work to split and combine. Draw the recursion tree. Level i has a^i calls, each of size n/b^i, so the level does a^i (n/b^i)^d = n^d (a/b^d)^i work. The levels form a geometric series with ratio a/b^d, and only three things can happen."},{kind:"text",text:"Let c = log_b a, so the tree has n^c leaves. If d > c, the ratio is below 1 and the root's work dominates: T(n) = O(n^d). If d = c, every level does the same work and there are log n levels: T(n) = O(n^d log n). If d < c, the ratio is above 1 and the leaves dominate: T(n) = O(n^c). Merge sort is a = 2, b = 2, d = 1, so c = 1 = d: O(n log n). Fast power is a = 1, b = 2, d = 0, so c = 0 = d: O(log n). The two-call version is a = 2, b = 2, d = 0, so c = 1 > d: O(n), the same blow-up the call counts showed."},{kind:"code",run:!0,caption:"Evaluate each recurrence exactly (T(1) = 1, n a power of 2) and divide by what the Master theorem predicts. The ratio settles to a constant, which is what the O() claims.",code:`#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>

// Exact value of T(n) = a T(n/b) + n^d with T(1) = 1, for n a power of b.
double recurrence(int a, int b, double d, long long n) {
    if (n == 1) return 1;
    return a * recurrence(a, b, d, n / b) + std::pow(static_cast<double>(n), d);
}

// The Master theorem's growth rate for the same recurrence.
double predicted(int a, int b, double d, long long n) {
    const double c = std::log(a) / std::log(b);  // n^c leaves
    const double size = static_cast<double>(n);
    if (std::abs(d - c) < 1e-9) return std::pow(size, d) * (std::log(size) / std::log(b));
    return std::pow(size, std::max(c, d));
}

int main() {
    struct Row { std::string name; int a, b; double d; };
    const Row rows[] = {{"1T(n/2)+1 fast power", 1, 2, 0}, {"2T(n/2)+1 two-call pow", 2, 2, 0},
                        {"1T(n/2)+n quickselect", 1, 2, 1}, {"2T(n/2)+n merge sort", 2, 2, 1},
                        {"3T(n/2)+n three halves", 3, 2, 1}};
    std::cout << std::fixed << std::setprecision(2);
    for (const auto& r : rows) {
        std::cout << std::left << std::setw(24) << r.name;
        for (const long long n : {1LL << 10, 1LL << 20, 1LL << 30})
            std::cout << ' ' << recurrence(r.a, r.b, r.d, n) / predicted(r.a, r.b, r.d, n);
        std::cout << '\\n';
    }
}
`},{kind:"text",text:"Read the output as 'T(n) divided by the prediction'. A ratio that settles to a constant means the prediction has the right growth rate. Merge sort's ratio is 1 + 1/log2 n, so it drifts toward 1 slowly. The three-halves recurrence (three calls on half the input with linear combine work, the shape of Karatsuba multiplication) settles near 3 against n^(log2 3), about n^1.585: the leaves win. The quickselect row is its average case, where the kept side is about half."},{kind:"pitfall",title:"When the theorem does not apply",text:"It needs equal-sized subproblems that shrink by a factor. T(n) = T(n - 1) + O(n), quicksort's worst case, subtracts instead of dividing: sum the levels to get O(n^2). T(n) = 2T(n - 1) + O(1) is O(2^n). Uneven splits like T(n/3) + T(2n/3) + O(n) are outside the form too; draw the tree (each level still does at most n work, over O(log n) levels) and get O(n log n)."},{kind:"interview",text:"When you state a recursive solution's complexity, give the recurrence first, then the answer: 'two calls on halves plus a linear merge, T(n) = 2T(n/2) + O(n), so O(n log n)'. That shows the reasoning, and an interviewer can follow it even if they would have used a different method."}]}]}],q=[{id:"r8-invariant-search",region:"R8",section:"R8",title:"Binary search: guard the invariant",summary:"Binary search is not 'look in the middle of a sorted array'. It is a search for the boundary of a yes/no question that flips once. Keep two indices with a promise about each (everything at or left of lo answers no, everything at or right of hi answers yes), shrink the gap between them, and the boundary is where they meet.",cardIds:["r8-bs-signal","r8-bs-mids-predict","r8-bs-probes-trace","r8-bs-bounds-predict","r8-bs-invariant","r8-bs-overflow","r8-bs-stuck","r8-bs-lower-cloze","r8-bs-count-parsons","r8-bs-iterator-error","r8-bs-floor-trace","r8-bs-span"],problemIds:["safe-midpoint","shelf-rank","tide-span","harbour-log"],pages:[{title:"Search for a boundary",blocks:[{kind:"text",text:"Ask a yes/no question about each index, for example 'is `a[i] >= target`?'. In a sorted array the answers are all no, then all yes: the question is monotone. Binary search finds the first yes. It needs nothing else, so it also works on things that are not arrays at all, such as 'can the ferry carry everything in d days?' for d = 1, 2, 3, ... (Ferry Ledger, later in this region)."},{kind:"text",text:"Keep two indices and a promise about each. `lo` is always a no and `hi` is always a yes. Start them outside the array, at -1 and n, as imaginary sentinels: no real index needs checking to make the promise true. While there is a real index strictly between them, test the middle one and move whichever end keeps its promise. When `hi - lo == 1` nothing is left in between, so `hi` is the first yes (or n, meaning 'no yes at all')."},{kind:"code",run:!0,caption:"The sentinel template. The loop keeps 'lo is a no, hi is a yes' true at every step.",code:`#include <iostream>
#include <vector>

// Returns the first index i with a[i] >= target, or a.size() if there is none.
int firstAtLeast(const std::vector<int>& a, int target) {
    int lo = -1;                       // invariant: lo == -1 or a[lo] <  target
    int hi = static_cast<int>(a.size());  // invariant: hi == n  or a[hi] >= target
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;  // strictly between lo and hi
        if (a[mid] >= target) hi = mid;  // mid is a yes: it can be the new hi
        else lo = mid;                   // mid is a no: it can be the new lo
    }
    return hi;
}

int main() {
    std::vector<int> a{3, 8, 8, 12, 20};
    for (int t : {1, 8, 9, 20, 25}) std::cout << firstAtLeast(a, t) << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"Each step halves the gap, so the loop runs about log2(n + 1) times: 20 probes for a million elements, 31 for two billion. The proof of correctness is just the invariant. It holds at the start (the sentinels), every step keeps it, and when the loop stops the gap is 1, so `hi` is a yes whose left neighbour is a no. That is the boundary."},{kind:"pitfall",title:"The middle can overflow",text:"`(lo + hi) / 2` adds two indices first. With `int` indices near 2 * 10^9, or when you binary search over values instead of indices, the sum passes INT_MAX, which is undefined behaviour for signed integers and in practice turns negative. `lo + (hi - lo) / 2` never exceeds `hi`. C++20 also has `std::midpoint(lo, hi)` in `<numeric>`."},{kind:"interview",text:"Say the invariant out loud before you write the loop: 'lo is always too small, hi is always big enough, and I stop when they are neighbours'. It answers the questions interviewers probe hardest (why `<` and not `<=`, why `hi = mid` and not `mid - 1`) before they ask them."}]},{title:"The half-open template: lower and upper bound",blocks:[{kind:"text",text:"The same idea is often written over the half-open range `[lo, hi)`: the answer is always somewhere in it, including the position n. Start at `lo = 0, hi = n` and loop while the range is non-empty (`lo < hi`). If `a[mid]` is too small, the answer is to its right, so `lo = mid + 1`. Otherwise mid itself may be the answer, so `hi = mid`. Because mid rounds down, `mid < hi` always holds, so the range shrinks every time and the loop cannot get stuck."},{kind:"text",text:"Changing a single comparison gives the two searches you need most. The lower bound is the first index with `a[i] >= x`. The upper bound is the first index with `a[i] > x`. All copies of x sit between them, so the count of x is `upper - lower`, and when x is present, `lower` is its first copy and `upper - 1` its last. That is Tide Span in two searches per query."},{kind:"code",run:!0,caption:"Hand-written lower and upper bound, checked against the standard library.",code:`#include <algorithm>
#include <iostream>
#include <vector>

// First index in [0, n] with a[i] >= x. The answer always stays inside [lo, hi].
int lowerBound(const std::vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;  // mid and everything left of it are too small
        else hi = mid;                 // mid could be the answer: keep it
    }
    return lo;
}

// First index with a[i] > x: the same loop with <= in the test.
int upperBound(const std::vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    std::vector<int> a{2, 4, 4, 4, 7, 9};
    for (int x : {4, 5, 9, 10}) {
        int lo = lowerBound(a, x), up = upperBound(a, x);
        bool same = lo == std::lower_bound(a.begin(), a.end(), x) - a.begin() &&
                    up == std::upper_bound(a.begin(), a.end(), x) - a.begin();
        std::cout << x << ": [" << lo << ", " << up << ") count " << up - lo
                  << (same ? " ok" : " MISMATCH") << '\\n';
    }
}
`},{kind:"idiom",title:"Reach for the library first",text:"`std::lower_bound` and `std::upper_bound` (in `<algorithm>`) return iterators; subtract `v.begin()` to get an index. `std::equal_range` returns both at once. `std::partition_point(first, last, pred)` finds the first element where a monotone predicate becomes false, which is the general boundary search. On a `std::set` or `std::map`, call the member `s.lower_bound(x)`: the free function on set iterators is linear."},{kind:"pitfall",title:"Mixing the two templates",text:"Each template's lines only work together. `while (lo <= hi)` with `hi = mid` loops forever once `lo == hi`. A closed-range loop that sets `lo = mid` when `hi == lo + 1` keeps choosing the same mid forever, because mid rounds down to lo. Pick one template, know its invariant, and do not patch individual lines."}]},{title:"Searching to the left, and verifying",blocks:[{kind:"text",text:"Many questions want the last element at or before something: 'which port was the ship at, at time t?' is 'the latest log entry with time <= t'. That is the element just before the upper bound. Find the first entry with time > t, step back one, and if you stepped off the front, there is no such entry. Harbour Log keeps one time-sorted vector per ship (times arrive increasing, so `push_back` keeps it sorted) and does exactly this per lookup."},{kind:"code",run:!0,caption:"The latest entry at or before t: upper bound on the time, then one step back.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

// entries are sorted by time (the first member).
std::string atTime(const std::vector<std::pair<int, std::string>>& entries, int t) {
    auto after = std::upper_bound(entries.begin(), entries.end(), t,
        [](int time, const std::pair<int, std::string>& e) { return time < e.first; });
    if (after == entries.begin()) return "-";  // every entry is later than t
    return std::prev(after)->second;
}

int main() {
    std::vector<std::pair<int, std::string>> gull{{3, "north"}, {8, "south"}, {15, "west"}};
    for (int t : {2, 3, 7, 8, 40}) std::cout << atTime(gull, t) << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"Note the comparator's argument order. `upper_bound` calls it as `comp(value, element)` and finds the first element for which it is true; `lower_bound` calls `comp(element, value)` and finds the first for which it is false. Getting the order wrong usually still compiles and silently returns the wrong boundary."},{kind:"idiom",title:"Five inputs that break most binary searches",text:"Before you say you are done, run the loop in your head on: an empty array, one element, a target smaller than everything, a target larger than everything, and a run of duplicates. Those cover the sentinel ends, the off-by-one at the boundary, and the first vs last copy."},{kind:"pitfall",title:"Expanding from a hit",text:"Finding any copy with a plain binary search and then walking left and right to the ends of the run looks O(log n), but a run can be the whole array, so one query is O(n) and many queries are O(n * q). Two boundary searches stay O(log n) per query no matter how long the run is."},{kind:"interview",text:"Name the boundary you are looking for in words ('the first time greater than t, then one step back'), state the cost as O(log n) per query after an O(n) build, and walk one of the five breaking inputs before the interviewer asks. Verification is scored as its own signal in most loops."}]}]},{id:"r8-answer-search",region:"R8",section:"R8",title:"Binary search on the answer",summary:"When a problem asks for the smallest value that works (or the largest), stop searching an array and search the answer itself. Write a yes/no check for one candidate answer, prove the check flips only once as the candidate grows, pick a range that surely contains the answer, and binary search it. The cost is the check's cost times log of the range.",cardIds:["r8-ans-signal","r8-ans-table-predict","r8-ans-ceil-trace","r8-ans-bounds","r8-ans-hours-overflow","r8-ans-monotone","r8-ans-maxmin-cloze","r8-ans-check-parsons","r8-ans-count-trace","r8-ans-in-grid","r8-ans-max-error","r8-ans-gap-cost"],problemIds:["ferry-ledger","lantern-oil","buoy-spacing","convoy-split","grid-rank","gap-rank"],pages:[{title:"Search the answer, not the array",blocks:[{kind:"text",text:"Ferry Ledger asks for the smallest ferry capacity that carries every crate, in order, within `days` crossings. There is no sorted array in sight. But turn the question around: given one capacity c, can the ferry do it? That check is easy, a single greedy pass: load crates until the next one would not fit, then sail. And it is monotone: if capacity c works, every bigger capacity works too. So the answers to 'does c work?' for c = 1, 2, 3, ... are all no, then all yes, and the boundary is the answer."},{kind:"text",text:"Every 'binary search on the answer' solution has the same four parts. (1) A check `feasible(c)`. (2) A proof that it is monotone, usually one sentence ('more capacity never needs more crossings'). (3) A range `[lo, hi]` that surely contains the answer. (4) The boundary search from the previous lesson, run over candidate answers instead of indices."},{kind:"code",run:!0,caption:"Ferry Ledger: a greedy check, and the boundary search over capacities. The table shows the check flipping once.",code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

// Can a ferry of this capacity carry every crate, in order, within days crossings?
bool canShip(const std::vector<int>& crates, int days, long long capacity) {
    int used = 1;
    long long load = 0;
    for (const auto& w : crates) {
        if (w > capacity) return false;          // this crate never fits
        if (load + w > capacity) { ++used; load = 0; }
        load += w;
    }
    return used <= days;
}

long long smallestCapacity(const std::vector<int>& crates, int days) {
    // lo: the heaviest crate (nothing smaller can work).
    // hi: the total weight (one crossing carries everything).
    long long lo = *std::max_element(crates.begin(), crates.end());
    long long hi = std::accumulate(crates.begin(), crates.end(), 0LL);
    while (lo < hi) {                            // the answer is always in [lo, hi]
        long long mid = lo + (hi - lo) / 2;
        if (canShip(crates, days, mid)) hi = mid;  // mid works: it may be the answer
        else lo = mid + 1;                         // mid fails: so does everything below
    }
    return lo;
}

int main() {
    std::vector<int> crates{3, 1, 4, 1, 5, 9, 2, 6};
    for (long long c = 11; c <= 16; ++c) std::cout << c << (canShip(crates, 3, c) ? " yes  " : " no   ");
    std::cout << '\\n' << smallestCapacity(crates, 3) << ' '
              << smallestCapacity({1000000000, 1000000000}, 1) << '\\n';
}
`},{kind:"text",text:"The check is O(n) and the range has at most S = sum of weights values, so the whole search is O(n log S): with 10^5 crates of up to 10^9, S is up to 10^14 and the search makes at most 47 checks. Trying every capacity from the heaviest crate upward is the trap: it is correct, but it can make 10^14 checks."},{kind:"pitfall",title:"Sums and counts outgrow int",text:"The total weight in Ferry Ledger reaches 10^14, so `hi`, `mid`, the running load and the accumulate seed (`0LL`, not `0`) must all be `long long`. In Lantern Oil the hours a slow rate needs can be 10^5 lanterns * 10^9 hours each, again far past INT_MAX. Signed overflow is undefined behaviour, and in practice a wrapped total makes the check say yes to a rate that is far too slow."},{kind:"idiom",title:"Round up without floating point",text:"Lantern Oil's check needs ceil(oil / rate) hours per lantern. For positive integers write `(oil + rate - 1) / rate`, or `oil / rate + (oil % rate != 0)`. `std::ceil(double(oil) / rate)` works for small values but goes through floating point, which is slower and loses exactness past 2^53."}]},{title:"Minimise the maximum, maximise the minimum",blocks:[{kind:"text",text:"Two phrasings give the game away. 'Minimise the largest X' (the heaviest crossing, the slowest pour rate, the heaviest convoy group) means the check gets easier as the limit grows: search for the first yes. 'Maximise the smallest X' (the closest pair of buoys) means the check gets harder as the limit grows: answers are yes, yes, ..., then no, and you want the last yes."},{kind:"text",text:"For the last yes, keep the sentinel template and flip the promises: `lo` is always a yes, `hi` is always a no. In Buoy Spacing a gap of 0 always works (any `buoys` moorings will do), and a gap one more than the whole channel never works, so those are the sentinels. The check is greedy again: sort the moorings, put the first buoy on the first mooring, and each next buoy on the first mooring at least `gap` past the last one."},{kind:"code",run:!0,caption:"Buoy Spacing: the largest minimum gap is the last yes of a check that gets harder as the gap grows.",code:`#include <algorithm>
#include <iostream>
#include <vector>

// Can buoys go on sorted moorings with every pair at least gap apart?
bool fits(const std::vector<int>& sorted, int buoys, int gap) {
    int placed = 1, last = sorted[0];
    for (size_t i = 1; i < sorted.size(); ++i) {
        if (sorted[i] - last >= gap) { ++placed; last = sorted[i]; }
    }
    return placed >= buoys;
}

int largestMinGap(std::vector<int> moorings, int buoys) {
    std::sort(moorings.begin(), moorings.end());
    int lo = 0;                                    // invariant: gap lo fits
    int hi = moorings.back() - moorings.front() + 1;  // invariant: gap hi does not
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;
        if (fits(moorings, buoys, mid)) lo = mid;  // still fits: look for bigger
        else hi = mid;
    }
    return lo;
}

int main() {
    std::vector<int> moorings{7, 1, 4, 2, 3};
    std::vector<int> sorted = moorings;
    std::sort(sorted.begin(), sorted.end());
    for (int gap = 1; gap <= 5; ++gap) std::cout << gap << (fits(sorted, 3, gap) ? " yes  " : " no   ");
    std::cout << '\\n' << largestMinGap(moorings, 3) << ' '
              << largestMinGap({5, 4, 3, 2, 1, 1000000000}, 2) << '\\n';
}
`},{kind:"text",text:"Why is the greedy check right? Putting each buoy on the earliest allowed mooring leaves the most room for the rest, so if any placement fits, the greedy one does. Ferry Ledger's greedy (fill each crossing as full as possible) has the same 'never worse than any other choice' argument. Interviewers ask for this sentence: the binary search is only correct if the check is."},{kind:"text",text:"Convoy Split (hard) asks for exactly k non-empty groups. The cost search is Ferry Ledger's, because a split into fewer than k groups can always be cut further (there are at least k wagons) without making any group heavier. The hard part is the follow-up: rebuild the split itself, and stop each group early enough that every later group still gets a wagon."},{kind:"pitfall",title:"Searching the wrong end",text:"Using the first-yes loop on a check that goes yes-then-no returns the first no, which is one past the answer (or worse, the loop moves the wrong end and returns 0). Before writing the loop, say which way the check flips and whether you want the first yes or the last yes."},{kind:"interview",text:"State the four parts in order before coding: 'The answer is a gap between 0 and the channel length. fits(gap) is greedy and O(n). Bigger gaps only get harder, so I want the last gap that fits. That is O(n log n) to sort plus O(n log D) for the search.' That one paragraph covers problem solving and communication before you type."}]},{title:"Counting below a value: the k-th smallest",blocks:[{kind:"text",text:"A third family asks for the k-th smallest of a huge implied collection: the k-th level in a grid sorted by rows and columns (Grid Rank), or the k-th smallest gap over all n(n-1)/2 pairs (Gap Rank). Listing everything is too slow or too big, but counting is cheap: `count(v)` = how many items are at most v. It never decreases as v grows, so 'is count(v) >= k?' is a monotone check, and the answer is the smallest v where it says yes."},{kind:"text",text:"That smallest v is always one of the items. If it were not, `count(v - 1)` would equal `count(v)`, which is also at least k, so v would not be the smallest yes. That is why a search over plain integers still returns a real grid level, even though most integers it probes are not in the grid."},{kind:"code",run:!0,caption:"Gap Rank in miniature: count pairs within d with a sliding window, then search for the smallest d with at least k pairs. Checked against sorting every pair.",code:`#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>

// Pairs i < j with sorted[j] - sorted[i] <= d, by a sliding window: O(n).
long long pairsWithin(const std::vector<int>& sorted, int d) {
    long long pairs = 0;
    int left = 0;
    for (int right = 0; right < static_cast<int>(sorted.size()); ++right) {
        while (sorted[right] - sorted[left] > d) ++left;
        pairs += right - left;                     // every left..right-1 pairs with right
    }
    return pairs;
}

int kthGap(std::vector<int> marks, long long k) {
    std::sort(marks.begin(), marks.end());
    int lo = 0, hi = marks.back() - marks.front();  // the answer is in [lo, hi]
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (pairsWithin(marks, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    std::vector<int> marks{9, 1, 4, 15, 4, 7};
    std::vector<int> all;                         // brute force: every pair's gap
    for (size_t i = 0; i < marks.size(); ++i)
        for (size_t j = i + 1; j < marks.size(); ++j) all.push_back(std::abs(marks[i] - marks[j]));
    std::sort(all.begin(), all.end());
    bool same = true;
    for (size_t k = 1; k <= all.size(); ++k) same = same && kthGap(marks, k) == all[k - 1];
    std::cout << all.size() << " pairs, k = 1, 5, 15: " << kthGap(marks, 1) << ' '
              << kthGap(marks, 5) << ' ' << kthGap(marks, 15) << (same ? " ok" : " MISMATCH") << '\\n';
}
`},{kind:"text",text:"In Grid Rank the count is a staircase walk: start at the bottom-left, and in each column move up while the level is above v; that cell and every cell above it in the column are at most v, so the column adds its row index + 1 to the count, and the next column starts from the same row because columns to the right are never smaller. That is O(n) for an n x n grid, so the search is O(n log R) where R is the value range, with O(1) extra memory. In Gap Rank the window count is O(n) after an O(n log n) sort, and k reaches about 5 * 10^9, so k and the count are `long long`."},{kind:"pitfall",title:"Value ranges that cross zero",text:"Grid levels run from -10^9 to 10^9, so `hi - lo` is 2 * 10^9, more than INT_MAX. Even the safe midpoint overflows there. Search with `long long lo, hi, mid`, or use `std::midpoint` on `int`. And integer division rounds toward zero, so with negative values `(lo + hi) / 2` rounds up for negative sums; `lo + (hi - lo) / 2` always rounds toward lo, which is what the template needs."},{kind:"interview",text:"When you hear 'k-th smallest' and the items are too many to sort, ask: can I count the items at most v faster than I can list them? If yes, binary search v. Mention the alternative (a heap of row heads is O(k log n)) and why the value search wins when k is near n^2."}]}]},{id:"r8-shaped-search",region:"R8",section:"R8",title:"Binary search on shaped data",summary:"Some inputs are not sorted, but they have a shape that still lets one probe rule out half of what is left: a sorted array that was cut and swapped, a single rise and fall, a grid filled row by row, a cut through two sorted arrays, or a smooth function over real numbers. Find the yes/no question the shape gives you, and the boundary search from the first lesson does the rest.",cardIds:["r8-shp-signal","r8-shp-pivot-predict","r8-shp-compare-hi","r8-shp-dups","r8-shp-peak-trace","r8-shp-peak-facts","r8-shp-flat-trace","r8-shp-staircase","r8-shp-cut-cloze","r8-shp-real-parsons","r8-shp-eps-loop","r8-shp-greater-error"],problemIds:["turned-charts","crest-finder","chart-grid","twin-tides"],pages:[{title:"Rotated arrays: find the drop once",blocks:[{kind:"text",text:"Turned Charts gives a strictly increasing array that was cut once and had its two parts swapped, such as `[40, 55, 70, 5, 12, 31]`. It is two sorted runs, and every value in the first run is larger than every value in the second. The only place the array goes down is the drop between them, and the smallest value sits right after it. Find that index (the rotation point) once, and every lookup becomes a plain lower bound inside the one run that could hold the value."},{kind:"text",text:"The yes/no question is 'is `a[i] <= a[n - 1]`?'. Values in the first run are bigger than the last value, values in the second run are not, so the answers are no, no, ..., yes, yes, and the first yes is the rotation point. The loop below asks the same thing against `a[hi]`, which works because `a[hi]` always belongs to the second run: the invariant is that the minimum lies in `[lo, hi]`, and if `a[mid] > a[hi]` the drop is to the right of mid."},{kind:"code",run:!0,caption:"Turned Charts: one search for the rotation point, then one lower bound per lookup in the right run. Checked against a linear scan.",code:`#include <algorithm>
#include <iostream>
#include <vector>

// Index of the smallest value in a rotated, strictly increasing array.
// Invariant: the minimum is always inside [lo, hi].
int rotationPoint(const std::vector<int>& a) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;  // the drop is to the right of mid
        else hi = mid;                     // [mid, hi] is sorted: the minimum is at or left of mid
    }
    return lo;
}

// Index of x, or -1. [0, pivot) holds the values >= a[0]; [pivot, n) holds the smaller ones.
int findIn(const std::vector<int>& a, int pivot, int x) {
    bool front = pivot > 0 && x >= a[0];
    auto first = a.begin() + (front ? 0 : pivot);
    auto last = front ? a.begin() + pivot : a.end();
    auto it = std::lower_bound(first, last, x);
    return it != last && *it == x ? static_cast<int>(it - a.begin()) : -1;
}

int main() {
    std::vector<int> a{40, 55, 70, 5, 12, 31};
    int pivot = rotationPoint(a);
    std::cout << "pivot " << pivot << ':';
    bool same = true;
    for (int x : {12, 40, 70, 5, 6, 99}) {
        int i = findIn(a, pivot, x);
        auto seen = std::find(a.begin(), a.end(), x);
        same = same && i == (seen == a.end() ? -1 : static_cast<int>(seen - a.begin()));
        std::cout << ' ' << i;
    }
    std::cout << (same ? " ok" : " MISMATCH") << '\\n';
    std::cout << rotationPoint({5, 12, 31}) << ' ' << rotationPoint({9, 2}) << '\\n';
}
`},{kind:"text",text:"Both searches are O(log n), so q lookups cost O(log n) for the pivot plus O(q log n). The common one-pass variant (at each mid, decide which half is sorted and whether x lies inside it) has the same cost but more branches to get wrong; finding the pivot first splits the problem into two pieces you already know."},{kind:"pitfall",title:"Duplicates break the comparison",text:"With repeated values, `a[mid] == a[hi]` says nothing about where the drop is: in `[1, 1, 1, 0, 1]` it is right of mid, in `[1, 0, 1, 1, 1]` it is left. The only safe move is `--hi` (a[hi] has a copy at mid, so the minimum survives), and on an array of equal values with one dip that makes the search O(n). Turned Charts promises distinct values; say out loud that you rely on it."},{kind:"interview",text:"Say why you compare with `a[hi]` and not `a[lo]`: when the array was not rotated at all, `a[mid] >= a[lo]` is true everywhere and cannot tell 'the drop is to the right' from 'there is no drop'. The last element is always in the second run, so it never has that problem."}]},{title:"Peaks and grids",blocks:[{kind:"text",text:"Crest Finder's readings strictly rise to one crest, then strictly fall. Compare a reading with its right neighbour: if `w[mid] < w[mid + 1]` the wave is still climbing, so the crest is to the right; otherwise mid is on the crest or past it. That is a no-then-yes question again, and its first yes is the crest. Because mid rounds down and the loop runs only while `lo < hi`, `mid + 1` is always a real index."},{kind:"text",text:"The same test finds a local peak in any array with no two equal neighbours (pretend the values outside the array are minus infinity): walking uphill from mid must reach a peak before it falls off the end, so the half you keep always contains one. That is the classic 'find a peak' question. It does not find the global maximum of an arbitrary array, only on a single mountain, where the only peak is the crest."},{kind:"text",text:"Once the crest is known, each slope is sorted on its own: the rising one increasing, the falling one decreasing. Crest Finder wants the smallest index of a height, so it searches the rising slope first with `lower_bound`, and only if that misses, the falling slope with `lower_bound(..., h, std::greater<int>())`, which treats 'bigger' as 'earlier'."},{kind:"code",run:!0,caption:"The crest by the slope test, and Chart Grid's row-by-row grid searched as one flat sorted list.",code:`#include <iostream>
#include <vector>

// The crest of a strict rise then strict fall. Invariant: the crest is in [lo, hi].
int crest(const std::vector<int>& w) {
    int lo = 0, hi = static_cast<int>(w.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;           // mid < hi, so mid + 1 is a real index
        if (w[mid] < w[mid + 1]) lo = mid + 1;  // still climbing
        else hi = mid;                          // falling, or on the crest
    }
    return lo;
}

// Rows strictly increase and each row starts above the previous row's end,
// so cell k of the flat list is g[k / cols][k % cols]. Lower bound over [0, rows * cols).
void locate(const std::vector<std::vector<int>>& g, int x) {
    const int rows = static_cast<int>(g.size()), cols = static_cast<int>(g[0].size());
    int lo = 0, hi = rows * cols;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (g[mid / cols][mid % cols] < x) lo = mid + 1;
        else hi = mid;
    }
    if (lo < rows * cols && g[lo / cols][lo % cols] == x) std::cout << lo / cols << ',' << lo % cols << ' ';
    else std::cout << "-1,-1 ";
}

int main() {
    for (const auto& w : std::vector<std::vector<int>>{{1, 4, 8, 9, 6, 4, 2}, {3, 5, 7}, {9, 4, 1}, {6}})
        std::cout << crest(w) << ' ';
    std::cout << '\\n';
    std::vector<std::vector<int>> chart{{2, 5, 8}, {11, 14, 20}, {23, 30, 41}};
    for (int x : {14, 2, 41, 9}) locate(chart, x);
    std::cout << '\\n';
}
`},{kind:"text",text:"Chart Grid's grid reads as one sorted list row by row, so it is just an array stored in two dimensions: index k maps to row `k / cols` and column `k % cols`, and the search is O(log(m n)). A grid whose rows and columns are sorted separately (Grid Rank's) does not read as a sorted list: `[[1, 4], [2, 5]]` reads 1, 4, 2, 5. To find a value there, walk the staircase from the top-right corner (left if too big, down if too small, O(m + n)) or binary search each row (O(m log n))."},{kind:"pitfall",title:"Index arithmetic in a flattened grid",text:"Divide and take the remainder by the number of columns, never the number of rows: with 3 rows and 4 columns, cell 7 is row 1, column 3. And keep `rows * cols` within `int` (here it is at most 10^5); for larger grids compute it in `long long`."}]},{title:"Cutting two arrays, and searching real numbers",blocks:[{kind:"text",text:"Twin Tides asks for the median of two sorted lists without merging them. Think of the answer as a cut: take `i` values from the front of a and `j` from the front of b so that together they are the lower half, `i + j = (m + n + 1) / 2`. Choosing i fixes j. The cut is right when every value on the left is at most every value on the right, and since each list is sorted that is just two checks: `a[i - 1] <= b[j]` and `b[j - 1] <= a[i]`."},{kind:"text",text:"If `a[i - 1] > b[j]`, the cut took too many values from a, so every larger i fails too: search left. If `b[j - 1] > a[i]`, it took too few: search right. So the bad cuts on each side are monotone, and binary search over i finds the good one. Search the shorter list so that j always stays between 0 and the longer list's size; that also makes the cost O(log min(m, n)). Missing neighbours at either end become sentinels: minus infinity on the left, plus infinity on the right."},{kind:"code",run:!0,caption:"The median of two sorted lists by binary searching the cut, checked against merging them.",code:`#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

// Median of a and b together (not both empty), in O(log min(m, n)).
double median(const std::vector<int>& a, const std::vector<int>& b) {
    if (a.size() > b.size()) return median(b, a);  // cut the shorter list
    const int m = static_cast<int>(a.size()), n = static_cast<int>(b.size());
    const int leftSize = (m + n + 1) / 2;          // the left half keeps the extra value
    int lo = 0, hi = m;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = leftSize - i;
        int aLeft = i > 0 ? a[i - 1] : INT_MIN, aRight = i < m ? a[i] : INT_MAX;
        int bLeft = j > 0 ? b[j - 1] : INT_MIN, bRight = j < n ? b[j] : INT_MAX;
        if (aLeft > bRight) hi = i - 1;            // took too many from a
        else if (bLeft > aRight) lo = i + 1;       // took too few from a
        else {
            int leftMax = std::max(aLeft, bLeft);
            if ((m + n) % 2 == 1) return leftMax;
            return (static_cast<double>(leftMax) + std::min(aRight, bRight)) / 2.0;
        }
    }
    return 0.0;  // unreachable: some cut always passes both checks
}

double mergedMedian(std::vector<int> a, const std::vector<int>& b) {
    a.insert(a.end(), b.begin(), b.end());
    std::sort(a.begin(), a.end());
    const size_t s = a.size();
    return s % 2 == 1 ? a[s / 2] : (static_cast<double>(a[s / 2 - 1]) + a[s / 2]) / 2.0;
}

int main() {
    std::vector<std::pair<std::vector<int>, std::vector<int>>> cases{
        {{1, 3, 8}, {2, 4, 9, 10}}, {{1, 3, 8}, {2, 4, 9}}, {{}, {5}}, {{-4, -1, 6}, {0}}, {{5, 5}, {5, 5, 5}}};
    bool same = true;
    for (const auto& [a, b] : cases) {
        double got = median(a, b);
        same = same && got == mergedMedian(a, b);
        std::cout << got << ' ';
    }
    std::cout << (same ? "ok" : "MISMATCH") << '\\n';
}
`},{kind:"text",text:"The last shape is a real-valued answer: the x where a rising function reaches a target, such as a square root. The search is the same, with `lo = mid` and `hi = mid` (no plus or minus one, there is no 'next' real number). Do not loop until `hi - lo` is below some epsilon. Run a fixed number of halvings instead: each one halves the gap, and 100 of them shrink any starting range of doubles down to neighbouring values."},{kind:"code",run:!0,caption:"A square root by 100 halvings, compared with std::sqrt.",code:`#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>

// The x >= 0 with x * x == c. Invariant: lo * lo < c <= hi * hi (or the range has collapsed).
double squareRoot(double c) {
    double lo = 0.0, hi = std::max(1.0, c);
    for (int step = 0; step < 100; ++step) {  // a fixed count: always terminates
        double mid = lo + (hi - lo) / 2;
        if (mid * mid < c) lo = mid;
        else hi = mid;
    }
    return hi;
}

int main() {
    bool close = true;
    std::cout << std::fixed << std::setprecision(9);
    for (double c : {2.0, 0.25, 1e12}) {
        double r = squareRoot(c);
        close = close && std::abs(r - std::sqrt(c)) <= 1e-9 * std::max(1.0, std::sqrt(c));
        std::cout << r << ' ';
    }
    std::cout << (close ? "ok" : "FAR") << '\\n';
}
`},{kind:"pitfall",title:"An epsilon loop can run forever",text:"Doubles near 10^9 are about 1.2 * 10^-7 apart, so with a gap test like `hi - lo > 1e-9` the gap can never get that small: mid rounds to lo or hi and nothing changes. A fixed count of 100 halvings always ends, and costs 100 checks. If the problem allows an absolute error, compare the final gap with it after the loop, not as the loop condition."},{kind:"interview",text:"For Twin Tides, say the cut definition first ('i from a, leftSize - i from b, every left value at most every right value'), then the two checks and which way each one moves i, then the sentinels for empty sides. Interviewers usually stop people who start with index juggling; the cut picture is what they want to hear."}]}]}],r=[{id:"r9-elementary-sorts",region:"R9",section:"R9",title:"Simple sorts, stability and the speed limit",summary:"Insertion, selection and bubble sort are rarely the final answer, but each is a loop with a one-line promise, which makes them the best place to practise invariants. They also show what stability means, and why no sort that only compares elements can beat n log n.",cardIds:["r9-el-signal","r9-el-invariants","r9-el-shifts-trace","r9-el-passes-predict","r9-el-insertion-parsons","r9-el-const-error","r9-el-unstable-predict","r9-el-ties","r9-el-two-pass-cloze","r9-el-five-items","r9-el-counting-limit","r9-el-magic-queue"],problemIds:["crate-order","parade-order"],pages:[{title:"Three loops, three promises",blocks:[{kind:"text",text:"Every simple sort grows a finished region one step at a time. What differs is the promise it makes about that region after each round. Learn the promise and you can rebuild the code from it."},{kind:"text",text:"Insertion sort promises: the first i elements are the ones that started there, now in order. Selection sort promises more: the first i elements are the i smallest of the whole array, already in their final places. Bubble sort makes the same promise from the other end: after k passes, the k largest sit at the back in their final places."},{kind:"code",run:!0,caption:"Comparisons (c) and moves (m) on eight numbers. A move is one shift for insertion sort and one swap for the other two.",code:`#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>

struct Cost { int compares = 0, moves = 0; };

// Before round i, a[0..i) holds its original values in sorted order.
Cost insertionSort(std::vector<int>& a) {
    Cost cost;
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int x = a[i], j = i;
        while (j > 0) {
            ++cost.compares;
            if (a[j - 1] <= x) break;  // stop at a tie: equal values keep their order
            a[j] = a[j - 1];           // shift the bigger value right
            ++cost.moves;
            --j;
        }
        a[j] = x;
    }
    return cost;
}

// Before round i, a[0..i) holds the i smallest values in their final places.
Cost selectionSort(std::vector<int>& a) {
    Cost cost;
    const int n = static_cast<int>(a.size());
    for (int i = 0; i + 1 < n; ++i) {
        int best = i;
        for (int j = i + 1; j < n; ++j) {
            ++cost.compares;
            if (a[j] < a[best]) best = j;
        }
        if (best != i) { std::swap(a[i], a[best]); ++cost.moves; }
    }
    return cost;
}

// After each pass, the largest value of a[0..end) has reached a[end - 1].
Cost bubbleSort(std::vector<int>& a) {
    Cost cost;
    bool swapped = true;
    for (int end = static_cast<int>(a.size()); swapped && end > 1; --end) {
        swapped = false;
        for (int j = 1; j < end; ++j) {
            ++cost.compares;
            if (a[j - 1] > a[j]) { std::swap(a[j - 1], a[j]); ++cost.moves; swapped = true; }
        }
    }
    return cost;
}

int main() {
    const std::vector<std::pair<const char*, std::vector<int>>> inputs{
        {"sorted  ", {1, 2, 3, 4, 5, 6, 7, 8}},
        {"nearly  ", {2, 1, 3, 5, 4, 6, 8, 7}},
        {"reversed", {8, 7, 6, 5, 4, 3, 2, 1}}};
    std::cout << "          insert   select   bubble\\n";
    for (const auto& [name, input] : inputs) {
        std::cout << name;
        for (auto sorter : {insertionSort, selectionSort, bubbleSort}) {
            std::vector<int> a = input;
            Cost cost = sorter(a);
            std::cout << "  " << cost.compares << "c " << cost.moves << 'm';
            if (!std::is_sorted(a.begin(), a.end())) std::cout << " BROKEN";
        }
        std::cout << '\\n';
    }
}
`},{kind:"text",text:"Read the table by column. Insertion sort adapts: it does one shift per inversion (a pair that is out of order), so it costs O(n + inversions), which is linear on sorted input and O(n^2) on reversed input. Selection sort never adapts: it always makes n(n - 1)/2 comparisons, but at most n - 1 swaps. Bubble sort can stop after a pass with no swaps, yet a small value stuck at the back still moves only one place per pass."},{kind:"idiom",title:"When insertion sort is the right answer",text:"Use it for tiny ranges and for data that is nearly sorted. If every element starts at most k places from where it belongs, each one shifts past at most 2k others, so the total is O(nk). Library sorts use this too: GNU's `std::sort` leaves short pieces of up to 16 elements to insertion sort."},{kind:"interview",text:"If you are asked to write a simple sort, say the promise before the code: 'before round i, the first i elements are sorted'. Then check it three ways: it holds at the start (one element is sorted), each round keeps it, and when i reaches n it says the whole array is sorted. That is a correctness proof in three sentences."}]},{title:"Stability: what happens to ties",blocks:[{kind:"text",text:"A sort is stable when elements that compare equal keep the order they arrived in. It makes no difference for plain integers, because two 5s look the same. It matters as soon as you sort records by one field, because the other fields show whether the ties were shuffled."},{kind:"code",run:!0,caption:"Sort marchers by height. Ada and Bo are both 3 tall, and Ada arrived first.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

struct Marcher { std::string name; int height; };

void show(const char* label, const std::vector<Marcher>& v) {
    std::cout << label;
    for (const auto& m : v) std::cout << ' ' << m.name << m.height;
    std::cout << '\\n';
}

int main() {
    const std::vector<Marcher> arrived{{"Ada", 3}, {"Bo", 3}, {"Cy", 1}};
    auto shorter = [](const Marcher& a, const Marcher& b) { return a.height < b.height; };

    auto picked = arrived;  // selection sort: a long-distance swap jumps over ties
    for (size_t i = 0; i < picked.size(); ++i) {
        auto best = std::min_element(picked.begin() + i, picked.end(), shorter);
        std::swap(picked[i], *best);
    }
    show("selection: ", picked);

    auto stable = arrived;
    std::stable_sort(stable.begin(), stable.end(), shorter);
    show("stable:    ", stable);

    // Make any sort behave stably: break ties by arrival position.
    std::vector<std::pair<int, int>> keyed;  // {height, position}
    for (int i = 0; i < static_cast<int>(arrived.size()); ++i) keyed.push_back({arrived[i].height, i});
    std::sort(keyed.begin(), keyed.end());
    std::vector<Marcher> tied;
    for (const auto& [height, pos] : keyed) tied.push_back(arrived[pos]);
    show("tie-break: ", tied);
}
`},{kind:"text",text:"Selection sort swapped Ada with Cy, which threw Ada over Bo. Insertion sort and bubble sort only move an element past a strictly bigger neighbour, so ties never cross. Merge sort is stable if it takes ties from the left half. The usual quicksort and heap sort are not stable, because both swap across long distances."},{kind:"idiom",title:"Sorting by two fields",text:"Either write one comparator that checks the main field and then the tie-break, or sort twice with `std::stable_sort`: the least important field first, the most important one last. The last pass decides the order, and stability keeps the earlier pass alive among its ties. Radix sort is this idea applied to digits."},{kind:"pitfall",title:"std::sort can look stable in your tests",text:"`std::sort` makes no promise about ties. With GNU's library, ranges of up to 16 elements happen to come out stable because insertion sort handles them, and from 17 elements on the ties can move. So a ten-row test passes and the real data does not. If the order of ties matters, use `std::stable_sort` (it may allocate a buffer of O(n) elements) or add a tie-break."},{kind:"pitfall",title:"One character breaks it",text:"In insertion sort, `a[j - 1] <= x` stops at a tie. Change it to `<` and the new element walks past its equals: the output is still sorted, but the sort is no longer stable. A test on plain integers cannot catch that."}]},{title:"Why comparisons cannot beat n log n",blocks:[{kind:"text",text:"Suppose a sort may only ask 'is x smaller than y?'. Each answer is yes or no, so after h comparisons it has seen at most 2^h different sequences of answers. But n distinct elements can arrive in n! orders, and each order needs different moves to fix it. If two orders gave the same answers, the sort would do the same thing to both and get one of them wrong. So 2^h must be at least n!, which means h >= log2(n!)."},{kind:"text",text:"Half of the factors in n! are at least n/2, so n! >= (n/2)^(n/2), and log2(n!) >= (n/2) * log2(n/2). That grows like n log n, so every comparison sort needs Ω(n log n) comparisons in the worst case. Merge sort needs O(n log n), so in terms of growth the limit is reached and cannot be improved."},{kind:"code",run:!0,caption:"The limit against real sorts. Each worst case is measured by sorting every permutation of 1..n.",code:`#include <algorithm>
#include <cmath>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

int insertionCompares(std::vector<int> a) {
    int count = 0;
    for (size_t i = 1; i < a.size(); ++i)
        for (size_t j = i; j > 0; --j) {
            ++count;
            if (a[j - 1] <= a[j]) break;
            std::swap(a[j - 1], a[j]);
        }
    return count;
}

int mergeCompares(std::vector<int>& a) {
    if (a.size() < 2) return 0;
    std::vector<int> left(a.begin(), a.begin() + a.size() / 2), right(a.begin() + a.size() / 2, a.end());
    int count = mergeCompares(left) + mergeCompares(right);
    size_t i = 0, j = 0, k = 0;
    while (i < left.size() && j < right.size()) {
        ++count;
        a[k++] = left[i] <= right[j] ? left[i++] : right[j++];  // ties from the left: stable
    }
    while (i < left.size()) a[k++] = left[i++];
    while (j < right.size()) a[k++] = right[j++];
    return count;
}

int main() {
    std::cout << "n\\tlimit\\tmerge\\tinsertion\\n";
    for (int n = 2; n <= 7; ++n) {
        int orders = 1, limit = 0;
        for (int i = 2; i <= n; ++i) orders *= i;
        while ((1 << limit) < orders) ++limit;  // smallest h with 2^h >= n!

        std::vector<int> p(n);
        std::iota(p.begin(), p.end(), 1);
        int merge = 0, insertion = 0;
        do {
            std::vector<int> a = p;
            merge = std::max(merge, mergeCompares(a));
            insertion = std::max(insertion, insertionCompares(p));
        } while (std::next_permutation(p.begin(), p.end()));
        std::cout << n << '\\t' << limit << '\\t' << merge << '\\t' << insertion << '\\n';
    }
    // log2(n!) for a million elements, through the log-gamma function
    std::cout << std::fixed;
    std::cout.precision(1);
    std::cout << "n = 10^6: " << std::lgamma(1e6 + 1) / std::log(2.0) / 1e6 << " million comparisons\\n";
}
`},{kind:"text",text:"Merge sort stays within one comparison of the limit for these sizes, while insertion sort falls behind quadratically. For a million elements no comparison sort can promise fewer than about 18.5 million comparisons."},{kind:"text",text:"The limit covers only sorts that learn by comparing. Counting sort, radix sort and buckets look at the value itself and use it as an array index, so one step has many possible outcomes instead of two. That is how they reach linear time, and why they need something extra: small integer keys, a fixed number of digits, or known bounds. Trail Rank and Dry Stretch in this region both rest on that idea."},{kind:"interview",text:"The limit is a quick way to reject an idea. If someone proposes a priority queue with O(1) push and O(1) pop-min that only compares keys, push n items and pop them all: that would sort in O(n), so it cannot exist. When asked 'can you do better than O(n log n)?', reply with a question: 'what do we know about the keys?'."}]}]},{id:"r9-fast-sorts",region:"R9",section:"R9",title:"Quicksort, heap sort and sorts that never compare",summary:"Quicksort is one idea, partition, and most of its bugs come from the pivot, the borders and the duplicates. Heap sort gives the same growth as a guarantee, in place. Counting, radix and bucket sorts skip comparisons altogether, if you know enough about the keys.",cardIds:["r9-fs-signal","r9-fs-lomuto-trace","r9-fs-hoare-ranges","r9-fs-equal-predict","r9-fs-pivots","r9-fs-seed-error","r9-fs-three-way-cloze","r9-fs-heapify-trace","r9-fs-build-cost","r9-fs-counting-parsons","r9-fs-radix-predict","r9-fs-radix-negative"],problemIds:["three-herds","trail-rank","dry-stretch"],pages:[{title:"Partition: Lomuto and Hoare",blocks:[{kind:"text",text:"Merge sort splits without looking and does its work while merging. Quicksort does the opposite: it works while splitting, so nothing is left to combine. Pick a pivot, move the smaller values to its left and the larger ones to its right, then sort the two sides on their own. The step that moves the values is the partition, and there are two classic ways to write it."},{kind:"text",text:"Lomuto's version scans once from left to right and keeps a border. Before each step, everything left of the border is smaller than the pivot, and everything between the border and the scan is not. At the end the pivot is swapped onto the border, which is its final place in the sorted array."},{kind:"text",text:"Hoare's version walks two fingers toward each other. The left one stops at a value that is not smaller than the pivot, the right one at a value that is not larger, and the two values trade places. When the fingers meet, no value on the left part exceeds the pivot, and no value on the right part is below it."},{kind:"code",run:!0,caption:"One partition of 7 2 9 4 1 8 3 5 by each scheme (Lomuto's pivot is the 5, Hoare's is the 4), then the average number of swaps over every order of eight values.",code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

int swaps = 0;
void trade(int& a, int& b) { std::swap(a, b); ++swaps; }

// Pivot = last value. Returns its final index p: v[lo..p-1] < pivot <= v[p+1..hi].
int lomuto(std::vector<int>& v, int lo, int hi) {
    const int pivot = v[hi];
    int border = lo;  // v[lo..border-1] < pivot, v[border..i-1] >= pivot
    for (int i = lo; i < hi; ++i)
        if (v[i] < pivot) trade(v[i], v[border++]);
    trade(v[border], v[hi]);
    return border;
}

// Pivot = middle value. Returns j < hi: v[lo..j] <= pivot <= v[j+1..hi].
int hoare(std::vector<int>& v, int lo, int hi) {
    const int pivot = v[lo + (hi - lo) / 2];
    int i = lo - 1, j = hi + 1;
    while (true) {
        do ++i; while (v[i] < pivot);
        do --j; while (v[j] > pivot);
        if (i >= j) return j;
        trade(v[i], v[j]);
    }
}

void sortLomuto(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    int p = lomuto(v, lo, hi);
    sortLomuto(v, lo, p - 1);  // the pivot at p is finished
    sortLomuto(v, p + 1, hi);
}

void sortHoare(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    int j = hoare(v, lo, hi);
    sortHoare(v, lo, j);       // j stays in: it is only a cut, not a finished value
    sortHoare(v, j + 1, hi);
}

int main() {
    std::vector<int> a{7, 2, 9, 4, 1, 8, 3, 5}, b = a;
    int p = lomuto(a, 0, 7), j = hoare(b, 0, 7);
    std::cout << "lomuto:";
    for (int x : a) std::cout << ' ' << x;
    std::cout << "  pivot at " << p << "\\nhoare: ";
    for (int x : b) std::cout << ' ' << x;
    std::cout << "  cut after " << j << "\\n";

    std::vector<int> order(8);
    std::iota(order.begin(), order.end(), 1);
    int runs = 0, lomutoSwaps = 0, hoareSwaps = 0;
    bool ok = true;
    do {
        ++runs;
        a = b = order;
        swaps = 0; lomuto(a, 0, 7); lomutoSwaps += swaps;
        swaps = 0; hoare(b, 0, 7); hoareSwaps += swaps;
        a = b = order;
        sortLomuto(a, 0, 7);
        sortHoare(b, 0, 7);
        ok = ok && std::is_sorted(a.begin(), a.end()) && a == b;
    } while (std::next_permutation(order.begin(), order.end()));
    std::cout << std::fixed;
    std::cout.precision(2);
    std::cout << "average swaps\\nlomuto: " << 1.0 * lomutoSwaps / runs
              << "\\nhoare:  " << 1.0 * hoareSwaps / runs << (ok ? "\\nall sorted" : "\\nBROKEN") << '\\n';
}
`},{kind:"text",text:"Both cost O(n) per partition. Lomuto is easier to remember and tells you where the pivot ends up, which is what quickselect wants. Hoare makes far fewer swaps: it trades only when both fingers have stopped, while Lomuto swaps once for every value smaller than the pivot, even when that value is already in place."},{kind:"pitfall",title:"The borders do not mix",text:"Lomuto recurses into `[lo, p - 1]` and `[p + 1, hi]`. Hoare recurses into `[lo, j]` and `[j + 1, hi]`, because index j is a cut and not a finished pivot. Hoare also must not take `v[hi]` as its pivot: if that is the only largest value, j comes back as hi, and the left call gets the same range again, forever. The rounded-down middle is safe."},{kind:"interview",text:"If you are free to choose, write the version whose promise you can say aloud. State what holds for each block of the array during the scan, then test the code by hand on two elements, in order and out of order. Most partition bugs already show at size two."}]},{title:"Pivots, duplicates and the quadratic trap",blocks:[{kind:"text",text:"If every pivot lands near the middle, there are about log2 n levels of O(n) work. If every pivot is the smallest or largest value, each partition removes one element, and the total is n(n - 1)/2 comparisons with a recursion n levels deep. With the last value as pivot, that worst case is an array that is already sorted, which real data often is."},{kind:"text",text:"A random pivot repairs this for distinct values. No fixed input is bad any more: a one-scan partition is expected to make at most about 1.39 n log2 n comparisons, whatever the starting order (Hoare makes a few more, because its fingers overlap). The quadratic case still exists, but it now needs bad luck, not bad data."},{kind:"text",text:"Random pivots do not help when many values are equal. If all n values are the same, every pivot is the same too, and Lomuto puts nothing on the left. The cure is a three-way partition: smaller, equal, larger. The equal block is finished, so only the outer blocks are sorted further."},{kind:"code",run:!0,caption:"Comparisons with the pivot for 2,000 values in random order, already sorted, and all equal.",code:`#include <algorithm>
#include <iomanip>
#include <iostream>
#include <random>
#include <utility>
#include <vector>

std::mt19937 rng(7);  // fixed seed, so that the table is repeatable
long long compares = 0;

int randomIndex(int lo, int hi) { return lo + static_cast<int>(rng() % (hi - lo + 1)); }

void lomutoSort(std::vector<int>& v, int lo, int hi, bool randomPivot) {
    if (lo >= hi) return;
    if (randomPivot) std::swap(v[randomIndex(lo, hi)], v[hi]);
    int border = lo;
    for (int i = lo; i < hi; ++i) {
        ++compares;
        if (v[i] < v[hi]) std::swap(v[i], v[border++]);
    }
    std::swap(v[border], v[hi]);
    lomutoSort(v, lo, border - 1, randomPivot);
    lomutoSort(v, border + 1, hi, randomPivot);
}

void hoareSort(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    std::swap(v[randomIndex(lo, hi)], v[lo]);  // to the front, never to the back
    const int pivot = v[lo];
    int i = lo - 1, j = hi + 1;
    while (true) {
        do { ++i; ++compares; } while (v[i] < pivot);
        do { --j; ++compares; } while (v[j] > pivot);
        if (i >= j) break;
        std::swap(v[i], v[j]);
    }
    hoareSort(v, lo, j);
    hoareSort(v, j + 1, hi);
}

void threeWaySort(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    const int pivot = v[randomIndex(lo, hi)];
    int lt = lo, i = lo, gt = hi;
    // [lo, lt) < pivot, [lt, i) == pivot, (gt, hi] > pivot
    while (i <= gt) {
        ++compares;  // one three-way comparison
        if (v[i] < pivot) std::swap(v[lt++], v[i++]);
        else if (v[i] > pivot) std::swap(v[i], v[gt--]);  // v[i] is new: look at it again
        else ++i;
    }
    threeWaySort(v, lo, lt - 1);
    threeWaySort(v, gt + 1, hi);
}

int main() {
    const int n = 2000;
    std::vector<int> sorted(n), shuffled(n), equal(n, 5);
    for (int i = 0; i < n; ++i) sorted[i] = shuffled[i] = i;
    for (int i = n - 1; i > 0; --i) std::swap(shuffled[i], shuffled[randomIndex(0, i)]);

    std::cout << "pivot        random  sorted   equal\\n";
    const char* names[]{"lomuto last", "lomuto rand", "hoare rand ", "3-way rand "};
    for (int kind = 0; kind < 4; ++kind) {
        std::cout << names[kind];
        for (const auto& input : {shuffled, sorted, equal}) {
            std::vector<int> v = input;
            compares = 0;
            if (kind < 2) lomutoSort(v, 0, n - 1, kind == 1);
            if (kind == 2) hoareSort(v, 0, n - 1);
            if (kind == 3) threeWaySort(v, 0, n - 1);
            std::cout << std::setw(8) << compares;
            if (!std::is_sorted(v.begin(), v.end())) std::cout << "BROKEN";
        }
        std::cout << '\\n';
    }
}
`},{kind:"text",text:"Read the last column. Lomuto stays quadratic on equal values even with a random pivot. Hoare survives, because both fingers stop at values equal to the pivot, so the pointless-looking swaps keep the cut in the middle. The three-way version finishes in a single pass. Three Herds, in this region, is that one pass with the pivot fixed at 1."},{kind:"idiom",title:"Keep the stack small",text:"Recurse into the smaller side and handle the larger side with a loop (`lo = p + 1` or `hi = p - 1`). Each real call then covers at most half of the range, so the stack is O(log n) deep even when the time goes quadratic. Without this, sorted input and a last-value pivot can overflow the stack as well as the time limit."},{kind:"pitfall",title:"After a swap from the right, do not advance",text:"In the three-way loop, the value that arrives from position `gt` has not been looked at yet. Writing `++i` in that branch skips it, and the bug shows only on some inputs. The swap with `lt` is different: that value has already been scanned, so moving on is safe."},{kind:"interview",text:"Say all three numbers: expected O(n log n) with a random pivot, O(n^2) in the worst case, O(log n) stack if you recurse into the smaller side. Then add that `std::sort` has to be O(n log n) in every case. Common libraries get there by starting as quicksort and switching to heap sort when the recursion becomes too deep, a mix known as introsort."}]},{title:"Heap sort: a guarantee without extra memory",blocks:[{kind:"text",text:"Selection sort wastes its time looking for the next extreme value. Heap sort is the same plan with a better search. Treat the array as a binary tree in which the children of index i sit at 2i + 1 and 2i + 2, and keep every parent at least as large as its children. That is a max-heap, and its largest value is always at index 0."},{kind:"text",text:"First turn the whole array into a heap. Then repeat: swap the root with the last value of the heap, shrink the heap by one, and let the new root sink to its place. The array is always a heap followed by a sorted suffix that holds the largest values, so no second array is needed."},{kind:"code",run:!0,caption:"The heap is left of the bar and the finished suffix is right of it. Below: the swaps needed to build a heap in two ways.",code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

int swaps = 0;

// Both subtrees of i are heaps. Let v[i] sink until the tree at i is a heap too.
void siftDown(std::vector<int>& v, int i, int size) {
    while (2 * i + 1 < size) {
        int child = 2 * i + 1;
        if (child + 1 < size && v[child + 1] > v[child]) ++child;  // the larger child
        if (v[i] >= v[child]) return;
        std::swap(v[i], v[child]);
        ++swaps;
        i = child;
    }
}

void buildHeap(std::vector<int>& v) {
    const int n = static_cast<int>(v.size());
    for (int i = n / 2 - 1; i >= 0; --i) siftDown(v, i, n);  // from the last parent up to the root
}

void show(const std::vector<int>& v, int size) {
    for (int i = 0; i < static_cast<int>(v.size()); ++i) std::cout << (i == size ? "| " : "") << v[i] << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> v{3, 1, 4, 1, 5, 9, 2, 6};
    buildHeap(v);
    show(v, 8);
    for (int end = 7; end > 0; --end) {
        std::swap(v[0], v[end]);  // the largest value of the heap is now final
        siftDown(v, 0, end);
        show(v, end);
    }

    std::vector<int> rising(1023);
    std::iota(rising.begin(), rising.end(), 1);
    std::vector<int> sunk = rising;
    swaps = 0;
    buildHeap(sunk);
    std::cout << "bottom-up build: " << swaps << " swaps\\n";

    int pushes = 0;  // the other way: add the values one by one and let each rise
    for (int i = 0; i < 1023; ++i)
        for (int j = i; j > 0 && rising[(j - 1) / 2] < rising[j]; j = (j - 1) / 2) {
            std::swap(rising[(j - 1) / 2], rising[j]);
            ++pushes;
        }
    std::cout << "one by one:      " << pushes << " swaps"
              << (std::is_heap(sunk.begin(), sunk.end()) && std::is_heap(rising.begin(), rising.end()) ? "" : " BROKEN") << '\\n';
}
`},{kind:"text",text:"Building from the bottom is O(n), not O(n log n). Half of the nodes are leaves and never sink, a quarter sink at most one level, an eighth at most two, and n/4 + 2n/8 + 3n/16 + ... adds up to at most n. Adding the values one by one is the other way round: half of the nodes sit on the lowest level, and each may have to climb the full log n levels."},{kind:"text",text:"The second phase makes n - 1 sinks of at most log2 n levels each, so the whole sort is O(n log n) for every input, with O(1) extra space. The price is speed in practice and stability. A sinking value jumps across the array, which is hard on the cache, and the long swaps shuffle ties. A well-written quicksort is usually faster on average."},{kind:"idiom",title:"The library version",text:"`std::make_heap(v.begin(), v.end())` builds the max-heap and `std::sort_heap(v.begin(), v.end())` empties it into sorted order. `std::partial_sort` puts the smallest k values in front in about O(n log k), and libraries usually do that with a heap of size k. Heap Highlands returns to heaps as a data structure."},{kind:"pitfall",title:"Two borders to check",text:"The first parent to sink is `n / 2 - 1`; everything after it is a leaf. In the second phase pass the shrunken size to `siftDown`. If you pass n, the largest value climbs straight back into the heap and the suffix is ruined."}]},{title:"Counting, radix and bucket sorts",blocks:[{kind:"text",text:"These sorts use the key as an address, so the n log n limit does not apply to them. Counting sort suits integer keys from a small range of K values. Count each key, turn the counts into starting positions with a running sum, then copy each record to the next free position of its key. That is O(n + K) time, and it is stable because records with equal keys are placed in arrival order."},{kind:"text",text:"Radix sort handles larger keys by running a stable counting sort on one digit at a time, starting with the least significant. After pass d the records are in order by their last d digits: the new digit decides, and stability keeps the earlier order among equal digits. With b-bit digits, 32-bit keys need 32/b passes (rounded up) of O(n + 2^b) each."},{kind:"code",run:!0,caption:"Three decimal passes by hand, then base 256 on signed 32-bit integers checked against std::sort.",code:`#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <random>
#include <vector>

// Stable counting sort of v by digit(x), which must return a value in [0, K).
template <int K, typename T, typename Digit>
void countingPass(std::vector<T>& v, Digit digit) {
    std::array<int, K + 1> next{};
    for (const T& x : v) ++next[digit(x) + 1];
    for (int k = 1; k <= K; ++k) next[k] += next[k - 1];  // next[k] = how many keys are below k
    std::vector<T> out(v.size());
    for (const T& x : v) out[next[digit(x)]++] = x;       // arrival order: stable
    v.swap(out);
}

void radixSort(std::vector<int>& v) {
    for (int shift = 0; shift < 32; shift += 8)
        countingPass<256>(v, [shift](int x) {
            // Flipping the sign bit puts the negative numbers before the others.
            const std::uint32_t key = static_cast<std::uint32_t>(x) ^ 0x80000000u;
            return static_cast<int>(key >> shift & 255u);
        });
}

int main() {
    std::vector<int> v{284, 91, 607, 215, 684, 30, 211};
    for (int power : {1, 10, 100}) {
        countingPass<10>(v, [power](int x) { return x / power % 10; });
        std::cout << "by " << power << (power == 1 ? "s:  " : power == 10 ? "s: " : "s:");
        for (int x : v) std::cout << ' ' << x;
        std::cout << '\\n';
    }

    std::mt19937 rng(9);
    std::vector<int> big(100000);
    for (int& x : big) x = static_cast<int>(rng());
    big[0] = INT32_MIN;
    big[1] = INT32_MAX;
    std::vector<int> expected = big;
    std::sort(expected.begin(), expected.end());
    radixSort(big);
    std::cout << "100000 signed ints in 4 passes: " << (big == expected ? "ok" : "BROKEN") << '\\n';
}
`},{kind:"text",text:"Bucket sort is for keys that are spread evenly over a known range, such as real numbers in [0, 1). Make n equal buckets, drop each value into bucket floor(n * x), sort every bucket, and join them. An even spread leaves about one value per bucket, so the expected time is O(n). If the values cluster in one bucket, you are back to the cost of the sort used inside it."},{kind:"text",text:"Often the buckets matter more than the sort. Trail Rank counts into n + 1 slots because larger values can be capped at n. Dry Stretch keeps only the smallest and largest value of each bucket, because the answer can never lie inside one."},{kind:"idiom",title:"Which sort?",text:"Default: `std::sort`. Ties must keep their order: `std::stable_sort`. Small integer range: counting sort. Many fixed-width integers: radix sort. Only the k-th value: `std::nth_element`. O(n log n) in the worst case with O(1) extra space: heap sort. A linked list, or data too large for memory: merge sort. Few distinct values: a three-way partition."},{kind:"pitfall",title:"Counting sort on a huge range",text:"O(n + K) is only linear while K is about as large as n. Ten values up to 10^9 would need a table of a billion counters. Check the constraints for the range of the values, not just for n, and subtract the minimum first if the keys can be negative."},{kind:"interview",text:"'Can you beat O(n log n)?' is a question about the keys. Ask for their range, width and spread, then name the condition along with the cost: 'the values are 0 to 100, so counting sort is O(n + 101)'. Mention the O(n) output array as well, because it is the usual reason to stay with an in-place sort."}]}]},{id:"r9-comparators",region:"R9",section:"R9",title:"Comparators, and sorting as a first move",summary:"A comparator answers one question: must a come before b? Break its rules and `std::sort` may crash. Follow them and one line can express almost any order. Often the sort is not the answer at all, but the step that makes the rest easy.",cardIds:["r9-cmp-signal","r9-cmp-valid","r9-cmp-crash","r9-cmp-member-error","r9-cmp-tie-cloze","r9-cmp-index-trace","r9-cmp-set-predict","r9-cmp-heap-predict","r9-cmp-pairwise","r9-cmp-subtract","r9-cmp-gap-parsons","r9-cmp-window"],problemIds:["banner-number","bridge-clash","corral-call","caravan-zigzag"],pages:[{title:"The rules behind the comparator",blocks:[{kind:"text",text:'`std::sort` knows nothing about your data. It only calls `comp(a, b)` and reads the reply as "a must come before b". If neither must come before the other, the two are tied, and they may end up in either order.'},{kind:"text",text:"The replies have to fit together. C++ calls the required shape a strict weak ordering, and it comes down to four checks. Self: nothing comes before itself. Both ways: a before b and b before a are never both true. Chain: if a is before b and b is before c, then a is before c. Ties: if a ties with b and b ties with c, then a ties with c."},{kind:"code",run:!0,caption:"Six candidate rules, tested on every pair and triple of the nine points with x and y from 0 to 2.",code:`#include <iomanip>
#include <iostream>
#include <vector>

struct Point { int x, y; };

template <typename Before>
void check(const char* name, Before before) {
    std::vector<Point> all;
    for (int x = 0; x < 3; ++x)
        for (int y = 0; y < 3; ++y) all.push_back({x, y});
    auto tied = [&](const Point& a, const Point& b) { return !before(a, b) && !before(b, a); };

    bool self = true, both = true, chain = true, ties = true;
    for (const auto& a : all) {
        if (before(a, a)) self = false;
        for (const auto& b : all) {
            const bool same = a.x == b.x && a.y == b.y;
            if (!same && before(a, b) && before(b, a)) both = false;
            for (const auto& c : all) {
                if (before(a, b) && before(b, c) && !before(a, c)) chain = false;
                if (tied(a, b) && tied(b, c) && !tied(a, c)) ties = false;
            }
        }
    }
    std::cout << std::left << std::setw(13) << name;
    for (bool ok : {self, both, chain, ties}) std::cout << std::setw(6) << (ok ? "ok" : "FAIL");
    std::cout << '\\n';
}

int main() {
    std::cout << "rule         self  both  chain ties\\n";
    check("x, then y", [](Point a, Point b) { return a.x != b.x ? a.x < b.x : a.y < b.y; });
    check("x only", [](Point a, Point b) { return a.x < b.x; });
    check("x with <=", [](Point a, Point b) { return a.x <= b.x; });
    check("x or y", [](Point a, Point b) { return a.x < b.x || a.y < b.y; });
    check("x and y", [](Point a, Point b) { return a.x < b.x && a.y < b.y; });
    check("x + 1 < x", [](Point a, Point b) { return a.x + 1 < b.x; });
}
`},{kind:"text",text:'Only the first two rules may be given to `sort`. "x or y" says that (0, 1) and (1, 0) each come first. "x and y" looks harmless, but (0, 0) ties with (0, 2), and (0, 2) ties with (1, 1), yet (0, 0) comes before (1, 1). The last rule treats values within 1 as equal: 0 ties with 1 and 1 ties with 2, but 0 comes before 2.'},{kind:"pitfall",title:"Never write <= in a comparator",text:"A partition loop such as `while (comp(v[i], pivot)) ++i;` has no bounds check, because it counts on the pivot to stop it. With `<=`, a value equal to the pivot does not stop the scan, so on many equal values it can run off the end of the array. The behaviour is undefined: it may work on small tests and crash on the hidden ones. The same goes for `>=`."},{kind:"idiom",title:"A quick self-test",text:"Ask what the comparator returns for two identical elements. It must be `false`. This one question catches `<=`, `>=` and a final `return true`. When you test locally with GNU's library, `-D_GLIBCXX_DEBUG` makes `std::sort` check it for you."}]},{title:"Writing the order you mean",blocks:[{kind:"text",text:'Say the order as a sentence first: "most wins first, then the lighter one, then by name". Each comma is one level. Compare the first level where the two elements differ, and let the last level decide. To reverse a level, swap a and b on that level; do not negate the result.'},{kind:"code",run:!0,caption:"The same three-level order written twice, a sort of positions, and a set that uses a comparator.",code:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <tuple>
#include <vector>

struct Rider { std::string name; int wins, weight; };

bool byLevels(const Rider& a, const Rider& b) {
    if (a.wins != b.wins) return a.wins > b.wins;          // most wins first
    if (a.weight != b.weight) return a.weight < b.weight;  // then the lighter one
    return a.name < b.name;                                // then A to Z
}

bool byTie(const Rider& a, const Rider& b) {  // b.wins is on the left: that level is reversed
    return std::tie(b.wins, a.weight, a.name) < std::tie(a.wins, b.weight, b.name);
}

int main() {
    const std::vector<Rider> riders{{"Oro", 3, 61}, {"Pip", 5, 70}, {"Kes", 3, 58}, {"Ada", 5, 70}};
    for (auto comp : {byLevels, byTie}) {
        std::vector<Rider> v = riders;
        std::sort(v.begin(), v.end(), comp);
        for (const auto& r : v) std::cout << r.name << ' ';
        std::cout << '\\n';
    }

    // Sort positions, not riders, when the answer needs the original index.
    std::vector<int> order(riders.size());
    std::iota(order.begin(), order.end(), 0);
    std::sort(order.begin(), order.end(), [&](int i, int j) { return byLevels(riders[i], riders[j]); });
    for (int i : order) std::cout << i << ' ';
    std::cout << '\\n';

    // A set keeps one element of each group of ties.
    auto fewerWins = [](const Rider& a, const Rider& b) { return a.wins < b.wins; };
    std::set<Rider, decltype(fewerWins)> podium(riders.begin(), riders.end(), fewerWins);
    std::cout << podium.size() << " of " << riders.size() << " riders in the set\\n";
}
`},{kind:"text",text:"`std::tie` builds a tuple of references, and tuples compare level by level, so it cannot get the levels wrong. The if-chain is longer but easier to explain and to change. Both are fine in an interview. Corral Call needs an order like this for the animals that were not called."},{kind:"pitfall",title:"Ties are duplicates in a set or map",text:"`std::set` and `std::map` never use `==`. Two keys that tie under the comparator count as the same key, so the second one is silently dropped. Add levels until only truly equal elements tie; an id or an index is a safe last level."},{kind:"pitfall",title:"Priority queues look reversed",text:"`std::priority_queue` puts on top the element that would come last in sorted order. The default `less` therefore gives a max-heap, and a min-heap needs `greater`. A comparator that sorts a vector the way you want gives you the opposite end first in a queue."},{kind:"idiom",title:"Cheap calls",text:"A sort calls the comparator about n log2 n times. Take parameters as `const auto&` so that strings and vectors are not copied, and capture lookup tables by reference: `[&rank]`. If a key is slow to compute, compute all keys once and sort pairs of (key, index)."}]},{title:"When the order depends on the pair",blocks:[{kind:"text",text:"Sometimes no obvious key exists, but you can tell which of two neighbours should go first. Banner Number asks for the largest number made from all the plates. Numeric order fails, since 9 should go before 10. Text order fails too, since 3 should go before 30. What does work is trying both orders of the pair: a goes first if the text a + b is larger than b + a."},{kind:"code",run:!0,caption:"How often each rule finds the best banner, over every set of three different plates from 1 to 60.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

std::string join(const std::vector<int>& v) {
    std::string s;
    for (int x : v) s += std::to_string(x);
    return s;
}

// 10^digits - 1, for example 99 for a two-digit plate.
long long nines(int x) {
    long long p = 10;
    while (p <= x) p *= 10;
    return p - 1;
}

int main() {
    auto numeric = [](int a, int b) { return a > b; };
    auto text = [](int a, int b) { return std::to_string(a) > std::to_string(b); };
    auto paired = [](int a, int b) {
        const std::string s = std::to_string(a), t = std::to_string(b);
        return s + t > t + s;
    };

    int sets = 0, hits[3]{};
    for (int a = 1; a <= 60; ++a)
        for (int b = a + 1; b <= 60; ++b)
            for (int c = b + 1; c <= 60; ++c) {
                ++sets;
                std::vector<int> v{a, b, c};
                std::string best;  // all six orders have equal length, so text order is numeric order
                do best = std::max(best, join(v)); while (std::next_permutation(v.begin(), v.end()));
                std::sort(v.begin(), v.end(), numeric); hits[0] += join(v) == best;
                std::sort(v.begin(), v.end(), text);    hits[1] += join(v) == best;
                std::sort(v.begin(), v.end(), paired);  hits[2] += join(v) == best;
            }
    std::cout << "sets:     " << sets << "\\nnumeric:  " << hits[0] << "\\ntext:     " << hits[1]
              << "\\npaired:   " << hits[2] << '\\n';

    // The hidden key: a goes before b exactly when a / nines(a) > b / nines(b).
    bool same = true;
    for (int a = 1; a <= 1200; ++a)
        for (int b = 1; b <= 1200; ++b) same = same && paired(a, b) == (a * nines(b) > b * nines(a));
    std::cout << "same as the hidden key: " << (same ? "yes" : "NO") << '\\n';
}
`},{kind:"text",text:"A pairwise rule needs two arguments. First, is it a legal comparator? Here it is, because a hidden key exists. If a has p digits and b has q digits, then a + b is the number a * 10^q + b, and b + a is b * 10^p + a. Rearranged, a goes first exactly when a / (10^p - 1) is larger than b / (10^q - 1). Each plate has its own fixed number, so this is an ordinary sort by key, largest first."},{kind:"text",text:"Second, does the sorted order give the best total? Use an exchange argument. Suppose the best answer had two neighbours in the wrong order. Swapping them changes nothing before or after the pair and makes the pair itself larger, so the answer was not the best. No wrong neighbours means the whole list is sorted."},{kind:"pitfall",title:"Better for two is not always legal",text:'"Beats" can go round in a circle, as in rock, paper, scissors. A rule like that fails the chain check, and no sorted order exists. Before you trust a pairwise rule, find the key behind it, or at least test triples against a brute force.'},{kind:"interview",text:"Offer the exchange argument before you are asked: 'if two neighbours are out of order, swapping them improves the result and touches nothing else'. It takes ten seconds, and it separates a proof from a lucky guess. The same argument justifies most greedy solutions that start with a sort."}]},{title:"Sort first, then solve",blocks:[{kind:"text",text:"Many problems never ask for sorted output but become easy once the data is in order. Sorting puts equal values side by side, puts close values side by side, and lets one index move only forward. An O(n^2) search over pairs then often shrinks to O(n log n) for the sort and O(n) for one sweep."},{kind:"code",run:!0,caption:"Two sweeps after a sort. Both keep the original positions, and both are checked against brute force.",code:`#include <algorithm>
#include <climits>
#include <cstdlib>
#include <iostream>
#include <random>
#include <utility>
#include <vector>

// Smallest distance between two camps. In sorted order only neighbours can be the closest.
int closest(const std::vector<int>& camps, int& first, int& second) {
    std::vector<std::pair<int, int>> v;  // (place, original index)
    for (int i = 0; i < static_cast<int>(camps.size()); ++i) v.push_back({camps[i], i});
    std::sort(v.begin(), v.end());
    int best = INT_MAX;
    for (size_t i = 1; i < v.size(); ++i)
        if (v[i].first - v[i - 1].first < best) {
            best = v[i].first - v[i - 1].first;
            first = v[i - 1].second;
            second = v[i].second;
        }
    return best;
}

// For each question t: how many riders arrived by time t? Answers are in the order asked.
std::vector<int> arrivedBy(std::vector<int> arrivals, const std::vector<int>& asked) {
    std::vector<std::pair<int, int>> questions;  // (time, position of the answer)
    for (int i = 0; i < static_cast<int>(asked.size()); ++i) questions.push_back({asked[i], i});
    std::sort(arrivals.begin(), arrivals.end());
    std::sort(questions.begin(), questions.end());
    std::vector<int> answer(asked.size());
    size_t seen = 0;  // only moves forward
    for (const auto& [time, slot] : questions) {
        while (seen < arrivals.size() && arrivals[seen] <= time) ++seen;
        answer[slot] = static_cast<int>(seen);
    }
    return answer;
}

int main() {
    int i = 0, j = 0;
    const int gap = closest({40, 7, 22, 90, 25}, i, j);
    std::cout << "gap " << gap << " between camps " << i << " and " << j << "\\narrived:";
    for (int x : arrivedBy({5, 1, 9, 5}, {9, 0, 5, 4})) std::cout << ' ' << x;
    std::cout << '\\n';

    std::mt19937 rng(3);
    bool ok = true;
    for (int round = 0; round < 500; ++round) {
        std::vector<int> a(2 + rng() % 9), q(1 + rng() % 6);
        for (int& x : a) x = static_cast<int>(rng() % 40);
        for (int& x : q) x = static_cast<int>(rng() % 40);
        int best = INT_MAX;
        for (size_t s = 0; s < a.size(); ++s)
            for (size_t t = s + 1; t < a.size(); ++t) best = std::min(best, std::abs(a[s] - a[t]));
        ok = ok && closest(a, i, j) == best && i != j && std::abs(a[i] - a[j]) == best;
        const std::vector<int> got = arrivedBy(a, q);
        for (size_t k = 0; k < q.size(); ++k)
            ok = ok && got[k] == std::count_if(a.begin(), a.end(), [&](int x) { return x <= q[k]; });
    }
    std::cout << (ok ? "500 random rounds ok" : "BROKEN") << '\\n';
}
`},{kind:"text",text:"The second function answers the questions offline: all of them are known in advance, so they can be handled in the most convenient order and written back to their own slots. If they arrived one at a time, you would sort the arrivals once and use `upper_bound` for each question."},{kind:"text",text:"This region uses the move several times. Bridge Clash sorts crossings by start time, so the first clash is between neighbours. Caravan Zigzag sorts, cuts the list in half and deals from both halves. Later, two pointers, interval sweeps and most greedy methods start the same way."},{kind:"idiom",title:"Which key?",text:"Ask what the sweep must already know when it reaches an element. To find overlaps, sort by start. To pick as many non-overlapping intervals as possible, sort by end. For duplicates, sort by the value itself: after `std::sort`, `v.erase(std::unique(v.begin(), v.end()), v.end())` keeps one of each."},{kind:"pitfall",title:"What a sort destroys",text:"Sorting loses the original positions and every contiguous run. If the answer needs indices, sort pairs or positions. If the question is about a subarray, a substring or 'the next element to the right', do not sort: the arrival order is part of the problem. It also changes the caller's array, so say so or sort a copy."},{kind:"interview",text:"Price the sort aloud: 'O(n log n) to sort, then one O(n) pass, so O(n log n) in total'. Then say whether you need it. If only equality matters, as in finding a duplicate, a hash set does it in O(n) expected time and O(n) space. Sorting wins when order matters or when extra memory is tight."}]}]}],s=[{id:"s3-vectors",region:"R0",section:"S3",title:"Vectors and grids",summary:"Building vectors and 2D grids, what push_back, reserve, resize, insert and erase really cost, and looping without copies.",cardIds:["s3-ctor-forms","s3-reserve-resize","s3-oob-index","s3-size-unsigned","s3-2d-init","s3-erase-cost","s3-auto-ref","s3-const-auto-error"],problemIds:["grid-turn","run-squash"],pages:[{title:"Building vectors",blocks:[{kind:"text",text:"`std::vector<T>` is a growable array that owns its elements in one contiguous block. It is the default container for almost every interview problem: indexing is O(1), `push_back` is amortised O(1), and the memory layout is cache friendly. A fixed-size `std::array<int, 5>` has the same indexing but its length is part of the type and it never grows."},{kind:"code",run:!0,caption:"Parentheses give a count, braces give the elements.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a(3, 7);     // three elements, each 7
    std::vector<int> b{3, 7};     // two elements: 3 and 7
    std::vector<int> c(4);        // four zeros
    std::cout << a.size() << ' ' << b.size() << ' ' << c.size() << '\\n';
}
`},{kind:"pitfall",title:"(n) is not {n}",text:'`vector<int> v(5)` is five zeros; `vector<int> v{5}` is one element whose value is 5. Use parentheses for "n copies of x" and braces only for a literal list.'},{kind:"text",text:"A grid is a vector of vectors. Build it with the row template as the second constructor argument, so every row is a separate vector of the right length. Indexing is `g[row][col]`, and the shape is `g.size()` by `g[0].size()` (check for an empty grid before touching `g[0]`)."},{kind:"code",run:!0,caption:"An n by m grid of zeros, then a row-major fill.",code:`#include <iostream>
#include <vector>

int main() {
    int n = 2, m = 3;
    std::vector<std::vector<int>> g(n, std::vector<int>(m, 0));
    for (int r = 0; r < n; ++r)
        for (int c = 0; c < m; ++c)
            g[r][c] = r * m + c;
    std::cout << g[1][2] << ' ' << g.size() << 'x' << g[0].size() << '\\n';
}
`},{kind:"idiom",title:"Size first, then fill",text:"If you know the final length, either size the vector up front and assign by index, or call `reserve(n)` and then `push_back`. Both avoid repeated reallocation."},{kind:"interview",text:'Say the shape before you write the loops: "the grid is n rows by m columns, so the result of a transpose is m by n". Non-square inputs are where silent shape mix-ups hide.'}]},{title:"Costs and safe loops",blocks:[{kind:"text",text:"`reserve(n)` only sets aside capacity: the size stays 0 and indexing past the size is still undefined. `resize(n)` changes the size, creating value-initialised elements (zeros for `int`). `push_back` appends at the end, and when the capacity is full the vector moves everything to a bigger block, which is why the cost is O(1) amortised, not worst case."},{kind:"code",run:!0,caption:"size() counts elements, not reserved room.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> v;
    v.reserve(100);
    std::cout << v.size() << ' ';
    v.resize(4);
    v.push_back(9);
    std::cout << v.size() << ' ' << v[3] << ' ' << v.back() << '\\n';
}
`},{kind:"text",text:"Anything that is not at the back is expensive. `insert` and `erase` in the middle or at the front shift every later element, so each call is O(n). Deleting many elements one at a time in a loop is therefore O(n^2); the standard fix is the erase-remove idiom (`v.erase(std::remove(...), v.end())`), which compacts the survivors in one O(n) pass."},{kind:"pitfall",title:"size() is unsigned",text:"`v.size()` returns an unsigned type. On an empty vector `v.size() - 1` wraps to a huge number, so `i < v.size() - 1` loops far out of bounds. Write `i + 1 < v.size()` instead."},{kind:"code",run:!0,caption:"auto& edits the element; auto edits a copy; const auto& reads without copying.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3};
    for (auto x : v) x *= 10;        // changes a copy
    for (auto& x : v) x += 1;        // changes the element
    for (const auto& x : v) std::cout << x << ' ';
    std::cout << '\\n';
}
`},{kind:"idiom",title:"Range-for defaults",text:"Use `const auto&` to read, `auto&` to modify, and plain `auto` only for cheap values like `int`. With strings or vectors as elements, a plain `auto` silently copies every element."},{kind:"interview",text:'Mention the cost of a mutation as you choose it: "erasing from the front is O(n) each, so I will compact in one pass". Naming the complexity before the interviewer asks is a Problem Solving signal.'}]}]},{id:"s3-strings",region:"R0",section:"S3",title:"Strings, characters and costs",summary:"Indexing, substr and its copying cost, find and npos, character arithmetic, and numbers to and from text.",cardIds:["s3-substr-args","s3-find-npos","s3-char-arith","s3-to-string-stoi","s3-substr-tle"],problemIds:["letter-tally","overlap-count"],pages:[{title:"Indexing, substr and find",blocks:[{kind:"text",text:"`std::string` behaves like a `vector<char>` with text helpers: `s[i]` is O(1), `s.size()` is the length, and `s += x` appends. `s.substr(pos, len)` returns a new string holding a copy of up to `len` characters starting at `pos`; leave `len` out to take everything from `pos`. The copy costs time proportional to its length."},{kind:"code",run:!0,caption:"substr copies; its second argument is a length, not an end index.",code:`#include <iostream>
#include <string>

int main() {
    std::string s = "algorithm";
    std::cout << s.substr(0, 4) << ' ' << s.substr(4) << ' ' << s.substr(3, 2) << '\\n';
}
`},{kind:"text",text:"`s.find(x)` returns the index of the first occurrence of a character or substring, or the special value `std::string::npos` when it is absent. `npos` is the largest `size_t`, so never compare the result with `-1` through an `int`. `find(x, from)` starts the search at `from`, which is how you walk through every occurrence."},{kind:"code",run:!0,caption:"Find every occurrence by restarting just after the last hit.",code:`#include <iostream>
#include <string>

int main() {
    std::string s = "banana";
    std::size_t at = s.find("an");
    while (at != std::string::npos) {
        std::cout << at << ' ';
        at = s.find("an", at + 1);
    }
    std::cout << '\\n';
}
`},{kind:"pitfall",title:"substr in a loop",text:"Calling `s.substr(i)` on every iteration copies the rest of the string each time: O(n^2) for the whole loop. Compare in place with `s.compare(i, len, other)`, or keep indices instead of building new strings."},{kind:"interview",text:'Expect to be asked about the cost of string operations. "Concatenating in a loop with `+=` is fine; building a new substring per position is quadratic" is the answer they want to hear.'}]},{title:"Characters and numbers",blocks:[{kind:"text",text:"A `char` is a small integer, so arithmetic works on it. `c - 'a'` maps `'a'..'z'` to `0..25`, which is the standard way to index a 26-slot counting array. Adding to a letter and casting back (`char('a' + 2)`) goes the other way. Add a plain `'a' + 1` and you get the `int` 98, not a char."},{kind:"code",run:!0,caption:"Counting letters with an array indexed by c - 'a'.",code:`#include <iostream>
#include <string>
#include <vector>

int main() {
    std::string s = "level";
    std::vector<int> count(26, 0);
    for (char c : s) ++count[c - 'a'];
    std::cout << count['l' - 'a'] << count['e' - 'a'] << count['v' - 'a'] << '\\n';
}
`},{kind:"text",text:"From `<cctype>`: `isdigit`, `isalpha` and `tolower` take and return `int`. Pass them an `unsigned char` (or a char you know is ASCII), because a negative value is undefined behaviour. For numbers use `std::to_string(n)` to produce text, and `std::stoi` or `std::stoll` to parse it; they throw on bad input, so only call them on text you have already validated."},{kind:"code",run:!0,caption:"Numbers to text and back.",code:`#include <iostream>
#include <string>

int main() {
    std::string t = std::to_string(12) + std::to_string(30);
    long long n = std::stoll(t) + 1;
    std::cout << t << ' ' << n << '\\n';
}
`},{kind:"idiom",title:"Counting table",text:"For lowercase-only input, `vector<int> count(26)` beats a map: O(1) per character and no hashing. If the alphabet is unknown, use 256 slots indexed by `unsigned char`."},{kind:"interview",text:'Ask about the alphabet before choosing: "lowercase letters only, or any ASCII?". It changes the table size and shows you do not assume.'}]}]},{id:"s3-splitting",region:"R0",section:"S3",title:"Splitting text",summary:"Cut a line into fields with find and substr, or with getline over a stringstream, and know what happens at the edges.",cardIds:["s3-split-parsons","s3-letter-count-cloze"],problemIds:["field-split"],pages:[{title:"Fields from a line",blocks:[{kind:"text",text:"Splitting on a delimiter is a staple of parsing questions. The manual way keeps two indices: where the current field starts and where the next delimiter is. Cut a field out with `substr(start, end - start)`, then move `start` just past the delimiter."},{kind:"code",run:!0,caption:"Manual split on commas; empty fields stay in.",code:`#include <iostream>
#include <string>
#include <vector>

int main() {
    std::string line = "ab,,c";
    std::vector<std::string> out;
    std::size_t start = 0;
    while (true) {
        std::size_t at = line.find(',', start);
        if (at == std::string::npos) { out.push_back(line.substr(start)); break; }
        out.push_back(line.substr(start, at - start));
        start = at + 1;
    }
    std::cout << out.size() << ' ' << '[' << out[1] << ']' << '\\n';
}
`},{kind:"text",text:"The shorter way is a `std::stringstream` with `getline(ss, part, ',')`, which reads up to each delimiter. It is neat, but it has one edge difference: it drops a final empty field, so \"a,b,\" gives two fields, not three. Decide which behaviour the problem wants before you pick the tool."},{kind:"code",run:!0,caption:"getline splitting, and the dropped trailing field.",code:`#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::stringstream ss("a,b,");
    std::string part;
    int fields = 0;
    while (std::getline(ss, part, ',')) ++fields;
    std::cout << fields << '\\n';
}
`},{kind:"pitfall",title:"Edge fields",text:"Always test the input that is empty, the input with no delimiter, a leading delimiter, doubled delimiters and a trailing delimiter. Each one exposes a different off-by-one in a hand-written split."},{kind:"interview",text:'State your edge-case policy first: "I keep empty fields, so \\"a,,b\\" has three". Then run the doubled and trailing cases through your loop out loud.'}]}]}],t=[{id:"s4-structs",region:"R0",section:"S4",title:"Structs, constructors and ordering",summary:"A struct bundles fields; a constructor with an initialiser list sets them up; operator< teaches sort how to order your type.",cardIds:["s4-struct-class-access","s4-init-order","s4-this-shadow","s4-no-default-ctor","s4-operator-less"],problemIds:["rank-roster","step-counter"],pages:[{title:"Fields and constructors",blocks:[{kind:"text",text:"A `struct` groups related fields into one type. It is the same as a `class` except for the default access: members of a `struct` are public unless you say otherwise, members of a `class` are private. Interview code uses `struct` for plain data (nodes, points, records) and `class` when there is an invariant to protect."},{kind:"text",text:"A constructor runs when an object is created. The member initialiser list (`: a(x), b(y)`) builds each member directly, which is the right place to set them: the body of the constructor runs after every member already exists. Members are initialised in the order they are *declared* in the struct, not the order you write them in the list."},{kind:"code",run:!0,caption:"Initialiser list, then the body.",code:`#include <iostream>

struct Meter {
    int n;
    explicit Meter(int n) : n(n) {   // member n(parameter n)
        n += 5;                      // changes only the parameter
    }
};

int main() {
    Meter m(1);
    std::cout << m.n << '\\n';
}
`},{kind:"pitfall",title:"The shadowed member",text:"When a parameter has the same name as a member, the bare name means the parameter. `n = n;` in the body assigns the parameter to itself and leaves the member uninitialised. Use the initialiser list, or write `this->n = n;`."},{kind:"idiom",title:"Initialise in the list",text:"`Point(int x, int y) : x(x), y(y) {}` is the standard shape. Declare members in the order you want them initialised and keep the list in that same order, so no one has to guess."},{kind:"interview",text:"Writing a constructor with an initialiser list on the first try signals that you have written real C++ and not only C. Say why you mark single-argument constructors `explicit`: it stops silent conversions like `Meter m = 5;`."}]},{title:"Ordering your own type",blocks:[{kind:"text",text:"`std::sort` orders elements with `operator<`. For your own struct you teach it by defining `bool operator<(const T& other) const`: return true when `*this` must come before `other`. The trailing `const` matters, because the sort compares through const references."},{kind:"code",run:!0,caption:"Sort records by weight, then print their names.",code:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Item {
    int w;
    std::string name;
    bool operator<(const Item& o) const { return w < o.w; }
};

int main() {
    std::vector<Item> v{{3, "c"}, {1, "a"}, {2, "b"}};
    std::sort(v.begin(), v.end());
    for (const auto& it : v) std::cout << it.name;
    std::cout << '\\n';
}
`},{kind:"text",text:'A struct without a user constructor can be built with braces, as above (`{3, "c"}`). The moment you write any constructor, the compiler stops generating the default one: `P p;` no longer compiles unless you also provide a no-argument constructor or default arguments.'},{kind:"pitfall",title:"Ties and strictness",text:"`operator<` must be a strict ordering: `a < a` is false. Writing `<=` can crash `std::sort` on equal elements. For a tie-break, compare the next field only when the first is equal, for example with `std::tie(a, b) < std::tie(o.a, o.b)`."},{kind:"idiom",title:"A comparator when you cannot edit the type",text:"`sort(v.begin(), v.end(), [](const Item& a, const Item& b) { return a.w > b.w; });` orders descending without touching the struct."},{kind:"interview",text:'Name the ordering out loud: "smaller weight first, ties by name". A vague comparator is where most sort bugs and most follow-up questions come from.'}]}]},{id:"s4-lists",region:"R0",section:"S4",title:"Linked lists as LeetCode gives them",summary:"ListNode, nullptr, walking with a pointer, the dummy head, and why interview code uses new and does not free.",cardIds:["s4-nullptr","s4-list-walk","s4-dummy-head","s4-new-pointer","s4-append-parsons"],problemIds:["drop-negatives","middle-link","forge-chain"],pages:[{title:"ListNode and pointers",blocks:[{kind:"text",text:"LeetCode hands you a singly linked list as a pointer to the first `ListNode`. Each node holds a value and a pointer to the next node; the last node's `next` is `nullptr`, and an empty list is a null head. Use `nullptr`, not `0` or `NULL`: it has its own pointer type, so overload resolution and templates cannot mistake it for an integer."},{kind:"code",run:!0,caption:"Nodes on the stack, linked by address, walked with a pointer.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

int main() {
    ListNode a(1), b(2), c(3);
    a.next = &b;
    b.next = &c;
    int acc = 0;
    for (ListNode* p = &a; p != nullptr; p = p->next)
        acc = acc * 10 + p->val;
    std::cout << acc << '\\n';
}
`},{kind:"text",text:"A pointer uses `->` to reach a member (`p->val`); an object or reference uses `.`. `p->val` is shorthand for `(*p).val`. Dereferencing a null pointer is undefined behaviour and usually a crash, so every walk checks for `nullptr` first."},{kind:"pitfall",title:"Dot versus arrow",text:"`p.val` on a pointer does not compile: the compiler tells you the member was requested on a pointer type. Use `p->val`. The mirror mistake, `obj->val` on an object, is rejected too."},{kind:"interview",text:'Before you write any list loop, state the empty and single-node cases out loud. "head is null" and "head->next is null" are the two inputs that break most first attempts.'}]},{title:"Building, the dummy head, and new",blocks:[{kind:"text",text:"Nodes you return from a function must outlive it, so you create them on the heap with `new ListNode(x)`, which returns a `ListNode*`. Interview solutions conventionally do not `delete` them: the judge ends the process right after, and freeing correctly is rarely the point of the question. Mention it once if asked, and prefer `unique_ptr` in real code."},{kind:"code",run:!0,caption:"Append to the tail with a tail pointer: O(1) per node.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

int main() {
    ListNode* head = nullptr;
    ListNode* tail = nullptr;
    for (int x = 1; x <= 3; ++x) {
        ListNode* node = new ListNode(x);
        if (tail == nullptr) head = tail = node;
        else { tail->next = node; tail = node; }
    }
    for (ListNode* p = head; p; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`},{kind:"text",text:"The `if (tail == nullptr)` special case exists only because the list can start empty. A dummy head removes it: create a throwaway node `ListNode dummy(0); ListNode* tail = &dummy;`, always append with `tail->next = ...`, and return `dummy.next`. The same trick makes deleting the head node just another delete."},{kind:"code",run:!0,caption:"Same list, no special case.",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

int main() {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (int x = 1; x <= 3; ++x) {
        tail->next = new ListNode(x);
        tail = tail->next;
    }
    for (ListNode* p = dummy.next; p; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`},{kind:"idiom",title:"Dummy head by default",text:"Whenever the answer list might lose or gain its first node, start with a dummy head and return `dummy.next`."}]}]},{id:"s4-trees-solution",region:"R0",section:"S4",title:"TreeNode and class Solution",summary:"TreeNode with two child pointers, the null base case, and the class Solution wrapper with its public section.",cardIds:["s4-tree-height","s4-arrow-dot","s4-tree-null-base","s4-leaf-cloze","s4-solution-private"],problemIds:["tree-height","leaf-sum"],pages:[{title:"TreeNode and the null base case",blocks:[{kind:"text",text:"A binary tree node is a value plus two child pointers; a missing child is `nullptr`, and an empty tree is a null root. Almost every tree function is recursive with the same skeleton: handle the null pointer first, then combine the answers of the left and right subtrees."},{kind:"code",run:!0,caption:"Height of a three-node tree: null is height 0.",code:`#include <algorithm>
#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int height(const TreeNode* root) {
    if (root == nullptr) return 0;
    return 1 + std::max(height(root->left), height(root->right));
}

int main() {
    TreeNode root(1), l(2), r(3);
    root.left = &l;
    root.right = &r;
    std::cout << height(&root) << '\\n';
}
`},{kind:"pitfall",title:"Forgetting the null check",text:"Without `if (root == nullptr) return ...;` the recursion walks off a leaf into `root->left` on a null pointer: undefined behaviour, in practice a crash. Write the null case first, every time."},{kind:"idiom",title:"Leaf test",text:"A leaf has no children: `!root->left && !root->right`. Test it after the null check, and take care to say what an empty tree returns."},{kind:"interview",text:'State the recursion\'s contract in one sentence before coding: "height(node) returns the number of nodes on the longest downward path, 0 for null". Then the code writes itself, and the complexity is O(n) time and O(h) stack.'}]},{title:"class Solution",blocks:[{kind:"text",text:"LeetCode wraps your code in `class Solution { public: ... };` and calls a method on it. Remember the `public:` label, because members of a `class` are private by default, and the judge cannot call a private method. Helper functions can sit below it, either as extra methods or as private members."},{kind:"code",run:!0,caption:"A helper method inside Solution, called with a small tree.",code:`#include <iostream>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
public:
    int countLeaves(TreeNode* root) {
        if (root == nullptr) return 0;
        if (!root->left && !root->right) return 1;
        return countLeaves(root->left) + countLeaves(root->right);
    }
};

int main() {
    TreeNode a(1), b(2), c(3), d(4);
    a.left = &b; a.right = &c; b.left = &d;
    Solution s;
    std::cout << s.countLeaves(&a) << '\\n';
}
`},{kind:"text",text:"The method does not use any member data here, so it could be `static`, but leaving it as a normal method matches the signature the judge expects. Keep per-call state in parameters or local variables: the same `Solution` object may be reused across tests, so a leftover member field from the last test would leak into the next."},{kind:"pitfall",title:"State that survives",text:"A member like `int best;` that you update during one call is still holding its old value on the next call. Reset it at the start of the method, or pass state down as an argument."},{kind:"interview",text:"Mention the signature you were given and keep it unchanged. Adding a helper is fine; changing the public method breaks the harness."}]}]}],u=[{id:"s1-first-program",region:"R0",section:"S1",title:"Your first program",summary:"main, includes, and the input/output habits that keep a solution fast.",cardIds:["s1-missing-include","s1-endl-vs-newline","s1-sync-stdio","s1-fast-io-cloze"],problemIds:["ledger-digits"],pages:[{title:"main and includes",blocks:[{kind:"text",text:"A C++ program starts at `main`. Everything else you use, from `cout` to `vector`, is declared in a header that you pull in with `#include`."},{kind:"code",run:!0,caption:"The smallest useful program.",code:`#include <iostream>

int main() {
    std::cout << "hello, mainville" << '\\n';
    return 0;
}
`},{kind:"text",text:"`main` returns an `int` status; falling off the end of `main` returns 0 for you, so most programs omit `return 0`."},{kind:"idiom",title:"Name your headers",text:"Include the header for every library name you use (`<vector>`, `<string>`, `<algorithm>`). A name that compiles on your machine only because another header happened to include it will fail somewhere else."},{kind:"text",text:"`using namespace std;` lets you write `cout` instead of `std::cout`. That is fine inside a single `.cpp` file and common in interview code, but never put it in a header: every file that includes the header inherits it, and names start to collide."},{kind:"interview",text:"Interviewers do not mind `using namespace std;` in a coding round. They do notice a missing `#include <algorithm>` or a guessed signature, so state the headers you need out loud."}]},{title:"Fast input and output",blocks:[{kind:"text",text:"`cin >> x` reads one whitespace-separated token into `x`; `cout << x` writes it. Both chain: `cin >> a >> b;`."},{kind:"pitfall",title:"endl is a flush",text:"`std::endl` writes a newline and then flushes the buffer. Do that 200,000 times and the program spends its time flushing. Write `'\\n'` and let the buffer fill."},{kind:"code",caption:"The usual preamble for stdin/stdout problems (online assessments, contest-style tasks).",code:`#include <iostream>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        int x;
        std::cin >> x;
        std::cout << x * 2 << '\\n';
    }
}
`},{kind:"text",text:"`sync_with_stdio(false)` stops the C++ streams from staying in lock-step with C's `stdin`/`stdout`, and `cin.tie(nullptr)` stops `cin` flushing `cout` before every read. After the first call, never mix `cin` with `scanf` or `cout` with `printf`."},{kind:"idiom",title:"Two lines, then forget them",text:"Paste the two-line preamble at the top of `main` for any stdin-heavy task. Function-style problems (you write `Solution::solve`) do no I/O of their own, so you will not need it there."}]}]},{id:"s1-types",region:"R0",section:"S1",title:"Types, ranges and overflow",summary:"Which integer type to reach for, and the three ways a sum silently goes wrong.",cardIds:["s1-wide-types","s1-unsigned-wrap","s1-literal-1e9","s1-big-sum-order","s1-widen-cloze"],problemIds:["cargo-total","safe-midpoint"],pages:[{title:"The types you use",blocks:[{kind:"text",text:"The standard only promises minimum sizes. In practice: `char` is 1 byte, `int` is 32 bits (about ±2.1 billion), `long long` is 64 bits (about ±9.2 quintillion) and `double` is a 64-bit float. Ask the compiler instead of guessing:"},{kind:"code",run:!0,caption:"sizeof reports bytes on this target.",code:`#include <iostream>

int main() {
    std::cout << "char " << sizeof(char) << '\\n';
    std::cout << "int " << sizeof(int) << '\\n';
    std::cout << "long long " << sizeof(long long) << '\\n';
    std::cout << "double " << sizeof(double) << '\\n';
}
`},{kind:"idiom",title:"Default to int, widen on purpose",text:"Use `int` for counts and indices that stay small. The moment a value can be a sum or product of many inputs (money, distances, products of two ints), use `long long`. `long` is 32 bits on some platforms and 64 on others, so avoid it."},{kind:"interview",text:'Saying "the sum can reach n times the maximum element, about 10^5 * 10^9, so I\'ll use long long" is exactly the verification signal interviewers listen for.'}]},{title:"Overflow and literals",blocks:[{kind:"text",text:"Signed overflow is undefined behaviour: the compiler may assume it never happens, so the result is not guaranteed to wrap. Unsigned overflow is defined and wraps modulo 2^N. Both are bugs when you did not mean them."},{kind:"code",run:!0,caption:"Widen one operand before multiplying.",code:`#include <iostream>

int main() {
    int n = 100000;
    long long wide = 1LL * n * n;   // 64-bit from the start
    std::cout << wide << '\\n';
}
`},{kind:"pitfall",title:"Too late to widen",text:"`long long x = n * n;` multiplies in `int` first and overflows, then widens the garbage. The literal suffix `LL` or a cast on one operand must come before the operation."},{kind:"pitfall",title:"accumulate's init decides the type",text:"`std::accumulate(v.begin(), v.end(), 0)` sums in `int` because `0` is an int, even if `v` holds `long long`. Pass `0LL`."},{kind:"text",text:"Literals: `5` is `int`, `5LL` is `long long`, `5.0` is `double`, and `1e9` is a `double` (convertible to `long long` exactly, but not an integer literal). To write a billion as an integer, use `1'000'000'000` or `1000000000`."}]},{title:"size_t and unsigned traps",blocks:[{kind:"text",text:"Container sizes (`v.size()`) are `size_t`, an unsigned type. Mixing it with signed values is the classic source of off-by-everything bugs."},{kind:"pitfall",title:"Empty-vector wraparound",text:"For an empty vector, `v.size() - 1` is not -1; it wraps to the largest unsigned value. `for (size_t i = v.size() - 1; i >= 0; --i)` never ends, because an unsigned `i >= 0` is always true."},{kind:"code",caption:"Count down safely: convert once, up front.",code:`for (int i = static_cast<int>(v.size()) - 1; i >= 0; --i) {
    // use v[i]
}
`},{kind:"idiom",title:"Cast size once",text:"`const int n = static_cast<int>(v.size());` at the top of a function turns every later comparison and subtraction back into ordinary signed arithmetic."}]}]},{id:"s1-arithmetic",region:"R0",section:"S1",title:"Division, modulo and conversions",summary:"How / and % treat negatives, where conversions happen, and what auto really gives you.",cardIds:["s1-negative-mod","s1-int-division-double","s1-halving-steps","s1-auto-sizeof","s1-narrowing-error","s1-auto-noinit-error"],problemIds:["wrap-dial","vowel-census"],pages:[{title:"Integer division and modulo",blocks:[{kind:"text",text:"Between two integers, `/` discards the fraction by truncating toward zero, and `%` gives the remainder that makes `(a / b) * b + a % b == a` true. For negatives, the remainder takes the sign of the dividend."},{kind:"code",run:!0,caption:"Truncation toward zero, remainder follows the dividend.",code:`#include <iostream>

int main() {
    std::cout << 7 / 2 << ' ' << 7 % 2 << '\\n';
    std::cout << -7 / 2 << ' ' << -7 % 2 << '\\n';
    std::cout << 7 / -2 << ' ' << 7 % -2 << '\\n';
}
`},{kind:"idiom",title:"Floor modulo for rings",text:"To wrap an index into [0, m) even when it can be negative, write `((x % m) + m) % m`. It appears in circular buffers, clock arithmetic and hashing."},{kind:"interview",text:'Mention the negative case before you are asked. "I\'ll use floor modulo because the offset can be negative" is a one-line verification that separates careful candidates.'}]},{title:"Conversions, narrowing and auto",blocks:[{kind:"text",text:"A conversion happens where the types meet, not where the result is stored. `double d = 7 / 2;` divides two ints first (3) and then converts. Make one operand floating-point before the division."},{kind:"code",run:!0,caption:"Where the conversion happens decides the answer.",code:`#include <iostream>

int main() {
    double a = 7 / 2;
    double b = 7 / 2.0;
    double c = static_cast<double>(7) / 2;
    std::cout << a << ' ' << b << ' ' << c << '\\n';
}
`},{kind:"text",text:"Brace initialisation (`int x{3.5};`) refuses conversions that could lose information. That is a feature: it turns a silent truncation into a compile error."},{kind:"text",text:"`auto` deduces the type from the initialiser: `auto n = 5;` is an `int` and `auto n = 5LL;` is a `long long`. It never widens for you, so choose the literal on purpose. Use it where the type is obvious or long (iterators, lambdas), and spell the type out when it documents intent, like `long long total = 0;`."},{kind:"pitfall",title:"auto and accumulators",text:"`auto total = 0;` is an `int`. If you will add large values to it, write `long long total = 0;`."}]}]},{id:"s2-branches-loops",region:"R0",section:"S2",title:"Branches and loops",summary:"if/else chains, switch and its fallthrough trap, and steering loops with break and continue.",cardIds:["s2-switch-fallthrough","s2-dangling-else","s2-continue-trace","s2-break-nested","s2-switch-types","s2-switch-init-error"],problemIds:["toll-booth","charge-meter"],pages:[{title:"if, else and switch",blocks:[{kind:"text",text:"An `if / else if / else` chain tests its conditions top to bottom and runs only the first branch that matches. Order matters: put the narrowest or cheapest-to-rule-out condition first, and make every range boundary explicit (`<` or `<=`) so no value falls between two branches."},{kind:"code",run:!0,caption:"The first matching branch wins; the rest are skipped.",code:`#include <iostream>

const char* grade(int score) {
    if (score >= 90) return "A";
    else if (score >= 75) return "B";
    else if (score >= 50) return "C";
    return "F";
}

int main() {
    std::cout << grade(95) << grade(75) << grade(74) << grade(10) << '\\n';
}
`},{kind:"pitfall",title:"Dangling else",text:"An `else` pairs with the nearest unmatched `if`, regardless of indentation. Always use braces on branches that contain another `if`."},{kind:"text",text:"`switch` selects among integer constants. The controlling value must be an integer or enum type, and each `case` label a compile-time constant. Execution starts at the matching label and runs straight on to the end of the block unless something stops it."},{kind:"code",run:!0,caption:"Missing breaks fall through into the next case.",code:`#include <iostream>

int main() {
    int day = 6;
    switch (day) {
        case 6:
        case 7:
            std::cout << "weekend\\n";   // two labels, one body: deliberate
            break;
        case 1:
            std::cout << "monday\\n";
            break;
        default:
            std::cout << "weekday\\n";
    }
}
`},{kind:"idiom",title:"Break every case",text:"Stack empty case labels to share a body, and end every non-empty case with `break` or `return`. If a fallthrough is really intended, write `[[fallthrough]];` so the next reader knows."},{kind:"interview",text:'For a rule table with ranges (tax brackets, tolls, grades), say the boundaries out loud: "inclusive at the top, exclusive at the bottom". Off-by-one on a range edge is the most common bug in this kind of question.'}]},{title:"Loops, break and continue",blocks:[{kind:"text",text:"Use `for` when you know the counting range, `while` when you loop until a condition changes, and a range-for (`for (const auto& x : v)`) when you only need each element. Declare the loop variable in the `for` header so it cannot leak into later code."},{kind:"code",run:!0,caption:"continue skips one iteration; break leaves the loop.",code:`#include <iostream>

int main() {
    for (int i = 1; i <= 8; ++i) {
        if (i % 2 == 0) continue;     // skip even numbers
        if (i > 6) break;             // stop for good
        std::cout << i << ' ';
    }
    std::cout << '\\n';
}
`},{kind:"pitfall",title:"break leaves one loop",text:"`break` exits only the innermost loop or switch. To escape two loops at once, put them in a function and `return`, or test a flag in the outer loop's condition."},{kind:"text",text:'A useful habit before writing any loop: state the invariant and the exit condition in one sentence ("i is the next index to read; stop when i == n"). It makes both the boundaries and the loop\'s termination easy to check.'},{kind:"interview",text:"When you finish a loop, walk the smallest input through it (empty, one element) and say what it does. Interviewers score that dry run under Verification."}]}]},{id:"s2-functions",region:"R0",section:"S2",title:"Functions and how arguments travel",summary:"Pass by value, reference and const reference, and why the wrong choice times out.",cardIds:["s2-by-value-tle","s2-ref-vs-value","s2-const-ref-error","s2-overload-pick","s2-default-arg-cloze"],problemIds:["shelf-rank"],pages:[{title:"Value, reference, const reference",blocks:[{kind:"text",text:"A parameter declared `int x` is a copy: changing it never affects the caller. A parameter declared `int& x` is another name for the caller's variable. A parameter declared `const T& x` is a read-only name, with no copy."},{kind:"code",run:!0,caption:"Only the reference parameter changes the caller's variable.",code:`#include <iostream>

void addCopy(int x) { x += 10; }
void addRef(int& x) { x += 10; }

int main() {
    int n = 1;
    addCopy(n);
    std::cout << n << ' ';
    addRef(n);
    std::cout << n << '\\n';
}
`},{kind:"idiom",title:"The default rule",text:"Small things (ints, doubles, chars, pointers) by value. Large read-only things (`vector`, `string`, `map`) by `const T&`. Things the function must update by `T&`."},{kind:"pitfall",title:"Copying a vector per call",text:"`bool has(vector<int> v, int x)` copies every element on every call. Called inside a loop over n items, an O(n) lookup becomes O(n^2) work just from copying, and a solution that was correct on paper times out. Write `const vector<int>& v`."},{kind:"interview",text:"Declaring parameters `const&` signals that you know what a copy costs. Interviewers notice the unprompted `const vector<int>&` in a LeetCode signature, and they notice its absence."}]},{title:"Return types, overloads and defaults",blocks:[{kind:"text",text:"Return by value for results (the compiler moves or elides the copy for you). Return `bool` for yes/no, `int` or `long long` for counts and totals, and `void` only when the function exists for its side effect. Never return a reference or pointer to a local variable: it is destroyed when the function returns."},{kind:"text",text:"Overloading lets several functions share a name when their parameter types differ. The compiler picks the best match: exact type first, then a promotion (`char` to `int`, `float` to `double`), then a conversion. If two candidates tie, the call is ambiguous and does not compile."},{kind:"code",run:!0,caption:"Exact match beats promotion.",code:`#include <iostream>

void show(int) { std::cout << "int "; }
void show(double) { std::cout << "double "; }

int main() {
    show(1);
    show(1.0);
    show('x');     // char promotes to int
    std::cout << '\\n';
}
`},{kind:"text",text:"A default argument (`int scale(int x, int factor = 10)`) is filled in when the caller omits it. Defaults must be the rightmost parameters and are written only in the declaration the caller sees."},{kind:"idiom",title:"Prefer a clear name",text:"Overloads are handy for the same operation on different types. If two functions do different things, give them different names; `scoreByLength` and `scoreByVowels` read better than two `score` overloads."}]}]},{id:"s2-recursion-static",region:"R0",section:"S2",title:"Recursion, the call stack and static",summary:"Base case plus smaller subproblem, how deep is too deep, and state that outlives a call.",cardIds:["s2-recursion-trace","s2-missing-base-case","s2-static-local","s2-digit-sum-parsons"],problemIds:["echo-chamber","pocket-calendar"],pages:[{title:"Recursion and the call stack",blocks:[{kind:"text",text:"A recursive function solves a problem by calling itself on a smaller version of it. Every recursive function needs two things: a **base case** that returns without recursing, and a **recursive step** that moves strictly toward the base case."},{kind:"code",run:!0,caption:"Halving the exponent: depth is about log2(n), not n.",code:`#include <iostream>

long long power(long long base, int exp) {
    if (exp == 0) return 1;                       // base case
    long long half = power(base, exp / 2);        // smaller problem
    return exp % 2 == 0 ? half * half : half * half * base;
}

int main() {
    std::cout << power(3, 13) << '\\n';
}
`},{kind:"text",text:"Each active call occupies a **stack frame** (parameters, locals, return address) on the call stack, which is a small fixed region of memory, often one to a few megabytes. Depth about 10^4 is usually safe; depth 10^6 usually is not."},{kind:"pitfall",title:"Stack overflow",text:"A missing base case, or a recursion that is linear in a large input (one call per element of a 10^6-long list), exhausts the stack and the process crashes. Estimate depth first; switch to a loop or an explicit stack if it can be large."},{kind:"interview",text:'State the recurrence\'s base case and depth before coding it. "Depth is log n, so the stack is fine" or "depth is n up to 10^5, so I\'ll convert this to a loop" are the sentences that earn Problem Solving credit.'}]},{title:"static: state that outlives a call",blocks:[{kind:"text",text:"Inside a function, `static` gives a local variable one shared copy that is initialised the first time control reaches it and keeps its value between calls."},{kind:"code",run:!0,caption:"A static local remembers; a plain local starts over.",code:`#include <iostream>

int countStatic() { static int n = 0; return ++n; }
int countPlain()  { int n = 0;        return ++n; }

int main() {
    std::cout << countStatic() << countStatic() << countStatic() << ' ';
    std::cout << countPlain() << countPlain() << countPlain() << '\\n';
}
`},{kind:"text",text:"On a class member, `static` means the member belongs to the class, not to any object. A `static` member function can be called without an object and cannot touch non-static members. A `static const` table is a good way to hold fixed data (days per month) that is built once."},{kind:"idiom",title:"Static helpers and tables",text:"Put pure helper functions (`isLeapYear`) in the class as `static` member functions, and fixed lookup tables as `static const`. Avoid mutable static state in solutions: a hidden counter that leaks from one test case to the next is a classic source of wrong answers that only appear on the second call."}]}]},...s,...t,...j,...k,...l,...m,...n,...o,...p,...q,...r],v=i.default;a.s(["C",0,v,"W",0,u],14284)},59808,(a,b,c)=>{b.exports={"s1-first-program:0:1":"hello, mainville\n","s1-types:0:1":"char 1\nint 4\nlong long 8\ndouble 8\n","s1-types:1:1":"10000000000\n","s1-arithmetic:0:1":"3 1\n-3 -1\n-3 1\n","s1-arithmetic:1:1":"3 3.5 3.5\n","s2-branches-loops:0:1":"ABCF\n","s2-branches-loops:0:4":"weekend\n","s2-branches-loops:1:1":"1 3 5 \n","s2-functions:0:1":"1 11\n","s2-functions:1:2":"int double int \n","s2-recursion-static:0:1":"1594323\n","s2-recursion-static:1:1":"123 111\n","s3-vectors:0:1":"3 2 4\n","s3-vectors:0:4":"5 2x3\n","s3-vectors:1:1":"0 5 0 9\n","s3-vectors:1:4":"2 3 4 \n","s3-strings:0:1":"algo rithm or\n","s3-strings:0:3":"1 3 \n","s3-strings:1:1":"221\n","s3-strings:1:3":"1230 1231\n","s3-splitting:0:1":"3 []\n","s3-splitting:0:3":"2\n","s4-structs:0:2":"1\n","s4-structs:1:1":"abc\n","s4-lists:0:1":"123\n","s4-lists:1:1":"1 2 3 \n","s4-lists:1:3":"1 2 3 \n","s4-trees-solution:0:1":"2\n","s4-trees-solution:1:1":"2\n","r1-reading-cost:0:2":"45\n","r2-hash-lookup:0:2":"4\n","r2-hash-lookup:1:2":"4\n","r2-two-pointers:0:1":"1 5\n","r2-two-pointers:1:1":"4 5 7 2 0 0 0 \n","r2-prefix-kadane:0:2":"7\n","r2-prefix-kadane:1:1":"1 5 7 7 2 2 \n","r2-prefix-kadane:1:3":"-2\n","r3-sliding-window:0:1":"13\n","r3-sliding-window:1:2":"3\n","r3-sliding-window:1:3":"2\n","r3-sliding-window:2:1":"2\n","r3-monotonic-deque:0:1":"3 3 5 5 6 7 \n","r3-monotonic-deque:1:2":"3\n","r4-hash-internals:0:1":"0:\n1:\n2: 2 6\n3: 3 7 11\n","r4-hash-internals:1:1":"7 rehashes moved 1016 entries for 1000 inserts\n","r4-hash-internals:2:0":"zero 1 0 1\n","r4-hash-internals:2:3":"2 5 7\n","r4-key-design:0:1":"eilnst 1 0\n","r4-key-design:0:3":"1 0\n","r4-key-design:1:2":"100\n","r4-key-design:2:1":"3\n","r4-rolling-hash:0:1":"2\n","r4-rolling-hash:1:1":"27 108 177 \n","r4-rolling-hash:2:1":"3\n","r5-pointer-rewiring:0:1":"3 6\n","r5-pointer-rewiring:1:1":"4 3 2 1 \n","r5-pointer-rewiring:2:1":"5 7 \n","r5-fast-slow:0:1":"3 3\n","r5-fast-slow:1:2":"2\n-1\n","r5-fast-slow:2:2":"1 0\n","r5-merge-sort-lists:0:1":"1 2 4 4 5 9 11 \n","r5-merge-sort-lists:1:1":"1 1 2 3 4 5 \n","r5-merge-sort-lists:2:1":"-1 10 30\n","r6-stack-basics:0:1":"2 3\n9 2\n","r6-stack-basics:1:1":"1000\n","r6-stack-basics:2:2":"30 40 50 60 | head=2\n","r6-monotonic-stack:0:1":"3 1 1 0 1 1 0 0 \n","r6-monotonic-stack:1:2":"15\n","r6-monotonic-stack:2:1":"10\n","r6-expressions:0:1":"30\n","r6-expressions:1:1":"12\n","r6-expressions:2:1":"accaccacc\n","r7-recursion-induction:0:1":"108 5\n","r7-recursion-induction:0:3":"down 3\ndown 2\ndown 1\nup 1\nup 2\nup 3\n","r7-recursion-induction:1:1":"fib(10) = 55  calls = 177  depth = 10\nfib(20) = 6765  calls = 21891  depth = 20\nfib(30) = 832040  calls = 2692537  depth = 30\n","r7-recursion-induction:2:1":"fib(10) = 55  calls = 19\nfib(30) = 832040  calls = 59\nfib(90) = 2880067194370816120  calls = 179\n","r7-recursion-induction:2:4":"21 21\n","r7-divide-conquer:0:1":"3 3 9 10 27 38 43 82 \ndepth 0: 8 merged\ndepth 1: 8 merged\ndepth 2: 8 merged\n","r7-divide-conquer:1:2":"12 12\n","r7-divide-conquer:2:1":"k = 1: 9 9\nk = 3: 7 7\nk = 6: 7 7\n","r7-fast-power-master:0:1":"1594323 1073741824\ne = 10: 5 calls vs 31 calls\ne = 1000: 11 calls vs 2047 calls\ne = 1000000: 21 calls vs 2097151 calls\n","r7-fast-power-master:0:4":"bit 1: result = 3, base = 9\nbit 0: result = 3, base = 81\nbit 1: result = 243, base = 6561\nbit 1: result = 1594323, base = 43046721\n1594323\n","r7-fast-power-master:1:2":"-1 2 1000000002\n1000000012000000036 1\n333333336 1\n3\n1\n","r7-fast-power-master:2:2":"1T(n/2)+1 fast power     1.10 1.05 1.03\n2T(n/2)+1 two-call pow   2.00 2.00 2.00\n1T(n/2)+n quickselect    2.00 2.00 2.00\n2T(n/2)+n merge sort     1.10 1.05 1.03\n3T(n/2)+n three halves   2.97 3.00 3.00\n","r8-invariant-search:0:2":"0 1 3 4 5 \n","r8-invariant-search:1:2":"4: [1, 4) count 3 ok\n5: [4, 4) count 0 ok\n9: [5, 6) count 1 ok\n10: [6, 6) count 0 ok\n","r8-invariant-search:2:1":"- north north south west \n","r8-answer-search:0:2":"11 no   12 no   13 no   14 yes  15 yes  16 yes  \n14 2000000000\n","r8-answer-search:1:2":"1 yes  2 yes  3 yes  4 no   5 no   \n3 999999999\n","r8-answer-search:2:2":"15 pairs, k = 1, 5, 15: 0 3 14 ok\n","r8-shaped-search:0:2":"pivot 3: 4 0 2 3 -1 -1 ok\n0 1\n","r8-shaped-search:1:3":"3 2 0 0 \n1,1 0,0 2,2 -1,-1 \n","r8-shaped-search:2:2":"4 3.5 5 -0.5 5 ok\n","r8-shaped-search:2:4":"1.414213562 0.500000000 1000000.000000000 ok\n","r9-elementary-sorts:0:2":"          insert   select   bubble\nsorted    7c 0m  28c 0m  7c 0m\nnearly    9c 3m  28c 3m  13c 3m\nreversed  28c 28m  28c 4m  28c 28m\n","r9-elementary-sorts:1:1":"selection:  Cy1 Bo3 Ada3\nstable:     Cy1 Ada3 Bo3\ntie-break:  Cy1 Ada3 Bo3\n","r9-elementary-sorts:2:2":"n	limit	merge	insertion\n2	1	1	1\n3	3	3	3\n4	5	5	6\n5	7	8	10\n6	10	11	15\n7	13	14	21\nn = 10^6: 18.5 million comparisons\n","r9-fast-sorts:0:3":"lomuto: 2 4 1 3 5 8 7 9  pivot at 4\nhoare:  3 2 1 4 9 8 7 5  cut after 3\naverage swaps\nlomuto: 4.50\nhoare:  1.71\nall sorted\n","r9-fast-sorts:1:3":"pivot        random  sorted   equal\nlomuto last   25620 1999000 1999000\nlomuto rand   27419   26175 1999000\nhoare rand    30733   34068   25726\n3-way rand    27121   26035    2000\n","r9-fast-sorts:2:2":"9 6 4 1 5 3 2 1 \n6 5 4 1 1 3 2 | 9 \n5 2 4 1 1 3 | 6 9 \n4 2 3 1 1 | 5 6 9 \n3 2 1 1 | 4 5 6 9 \n2 1 1 | 3 4 5 6 9 \n1 1 | 2 3 4 5 6 9 \n1 | 1 2 3 4 5 6 9 \nbottom-up build: 1013 swaps\none by one:      8194 swaps\n","r9-fast-sorts:3:2":"by 1s:   30 91 211 284 684 215 607\nby 10s:  607 211 215 30 284 684 91\nby 100s: 30 91 211 215 284 607 684\n100000 signed ints in 4 passes: ok\n","r9-comparators:0:2":"rule         self  both  chain ties\nx, then y    ok    ok    ok    ok    \nx only       ok    ok    ok    ok    \nx with <=    FAIL  FAIL  ok    ok    \nx or y       ok    FAIL  FAIL  ok    \nx and y      ok    ok    ok    FAIL  \nx + 1 < x    ok    ok    ok    FAIL  \n","r9-comparators:1:1":"Ada Pip Kes Oro \nAda Pip Kes Oro \n3 1 2 0 \n2 of 4 riders in the set\n","r9-comparators:2:1":"sets:     34220\nnumeric:  23574\ntext:     33312\npaired:   34220\nsame as the hidden key: yes\n","r9-comparators:3:1":"gap 3 between camps 2 and 4\narrived: 4 0 3 1\n500 random rounds ok\n"}}]);