(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9532,e=>{var t=e.i(43476),n=e.i(71645),i=e.i(93432),s=e.i(90325),a=e.i(70601),o=e.i(71863),r=e.i(7583),l=e.i(30869),h=e.i(66429),c=e.i(27288),d=e.i(5665),u=e.i(78155),p=e.i(1153),g=e.i(3234),f=e.i(8994),m=e.i(95976),w=e.i(20225),b=e.i(33174),v=e.i(18469),y=e.i(99161),k=e.i(85044),x=e.i(48291);let S={accumulate:{statement:"# Pouch Sum\n\nA traveller carries a pouch of coins. Coin `i` is worth `coins[i]`. The toll keeper only accepts coins worth at least `minValue`; all smaller coins are refused. Return the total value of the accepted coins.\n\n## Examples\n\n- `coins = [5, 1, 7, 3], minValue = 4` gives `12` (the 5 and the 7).\n- `coins = [2000000000, 2000000000], minValue = 1` gives `4000000000`.\n- `coins = [1, 2, 3], minValue = 10` gives `0`.\n\n## Constraints\n\n- `0 <= coins.size() <= 100000`\n- `0 <= coins[i] <= 2000000000`\n- `0 <= minValue <= 2000000000`\n",starter:`class Solution {
public:
    long long pouchSum(vector<int> coins, int minValue) {
        // write the scroll from memory
    }
};
`,spec:h.f.spec,parSeconds:h.f.parSeconds,timeLimitMs:h.f.timeLimitMs,loadTests:async()=>(await e.A(58290)).default},"prefix-hash":{statement:"# Exact Stretches\n\nYou are given a list of integers `nums`, which may include negatives and zeros, and a number `target`. Count how many **consecutive, non-empty stretches** of the list add up to exactly `target`. Stretches at different positions count separately even if they hold the same values.\n\n## Examples\n\n- `nums = [1, 2, 3]`, `target = 3` gives `2` (`[1, 2]` and `[3]`).\n- `nums = [1, -1, 1, -1]`, `target = 0` gives `4`.\n- `nums = [0, 0, 0]`, `target = 0` gives `6`.\n\n## Constraints\n\n- `0 <= nums.size() <= 100000`\n- `-1000 <= nums[i] <= 1000`\n- `-1000000000 <= target <= 1000000000`\n\nThe count can exceed the range of a 32-bit integer (an array of zeros with target 0 has about 5 * 10^9 stretches). Aim for O(n) time.\n",starter:`class Solution {
public:
    long long countStretches(vector<int> nums, long long target) {
        // write the scroll from memory
    }
};
`,spec:c.f.spec,parSeconds:c.f.parSeconds,timeLimitMs:c.f.timeLimitMs,loadTests:async()=>(await e.A(90091)).default},"opposite-pointers":{statement:"# Widest Basin\n\nAlong a canal, vertical posts stand one unit apart. The post at position `i` has height `heights[i]`. Choose any two posts and stretch a tarp between them to make a basin: its **capacity** is the distance between the posts (the difference of their positions) times the height of the **shorter** of the two. Tall posts between them do not matter.\n\nReturn the largest capacity you can get. If there are fewer than two posts, the answer is `0`.\n\n## Examples\n\n- `heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]` gives `49` (the posts of height 8 and 7, seven apart).\n- `heights = [1, 1]` gives `1`.\n- `heights = [4, 3, 2, 1, 4]` gives `16`.\n\n## Constraints\n\n- `0 <= heights.size() <= 100000`\n- `0 <= heights[i] <= 100000`\n\nNote that the answer can exceed the range of a 32-bit integer. Aim for O(n) time.\n",starter:`class Solution {
public:
    long long bestBasin(vector<int> heights) {
        // write the scroll from memory
    }
};
`,spec:d.f.spec,parSeconds:d.f.parSeconds,timeLimitMs:d.f.timeLimitMs,loadTests:async()=>(await e.A(31364)).default},"variable-window":{statement:'# Tidy Tape\n\nA label printer prints one lowercase letter per tick onto a long tape, given as the string `tape`. A stretch of consecutive letters is **tidy** if no letter appears more than `m` times inside it.\n\nReturn the length of the longest tidy stretch. (With `m = 1` this asks for the longest stretch of all-different letters.)\n\n## Examples\n\n- `tape = "abcabcbb"`, `m = 1` gives `3` (`"abc"`).\n- `tape = "aabaabaa"`, `m = 2` gives `4` (`"baab"`; every stretch of 5 holds at least three `a`).\n- `tape = "zzzz"`, `m = 10` gives `4`.\n\n## Constraints\n\n- `0 <= tape.length() <= 100000`\n- `tape` contains only `a` to `z`.\n- `1 <= m <= 100000`\n',starter:`class Solution {
public:
    int longestTidy(string tape, int m) {
        // write the scroll from memory
    }
};
`,spec:p.f.spec,parSeconds:p.f.parSeconds,timeLimitMs:p.f.timeLimitMs,loadTests:async()=>(await e.A(99570)).default},"monotonic-deque":{statement:"# Pane Peaks\n\nA greenhouse roof is a row of glass panes. `heat[i]` is the temperature reading of pane `i` (it can be negative on frosty days). A cleaning frame covers exactly `width` neighbouring panes and starts over the first `width` panes. It then slides one pane to the right at a time until it reaches the last pane.\n\nFor every position of the frame, record the **hottest** reading among the panes it covers. Return all these readings in order, from the leftmost frame position to the rightmost.\n\n## Examples\n\n- `heat = [2, 7, 1, 5, 3]`, `width = 3` gives `[7, 7, 5]`.\n- `heat = [4, 4, 4]`, `width = 2` gives `[4, 4]`.\n- `heat = [-3, -8, -1]`, `width = 1` gives `[-3, -8, -1]`.\n- `heat = [9, 1, 2]`, `width = 3` gives `[9]`.\n\n## Constraints\n\n- `1 <= heat.size() <= 100000`\n- `1 <= width <= heat.size()`\n- `-1000000000 <= heat[i] <= 1000000000`\n",starter:`class Solution {
public:
    vector<int> paneMaxima(vector<int> heat, int width) {
        // write the scroll from memory
    }
};
`,spec:u.f.spec,parSeconds:u.f.parSeconds,timeLimitMs:u.f.timeLimitMs,loadTests:async()=>(await e.A(62274)).default},"two-way-map":{statement:'# Verse Match\n\nA poet marks the rhyme of a poem with a **pattern**: one lowercase letter per line, where equal letters mean "these lines are the same word" and different letters mean "different words". A poem **fits** a pattern when letters and words pair up perfectly: the same letter always stands for the same word, and two different letters never stand for the same word.\n\nYou are given a `pattern` and a list of `words`. They may have different lengths. Return the length of the **longest prefix** (counting the first `L` letters against the first `L` words) that still fits. The empty prefix always fits.\n\n## Examples\n\n- `pattern = "abba"`, `words = ["sun","moon","moon","sun"]` gives `4`.\n- `pattern = "abba"`, `words = ["sun","moon","moon","star"]` gives `3` (`a` would have to be both `sun` and `star`).\n- `pattern = "abc"`, `words = ["x","x"]` gives `1` (`a` and `b` would both be `x`, and only two words exist).\n- `pattern = ""`, `words = ["a"]` gives `0`.\n\n## Constraints\n\n- `0 <= pattern.length() <= 100000`, `0 <= words.size() <= 100000`\n- Each word has `1` to `10` lowercase letters; the pattern has only lowercase letters.\n- The total number of word characters is at most `1000000`.\n',starter:`class Solution {
public:
    int matchingPrefix(string pattern, vector<string> words) {
        // write the scroll from memory
    }
};
`,spec:f.f.spec,parSeconds:f.f.parSeconds,timeLimitMs:f.f.timeLimitMs,loadTests:async()=>(await e.A(23902)).default},"rolling-key":{statement:'# Echo Strand\n\nA lab records a strand as a string of the four letters `A`, `C`, `G` and `T`. An **echo** is a block of exactly `k` consecutive letters that occurs at **two or more different starting positions** (the occurrences may overlap).\n\nReturn every distinct echo exactly once, sorted in ascending alphabetical (lexicographic) order.\n\n## Example\n\n```\nstrand = "ACGACGAC", k = 3\nblocks:  ACG(0)  CGA(1)  GAC(2)  ACG(3)  CGA(4)  GAC(5)\nechoes:  ["ACG", "CGA", "GAC"]\n\nstrand = "AAAAAA", k = 2   ->  ["AA"]     (starts 0..4, overlapping)\nstrand = "ACGT",   k = 2   ->  []\n```\n\n## Constraints\n\n- `0 <= strand.length() <= 100000`; every letter is `A`, `C`, `G` or `T`.\n- `1 <= k <= 30`.\n- If `k > strand.length()` there are no blocks and the answer is empty.\n',starter:`class Solution {
public:
    vector<string> echoes(string strand, int k) {
        // write the scroll from memory
    }
};
`,spec:g.f.spec,parSeconds:g.f.parSeconds,timeLimitMs:g.f.timeLimitMs,loadTests:async()=>(await e.A(43978)).default},"next-greater":{statement:"# Heat Wave\n\nA weather station logs one reading per day. For every day, the crew wants to know how long they must wait for a **strictly hotter** day.\n\nGiven the array `temps`, return an array `wait` of the same length where `wait[i]` is the number of days from day `i` to the nearest later day with a higher reading. If no later day is hotter, `wait[i]` is `0`.\n\n## Examples\n\n- `temps = [30, 40, 35, 50, 45]` gives `[1, 2, 1, 0, 0]`.\n- `temps = [60, 60, 60]` gives `[0, 0, 0]` (equal is not hotter).\n- `temps = [9, 8, 7, 10]` gives `[3, 2, 1, 0]`.\n\n## Constraints\n\n- `0 <= temps.length <= 100000`\n- `-1000000000 <= temps[i] <= 1000000000`\n",starter:`class Solution {
public:
    vector<int> waitDays(vector<int>& temps) {
        // write the scroll from memory
    }
};
`,spec:b.f.spec,parSeconds:b.f.parSeconds,timeLimitMs:b.f.timeLimitMs,loadTests:async()=>(await e.A(30690)).default},"sentinel-sweep":{statement:"# Skyline Hall\n\nA row of walls stands side by side, each exactly one unit wide. Wall `i` has height `heights[i]`. You want to build a rectangular hall out of consecutive walls: pick a stretch of `w` adjacent walls; the hall's height is limited by the shortest wall in that stretch, so its floor area is `w` times that shortest height.\n\nReturn the largest floor area you can get from any stretch of consecutive walls. If there are no walls, return `0`.\n\n## Examples\n\n- `heights = [2,1,5,6,2,3]` gives `10` (the walls of height 5 and 6 give `2 * 5`).\n- `heights = [4,4,4]` gives `12`.\n- `heights = [7]` gives `7`.\n\n## Constraints\n\n- `0 <= heights.length <= 100000`\n- `0 <= heights[i] <= 10^9`\n- The answer can exceed 32 bits.\n",starter:`class Solution {
public:
    long long largestHall(vector<int>& heights) {
        // write the scroll from memory
    }
};
`,spec:v.f.spec,parSeconds:v.f.parSeconds,timeLimitMs:v.f.timeLimitMs,loadTests:async()=>(await e.A(21964)).default},"list-reversal":{statement:"# Flip Chain\n\nA cave tunnel is a chain of lanterns. Each lantern knows only the **next** lantern deeper in the cave. The guides want the chain turned around, so the deepest lantern becomes the entrance and every lantern points back toward the old entrance.\n\nGiven `head`, the first node of a singly linked list, reverse the list **in place** by rewiring the `next` pointers (do not build a new list) and return the new head.\n\nThe node type is provided:\n\n```cpp\nstruct ListNode {\n    int val;\n    ListNode* next;\n};\n```\n\n## Examples\n\n- `head = [1,2,3,4]` gives `[4,3,2,1]`.\n- `head = [7]` gives `[7]`.\n- `head = []` gives `[]`.\n\n## Constraints\n\n- `0 <= length <= 100000`\n- `-1000000000 <= val <= 1000000000`\n",starter:`class Solution {
public:
    ListNode* flipChain(ListNode* head) {
        // write the scroll from memory
    }
};
`,spec:w.f.spec,parSeconds:w.f.parSeconds,timeLimitMs:w.f.timeLimitMs,loadTests:async()=>(await e.A(36895)).default},"lru-cache":{statement:'# Burrow Cache\n\nA burrow keeps only a few treasures near the door. Each treasure has a **key** (its label) and a **value** (how shiny it is). When the burrow is full and a new treasure arrives, the one that was **touched longest ago** is thrown out to make room. A treasure is "touched" whenever it is looked up or stored.\n\nDesign `BurrowCache` with these operations, each in **O(1)** average time:\n\n- `BurrowCache(int capacity)`: create an empty burrow that holds at most `capacity` treasures.\n- `int get(int key)`: return the value stored for `key`, or `-1` if it is not in the burrow. A successful `get` counts as touching the treasure.\n- `void put(int key, int value)`: store `value` under `key`. If `key` is already present, replace its value; either way the treasure is now the most recently touched. If storing a **new** key would exceed `capacity`, first throw out the treasure that was touched longest ago.\n\n## Example\n\n```\nBurrowCache(2)\nput(1, 10)\nput(2, 20)\nget(1)      -> 10   (1 is now the freshest)\nput(3, 30)          (full: throws out 2, the stalest)\nget(2)      -> -1\nput(1, 11)          (update, nothing thrown out)\nput(4, 40)          (full: throws out 3)\nget(3)      -> -1\nget(1)      -> 11\nget(4)      -> 40\n```\n\n## Constraints\n\n- `1 <= capacity <= 100000`\n- `0 <= key <= 1000000000`, `0 <= value <= 1000000000`\n- Up to `200000` operations in total.\n- Keys can be huge, so a plain array indexed by key will not fit.\n',starter:`class BurrowCache {
public:
    explicit BurrowCache(int capacity) {
        // write the scroll from memory
    }

    int get(int key) {
    }

    void put(int key, int value) {
    }
};
`,spec:m.f.spec,parSeconds:m.f.parSeconds,timeLimitMs:m.f.timeLimitMs,loadTests:async()=>(await e.A(54001)).default},"fast-power":{statement:"# Rune Surge\n\nA ruin rune holds a power of `1`. Each **surge** multiplies its power by `base`; each **ebb** divides its power by `base`. You are given `base` and a signed count `n`: a positive `n` means `n` surges, a negative `n` means `-n` ebbs, and `n = 0` leaves the power at `1`. In other words, the final power is `base` raised to the integer power `n`.\n\nThe numbers get huge, so report the power modulo the prime `P = 1000000007`, as a value in `0..P-1`. Dividing by `base` modulo `P` means multiplying by its **modular inverse**: the unique `v` in `1..P-1` with `base * v ≡ 1 (mod P)`. Because `P` is prime and `base` is not a multiple of `P`, that inverse is `base^(P-2) mod P`.\n\n`n` can be as large as `2^31 - 1` in size, so repeating one multiplication per surge is far too slow. Aim for `O(log |n|)` multiplications.\n\n## Examples\n\n- `base = 3, n = 4` gives `81`.\n- `base = 2, n = 10` gives `1024`.\n- `base = 2, n = -1` gives `500000004`, because `2 * 500000004 = 1000000008 ≡ 1 (mod P)`.\n- `base = -2, n = 3` gives `999999999`, which is `-8` taken into `0..P-1`.\n- `base = 0, n = 0` gives `1` (zero surges leave the power untouched).\n\n## Constraints\n\n- `-10^9 <= base <= 10^9`\n- `-2^31 <= n <= 2^31 - 1` (`n` is a 32-bit `int`)\n- If `n < 0` then `base != 0`\n",starter:`class Solution {
public:
    int runeSurge(int base, int n) {
        // write the scroll from memory
    }
};
`,spec:k.f.spec,parSeconds:k.f.parSeconds,timeLimitMs:k.f.timeLimitMs,loadTests:async()=>(await e.A(66675)).default},"merge-count":{statement:"# Toppled Pillars\n\nA row of stone pillars stands in the ruins, numbered left to right. An earthquake topples a pillar onto any shorter pillar to its right, and the archivists record one **toppled pair** for every pair of positions `i < j` where `heights[i] > heights[j]`. Pillars of equal height do not form a pair.\n\nGiven the array `heights`, return the number of toppled pairs. You may rearrange `heights` in place.\n\n## Examples\n\n- `heights = [5,1,4,2]` gives `4`: the pairs are (5,1), (5,4), (5,2) and (4,2).\n- `heights = [1,2,3]` gives `0`.\n- `heights = [3,3,1]` gives `2`: each 3 falls onto the 1, and the two 3s do not count.\n- `heights = [2,9,4,4,1]` gives `6`.\n\n## Constraints\n\n- `1 <= heights.length <= 200000`\n- `-10^9 <= heights[i] <= 10^9`\n- The answer can exceed `2^31 - 1`; return it as a 64-bit integer.\n",starter:`class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        // write the scroll from memory
    }
};
`,spec:x.f.spec,parSeconds:x.f.parSeconds,timeLimitMs:x.f.timeLimitMs,loadTests:async()=>(await e.A(99102)).default},quickselect:{statement:"# Relic Rank\n\nThe ruins' vault keeps a list of relic values. The curator wants only one number: the value that would sit in position `k` if the relics were lined up from the most valuable to the least valuable. Equal values occupy separate positions, so the answer is the `k`-th largest **in sorted order**, not the `k`-th largest distinct value.\n\nGiven the array `relics` and the integer `k`, return that value. You may rearrange `relics` in place.\n\nSorting everything works, but you only need one position. Aim for expected `O(n)` time.\n\n## Examples\n\n- `relics = [4,9,1,7,3], k = 2` gives `7`.\n- `relics = [5,5,5,2], k = 3` gives `5` (the three 5s fill positions 1 to 3).\n- `relics = [6,2,8,2,8,1], k = 4` gives `2`.\n- `relics = [-3], k = 1` gives `-3`.\n\n## Constraints\n\n- `1 <= k <= relics.length <= 100000`\n- `-10^9 <= relics[i] <= 10^9`\n",starter:`class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // write the scroll from memory
    }
};
`,spec:y.f.spec,parSeconds:y.f.parSeconds,timeLimitMs:y.f.timeLimitMs,loadTests:async()=>(await e.A(25642)).default}};var C=e.i(45065),A=e.i(94801);let T=new Set(["class","public","private","struct","const","auto"]),j=/[A-Za-z_]\w*|\d[\w']*|>=|<=|==|!=|\+=|-=|\*=|\/=|%=|\+\+|--|&&|\|\||::|[-+*/%<>=!&|]/g;var M=e.i(7532),O=e.i(92015),_=e.i(47659),I=e.i(83587),N=e.i(64517),L=e.i(96770),R=e.i(18853),z=e.i(50902),q=e.i(2063);let B={trace:"Trace",cloze30:"Cloze 30%",cloze70:"Cloze 70%",blank:"Blank"},E={new:"New",forging:"Forging",inscribed:"Inscribed",ingrained:"Ingrained"},P={new:"border-white/20 bg-black/30",forging:"border-amber-400/60 bg-amber-500/15",inscribed:"border-emerald-400/60 bg-emerald-500/15",ingrained:"border-sky-300/70 bg-sky-400/20"},D=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`;function W({code:e,notes:n}){let i=e.replace(/\n$/,"").split("\n");return(0,t.jsx)("pre",{className:"overflow-x-auto rounded border border-white/10 bg-black/40 p-3 font-mono text-[13px] leading-5 [font-variant-ligatures:none]","aria-label":"template",children:i.map((e,i)=>(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"mr-3 inline-block w-5 select-none text-right opacity-40",children:i+1}),e||" ",n?.has(i+1)?(0,t.jsxs)("span",{className:"ml-2 text-[var(--gold)]","aria-hidden":!0,children:["◀ ",i+1]}):null]},i))})}function G({bugs:e}){return(0,t.jsxs)("aside",{className:"rounded border border-rose-400/50 bg-rose-500/10 p-3 text-sm","data-testid":"common-bugs",children:[(0,t.jsx)("h4",{className:"font-display text-xs uppercase tracking-wider",children:"Common bugs"}),(0,t.jsx)("ul",{className:"mt-1 list-disc space-y-1 pl-5",children:e.map(e=>(0,t.jsx)("li",{children:e.replace(/`/g,"")},e))})]})}function F({scroll:e,onPass:s}){let a=(0,n.useMemo)(()=>r._.filter(t=>e.traceCardIds.includes(t.id)),[e]),o=(0,n.useMemo)(()=>new Map(e.annotations.map(e=>[e.line,e.note])),[e]),[l,h]=(0,n.useState)(null);return(0,t.jsxs)("div",{className:"flex flex-col gap-3",children:[(0,t.jsx)("p",{className:"text-sm",children:"Read the template and its notes, then trace five calls. Get at least 4 right to open the next tier."}),(0,t.jsx)(W,{code:e.template,notes:o}),(0,t.jsx)("ol",{className:"flex flex-col gap-1 text-sm","aria-label":"notes",children:e.annotations.map(e=>(0,t.jsxs)("li",{className:"rounded border border-white/10 bg-black/25 px-2 py-1",children:[(0,t.jsx)("strong",{className:"mr-2 text-[var(--gold)]",children:e.line}),e.note]},e.line))}),(0,t.jsx)(i.f,{cards:a,computed:r.F,size:5,seed:3,onFinish:e=>{h(e.correct),(0,M.Z)(e.correct)&&s()}}),null!==l&&(0,t.jsx)("p",{className:`panel p-3 text-sm ${(0,M.Z)(l)?"text-emerald-300":"text-rose-300"}`,role:"status","data-testid":"trace-result",children:(0,M.Z)(l)?`Trace passed (${l}/5). The Cloze tiers are open.`:`${l}/5: read the notes again, then try once more.`}),(0,t.jsx)(G,{bugs:e.commonBugs})]})}function U(e){let t=S[e.id],i=(0,n.useRef)(null),[s,a]=(0,n.useState)(null),[o,r]=(0,n.useState)(!1);return{view:s,busy:o,submit:(0,n.useCallback)(async e=>{r(!0),a(null),i.current??=await t.loadTests();let n=await (0,N.f)(t.spec,e,i.current,{timeLimitMs:t.timeLimitMs},{compile:e=>(0,I.S)(e),run:I.M}),s=(0,q.f)(n,i.current);return a(s),r(!1),s},[t])}}function $({scroll:e,tier:i,onPass:s}){let a=(0,n.useMemo)(()=>{let t;return function(e,t,n){let i=function(e){let t=[],n=0;for(let i of e.split("\n")){let e=i.trimStart();if(!e.startsWith("#")&&!e.startsWith("//")){let e=i.indexOf("//");for(let s of(-1===e?i:i.slice(0,e)).matchAll(j))T.has(s[0])||t.push({start:n+s.index,end:n+s.index+s[0].length,text:s[0]})}n+=i.length+1}return t}(e),s=Math.min(i.length,Math.max(2,Math.round(i.length*t))),a=(0,A.f)(n).shuffle(i.map((e,t)=>t)).slice(0,s).sort((e,t)=>e-t),o="",r=0,l=[];for(let t of a)o+=e.slice(r,i[t].start)+C.J,l.push(i[t].text),r=i[t].end;return{text:o+=e.slice(r),answers:l,ratio:0===i.length?0:s/i.length}}(e.template,"cloze30"===i?.3:.7,(t=e.id,[...`${t}:${i}`].reduce((e,t)=>31*e+t.charCodeAt(0)>>>0,7)))},[e,i]),[r,l]=(0,n.useState)(()=>a.answers.map(()=>"")),[h,c]=(0,n.useState)(null),{view:d,busy:u,submit:p}=U(e),g=a.text.replace(/\n$/,"").split("___"),f=r.every(e=>e.trim());async function m(){let e=await p((0,C.Y)(a.text,r.map(e=>e.trim())));c("AC"===e.verdict?null:a.answers.map((e,t)=>(r[t]??"").trim()===e).map(e=>!e)),"AC"===e.verdict&&s()}return(0,t.jsxs)("div",{className:"flex flex-col gap-3",children:[(0,t.jsxs)("p",{className:"text-sm",children:["Fill the blanks (",a.answers.length,"). The compiler and the hidden tests decide, so any correct fill passes."]}),(0,t.jsx)("pre",{className:"whitespace-pre-wrap break-words rounded border border-white/10 bg-black/40 p-3 font-mono text-[13px] leading-8 [font-variant-ligatures:none]","aria-label":"template with blanks",children:g.map((e,n)=>(0,t.jsxs)("span",{children:[e,n<g.length-1&&(0,t.jsx)("input",{"aria-label":`blank ${n+1}`,className:`mx-0.5 h-8 rounded border bg-black/60 px-1 text-center font-mono text-[13px] [font-variant-ligatures:none] ${h?.[n]?"border-rose-400":"border-[var(--accent)]"}`,style:{width:`${Math.max(3,a.answers[n].length+2)}ch`,minWidth:44},value:r[n],autoCapitalize:"off",autoCorrect:"off",spellCheck:!1,onChange:e=>{let t=r.slice();t[n]=e.target.value,l(t),c(null)}})]},n))}),(0,t.jsx)("button",{className:"px-btn px-btn-primary min-h-11 self-start px-5",disabled:!f||u,onClick:m,children:u?"Judging…":"Check with the judge"}),(0,t.jsx)(o.f,{view:d}),h&&(0,t.jsx)("p",{className:"text-xs opacity-70",children:"Blanks that differ from the reference are outlined in red (a hint; a different fill can still be right)."})]})}function K({scroll:e,onPass:i}){let r=S[e.id],l=(0,n.useMemo)(()=>(0,z.W)(r.statement),[r]),[h,c]=(0,n.useState)(r.starter),[d,u]=(0,n.useState)(null),[p,g]=(0,n.useState)(0),[f,m]=(0,n.useState)(null),{view:w,busy:b,submit:v}=U(e);(0,n.useEffect)(()=>{if(null===d||null!==f)return;let e=setInterval(()=>g(Date.now()),500);return()=>clearInterval(e)},[d,f]);let y=f??(null===d?0:Math.max(0,(p-d)/1e3));async function k(){if("AC"===(await v(h)).verdict&&null!==d){let e=Math.round((Date.now()-d)/1e3);m(e),i(e)}}return(0,t.jsxs)("div",{className:"flex flex-col gap-3",children:[(0,t.jsxs)("p",{className:"text-sm",children:["Write the scroll from memory. The clock starts when you press Start; par is ",D(r.parSeconds),". Two passes under par, two days apart, make it Ingrained."]}),(0,t.jsx)(a.f,{statement:l}),null===d?(0,t.jsx)("button",{className:"px-btn px-btn-primary min-h-11 self-start px-5",onClick:()=>{u(Date.now()),g(Date.now())},children:"Start the clock"}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{className:"flex items-center justify-between text-sm","aria-live":"off",children:[(0,t.jsxs)("span",{className:"font-mono","data-testid":"forge-timer",children:[D(y)," / par ",D(r.parSeconds)]}),null!==f&&(0,t.jsx)("strong",{className:f<=r.parSeconds?"text-emerald-300":"text-amber-300",children:f<=r.parSeconds?"Under par!":"Inscribed, over par"})]}),(0,t.jsx)("div",{className:"h-56 overflow-hidden rounded border border-white/10",children:(0,t.jsx)(s.f,{value:h,onChange:c,settings:_.C})}),(0,t.jsx)("button",{className:"px-btn px-btn-primary min-h-11 self-start px-5",disabled:b||null!==f,onClick:k,children:b?"Judging…":"Submit"})]}),(0,t.jsx)(o.f,{view:w})]})}function V({scroll:e,progress:i,onProgress:s,onBack:a}){let o=S[e.id],[r,l]=(0,n.useState)(()=>O.f.find(e=>(0,M.G)(i,e)&&!i.passed.includes(e))??"trace"),h=(e,t)=>s((0,M.Y)(i,e,{seconds:t,at:Date.now()})),c=(0,M.e)(i,o.parSeconds);return(0,t.jsxs)("section",{className:"panel mx-auto flex max-w-3xl flex-col gap-3 p-4","aria-label":e.title,children:[(0,t.jsxs)("header",{className:"flex flex-wrap items-center justify-between gap-2",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:e.title}),(0,t.jsx)("p",{className:"text-sm opacity-80",children:e.blurb})]}),(0,t.jsx)("span",{className:`rounded border px-2 py-1 text-xs ${P[c]}`,"data-testid":"scroll-status",children:E[c]})]}),(0,t.jsx)("nav",{className:"grid grid-cols-4 gap-1","aria-label":"Tiers",children:O.f.map(e=>{let n=(0,M.G)(i,e),s=i.passed.includes(e);return(0,t.jsxs)("button",{disabled:!n,"aria-pressed":r===e,className:`min-h-11 rounded border px-1 text-xs ${r===e?"border-[var(--accent)] bg-[var(--accent)]/20":"border-white/15 bg-black/30"} disabled:opacity-40`,onClick:()=>l(e),children:[s?"✓ ":n?"":"🔒 ",B[e]]},e)})}),"trace"===r&&(0,t.jsx)(F,{scroll:e,onPass:()=>h("trace")},"trace"),("cloze30"===r||"cloze70"===r)&&(0,t.jsx)($,{scroll:e,tier:r,onPass:()=>h(r)},r),"blank"===r&&(0,t.jsx)(K,{scroll:e,onPass:e=>h("blank",e)},"blank"),i.passed.includes(r)&&"trace"!==r&&(0,t.jsx)(G,{bugs:e.commonBugs}),(0,t.jsx)("button",{className:"px-btn min-h-11 self-start px-4",onClick:a,children:"All scrolls"}),(0,t.jsxs)("p",{className:"text-xs opacity-60",children:["Time limit per test ",o.timeLimitMs," ms · judged by a real clang→WASM compiler in your browser."]})]})}e.s(["default",0,function(){let[e,i]=(0,n.useState)(null),[s,a]=(0,n.useState)({}),[o,r]=(0,n.useState)(!1),h=(0,n.useRef)(null);(0,n.useEffect)(()=>{let e=new R.f(new L.f);h.current=e,e.load().then(e=>a(e.forge)).catch(()=>{}).finally(()=>r(!0))},[]);let c=l.f.find(t=>t.id===e);return(0,t.jsxs)("main",{className:"min-h-dvh p-3 sm:p-6",children:[(0,t.jsxs)("header",{className:"mx-auto mb-3 flex pr-14 max-w-3xl items-baseline justify-between",children:[(0,t.jsx)("h1",{className:"font-display text-2xl text-[var(--gold)]",children:"The Forge"}),(0,t.jsx)("a",{href:"/play/",className:"text-sm underline opacity-80",children:"Back to the map"})]}),c?(0,t.jsx)(V,{scroll:c,progress:s[c.id]??(0,M.i)(),onProgress:e=>{var t;let n,i;return t=c.id,a(n={...s,[t]:e}),void((i=h.current)&&i.load().then(e=>i.save({...e,forge:n})).catch(()=>{}))},onBack:()=>i(null)},c.id):(0,t.jsx)("ul",{className:"mx-auto flex max-w-3xl flex-col gap-2","aria-label":"Scrolls",children:l.f.map(e=>{let n=s[e.id]??(0,M.i)(),a=(0,M.e)(n,S[e.id].parSeconds);return(0,t.jsx)("li",{children:(0,t.jsxs)("button",{className:"panel flex min-h-16 w-full items-center justify-between gap-3 p-3 text-left",disabled:!o,onClick:()=>i(e.id),children:[(0,t.jsxs)("span",{children:[(0,t.jsx)("span",{className:"block font-display text-base text-[var(--gold)]",children:e.title}),(0,t.jsx)("span",{className:"block text-sm opacity-80",children:e.blurb}),(0,t.jsx)("span",{className:"mt-1 flex gap-1","aria-hidden":!0,children:O.f.map(e=>(0,t.jsx)("span",{className:`h-2 w-6 rounded-sm ${n.passed.includes(e)?"bg-emerald-400":"bg-white/20"}`},e))})]}),(0,t.jsx)("span",{className:`shrink-0 rounded border px-2 py-1 text-xs ${P[a]}`,children:E[a]})]})},e.id)})})]})}],9532)},30869,e=>{let t={id:"accumulate",cur:0,title:"Scroll of the Running Total",region:"R0",blurb:"Loop over a vector and accumulate into a long long.",problemId:"pouch-sum",template:`class Solution {
public:
    long long pouchSum(vector<int> coins, int minValue) {
        long long total = 0;  // 10^5 coins of 2 * 10^9 do not fit in int
        for (const auto& coin : coins) {
            if (coin >= minValue) total += coin;
        }
        return total;
    }
};
`,annotations:[{line:3,note:"The return type is the accumulator's type: long long, because the sum can pass 2^31."},{line:4,note:"Initialise the accumulator with its final type, at the identity value 0. An empty vector then returns 0 for free."},{line:5,note:"Range-for over const references: read every element once, no copy, no index to get wrong."},{line:6,note:'Filter first, then add. >= is "at least"; += promotes the int to long long before adding.'},{line:8,note:"Return the accumulator; nothing to narrow, no cast needed."}],traceCardIds:["forge-accumulate-trace-basic","forge-accumulate-trace-boundary","forge-accumulate-trace-wide","forge-accumulate-trace-adds","forge-accumulate-trace-empty"],commonBugs:["`int total` overflows silently once the sum passes about 2.1 billion.","`std::accumulate(..., 0)` also sums in int: the start value's type decides the sum's type (use `0LL`).","`>` instead of `>=` drops coins that equal the threshold.","Looping to `size() - 1` skips the last element."]},n={id:"prefix-hash",cur:5,title:"Scroll of the Earlier Prefix",region:"R2",blurb:"Count stretches with a given sum by looking up an earlier prefix in a hash map.",problemId:"exact-stretches",template:`class Solution {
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
`,annotations:[{line:5,note:"Key = a prefix total, value = how many times it has occurred. long long: prefixes of 10^5 values can pass 2^31."},{line:6,note:"Seed the empty prefix. Without it, stretches that start at index 0 are never counted."},{line:8,note:"Walk left to right; the prefix always describes nums[0..i]."},{line:9,note:"Update the running total before the lookup so the stretch may end at this element."},{line:11,note:"stretch (j, i] sums to target exactly when prefix[j] = prefix[i] - target. Use find, not operator[], so a miss inserts nothing."},{line:12,note:"Add how many earlier prefixes match, not just 1: duplicates are different start points."},{line:13,note:"Record this prefix only after the lookup, so an element never pairs with itself when target is 0."}],traceCardIds:["forge-prefix-hash-trace-basic","forge-prefix-hash-trace-zeros","forge-prefix-hash-trace-negative","forge-prefix-hash-trace-none","forge-prefix-hash-trace-wide"],commonBugs:["Forgetting `seen[0] = 1` misses every stretch that begins at the first element.","Inserting the current prefix before the lookup makes target 0 count empty stretches.","Using a sliding window here is wrong: negatives break the monotone shrink rule.","`int` prefixes overflow; keep the map and the running total in long long.","`seen[prefix - target]` in the lookup inserts junk keys; use `find`."]},i={id:"opposite-pointers",cur:3,title:"Scroll of the Closing Walls",region:"R2",blurb:"Start at both ends and always discard the weaker end.",problemId:"widest-basin",template:`class Solution {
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
`,annotations:[{line:4,note:"One pointer per end. The cast keeps size() - 1 signed, so an empty vector gives -1, not a huge number."},{line:5,note:"long long: width times height can pass 2^31."},{line:6,note:"left < right: a basin needs two distinct walls; stop when the pointers meet."},{line:7,note:"Widen to long long before multiplying, otherwise the product overflows in int first."},{line:8,note:"The water level is set by the shorter wall."},{line:9,note:"The invariant that justifies skipping: the shorter wall can only get narrower from here, so no basin using it can beat the current one."},{line:10,note:"Move the shorter side inward. Moving the taller one can never help."}],traceCardIds:["forge-opposite-trace-basic","forge-opposite-trace-tie","forge-opposite-trace-single","forge-opposite-trace-valley","forge-opposite-trace-wide"],commonBugs:["Moving the taller wall instead of the shorter one can skip the optimal pair.","`left <= right` lets a wall pair with itself (width 0 is harmless, but it hides the real stop condition).","Computing `width * height` in int overflows for 10^5 walls of 10^5.","`size() - 1` on an unsigned size_t wraps for an empty vector."]},s={id:"two-way-map",cur:46,title:"Scroll of the Twin Ledgers",region:"R4",blurb:"Keep one map per direction so a pairing is checked as one-to-one both ways.",problemId:"verse-match",template:`class Solution {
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
`,annotations:[{line:4,note:"Only the first n positions can be compared; the longer input simply has leftovers that never get a partner."},{line:5,note:"Ledger one: letter -> the word it stands for. Alone it would let two letters share a word."},{line:6,note:"Ledger two: word -> the letter that stands for it. This second map is what makes the pairing one-to-one."},{line:8,note:"Look both entries up with find. operator[] would insert a default entry and silently pretend a pairing exists."},{line:10,note:"The invariant: before line i, both ledgers describe a perfect pairing of the first i lines."},{line:11,note:"Letter seen before but with a different word: the same letter would stand for two words."},{line:12,note:"Word seen before but with a different letter: two letters would stand for the same word."},{line:13,note:"Only after both checks pass do we record the pairing, so a failing line never pollutes the ledgers."},{line:16,note:"Every compared line fit, so the answer is the number we compared, n."}],traceCardIds:["forge-two-way-map-trace-basic","forge-two-way-map-trace-letter-clash","forge-two-way-map-trace-word-clash","forge-two-way-map-trace-short-words","forge-two-way-map-trace-empty"],commonBugs:["Using only the letter -> word map accepts a pattern where two different letters share one word.","Using operator[] for the lookups inserts empty entries, so the first sighting looks like a clash.","Recording the pairing before both checks lets a failing line corrupt the ledgers.","Comparing pattern.size() against words.size() with an int cast on only one side is a signed/unsigned trap; take the min first.","Returning i + 1 on a clash counts the offending line as fitting; the answer is the number of lines before it."]},a={id:"rolling-key",cur:32,title:"Scroll of the Sliding Key",region:"R4",blurb:"Encode a fixed-length window as one integer and slide it in O(1) per step.",problemId:"echo-strand",template:`class Solution {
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
`,annotations:[{line:6,note:"If k is longer than the strand there are no blocks at all. Return early so the window logic never indexes out of range."},{line:8,note:"Map each of the four letters to 0..3, which fits in 2 bits. A switch on a char is the idiomatic, branch-friendly way."},{line:17,note:"k letters at 2 bits each is 2k <= 60 bits, so the key is an exact encoding. Equal key means equal block; no collisions to verify."},{line:18,note:"mask keeps the lowest 2k bits. Write 1LL, not 1: shifting a 32-bit int by 2k >= 32 is undefined behaviour."},{line:19,note:"Count how many starting positions have produced each key so far."},{line:20,note:"reserve avoids rehashing while the map grows to up to n entries."},{line:23,note:"Slide in O(1): shift everything up by one letter, OR in the new letter, and mask away the letter that fell out of the window."},{line:24,note:"Until k letters have been read the key is only a partial block. Do not count it."},{line:25,note:"Report on the second sighting only, so a block that occurs five times is pushed once. substr rebuilds the text from its start index."},{line:27,note:"Hash-map iteration order is unspecified, so sort for the required alphabetical output."}],traceCardIds:["forge-rolling-key-trace-basic","forge-rolling-key-trace-overlap","forge-rolling-key-trace-none","forge-rolling-key-trace-too-long","forge-rolling-key-trace-thrice"],commonBugs:["Writing 1 << (2 * k) overflows a 32-bit int once k >= 16; use 1LL.","Forgetting the mask lets old letters stay in the key, so the key stops describing a window of k letters.","Counting blocks before the window is full inserts partial blocks that can collide with real ones.","Pushing on every sighting after the first reports a block that occurs three times twice.","Building each block with substr and hashing the string is O(n * k); the rolling key makes it O(n)."]},o={id:"list-reversal",cur:25,title:"Scroll of the Turned Chain",region:"R5",blurb:"Walk the list once with three pointers, saving the way forward before turning each link around.",problemId:"flip-chain",template:`class Solution {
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
`,annotations:[{line:4,note:"reversed is the part already turned around. It starts empty (nullptr), which is also what the old head must point to at the end."},{line:5,note:"Loop while there is a node left to turn. An empty list never enters, and nullptr is returned, which is the correct empty answer."},{line:6,note:"Save head->next first. The next line overwrites it, and without this copy the rest of the list is lost for good."},{line:7,note:"The one real rewiring: point the current node back at the turned prefix."},{line:8,note:"The current node is now the front of the turned prefix."},{line:9,note:"Step forward using the saved pointer, not head->next, which now points backwards."},{line:11,note:"When head falls off the end, reversed holds the old tail: the new head. Returning head here would return nullptr."}],traceCardIds:["forge-list-reversal-trace-basic","forge-list-reversal-trace-single","forge-list-reversal-trace-old-head","forge-list-reversal-trace-twice","forge-list-reversal-trace-prefix"],commonBugs:["Overwriting head->next before saving it cuts the list after the first node.","Returning head instead of reversed returns nullptr, because head has walked off the end.","Starting reversed at head instead of nullptr makes the old head point at itself: a one-node cycle.","Stepping with head = head->next after the rewiring follows the new backward link (nullptr on the first pass), so only one node is returned.","Copying the values into a vector and writing them back works but is not the in-place rewiring the interview asks for, and uses O(n) space."]},r={id:"lru-cache",cur:27,title:"Scroll of the Fresh Front",region:"R5",blurb:"Keep items in a list with the freshest at the front and a hash map of iterators, so lookup, refresh and eviction are all O(1).",problemId:"burrow-cache",template:`class BurrowCache {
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
`,annotations:[{line:3,note:"explicit stops an int from silently converting into a cache. The capacity is fixed for the cache's lifetime."},{line:6,note:"One hash lookup finds the key and, through the stored iterator, the list node itself: no list walk."},{line:7,note:"A miss returns -1 and must not change the order: nothing was touched."},{line:8,note:"A hit counts as a touch, so move the node to the front before answering. Forgetting this is the most common LRU bug."},{line:14,note:"Updating an existing key never evicts: the size does not grow."},{line:16,note:"An update is also a touch, so the node moves to the front."},{line:19,note:"Evict only when a new key would push the size past capacity. The stalest item is at the back."},{line:20,note:"Erase from the map first, using the key stored in the node. This is why the list holds (key, value) and not just the value."},{line:21,note:"Then drop the node itself. Doing it in the other order would read back() after it is gone."},{line:23,note:"A new item is the freshest, so it goes to the front."},{line:24,note:"Store the iterator to the new front node. std::list iterators stay valid while other nodes are inserted, erased or spliced."},{line:31,note:"splice relinks one node to the front in O(1) without copying or invalidating its iterator, so the map entry stays correct."},{line:34,note:"Invariant: front = most recently touched, back = least recently touched."}],traceCardIds:["forge-lru-cache-trace-basic","forge-lru-cache-trace-get-refresh","forge-lru-cache-trace-update","forge-lru-cache-trace-cap-one","forge-lru-cache-trace-miss"],commonBugs:["get returns the value but does not move the node to the front, so a hot key is evicted.","put on an existing key updates the value but does not refresh it.","Evicting before checking whether the key already exists throws out an item on a plain update.","Storing only values in the list means eviction cannot find the key to erase from the map.","Scanning a vector for the stalest key is O(capacity) per operation and times out on large caches."]},l={id:"fast-power",cur:24,title:"Scroll of the Halved Exponent",region:"R7",blurb:"Square the answer for e / 2 and fix up one odd factor, so b^e mod p takes O(log e) multiplications instead of e.",problemId:"rune-surge",template:`class Solution {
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
`,annotations:[{line:5,note:"C++ % keeps the sign of the left operand, so -7 % MOD is negative. Adding MOD and taking % again lands every base in [0, MOD)."},{line:6,note:"Widen n to long long before any negation. -n overflows int when n is INT_MIN, which is undefined behaviour."},{line:7,note:"A negative exponent is the inverse raised to |n|. MOD is prime, so Fermat gives the inverse as b^(MOD-2): the same power function, reused."},{line:12,note:"Write the modulus as an integer literal. 1e9 + 7 is a double, and brace-initialising a long long from it does not compile."},{line:16,note:"Base case: anything to the power 0 is 1, including 0^0 here. Every recursion bottoms out here after about log2(e) halvings."},{line:17,note:"Exactly one recursive call, stored in a local. Calling power(b, e / 2) twice gives the same answer but does O(e) work."},{line:18,note:"Reduce after every multiply. Both factors are below MOD < 2^30, so the product fits in a long long (below 2^60) but not in an int."},{line:19,note:"Odd exponents need one extra factor of b: b^e = (b^(e/2))^2 * b when e is odd, because e / 2 rounds down."}],traceCardIds:["forge-fast-power-trace-basic","forge-fast-power-trace-wrap","forge-fast-power-trace-negative-base","forge-fast-power-trace-inverse","forge-fast-power-trace-int-min"],commonBugs:["Calling power(b, e / 2) twice instead of storing it once turns O(log e) into O(e) calls.","Multiplying two values below MOD in int overflows: the product needs long long, and needs reducing before the next multiply.","Forgetting the odd-exponent fix-up returns b^(e - 1) for odd e.","Negating n while it is still an int overflows for INT_MIN; widen first.","Taking base % MOD without adding MOD back leaves negative bases negative, and the final answer falls outside [0, MOD).","Writing MOD as 1e9 + 7 makes it a double: comparisons and % stop working as integer arithmetic."]},h={id:"merge-count",cur:23,title:"Scroll of the Counted Merge",region:"R7",blurb:"Sort both halves, then count every cross pair in one merge: when a right element wins, it beats everything still waiting on the left.",problemId:"toppled-pillars",template:`class Solution {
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
`,annotations:[{line:4,note:"One scratch buffer allocated once and shared by every merge. Allocating a fresh vector per call is correct but slow."},{line:9,note:"The buffer is a member so the recursive helper can reach it without passing it through every call."},{line:12,note:"Half-open range [lo, hi): the halves [lo, mid) and [mid, hi) never overlap and never need a +1 or -1."},{line:13,note:"Base case: a range of 0 or 1 elements is sorted and holds no inversions."},{line:14,note:"lo + (hi - lo) / 2 avoids overflowing lo + hi on huge indices; the halves differ in size by at most one."},{line:15,note:"Inversions inside each half are counted by the recursive calls. Only cross pairs (left element, right element) are left for the merge."},{line:19,note:"Standard merge loop: take the smaller front. It runs while both halves still have elements."},{line:20,note:"<= sends ties left. Equal values are not an inversion, and taking the left one first means they are never counted."},{line:23,note:"a[j] is smaller than a[i], and the left half is sorted, so it is smaller than all mid - i elements still waiting: that many inversions at once."},{line:27,note:"Drain whichever half is left over. Neither drain adds to the count: leftover left elements were already credited, leftover right elements beat no one."},{line:29,note:"Copy the merged run back so the caller sees a sorted range. Forgetting this leaves the halves unsorted for the next merge."}],traceCardIds:["forge-merge-count-trace-basic","forge-merge-count-trace-ties","forge-merge-count-trace-reversed","forge-merge-count-trace-sorted-after","forge-merge-count-trace-one-merge"],commonBugs:["Using < instead of <= in the merge counts equal pairs as inversions.","Adding 1 instead of mid - i when a right element wins undercounts: it beats every remaining left element, not just one.","Counting during the leftover drains double counts pairs already credited in the main loop.","Storing the count in an int overflows: n = 200000 reversed has about 2 * 10^10 inversions.","Forgetting to copy the buffer back means the halves are not sorted when the parent merges them, and both the order and the count go wrong."]},c={id:"quickselect",cur:22,title:"Scroll of the Single Side",region:"R7",blurb:"Partition around a random pivot into less, equal and greater, then keep only the side that holds the target index: expected O(n).",problemId:"relic-rank",template:`class Solution {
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
`,annotations:[{line:5,note:"Translate k-th largest into an ascending index once: n - k. Every later comparison is against this fixed target."},{line:8,note:"A seeded generator: random enough that sorted or adversarial inputs do not hit the O(n^2) worst case, and reproducible for debugging."},{line:10,note:"Quickselect recurses into one side only, which is a tail call, so a loop replaces the recursion and the extra space is O(1)."},{line:11,note:"Copy the pivot value, not its index. The partition moves elements around, so an index would soon point at something else."},{line:14,note:"Three regions plus an unseen middle: [lo, lt) less, [lt, i) equal, [i, gt] unseen, (gt, hi] greater."},{line:16,note:"Smaller: swap it into the less region. Both lt and i advance, because the element swapped in from lt is either itself or one already known to equal the pivot."},{line:17,note:"Greater: swap it to the back and shrink gt, but do not advance i. The element that arrives at i has not been looked at yet."},{line:20,note:"The target is left of the equal block: discard everything from lt onwards."},{line:21,note:"The target is right of the equal block: discard everything up to gt."},{line:22,note:"The target is inside the equal block, so the answer is the pivot. With many duplicates this ends the search early instead of looping."}],traceCardIds:["forge-quickselect-trace-basic","forge-quickselect-trace-all-ranks","forge-quickselect-trace-duplicates","forge-quickselect-trace-smallest","forge-quickselect-trace-negatives"],commonBugs:["Using k - 1 as the ascending index finds the k-th smallest, not the k-th largest.","Advancing i after swapping with gt skips the unseen element that just arrived.","A two-way partition with a fixed pivot loops forever or degrades to O(n^2) when every value is equal.","Always picking relics[lo] or relics[hi] as the pivot makes sorted input O(n^2).","Remembering the pivot by index instead of value compares against a moving target once the partition starts swapping."]},d={id:"next-greater",cur:6,title:"Scroll of the Waiting Stack",region:"R6",blurb:"Keep a stack of items still waiting for something bigger; each newcomer settles the ones it beats.",problemId:"heat-wave",template:`class Solution {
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
`,annotations:[{line:4,note:"Take the size once, as an int, so the loop compares like with like and never mixes signed and unsigned."},{line:5,note:"Zero is the answer for a day nobody ever beats, so every slot starts at 0 and only the settled days are overwritten."},{line:6,note:"Indices, not values: a value alone could not tell us how far away the day is. Invariant: the temperatures at these indices never increase from bottom to top."},{line:8,note:"Strict less-than: an equal reading is not hotter, so it stays waiting. Test the stack for empty first, or back() is undefined behaviour."},{line:9,note:"The top day has just met its first hotter day, i, so its wait is the distance i - top."},{line:10,note:"Pop only after reading back(); each index is pushed once and popped at most once, which is why the whole sweep is O(n) despite the nested loop."},{line:12,note:"Push today after settling everyone it beats; today now waits for its own hotter day, and the order of the stack stays non-increasing."},{line:14,note:"Days still on the stack never met a hotter day, and their slots already hold the required 0."}],traceCardIds:["forge-next-greater-trace-basic","forge-next-greater-trace-equal","forge-next-greater-trace-dip","forge-next-greater-trace-empty","forge-next-greater-trace-rising"],commonBugs:["Using <= in the while condition settles equal readings, but equal is not hotter.","Storing values on the stack loses the index, so the distance cannot be computed.","Calling pending.back() on an empty stack is undefined behaviour; test empty() first, in that order.","Popping before reading back() writes the answer for the wrong day.","Scanning forward from every day for a hotter one is O(n^2) and times out on a long falling run."]},u={id:"sentinel-sweep",cur:6,title:"Scroll of the Zero Sentinel",region:"R6",blurb:"Sweep one step past the end with a height of zero so the stack flushes and every bar gets its widest rectangle.",problemId:"skyline-hall",template:`class Solution {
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
`,annotations:[{line:4,note:"Cast the size once. The loop below runs to n inclusive, so the type has to be signed."},{line:5,note:"Indices of bars whose heights never decrease from bottom to top: a bar stays here while it can still stretch to the right."},{line:6,note:"long long: a 2e9-high bar of width 3 is 6e9, which overflows a 32-bit int."},{line:7,note:"i <= n on purpose: step n is a virtual bar that is not in the array."},{line:8,note:"The sentinel has height 0, lower than any real bar, so it pops everything left. This replaces a second cleanup loop after the sweep."},{line:9,note:"Pop while the top is strictly taller than the newcomer; that newcomer is the first bar on the right that is shorter, so it is the top's right wall."},{line:10,note:"Read the height before popping; afterwards the top is a different bar."},{line:12,note:"After the pop, the new top (or -1 if none) is the nearest bar on the left that is not taller: the left wall of the rectangle."},{line:13,note:"Width is the open gap between the two walls, i - left - 1; the rectangle is as tall as the popped bar. Keep the maximum."},{line:15,note:"Push the newcomer after the pops, keeping the stack non-decreasing. Equal heights stay: the older equal bar still gives the same, wider rectangle."}],traceCardIds:["forge-sentinel-sweep-trace-basic","forge-sentinel-sweep-trace-empty","forge-sentinel-sweep-trace-flat","forge-sentinel-sweep-trace-rising","forge-sentinel-sweep-trace-big"],commonBugs:["Forgetting the sentinel leaves bars on the stack unprocessed, so a rising histogram returns 0 or too little.","Computing width as i - left instead of i - left - 1 counts the wall itself.","Treating an empty stack's left wall as 0 instead of -1 loses one column of width.","int for the area overflows for tall, wide histograms.","Trying every pair of bars with a running minimum is O(n^2) and times out."]},p={id:"variable-window",cur:4,title:"Scroll of the Elastic Frame",region:"R3",blurb:"Grow the right edge every step, shrink the left edge only while the window is broken.",problemId:"tidy-tape",template:`class Solution {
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
`,annotations:[{line:4,note:"The count map: one counter per letter for exactly the letters inside the window. A fixed array beats unordered_map when the alphabet is small."},{line:5,note:"left is the first index inside the window. right is the last. The window is always [left, right]."},{line:7,note:"Every index becomes right exactly once: the right edge only moves forward."},{line:9,note:"Add the new element to the window before checking whether the window is still valid."},{line:10,note:"Shrink while broken. The window was valid before this step, so only the new letter can be over the limit."},{line:11,note:"Remove the element at left from the counts first, then move left past it. Reversing the two lines removes the wrong letter."},{line:12,note:"left only moves forward too, so left and right together make at most 2n moves: O(n) overall, not O(n^2)."},{line:14,note:"Record the answer after the window is valid again. The window [left, right] is the longest valid one ending at right."}],traceCardIds:["forge-variable-window-trace-basic","forge-variable-window-trace-limit","forge-variable-window-trace-all-same","forge-variable-window-trace-empty","forge-variable-window-trace-tight"],commonBugs:["Using `if` instead of `while` to shrink: one removal may not be enough, so the window stays broken.","Updating `best` before shrinking records a broken window as the answer.","Moving `left` before decrementing `count[tape[left]]` removes the wrong letter.","Re-counting the whole window every step turns O(n) into O(n^2).","A variable window needs a monotone rule (shrinking never makes it worse). With negative numbers and sums it breaks; use prefix sums there."]},g={id:"monotonic-deque",cur:7,title:"Scroll of the Hot Front",region:"R3",blurb:"Keep a deque of indices whose values fall from front to back; the front is always the window maximum.",problemId:"pane-peaks",template:`class Solution {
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
`,annotations:[{line:6,note:"Reserve the exact number of frame positions, n - width + 1, so the vector never reallocates."},{line:7,note:"Store indices, not values: the index tells you both the value (heat[idx]) and when it expires."},{line:9,note:"Dominance: an older value that is not larger than the new one can never win again. It leaves the window sooner and is no bigger."},{line:10,note:"Pop from the back while the back is dominated. Using <= (not <) keeps equal values from piling up."},{line:11,note:"The new index always joins at the back, so indices increase from front to back and values decrease."},{line:13,note:"Expiry: only the front can be out of the frame, because indices increase. One `if` is enough since at most one index leaves per step."},{line:14,note:"The first full frame ends at index width - 1; before that there is no answer to record. The front is the maximum."}],traceCardIds:["forge-monotonic-deque-trace-basic","forge-monotonic-deque-trace-equal","forge-monotonic-deque-trace-width-one","forge-monotonic-deque-trace-rising","forge-monotonic-deque-trace-falling"],commonBugs:["Storing values instead of indices makes expiry impossible to detect.","Popping with `<` instead of `<=` keeps duplicates; the deque still works but grows, and mistakes appear if you later rely on strict order.","Checking expiry with `front() < i - width` is off by one: the frame is [i - width + 1, i], so index i - width has already left.","Recording answers before `i >= width - 1` emits partial frames.","Scanning the frame for its maximum at each step is O(n * width) and times out on large inputs."]};e.s(["f",0,[t,n,i,p,g,s,a,o,r,d,u,l,h,c]],30869)},94801,e=>{e.s(["f",0,function(e){let t=e>>>0,n=()=>{let e=t=t+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000},i=(e,t)=>e+Math.floor(n()*(t-e+1));return{next:n,int:i,pick:e=>e[i(0,e.length-1)],shuffle(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=i(0,e);[t[e],t[n]]=[t[n],t[e]]}return t},ints:(e,t,n)=>Array.from({length:e},()=>i(t,n))}}])},7532,92015,e=>{let t=["trace","cloze30","cloze70","blank"];function n(e,n){let i=t.indexOf(n);return t.slice(0,i).every(t=>e.passed.includes(t))}e.s(["f",0,t],92015),e.s(["i",0,()=>({passed:[],blankRuns:[]}),"G",0,n,"Y",0,function(e,t,i){return n(e,t)?{passed:e.passed.includes(t)?e.passed:[...e.passed,t],blankRuns:"blank"===t&&void 0!==i.seconds?[...e.blankRuns,{seconds:i.seconds,at:i.at}]:e.blankRuns}:e},"e",0,function(e,t){return!function(e,t){let n=e.blankRuns.filter(e=>e.seconds<=t).map(e=>e.at).sort((e,t)=>e-t);for(let e=0;e<n.length;++e)for(let t=e+1;t<n.length;++t)if(n[t]-n[e]>=1728e5)return!0;return!1}(e,t)?e.passed.includes("blank")?"inscribed":e.passed.length>0?"forging":"new":"ingrained"},"Z",0,function(e){return e>=4}],7532)}])})();