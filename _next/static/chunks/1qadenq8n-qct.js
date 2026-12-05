(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,74299,e=>{var t=e.i(43476),n=e.i(71645),i=e.i(30869),s=e.i(92604),a=e.i(16321),o=e.i(99523),r=e.i(3060),l=e.i(97406),d=e.i(7532),h=e.i(66765);let c=e=>Math.max(0,Math.min(1,e));var g=e.i(96770),u=e.i(16265),p=e.i(18853);let f=Object.values(s.f).map(e=>({id:e.meta.id,difficulty:e.meta.difficulty,patterns:e.meta.patterns,parSeconds:e.meta.parSeconds})),m=i.f.map(e=>({id:e.id,parSeconds:s.f[e.problemId]?.meta.parSeconds??600})),w=e=>`${Math.round(100*e)}%`,b={E:"Easy",M:"Medium",H:"Hard"};function v({spokes:e}){let n=e.length,i=(e,t)=>{let i=2*Math.PI*e/n-Math.PI/2;return[100+80*Math.cos(i)*t,100+80*Math.sin(i)*t]},s=e.map((e,t)=>i(t,Math.max(.03,e.value)).join(",")).join(" ");return(0,t.jsxs)("svg",{viewBox:"0 0 200 200",className:"mx-auto w-full max-w-xs",role:"img","aria-label":"Pattern strength radar",shapeRendering:"crispEdges","data-testid":"radar",children:[[.25,.5,.75,1].map(n=>(0,t.jsx)("polygon",{points:e.map((e,t)=>i(t,n).join(",")).join(" "),fill:"none",stroke:"currentColor",strokeOpacity:.2},n)),e.map((e,n)=>{let[s,a]=i(n,1);return(0,t.jsx)("line",{x1:100,y1:100,x2:s,y2:a,stroke:"currentColor",strokeOpacity:.2},e.pattern)}),(0,t.jsx)("polygon",{points:s,fill:"var(--gold)",fillOpacity:.35,stroke:"var(--gold)",strokeWidth:2})]})}e.s(["default",0,function(){let[e,i]=(0,n.useState)(null);(0,n.useEffect)(()=>{let e=new p.f(new g.f);Promise.all([e.load(),e.attempts()]).then(([e,t])=>i({core:e,attempts:t,now:Date.now()})).catch(()=>i({core:(0,u.g)(Date.now()),attempts:[],now:Date.now()}))},[]);let s=(0,n.useMemo)(()=>{var t,n;let i,s,g,u,p;return e?(i=function(e){let{core:t,attempts:n,problems:i,scrolls:s,scout:a}=e,o=c(a.seen/h.h),r={id:"recognition",label:"Pattern recognition",progress:a.mastered?1:o*c(a.accuracy/h.s),passed:a.mastered,detail:`${a.seen} of ${h.h} statements seen, ${Math.round(100*a.accuracy)}% right in time (need ${Math.round(100*h.s)}%)`},l=(e,t,s,a,o,r)=>{let l=Math.ceil(a*o),d=function(e,t,n,i){let s=new Set(t.filter(e=>e.difficulty===n).map(e=>e.id)),a=new Set;for(let t of e){var o;s.has(t.problemId)&&"AC"===(o=t).verdict&&0===o.hintsUsed&&!0!==o.assisted&&"learn"!==o.mode&&t.seconds<=i&&a.add(t.problemId)}return a.size}(n,i,s,60*r);return{id:e,label:t,progress:c(d/l),passed:d>=l,detail:`${d} of ${l} ${"medium"===e?"mediums":"hards"} solved unassisted under ${r} min (target: ${Math.round(100*o)}% of a ${a}-problem sample)`}},g=0;for(let e of s)"ingrained"===(0,d.e)(t.forge[e.id]??(0,d.i)(),e.parSeconds)&&g++;let u={id:"templates",label:"Core templates",progress:0===s.length?0:g/s.length,passed:s.length>0&&g===s.length,detail:`${g} of ${s.length} scrolls Ingrained`},p="number"==typeof t.flags["mocks:streak"]?Math.max(0,Math.floor(t.flags["mocks:streak"])):0,f={id:"mocks",label:"Mock interviews",progress:c(p/3),passed:p>=3,detail:`${Math.min(p,3)} of 3 consecutive mocks rated Hire or better (the Interview Tower opens later)`};return[r,l("medium","Medium solve rate","M",20,.8,25),l("hard","Hard solve rate","H",10,.4,45),u,f]}(t={core:e.core,attempts:e.attempts,problems:f,scrolls:m,patterns:a.f,scout:(0,h.A)(e.core,o.f),now:e.now}),s=function(e){let{core:t,problems:n,patterns:i,now:s}=e,a=[];for(let e of i){let i=n.filter(t=>t.patterns.includes(e.id)).map(e=>({id:e.id,difficulty:e.difficulty}));0!==i.length&&a.push({pattern:e.id,name:e.name,value:(0,l.p)(i,t.mastery,s)})}return a}(t),g=(0,r.V)(t.core.mastery,t.now).length,u=t.attempts.filter(e=>"AC"===e.verdict).length,{gates:i,radar:s,timeVsPar:(n=t.attempts,p=new Map(t.problems.map(e=>[e.id,e])),["E","M","H"].map(e=>{let t=[];for(let i of n){let n=p.get(i.problemId);n&&n.difficulty===e&&"AC"===i.verdict&&n.parSeconds>0&&t.push(i.seconds/n.parSeconds)}return{difficulty:e,medianRatio:function(e){if(0===e.length)return null;let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}(t),samples:t.length}})),causes:function(e){let t=new Map;for(let n of e){if("AC"===n.verdict)continue;let e=n.cause&&n.cause.trim()?n.cause.trim():n.verdict;t.set(e,(t.get(e)??0)+1)}return[...t].map(([e,t])=>({cause:e,count:t})).sort((e,t)=>t.count-e.count||e.cause.localeCompare(t.cause))}(t.attempts),accepted:u,attemptsTotal:t.attempts.length,dueReviews:g,next:function(e,t,n,i){if(i>0)return{href:"/rift/",title:`Clear ${i} due review${1===i?"":"s"}`,why:"Rusty skills lose mastery; reviews are the cheapest gain you can make."};let s=e=>t.find(t=>t.id===e);if(!s("recognition").passed)return{href:"/scout/",title:"Run a Scout School blitz",why:"Recognising the pattern comes before writing code, and this gate is still open."};let a=new Set(e.attempts.map(e=>e.problemId)),o=[...n].sort((e,t)=>e.value-t.value)[0];return o&&o.value<.6?{href:"/rift/",title:`Practise ${o.name}`,why:`It is your weakest pattern (${Math.round(100*o.value)}% strength). Clear a Rift room that uses it.`}:s("templates").passed?s("medium").passed?s("hard").passed?s("mocks").passed?0===a.size?{href:"/play/",title:"Start your first battle",why:"Nothing to measure yet."}:{href:"/rift/",title:"Keep the streak going",why:"Every gate is open. Daily reviews keep it that way."}:{href:"/rift/",title:"Practise in Interview mode",why:"Mock interviews need steady timed practice with your own tests."}:{href:"/rift/",title:"Attempt a hard",why:"The hard gate needs unassisted solves under 45 minutes."}:{href:"/rift/",title:"Solve a medium unassisted",why:"Interview mode with no hints is what the medium gate counts."}:{href:"/forge/",title:"Inscribe a scroll in the Forge",why:"Templates written from memory under par are a readiness gate."}}(t,i,s,g),readiness:i.filter(e=>e.passed).length/i.length}):null},[e]);return(0,t.jsxs)("main",{className:"min-h-dvh p-3 sm:p-6",children:[(0,t.jsxs)("header",{className:"mx-auto mb-3 flex max-w-3xl items-baseline justify-between pr-14",children:[(0,t.jsx)("h1",{className:"font-display text-2xl text-[var(--gold)]",children:"Trainer Card"}),(0,t.jsx)("a",{href:"/play/",className:"text-sm underline opacity-80",children:"Back to the map"})]}),s&&e?(0,t.jsxs)("div",{className:"mx-auto flex max-w-3xl flex-col gap-3",children:[(0,t.jsxs)("section",{className:"panel p-4","aria-label":"Summary","data-testid":"card-summary",children:[(0,t.jsx)("p",{className:"font-display text-xl",children:e.core.profile.name}),(0,t.jsxs)("p",{className:"text-sm opacity-80",children:["Lv ",e.core.profile.level," · ",e.core.profile.bits," Bits · ",e.core.profile.streakDays,"-day streak"]}),(0,t.jsxs)("p",{className:"mt-1 text-sm",children:["Interview readiness: ",(0,t.jsx)("b",{className:"text-[var(--gold)]","data-testid":"readiness",children:w(s.readiness)})," of gates passed · ",s.accepted," accepted of ",s.attemptsTotal," submissions"]})]}),(0,t.jsxs)("section",{className:"panel flex flex-col gap-1 p-4","aria-label":"Next best action","data-testid":"next-action",children:[(0,t.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:"Next best action"}),(0,t.jsx)("p",{className:"font-semibold",children:s.next.title}),(0,t.jsx)("p",{className:"text-sm opacity-80",children:s.next.why}),(0,t.jsx)("a",{href:s.next.href,className:"px-btn px-btn-primary mt-2 flex min-h-11 items-center justify-center",children:"GO"})]}),(0,t.jsxs)("section",{className:"panel flex flex-col gap-3 p-4","aria-label":"Readiness gates",children:[(0,t.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:"Readiness gates"}),s.gates.map(e=>(0,t.jsxs)("div",{"data-testid":`gate-${e.id}`,children:[(0,t.jsxs)("div",{className:"flex justify-between text-sm",children:[(0,t.jsx)("span",{children:e.label}),(0,t.jsx)("span",{children:e.passed?"✔ passed":w(e.progress)})]}),(0,t.jsx)("div",{className:"my-1 h-3 w-full border border-white/30 bg-black/40",role:"progressbar","aria-valuenow":Math.round(100*e.progress),"aria-valuemin":0,"aria-valuemax":100,"aria-label":e.label,children:(0,t.jsx)("div",{className:"h-full",style:{width:w(e.progress),background:e.passed?"#34d399":"var(--gold)"}})}),(0,t.jsx)("p",{className:"text-xs opacity-70",children:e.detail})]},e.id))]}),(0,t.jsxs)("section",{className:"panel p-4","aria-label":"Pattern strength",children:[(0,t.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:"Pattern strength"}),s.radar.length>=3&&(0,t.jsx)(v,{spokes:s.radar}),(0,t.jsx)("ul",{className:"mt-2 grid grid-cols-1 gap-x-4 gap-y-1 text-sm sm:grid-cols-2",children:s.radar.map(e=>(0,t.jsxs)("li",{className:"flex justify-between",children:[(0,t.jsx)("span",{children:e.name}),(0,t.jsx)("span",{className:"opacity-80",children:w(e.value)})]},e.pattern))})]}),(0,t.jsxs)("section",{className:"panel p-4","aria-label":"Time versus par",children:[(0,t.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:"Median time vs par"}),(0,t.jsx)("ul",{className:"text-sm",children:s.timeVsPar.map(e=>(0,t.jsxs)("li",{className:"flex justify-between",children:[(0,t.jsx)("span",{children:b[e.difficulty]}),(0,t.jsx)("span",{className:"opacity-80",children:null===e.medianRatio?"no accepted solves yet":`${e.medianRatio.toFixed(2)}\xd7 par (${e.samples} solve${1===e.samples?"":"s"})`})]},e.difficulty))})]}),(0,t.jsxs)("section",{className:"panel p-4","aria-label":"Why submissions failed","data-testid":"causes",children:[(0,t.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:"Why submissions fail"}),0===s.causes.length?(0,t.jsx)("p",{className:"text-sm opacity-80",children:"No failed submissions recorded yet."}):(0,t.jsx)("ul",{className:"text-sm",children:s.causes.map(e=>(0,t.jsxs)("li",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"w-28 shrink-0",children:e.cause}),(0,t.jsx)("span",{className:"h-3 bg-[var(--gold)]",style:{width:`${Math.max(4,e.count/s.causes[0].count*60)}%`}}),(0,t.jsx)("span",{className:"opacity-80",children:e.count})]},e.cause))}),(0,t.jsx)("p",{className:"mt-2 text-xs opacity-60",children:"Causes are verdicts (WA, TLE, RE, CE) until the debrief gains cause tags. Confidence calibration arrives with those prompts."})]})]}):(0,t.jsx)("p",{className:"mx-auto max-w-3xl text-sm",children:"Loading your card…"})]})}],74299)},16321,e=>{let t=[{id:"syntax",name:"C++ basics",region:"R0",signals:["write this function","loops and strings","STL container basics"]},{id:"complexity",name:"Complexity from constraints",region:"R1",signals:["n up to 10^5","will this pass in time","nested loops"]},{id:"hash-lookup",name:"Hash lookup",region:"R2",signals:["seen before","pair summing to","group by","count frequency"]},{id:"two-pointers",name:"Two pointers",region:"R2",signals:["sorted input","pair or triple target","palindrome","in-place partition"]},{id:"prefix-sum",name:"Prefix sums",region:"R2",signals:["many range-sum queries","subarray sum equals k","range updates"]},{id:"kadane",name:"Kadane",region:"R2",signals:["best contiguous subarray","maximum sum ending here"]},{id:"sliding-window",name:"Sliding window",region:"R3",signals:["contiguous subarray or substring","longest or shortest with a condition","monotone window constraint"]},{id:"monotonic-deque",name:"Monotonic deque",region:"R3",signals:["window maximum","window minimum","bounded-distance best"]},{id:"hash-design",name:"Hash keys and rolling hash",region:"R4",signals:["canonical form as key","repeated substring","design O(1) structure"]},{id:"linked-list",name:"Linked lists",region:"R5",signals:["next pointers","in-place reversal","cycle","middle node"]},{id:"stack",name:"Stack",region:"R6",signals:["matching or nesting","undo","expression evaluation"]},{id:"monotonic-stack",name:"Monotonic stack",region:"R6",signals:["next greater or smaller","previous smaller","histogram area"]},{id:"queue",name:"Queue",region:"R6",signals:["first in first out","process in arrival order"]},{id:"recursion",name:"Recursion and divide and conquer",region:"R7",signals:["split into halves","subproblem of the same shape","count inversions"]},{id:"binary-search",name:"Binary search",region:"R8",signals:["sorted or rotated array","minimise the maximum","monotone yes/no predicate","n up to 10^9"]},{id:"sorting",name:"Sorting and comparators",region:"R9",signals:["order matters","custom ordering","sort then sweep"]},{id:"tree",name:"Binary trees",region:"R10",signals:["root and children","path","depth","level order"]},{id:"bst",name:"Binary search trees",region:"R10",signals:["left smaller right larger","in-order sorted","kth smallest"]},{id:"heap",name:"Heap",region:"R11",signals:["top k","k-way merge","running median","repeatedly take the best"]},{id:"trie",name:"Trie",region:"R12",signals:["prefix queries","dictionary of words","xor maximum"]},{id:"string-matching",name:"String matching",region:"R12",signals:["find pattern in text","prefix equals suffix","border"]},{id:"graph-traversal",name:"BFS and DFS",region:"R13",signals:["grid of cells","connected region","fewest steps unweighted","dependencies"]},{id:"topological-sort",name:"Topological sort",region:"R13",signals:["prerequisites","ordering with dependencies","detect cycle in directed graph"]},{id:"dsu",name:"Union-find",region:"R14",signals:["merge groups","are these connected","redundant edge"]},{id:"mst",name:"Minimum spanning tree",region:"R14",signals:["connect everything at minimum cost"]},{id:"shortest-path",name:"Shortest paths",region:"R15",signals:["weighted edges","cheapest route","at most k stops"]},{id:"backtracking",name:"Backtracking",region:"R16",signals:["generate all","choose explore un-choose","n up to 20 and under","placements with constraints"]},{id:"dp-1d",name:"1-D dynamic programming",region:"R17",signals:["count the ways","minimum cost to reach","best up to index i"]},{id:"dp-grid",name:"Grid and two-sequence DP",region:"R17",signals:["two strings","paths in a grid","edit distance"]},{id:"dp-knapsack",name:"Knapsack DP",region:"R17",signals:["subset with target sum","pick items under a capacity"]},{id:"dp-state-machine",name:"State machine, interval and game DP",region:"R17",signals:["cooldown or fee","best play by both players","split an interval"]},{id:"dp-advanced",name:"Tree, DAG and bitmask DP",region:"R17",signals:["subset of up to 20 items","tree with a choice per node"]},{id:"greedy",name:"Greedy",region:"R18",signals:["locally best is globally best","exchange argument","sort then sweep"]},{id:"intervals",name:"Intervals and sweep line",region:"R19",signals:["start and end times","overlap","merge ranges"]},{id:"bit-manipulation",name:"Bit manipulation",region:"R20",signals:["xor","power of two","subset masks","without extra space"]},{id:"math",name:"Math and number theory",region:"R20",signals:["modulo 10^9+7","gcd","primes","matrix rotation"]},{id:"segment-tree",name:"Segment tree and Fenwick tree",region:"R21",signals:["range query with point updates","count smaller to the right"]},{id:"design-ds",name:"Data-structure design",region:"R22",signals:["implement a class with O(1) operations","cache","iterator"]}];new Set(t.map(e=>e.id)),e.s(["f",0,t])},30869,e=>{let t={id:"accumulate",cur:0,title:"Scroll of the Running Total",region:"R0",blurb:"Loop over a vector and accumulate into a long long.",problemId:"pouch-sum",template:`class Solution {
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
`,annotations:[{line:5,note:"C++ % keeps the sign of the left operand, so -7 % MOD is negative. Adding MOD and taking % again lands every base in [0, MOD)."},{line:6,note:"Widen n to long long before any negation. -n overflows int when n is INT_MIN, which is undefined behaviour."},{line:7,note:"A negative exponent is the inverse raised to |n|. MOD is prime, so Fermat gives the inverse as b^(MOD-2): the same power function, reused."},{line:12,note:"Write the modulus as an integer literal. 1e9 + 7 is a double, and brace-initialising a long long from it does not compile."},{line:16,note:"Base case: anything to the power 0 is 1, including 0^0 here. Every recursion bottoms out here after about log2(e) halvings."},{line:17,note:"Exactly one recursive call, stored in a local. Calling power(b, e / 2) twice gives the same answer but does O(e) work."},{line:18,note:"Reduce after every multiply. Both factors are below MOD < 2^30, so the product fits in a long long (below 2^60) but not in an int."},{line:19,note:"Odd exponents need one extra factor of b: b^e = (b^(e/2))^2 * b when e is odd, because e / 2 rounds down."}],traceCardIds:["forge-fast-power-trace-basic","forge-fast-power-trace-wrap","forge-fast-power-trace-negative-base","forge-fast-power-trace-inverse","forge-fast-power-trace-int-min"],commonBugs:["Calling power(b, e / 2) twice instead of storing it once turns O(log e) into O(e) calls.","Multiplying two values below MOD in int overflows: the product needs long long, and needs reducing before the next multiply.","Forgetting the odd-exponent fix-up returns b^(e - 1) for odd e.","Negating n while it is still an int overflows for INT_MIN; widen first.","Taking base % MOD without adding MOD back leaves negative bases negative, and the final answer falls outside [0, MOD).","Writing MOD as 1e9 + 7 makes it a double: comparisons and % stop working as integer arithmetic."]},d={id:"merge-count",cur:23,title:"Scroll of the Counted Merge",region:"R7",blurb:"Sort both halves, then count every cross pair in one merge: when a right element wins, it beats everything still waiting on the left.",problemId:"toppled-pillars",template:`class Solution {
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
`,annotations:[{line:4,note:"One scratch buffer allocated once and shared by every merge. Allocating a fresh vector per call is correct but slow."},{line:9,note:"The buffer is a member so the recursive helper can reach it without passing it through every call."},{line:12,note:"Half-open range [lo, hi): the halves [lo, mid) and [mid, hi) never overlap and never need a +1 or -1."},{line:13,note:"Base case: a range of 0 or 1 elements is sorted and holds no inversions."},{line:14,note:"lo + (hi - lo) / 2 avoids overflowing lo + hi on huge indices; the halves differ in size by at most one."},{line:15,note:"Inversions inside each half are counted by the recursive calls. Only cross pairs (left element, right element) are left for the merge."},{line:19,note:"Standard merge loop: take the smaller front. It runs while both halves still have elements."},{line:20,note:"<= sends ties left. Equal values are not an inversion, and taking the left one first means they are never counted."},{line:23,note:"a[j] is smaller than a[i], and the left half is sorted, so it is smaller than all mid - i elements still waiting: that many inversions at once."},{line:27,note:"Drain whichever half is left over. Neither drain adds to the count: leftover left elements were already credited, leftover right elements beat no one."},{line:29,note:"Copy the merged run back so the caller sees a sorted range. Forgetting this leaves the halves unsorted for the next merge."}],traceCardIds:["forge-merge-count-trace-basic","forge-merge-count-trace-ties","forge-merge-count-trace-reversed","forge-merge-count-trace-sorted-after","forge-merge-count-trace-one-merge"],commonBugs:["Using < instead of <= in the merge counts equal pairs as inversions.","Adding 1 instead of mid - i when a right element wins undercounts: it beats every remaining left element, not just one.","Counting during the leftover drains double counts pairs already credited in the main loop.","Storing the count in an int overflows: n = 200000 reversed has about 2 * 10^10 inversions.","Forgetting to copy the buffer back means the halves are not sorted when the parent merges them, and both the order and the count go wrong."]},h={id:"quickselect",cur:22,title:"Scroll of the Single Side",region:"R7",blurb:"Partition around a random pivot into less, equal and greater, then keep only the side that holds the target index: expected O(n).",problemId:"relic-rank",template:`class Solution {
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
`,annotations:[{line:5,note:"Translate k-th largest into an ascending index once: n - k. Every later comparison is against this fixed target."},{line:8,note:"A seeded generator: random enough that sorted or adversarial inputs do not hit the O(n^2) worst case, and reproducible for debugging."},{line:10,note:"Quickselect recurses into one side only, which is a tail call, so a loop replaces the recursion and the extra space is O(1)."},{line:11,note:"Copy the pivot value, not its index. The partition moves elements around, so an index would soon point at something else."},{line:14,note:"Three regions plus an unseen middle: [lo, lt) less, [lt, i) equal, [i, gt] unseen, (gt, hi] greater."},{line:16,note:"Smaller: swap it into the less region. Both lt and i advance, because the element swapped in from lt is either itself or one already known to equal the pivot."},{line:17,note:"Greater: swap it to the back and shrink gt, but do not advance i. The element that arrives at i has not been looked at yet."},{line:20,note:"The target is left of the equal block: discard everything from lt onwards."},{line:21,note:"The target is right of the equal block: discard everything up to gt."},{line:22,note:"The target is inside the equal block, so the answer is the pivot. With many duplicates this ends the search early instead of looping."}],traceCardIds:["forge-quickselect-trace-basic","forge-quickselect-trace-all-ranks","forge-quickselect-trace-duplicates","forge-quickselect-trace-smallest","forge-quickselect-trace-negatives"],commonBugs:["Using k - 1 as the ascending index finds the k-th smallest, not the k-th largest.","Advancing i after swapping with gt skips the unseen element that just arrived.","A two-way partition with a fixed pivot loops forever or degrades to O(n^2) when every value is equal.","Always picking relics[lo] or relics[hi] as the pivot makes sorted input O(n^2).","Remembering the pivot by index instead of value compares against a moving target once the partition starts swapping."]},c={id:"next-greater",cur:6,title:"Scroll of the Waiting Stack",region:"R6",blurb:"Keep a stack of items still waiting for something bigger; each newcomer settles the ones it beats.",problemId:"heat-wave",template:`class Solution {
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
`,annotations:[{line:4,note:"Take the size once, as an int, so the loop compares like with like and never mixes signed and unsigned."},{line:5,note:"Zero is the answer for a day nobody ever beats, so every slot starts at 0 and only the settled days are overwritten."},{line:6,note:"Indices, not values: a value alone could not tell us how far away the day is. Invariant: the temperatures at these indices never increase from bottom to top."},{line:8,note:"Strict less-than: an equal reading is not hotter, so it stays waiting. Test the stack for empty first, or back() is undefined behaviour."},{line:9,note:"The top day has just met its first hotter day, i, so its wait is the distance i - top."},{line:10,note:"Pop only after reading back(); each index is pushed once and popped at most once, which is why the whole sweep is O(n) despite the nested loop."},{line:12,note:"Push today after settling everyone it beats; today now waits for its own hotter day, and the order of the stack stays non-increasing."},{line:14,note:"Days still on the stack never met a hotter day, and their slots already hold the required 0."}],traceCardIds:["forge-next-greater-trace-basic","forge-next-greater-trace-equal","forge-next-greater-trace-dip","forge-next-greater-trace-empty","forge-next-greater-trace-rising"],commonBugs:["Using <= in the while condition settles equal readings, but equal is not hotter.","Storing values on the stack loses the index, so the distance cannot be computed.","Calling pending.back() on an empty stack is undefined behaviour; test empty() first, in that order.","Popping before reading back() writes the answer for the wrong day.","Scanning forward from every day for a hotter one is O(n^2) and times out on a long falling run."]},g={id:"sentinel-sweep",cur:6,title:"Scroll of the Zero Sentinel",region:"R6",blurb:"Sweep one step past the end with a height of zero so the stack flushes and every bar gets its widest rectangle.",problemId:"skyline-hall",template:`class Solution {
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
`,annotations:[{line:4,note:"Cast the size once. The loop below runs to n inclusive, so the type has to be signed."},{line:5,note:"Indices of bars whose heights never decrease from bottom to top: a bar stays here while it can still stretch to the right."},{line:6,note:"long long: a 2e9-high bar of width 3 is 6e9, which overflows a 32-bit int."},{line:7,note:"i <= n on purpose: step n is a virtual bar that is not in the array."},{line:8,note:"The sentinel has height 0, lower than any real bar, so it pops everything left. This replaces a second cleanup loop after the sweep."},{line:9,note:"Pop while the top is strictly taller than the newcomer; that newcomer is the first bar on the right that is shorter, so it is the top's right wall."},{line:10,note:"Read the height before popping; afterwards the top is a different bar."},{line:12,note:"After the pop, the new top (or -1 if none) is the nearest bar on the left that is not taller: the left wall of the rectangle."},{line:13,note:"Width is the open gap between the two walls, i - left - 1; the rectangle is as tall as the popped bar. Keep the maximum."},{line:15,note:"Push the newcomer after the pops, keeping the stack non-decreasing. Equal heights stay: the older equal bar still gives the same, wider rectangle."}],traceCardIds:["forge-sentinel-sweep-trace-basic","forge-sentinel-sweep-trace-empty","forge-sentinel-sweep-trace-flat","forge-sentinel-sweep-trace-rising","forge-sentinel-sweep-trace-big"],commonBugs:["Forgetting the sentinel leaves bars on the stack unprocessed, so a rising histogram returns 0 or too little.","Computing width as i - left instead of i - left - 1 counts the wall itself.","Treating an empty stack's left wall as 0 instead of -1 loses one column of width.","int for the area overflows for tall, wide histograms.","Trying every pair of bars with a running minimum is O(n^2) and times out."]},u={id:"variable-window",cur:4,title:"Scroll of the Elastic Frame",region:"R3",blurb:"Grow the right edge every step, shrink the left edge only while the window is broken.",problemId:"tidy-tape",template:`class Solution {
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
`,annotations:[{line:4,note:"The count map: one counter per letter for exactly the letters inside the window. A fixed array beats unordered_map when the alphabet is small."},{line:5,note:"left is the first index inside the window. right is the last. The window is always [left, right]."},{line:7,note:"Every index becomes right exactly once: the right edge only moves forward."},{line:9,note:"Add the new element to the window before checking whether the window is still valid."},{line:10,note:"Shrink while broken. The window was valid before this step, so only the new letter can be over the limit."},{line:11,note:"Remove the element at left from the counts first, then move left past it. Reversing the two lines removes the wrong letter."},{line:12,note:"left only moves forward too, so left and right together make at most 2n moves: O(n) overall, not O(n^2)."},{line:14,note:"Record the answer after the window is valid again. The window [left, right] is the longest valid one ending at right."}],traceCardIds:["forge-variable-window-trace-basic","forge-variable-window-trace-limit","forge-variable-window-trace-all-same","forge-variable-window-trace-empty","forge-variable-window-trace-tight"],commonBugs:["Using `if` instead of `while` to shrink: one removal may not be enough, so the window stays broken.","Updating `best` before shrinking records a broken window as the answer.","Moving `left` before decrementing `count[tape[left]]` removes the wrong letter.","Re-counting the whole window every step turns O(n) into O(n^2).","A variable window needs a monotone rule (shrinking never makes it worse). With negative numbers and sums it breaks; use prefix sums there."]},p={id:"monotonic-deque",cur:7,title:"Scroll of the Hot Front",region:"R3",blurb:"Keep a deque of indices whose values fall from front to back; the front is always the window maximum.",problemId:"pane-peaks",template:`class Solution {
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
`,annotations:[{line:6,note:"Reserve the exact number of frame positions, n - width + 1, so the vector never reallocates."},{line:7,note:"Store indices, not values: the index tells you both the value (heat[idx]) and when it expires."},{line:9,note:"Dominance: an older value that is not larger than the new one can never win again. It leaves the window sooner and is no bigger."},{line:10,note:"Pop from the back while the back is dominated. Using <= (not <) keeps equal values from piling up."},{line:11,note:"The new index always joins at the back, so indices increase from front to back and values decrease."},{line:13,note:"Expiry: only the front can be out of the frame, because indices increase. One `if` is enough since at most one index leaves per step."},{line:14,note:"The first full frame ends at index width - 1; before that there is no answer to record. The front is the maximum."}],traceCardIds:["forge-monotonic-deque-trace-basic","forge-monotonic-deque-trace-equal","forge-monotonic-deque-trace-width-one","forge-monotonic-deque-trace-rising","forge-monotonic-deque-trace-falling"],commonBugs:["Storing values instead of indices makes expiry impossible to detect.","Popping with `<` instead of `<=` keeps duplicates; the deque still works but grows, and mistakes appear if you later rely on strict order.","Checking expiry with `front() < i - width` is off by one: the frame is [i - width + 1, i], so index i - width has already left.","Recording answers before `i >= width - 1` emits partial frames.","Scanning the frame for its maximum at each step is O(n * width) and times out on large inputs."]};e.s(["f",0,[t,n,i,u,p,s,a,o,r,c,g,l,d,h]],30869)},7532,92015,e=>{let t=["trace","cloze30","cloze70","blank"];function n(e,n){let i=t.indexOf(n);return t.slice(0,i).every(t=>e.passed.includes(t))}e.s(["f",0,t],92015),e.s(["i",0,()=>({passed:[],blankRuns:[]}),"G",0,n,"Y",0,function(e,t,i){return n(e,t)?{passed:e.passed.includes(t)?e.passed:[...e.passed,t],blankRuns:"blank"===t&&void 0!==i.seconds?[...e.blankRuns,{seconds:i.seconds,at:i.at}]:e.blankRuns}:e},"e",0,function(e,t){return!function(e,t){let n=e.blankRuns.filter(e=>e.seconds<=t).map(e=>e.at).sort((e,t)=>e-t);for(let e=0;e<n.length;++e)for(let t=e+1;t<n.length;++t)if(n[t]-n[e]>=1728e5)return!0;return!1}(e,t)?e.passed.includes("blank")?"inscribed":e.passed.length>0?"forging":"new":"ingrained"},"Z",0,function(e){return e>=4}],7532)},97406,e=>{var t=e.i(3060);let n={unseen:0,seen:.1,learning:.3,practiced:.55,mastered:.85,ingrained:1},i={E:1,M:2,H:3};function s(e,i){return e?n[(0,t.P)(e)]*(1-.2*function(e,n){return e.due<=0||(0,t.B)((0,t.P)(e))<(0,t.B)("learning")||n<=e.due?0:(e.due<=0||(0,t.B)((0,t.P)(e))<(0,t.B)("learning")||n<=e.due?0:Math.floor((n-e.due)/t.A))<Math.max(2,Math.floor((e.intervalDays||1)/2))?1:2}(e,i)):0}e.s(["p",0,function(e,t,n){let a=0,o=0;for(let r of e){let e=i[r.difficulty];a+=e*s(t[r.id],n),o+=e}return 0===o?0:a/o},"k",0,function(e,t,n){return 0===e.length?0:Math.round(100*(e.reduce((e,i)=>e+s(t[i],n),0)/e.length))/10}],97406)}])})();