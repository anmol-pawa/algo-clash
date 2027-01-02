(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,93432,7103,55105,45065,77421,7583,a=>{"use strict";var b=a.i(43476),c=a.i(71645);function d(a){return a.split("`").map((a,b)=>({code:b%2==1,text:a})).filter(a=>""!==a.text)}function e({text:a}){return(0,b.jsx)(b.Fragment,{children:d(a).map((a,c)=>a.code?(0,b.jsx)("code",{className:"rounded bg-black/40 px-1 font-mono text-[0.9em] [font-variant-ligatures:none]",children:a.text},c):(0,b.jsx)("span",{children:a.text},c))})}function f(a){return a.split("\n").map(a=>a.trim().replace(/\s+/g," ")).join("\n").replace(/\n+$/,"")}a.s(["K",0,(a,b,c)=>`${a}:${b}:${c}`,"h",0,d],7103),a.s(["f",0,e],55105);let g=a=>a.trim().replace(/\s+/g," ");function h(a,b,c){if(b.kind!==a.kind)throw Error(`response ${b.kind} does not match card ${a.id} (${a.kind})`);switch(a.kind){case"mcq":case"compilerError":return{correct:b.choice===a.answer,parts:[]};case"multi":{let c=[...new Set(b.choices)].sort(),d=[...a.answers].sort(),e=a.choices.map((a,b)=>c.includes(b)===d.includes(b));return{correct:e.every(Boolean),parts:e}}case"predict":case"trace":{let d=c[a.id]?.output;if(void 0===d)throw Error(`card ${a.id} has no computed output`);return{correct:f(b.text)===f(d),parts:[]}}case"parsons":{let c=b.lines.map(a=>a.trimEnd()),d=a.lines.map((a,b)=>c[b]===a.trimEnd());return{correct:c.length===a.lines.length&&d.every(Boolean),parts:d}}case"cloze":{let c=b.blanks,d=a.blanks.map((a,b)=>a.some(a=>g(a)===g(c[b]??"")));return{correct:d.every(Boolean),parts:d}}}}a.s(["J",0,"___","Y",0,function(a,b){let c=0;return a.replace(/___/g,()=>b[c++]??"")},"w",0,h],45065);var i=a.i(94801);function j({code:a,numbered:c}){let d=a.replace(/\n$/,"").split("\n");return(0,b.jsx)("pre",{className:"overflow-x-auto rounded border border-white/10 bg-black/40 p-3 font-mono [font-variant-ligatures:none] text-[13px] leading-5","aria-label":"code",children:d.map((a,d)=>(0,b.jsxs)("div",{children:[c&&(0,b.jsx)("span",{className:"mr-3 inline-block w-5 select-none text-right opacity-40",children:d+1}),a||" "]},d))})}let k=(a,b)=>`min-h-11 w-full rounded border px-3 py-2 text-left text-sm ${"right"===b?"border-emerald-400 bg-emerald-500/20":"wrong"===b?"border-rose-400 bg-rose-500/20":a?"border-[var(--accent)] bg-[var(--accent)]/15":"border-white/15 bg-black/25"}`;function l({card:a,computed:d,seed:f,locked:g,grade:h,onChange:m,onSubmit:n}){let[o,p]=(0,c.useState)(null),[q,r]=(0,c.useState)([]),[s,t]=(0,c.useState)(""),[u,v]=(0,c.useState)(()=>"cloze"===a.kind?a.blanks.map(()=>""):[]),w=(0,c.useMemo)(()=>"parsons"===a.kind?function(a,b){let c=a.lines.join("\n");for(let d=0;d<50;++d){let d=b.shuffle(a.lines);if(d.join("\n")!==c)return d}return[...a.lines].reverse()}(a,(0,i.f)(f)):[],[a,f]),x=(0,c.useMemo)(()=>{var b;return"choices"in a?(b=a.choices.length,(0,i.f)(f).shuffle(Array.from({length:b},(a,b)=>b))):[]},[a,f]),[y,z]=(0,c.useState)([]);if("mcq"===a.kind||"compilerError"===a.kind)return(0,b.jsxs)(b.Fragment,{children:["compilerError"===a.kind&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(j,{code:a.code,numbered:!0}),(0,b.jsxs)("div",{className:"rounded border border-rose-400/40 bg-rose-500/10 p-2 font-mono text-xs","data-testid":"diagnostic",children:[(0,b.jsx)("span",{className:"opacity-60",children:"g++ says: "}),d[a.id]?.diagnostic]})]}),(0,b.jsx)("div",{className:"flex flex-col gap-2",role:"radiogroup","aria-label":"choices",children:x.map(c=>(0,b.jsx)("button",{"data-choice":c,role:"radio","aria-checked":o===c,className:k(o===c,g?c===a.answer?"right":o===c?"wrong":"idle":"idle"),onClick:()=>{g||(p(c),m({kind:a.kind,choice:c}))},children:(0,b.jsx)(e,{text:a.choices[c]})},c))})]});if("multi"===a.kind)return(0,b.jsxs)("div",{className:"flex flex-col gap-2",role:"group","aria-label":"choices",children:[(0,b.jsx)("p",{className:"text-xs opacity-60",children:"Select all that apply."}),x.map(c=>(0,b.jsxs)("button",{"data-choice":c,role:"checkbox","aria-checked":q.includes(c),className:k(q.includes(c),g?h?.parts[c]?"right":"wrong":"idle"),onClick:()=>(a=>{if(g)return;let b=q.includes(a)?q.filter(b=>b!==a):[...q,a];r(b),m(b.length?{kind:"multi",choices:b}:null)})(c),children:[(0,b.jsx)("span",{className:"mr-2 font-mono",children:q.includes(c)?"[x]":"[ ]"}),(0,b.jsx)(e,{text:a.choices[c]})]},c))]});if("predict"===a.kind||"trace"===a.kind)return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(j,{code:a.code}),(0,b.jsxs)("label",{className:"flex flex-col gap-1 text-xs",children:[(0,b.jsx)("span",{className:"opacity-70",children:"Program output (one line per output line)"}),(0,b.jsx)("textarea",{className:"min-h-24 rounded border border-white/15 bg-black/40 p-2 font-mono text-sm",value:s,disabled:g,rows:"trace"===a.kind?1:3,onChange:b=>{t(b.target.value),m(b.target.value.trim()?{kind:a.kind,text:b.target.value}:null)},onKeyDown:a=>{"Enter"===a.key&&(a.ctrlKey||a.metaKey)&&n()}})]}),g&&h&&!h.correct&&(0,b.jsxs)("div",{className:"rounded border border-emerald-400/50 bg-emerald-500/10 p-2 font-mono text-xs","data-testid":"expected",children:["Real output: ",d[a.id]?.output?.trimEnd().replace(/\n/g," ⏎ ")]})]});if("parsons"===a.kind)return(0,b.jsxs)("div",{className:"grid gap-3 sm:grid-cols-2",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("h4",{className:"mb-1 font-display text-xs uppercase tracking-wider opacity-70",children:"Lines"}),(0,b.jsx)("div",{className:"flex flex-col gap-1",children:w.map((a,c)=>(0,b.jsx)("button",{disabled:y.includes(c)||g,className:"min-h-11 rounded border border-white/15 bg-black/30 whitespace-pre-wrap px-2 text-left font-mono text-xs [font-variant-ligatures:none] disabled:opacity-25",onClick:()=>(a=>{if(g||y.includes(a))return;let b=[...y,a];z(b),m(b.length===w.length?{kind:"parsons",lines:b.map(a=>w[a])}:null)})(c),children:a},c))})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("h4",{className:"mb-1 font-display text-xs uppercase tracking-wider opacity-70",children:"Your program (tap a line to remove it)"}),(0,b.jsxs)("div",{className:"flex flex-col gap-1","data-testid":"parsons-answer",children:[y.map((a,c)=>{let d=g&&h?h.parts[c]?"right":"wrong":"idle";return(0,b.jsx)("button",{className:`${k(!1,d)} whitespace-pre-wrap font-mono text-xs [font-variant-ligatures:none]`,onClick:()=>{g||(z(y.filter((a,b)=>b!==c)),m(null))},children:w[a]},c)}),0===y.length&&(0,b.jsx)("p",{className:"rounded border border-dashed border-white/20 p-3 text-xs opacity-60",children:"Tap lines on the left in the order they should run."})]})]})]});let A=a.template.replace(/\n$/,"").split("___");return(0,b.jsx)("pre",{className:"overflow-x-auto rounded border border-white/10 bg-black/40 p-3 font-mono [font-variant-ligatures:none] text-[12px] leading-6","aria-label":"code with blanks",children:A.map((a,c)=>(0,b.jsxs)("span",{children:[a,c<A.length-1&&(0,b.jsx)("input",{"aria-label":`blank ${c+1}`,className:`mx-0.5 h-7 min-w-10 rounded border bg-black/60 px-1 text-center font-mono [font-variant-ligatures:none] text-[13px] ${g&&h?h.parts[c]?"border-emerald-400":"border-rose-400":"border-[var(--accent)]"}`,style:{width:`${u[c].length+3}ch`},value:u[c],disabled:g,autoCapitalize:"off",autoCorrect:"off",spellCheck:!1,onChange:a=>{var b;let d;b=a.target.value,(d=u.slice())[c]=b,v(d),m(d.every(a=>a.trim())?{kind:"cloze",blanks:d}:null)},onKeyDown:a=>{"Enter"===a.key&&n()}})]},c))})}a.s(["f",0,function({cards:a,computed:d,size:f=5,seed:g=1,onFinish:j}){let k=(0,c.useMemo)(()=>(function(a,b,c,d=new Set){let e=c.shuffle(a.filter(a=>!d.has(a.id))),f=c.shuffle(a.filter(a=>d.has(a.id)));return[...e,...f].slice(0,b)})(a,f,(0,i.f)(g)),[a,f,g]),[m,n]=(0,c.useState)(0),[o,p]=(0,c.useState)(null),[q,r]=(0,c.useState)(null),[s,t]=(0,c.useState)({total:0,correct:0,xp:0,bestStreak:0}),[u,v]=(0,c.useState)(0),[w,x]=(0,c.useState)(!1),[y,z]=(0,c.useState)(0),A=k[m],B=()=>{if(!o||q)return;let a=h(A,o,d),b=a.correct?u+1:0;r(a),v(b),t(c=>{var d;return{total:c.total+1,correct:c.correct+ +!!a.correct,xp:c.xp+(d=a.correct,d?15+Math.min(5,Math.max(0,u)):2),bestStreak:Math.max(c.bestStreak,b)}})};return w?(0,b.jsxs)("section",{className:"panel mx-auto flex w-full min-w-0 max-w-xl flex-col gap-3 p-4","aria-label":"Card results","data-testid":"card-results",children:[(0,b.jsx)("h2",{className:"font-display text-xl text-[var(--gold)]",children:s.correct===s.total?"Flawless!":"Encounter cleared"}),(0,b.jsxs)("p",{className:"text-sm",children:[s.correct," / ",s.total," correct · best streak ",s.bestStreak," · ",(0,b.jsxs)("strong",{className:"text-[var(--gold)]",children:["+",s.xp," XP"]})]}),(0,b.jsx)("button",{className:"px-btn px-btn-primary min-h-11 px-4",onClick:()=>{z(y+1),n(0),p(null),r(null),t({total:0,correct:0,xp:0,bestStreak:0}),v(0),x(!1)},children:"Again"})]}):(0,b.jsxs)("section",{className:"panel mx-auto flex w-full min-w-0 max-w-2xl flex-col gap-3 p-4","aria-label":"Concept card",children:[(0,b.jsxs)("header",{className:"flex items-center justify-between text-xs",children:[(0,b.jsxs)("span",{className:"font-display uppercase tracking-wider opacity-70",children:["Card ",m+1," / ",k.length]}),(0,b.jsxs)("span",{children:["Streak ",u," · ",s.xp," XP"]})]}),(0,b.jsx)("h2",{className:"font-display text-lg text-[var(--gold)]",children:(0,b.jsx)(e,{text:A.prompt})}),(0,b.jsx)(l,{card:A,computed:d,seed:131*g+m+7919*y,locked:!!q,grade:q,onChange:p,onSubmit:B},A.id+m),q?(0,b.jsxs)("div",{className:`rounded border p-3 text-sm ${q.correct?"border-emerald-400/60 bg-emerald-500/10":"border-rose-400/60 bg-rose-500/10"}`,role:"status","data-testid":"feedback",children:[(0,b.jsx)("strong",{children:q.correct?"Correct!":"Not quite."})," ",(0,b.jsx)(e,{text:A.explanation})]}):null,(0,b.jsx)("div",{className:"flex justify-end gap-2",children:q?(0,b.jsx)("button",{className:"px-btn px-btn-primary min-h-11 px-5",onClick:()=>{if(m+1>=k.length){x(!0),j?.(s);return}n(m+1),p(null),r(null)},children:m+1>=k.length?"Finish":"Next"}):(0,b.jsx)("button",{className:"px-btn px-btn-primary min-h-11 px-5",disabled:!o,onClick:B,children:"Check"})})]})}],93432);var m=a.i(82134);let n=`#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    long long pouchSum(vector<int> coins, int minValue) {
        long long total = 0;
        for (const auto& coin : coins) {
            if (coin >= minValue) total += coin;
        }
        return total;
    }
};
`,o=[{id:"forge-accumulate-trace-basic",kind:"trace",region:"R0",tags:["forge","accumulate","trace"],prompt:"What does this program print?",code:`${n}
int main() {
    cout << Solution().pouchSum({5, 1, 7, 3}, 4) << "\\n";
}
`,explanation:"The 5 and the 7 pass the filter (>= 4); the 1 and the 3 are skipped. 5 + 7 = 12."},{id:"forge-accumulate-trace-boundary",kind:"trace",region:"R0",tags:["forge","accumulate","boundary"],prompt:"Every coin equals minValue. What is printed?",code:`${n}
int main() {
    cout << Solution().pouchSum({4, 4, 4}, 4) << "\\n";
}
`,explanation:'"At least" means >=, so a coin exactly equal to minValue is accepted: 4 + 4 + 4 = 12. With a strict > the answer would be 0.'},{id:"forge-accumulate-trace-wide",kind:"trace",region:"R0",tags:["forge","accumulate","long-long"],prompt:"Two heavy coins. What is printed?",code:`${n}
int main() {
    cout << Solution().pouchSum({2000000000, 2000000000}, 1) << "\\n";
}
`,explanation:"The total 4,000,000,000 is more than an int can hold (about 2.1 billion), but `total` is a long long, so the sum is exact. An `int total` would overflow."},{id:"forge-accumulate-trace-adds",kind:"trace",region:"R0",tags:["forge","accumulate","loop"],prompt:"The loop is instrumented with two counters. Which pair of numbers is printed (looked at, added)?",code:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> coins = {5, 1, 7, 3, 4};
    int minValue = 4;
    long long total = 0;
    int looked = 0, added = 0;
    for (const auto& coin : coins) {
        ++looked;
        if (coin >= minValue) {
            total += coin;
            ++added;
        }
    }
    cout << looked << " " << added << "\\n";
}
`,explanation:"The loop looks at all 5 coins. The 5, the 7 and the 4 pass (>= 4), the 1 and the 3 do not, so the addition runs 3 times."},{id:"forge-accumulate-trace-empty",kind:"trace",region:"R0",tags:["forge","accumulate","edge"],prompt:"No coin reaches minValue. What is printed?",code:`${n}
int main() {
    cout << Solution().pouchSum({1, 2, 3}, 10) << " " << Solution().pouchSum({}, 0) << "\\n";
}
`,explanation:"Nothing passes the filter and an empty pouch has nothing to loop over, so `total` keeps its initial 0 both times. Initialising the accumulator to 0 is what makes the empty case free."}],p=[{maxN:10,fits:"O(n!)",patterns:"permutations, brute-force search"},{maxN:20,fits:"O(2^n)",patterns:"subsets, bitmask DP, meet in the middle"},{maxN:500,fits:"O(n^3)",patterns:"triple loops, Floyd–Warshall, interval DP"},{maxN:5e3,fits:"O(n^2)",patterns:"pair loops, 2-D DP"},{maxN:1e6,fits:"O(n log n)",patterns:"sorting, heaps, binary search per element, segment trees"},{maxN:1e8,fits:"O(n)",patterns:"one pass, prefix sums, two pointers, sieve"},{maxN:1/0,fits:"O(log n) or O(1)",patterns:"binary search, closed-form maths"}];function q(a){var b,c;let d,e,f,g,h,i=a.k??0;if(!(a.a>=1)||!(a.b>1)||a.c<0||i<0)throw RangeError("need a ≥ 1, b > 1, c ≥ 0, k ≥ 0");let j=Math.log(a.a)/Math.log(a.b);return 1e-9>Math.abs(a.c-j)?(d=a.c,e=i+1,f=2):a.c<j?(d=j,e=0,f=1):(d=a.c,e=i,f=3),{nExp:d,logExp:e,case:f,theta:(b=d,c=e,g=a=>1e-9>Math.abs(a-Math.round(a))?String(Math.round(a)):a.toFixed(3).replace(/0+$/,""),h=[],Math.abs(b)>1e-9&&h.push(1e-9>Math.abs(b-1)?"n":`n^${g(b)}`),Math.abs(c)>1e-9&&h.push(1e-9>Math.abs(c-1)?"log n":`log^${g(c)} n`),`Θ(${h.length?h.join(" "):"1"})`)}}let r=[{id:"r1-drop-constants",kind:"mcq",region:"R1",tags:["big-o"],prompt:"A loop nest does exactly 3n² + 50n + 7 basic steps. Which bound is the tightest one a reviewer expects you to state?",choices:["O(n)","O(n²)","O(n³)","O(3n²)"],answer:1,explanation:"Big-O keeps the fastest-growing term and drops constant factors and lower terms: for large n the n² term dominates, so the cost is O(n²). `O(3n²)` is true but not written that way, and O(n³) is a valid upper bound but not tight."},{id:"r1-triangle-loop",kind:"predict",region:"R1",tags:["loops","counting"],prompt:"How many times does the counter increase? (Then notice: this is n(n-1)/2, so the loop is O(n²).)",code:`#include <iostream>
int main() {
    int n = 10, count = 0;
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < i; ++j)
            ++count;
    std::cout << count << '\\n';
}
`,explanation:"The inner loop runs i times for each i, so the total is 0 + 1 + … + (n-1) = n(n-1)/2. A dependent inner bound does not make the loop cheaper in Big-O: n²/2 is still Θ(n²)."},{id:"r1-halving-loop",kind:"predict",region:"R1",tags:["loops","log"],prompt:"What does this program print?",code:`#include <iostream>
int main() {
    int n = 1000, steps = 0;
    while (n > 1) {
        n /= 2;
        ++steps;
    }
    std::cout << steps << '\\n';
}
`,explanation:"Each pass halves n, so the number of passes is about log₂ n (log₂ 1000 ≈ 9.97, and integer division rounds down along the way). A loop that divides or multiplies its variable by a constant factor is O(log n)."},{id:"r1-sqrt-loop",kind:"predict",region:"R1",tags:["loops","sqrt"],prompt:"What does this program print?",code:`#include <iostream>
int main() {
    long long n = 1000000;
    int steps = 0;
    for (long long d = 1; d * d <= n; ++d) ++steps;
    std::cout << steps << '\\n';
}
`,explanation:"The loop stops when d² exceeds n, so it runs about √n times (√1 000 000 = 1000). Trial division up to √n is the classic O(√n) loop."},{id:"r1-amortized-push",kind:"mcq",region:"R1",tags:["amortised","vector"],prompt:"A std::vector doubles its capacity when full. What is the amortised cost of one push_back, and the worst-case cost of a single one?",choices:["Amortised O(1); a single push_back can cost O(n) when it reallocates","Amortised O(log n); a single push_back always costs O(log n)","Amortised O(n); a single push_back always costs O(n)","Amortised O(1); a single push_back always costs O(1)"],answer:0,explanation:"Reallocation copies all n elements, but it happens after 1, 2, 4, 8, … pushes, so n pushes copy at most 1 + 2 + 4 + … + n < 2n elements in total. Spread over n pushes that is O(1) each, even though one unlucky push costs O(n). Say 'amortised' out loud in interviews."},{id:"r1-sort-then-scan",kind:"mcq",region:"R1",tags:["big-o","sorting"],prompt:"An algorithm sorts n numbers with std::sort and then makes one linear pass. What is the total time?",choices:["O(n)","O(n log n)","O(n²)","O(n log² n)"],answer:1,explanation:"Costs of sequential steps add, and the larger one wins: O(n log n) + O(n) = O(n log n). Sorting is the bottleneck, which is why 'sort first' is only a good idea when n log n fits the budget."},{id:"r1-bsearch-in-loop",kind:"mcq",region:"R1",tags:["big-o","nested"],prompt:"For each of the n values in an unsorted array, the code runs a binary search over a second sorted array of size n. What is the total time?",choices:["O(log n)","O(n)","O(n log n)","O(n²)"],answer:2,explanation:"Costs of nested work multiply: n iterations times O(log n) per search is O(n log n). (If the second array were also searched linearly, it would be O(n²).)"},{id:"r1-recursion-space",kind:"mcq",region:"R1",tags:["space","recursion"],prompt:"A recursive function walks a linked list of n nodes, making one call per node and allocating nothing. What is its extra space?",choices:["O(1)","O(log n)","O(n), because each pending call keeps a stack frame","O(n²)"],answer:2,explanation:"Space counts the call stack too. n nested calls are alive at the deepest point, so the extra space is O(n), and a long list can overflow the stack. Rewriting it as a loop gives O(1) extra space."},{id:"r1-which-linear",kind:"multi",region:"R1",tags:["big-o"],prompt:"Select every snippet that is O(n) in the worst case, where n is the vector's size.",choices:["One pass summing all elements","Two separate passes, one after the other","A pass that calls v.insert(v.begin(), x) at every step","Counting the frequency of each value with an unordered_map (average case)"],answers:[0,1,3],explanation:"Sequential passes add: 2n is still O(n), and a hash-map count is O(1) average per element. Inserting at the front of a vector shifts every element, so doing it n times costs O(n²)."}],s=p.map(a=>a.fits),t=[8,20,400,3e3,2e5,4e7].map((a,b)=>{let c=function(a){if(!(a>=1))throw RangeError("n must be at least 1");return p.find(b=>a<=b.maxN)}(a),d=s.indexOf(c.fits),e=[...new Set([d,d+1,d-1,d>=3?0:6].filter(a=>a>=0&&a<s.length))].sort((a,b)=>a-b).map(a=>s[a]),f=a>=1e3?a.toLocaleString("en-US").replace(/,/g," "):String(a);return{id:`r1-budget-${b+1}`,kind:"mcq",region:"R1",tags:["constraints","budget"],prompt:`A problem says 1 ≤ n ≤ ${f} and allows 1–2 seconds. What is the slowest complexity class you can afford?`,choices:e,answer:e.indexOf(c.fits),explanation:`About 10⁸ simple operations fit in a second, so ${c.fits} is the slowest class that fits at n = ${f}. Typical patterns at this size: ${c.patterns}. Reading the constraints first tells you which algorithm the setter expects.`}}),u=[{name:"T(n) = T(n/2) + 1",rec:{a:1,b:2,c:0},where:"binary search"},{name:"T(n) = 2T(n/2) + n",rec:{a:2,b:2,c:1},where:"merge sort"},{name:"T(n) = 2T(n/2) + 1",rec:{a:2,b:2,c:0},where:"tree traversal / build a heap top-down"},{name:"T(n) = T(n/2) + n",rec:{a:1,b:2,c:1},where:"quickselect with perfect pivots"},{name:"T(n) = 4T(n/2) + n",rec:{a:4,b:2,c:1},where:"naive polynomial multiply by splitting"},{name:"T(n) = 3T(n/2) + n",rec:{a:3,b:2,c:1},where:"Karatsuba"}].map((a,b)=>{let c=q(a.rec).theta,d=["Θ(log n)","Θ(n)","Θ(n log n)","Θ(n^2)","Θ(n^1.585)"],e=d.filter(a=>a===c||"Θ(n^1.585)"!==a&&d.indexOf(a)!==(d.indexOf(c)+3)%d.length).slice(0,4);e.includes(c)||(e[e.length-1]=c);let f=q(a.rec),g=1===f.case?"the leaves dominate: the work grows geometrically toward the bottom of the recursion tree":2===f.case?"every level of the recursion tree does the same total work, so multiply that work by the number of levels":"the root dominates: the work shrinks geometrically down the recursion tree";return{id:`r1-recurrence-${b+1}`,kind:"mcq",region:"R1",tags:["recurrence","master-theorem"],prompt:`Solve ${a.name} (with T(1) = 1). Where have you seen it? ${a.where}.`,choices:e,answer:e.indexOf(c),explanation:`With a = ${a.rec.a}, b = ${a.rec.b} the leaves cost n^${+(Math.log(a.rec.a)/Math.log(a.rec.b)).toFixed(3)} and the combine step is n^${a.rec.c}; ${g}. The answer is ${c}.`}}),v=[...r,...t,...u],w=[{id:"r2-hash-signal",kind:"mcq",region:"R2",tags:["hashing","recognition"],prompt:"Which phrase in a problem statement most strongly suggests a hash map or set?",choices:["The array is sorted in ascending order","Report the first value that has appeared before","Find the contiguous block with the largest total","Do it in place with O(1) extra memory"],answer:1,explanation:"'Appeared before', 'pair summing to', 'group by' and 'count how many' are lookup questions: remember what you have seen. Sorted input points to two pointers or binary search, a best contiguous block to Kadane, and O(1) extra memory rules the hash table out."},{id:"r2-hash-cost",kind:"mcq",region:"R2",tags:["hashing","big-o"],prompt:"A pair-sum scan stores every value in an unordered_set and looks up target - x for each x. What are the time and extra space?",choices:["O(n) average time, O(n) space","O(n log n) time, O(1) space","O(n²) time, O(n) space","O(n) worst-case time, O(1) space"],answer:0,explanation:"Each of the n lookups and inserts is O(1) on average, so the pass is O(n), and the set can hold n values. The worst case degrades if many keys collide, which is why interviewers want 'average' said out loud."},{id:"r2-map-bracket-insert",kind:"predict",region:"R2",tags:["unordered_map","operator-brackets"],prompt:"What does this program print?",code:`#include <iostream>
#include <unordered_map>

int main() {
    std::unordered_map<int, int> m;
    m[1] = 10;
    int a = m[2];            // read a key that is missing
    std::cout << a << ' ' << m.size() << '\\n';
}
`,explanation:"`operator[]` inserts a missing key with a value-initialised `0`, so reading key 2 both returns 0 and grows the map to two entries. Use `find` or `count` to ask without inserting."},{id:"r2-count-loop",kind:"predict",region:"R2",tags:["frequency-map"],prompt:"What does this program print?",code:`#include <iostream>
#include <string>
#include <unordered_map>

int main() {
    std::string s = "banana";
    std::unordered_map<char, int> freq;
    for (char c : s) ++freq[c];
    std::cout << freq['a'] << ' ' << freq['n'] << ' ' << freq['b'] << ' ' << freq.size() << '\\n';
}
`,explanation:"'a' appears 3 times, 'n' twice, 'b' once, and there are 3 distinct letters. `++freq[c]` is the standard frequency idiom because a missing key starts at 0."},{id:"r2-pair-complement",kind:"parsons",region:"R2",tags:["pair-sum","parsons"],prompt:"Order the lines so the program prints the index pair (2 sum to 9) found in one pass.",lines:["#include <iostream>","#include <unordered_map>","#include <vector>","int main() {","    std::vector<int> a = {2, 7, 11, 15};","    std::unordered_map<int, int> idx;","    for (int i = 0; i < 4; ++i) {","        auto it = idx.find(9 - a[i]);","        if (it != idx.end()) { std::cout << it->second << ' ' << i << \"\\n\"; break; }","        idx[a[i]] = i;","    }","}"],explanation:"Look the complement up first, then insert the current value. Inserting before the lookup would let an element pair with itself (for example target 8 with a 4 in the array)."},{id:"r2-set-insert-result",kind:"predict",region:"R2",tags:["unordered_set","duplicates"],prompt:"What does this program print? (insert returns a pair whose .second says whether a new element was added.)",code:`#include <iostream>
#include <unordered_set>

int main() {
    std::unordered_set<int> s;
    int values[] = {5, 3, 5, 8, 3};
    for (int v : values) std::cout << s.insert(v).second;
    std::cout << '\\n';
}
`,explanation:"The first 5, 3 and 8 are new (1), the repeated 5 and 3 are not (0). Checking `insert(v).second` finds the first duplicate in a single hash operation per element."},{id:"r2-hash-pair-order",kind:"mcq",region:"R2",tags:["pair-sum","hashing"],prompt:"In the one-pass pair-sum loop, why do you look up the complement before inserting the current value?",choices:["So an element cannot pair with itself","Because insert invalidates every iterator","To keep the map sorted","It makes the lookup O(1) instead of O(log n)"],answer:0,explanation:"If x were inserted first, target - x could match x itself when target = 2x, counting one element as a pair. Looking first only sees earlier elements, and every valid pair is still found when its later element arrives."},{id:"r2-find-vs-count",kind:"multi",region:"R2",tags:["unordered_map","api"],prompt:"Select every expression that tests whether key k is in an unordered_map m WITHOUT inserting it.",choices:["m.count(k) > 0","m.find(k) != m.end()","m[k] != 0","m.contains(k)  (C++20)","m.at(k) != 0"],answers:[0,1,3],explanation:"`count`, `find` and C++20 `contains` only look. `m[k]` inserts a zero when the key is missing, and `m.at(k)` throws std::out_of_range instead of answering false."},{id:"r2-hash-key-sorted",kind:"cloze",region:"R2",tags:["grouping","canonical-key"],prompt:"Fill the blanks so the program groups anagrams under a sorted-letters key and prints how many groups there are.",template:`#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<std::string> words = {"eat", "tea", "tan", "ate", "nat", "bat"};
    std::unordered_map<std::string, std::vector<std::string>> groups;
    for (const auto& w : words) {
        std::string key = w;
        ___(key.begin(), key.end());
        groups[key].___(w);
    }
    std::cout << groups.size() << "\\n";
}
`,blanks:[["std::sort","sort"],["push_back","emplace_back"]],explanation:"The sorted letters are the same for every anagram of a word, so they make a canonical key; each group collects its words in a vector. Three keys (aet, ant, abt) give three groups."},{id:"r2-hash-const-bracket",kind:"compilerError",region:"R2",tags:["const","unordered_map","compiler-errors"],prompt:"This helper does not compile. What is the cause?",code:`#include <string>
#include <unordered_map>

int countOf(const std::unordered_map<std::string, int>& m, const std::string& k) {
    return m[k];
}

int main() {
    std::unordered_map<std::string, int> m{{"a", 1}};
    return countOf(m, "a");
}
`,choices:["operator[] may insert, so it cannot be called on a const map","The key must be a char, not a string","countOf must return a reference","unordered_map needs a custom hash for string"],answer:0,explanation:"`operator[]` is a non-const member because it can insert. For a const map use `find` (then `it->second`), `count`, or `at(k)` if throwing on a missing key is acceptable."},{id:"r2-hash-chain-start",kind:"mcq",region:"R2",tags:["hash-set","longest-consecutive"],prompt:"Longest consecutive run using an unordered_set: why is it O(n) even though a while loop sits inside the for loop?",choices:["Only values whose x - 1 is absent start a run, so each element is walked once","The while loop runs at most 26 times","The set keeps its elements sorted","Hash lookups cost O(1) so loops are free"],answer:0,explanation:"A run is only walked from its first element, and the walk visits each of its members once. Every element belongs to exactly one run, so the total over all starts is n steps plus n set lookups."},{id:"r2-hash-iteration-order",kind:"mcq",region:"R2",tags:["unordered_map","pitfalls"],prompt:"A solution prints the contents of an unordered_map by iterating it. What can you rely on?",choices:["Nothing: the order is unspecified, so sort first if the order matters","Keys come out in insertion order","Keys come out in ascending order","Keys come out in the order of their hash values, which is portable"],answer:0,explanation:"The order depends on the implementation, the bucket count and the history of inserts. For deterministic output copy to a vector and sort, or use std::map (ordered, O(log n) per operation)."},{id:"r2-tp-signal",kind:"mcq",region:"R2",tags:["two-pointers","recognition"],prompt:"Which statement is the best fit for two pointers moving inward from both ends?",choices:["Given a sorted array, find two values that add to a target using O(1) extra memory","Count subarrays whose sum equals k, with negative values","Group words made of the same letters","Find the largest sum of a contiguous block"],answer:0,explanation:"Sorted input plus a pair target plus a memory limit is the textbook case. The other three are prefix sums + hash map, hash grouping and Kadane."},{id:"r2-tp-why-move",kind:"mcq",region:"R2",tags:["two-pointers","correctness"],prompt:"In the sorted pair-sum scan, a[l] + a[r] is smaller than the target. Which pointer moves and why?",choices:["l moves right: a[l] with anything at or left of r is even smaller, so a[l] cannot be in an answer","r moves left: it makes the sum smaller","Both move: the pair is useless","Neither: stop and report no pair"],answer:0,explanation:"Because the array is sorted, a[r] is the largest value still available to pair with a[l]. If even that is too small, a[l] has no partner. Discarding it keeps the search space shrinking by one each step."},{id:"r2-tp-sorted-pair",kind:"trace",region:"R2",tags:["two-pointers","trace"],prompt:"What does this program print (the number of loop iterations)?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {1, 2, 4, 7, 11, 15};
    int target = 15, l = 0, r = 5, steps = 0;
    while (l < r) {
        ++steps;
        int s = a[l] + a[r];
        if (s == target) break;
        if (s < target) ++l; else --r;
    }
    std::cout << steps << '\\n';
}
`,explanation:"The scan tests (1,15) too big, (1,11) too small, (2,11) too small, (4,11) = 15 found: four iterations. Each step either finds the pair or drops an element, so there are never more than n - 1 steps."},{id:"r2-tp-compact",kind:"predict",region:"R2",tags:["two-pointers","in-place"],prompt:"What does this program print?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {3, 0, 3, 5, 0, 5};
    int write = 0;
    for (int read = 0; read < 6; ++read)
        if (a[read] != 0) a[write++] = a[read];
    std::cout << write << ' ' << a[0] << a[1] << a[2] << a[3] << '\\n';
}
`,explanation:"Four non-zero values are kept in order (3, 3, 5, 5), so write ends at 4 and the first four cells read 3355. The tail still holds old values; a real solution zero-fills it or just returns the length."},{id:"r2-tp-compact-order",kind:"parsons",region:"R2",tags:["two-pointers","parsons"],prompt:"Order the lines so the program removes the zeros in place and prints the new length.",lines:["#include <iostream>","#include <vector>","int main() {","    std::vector<int> a = {0, 1, 0, 2, 3};","    int write = 0;","    for (int read = 0; read < 5; ++read) {","        if (a[read] != 0) a[write++] = a[read];","    }",'    std::cout << write << "\\n";',"}"],explanation:"Initialise the write pointer before the loop, copy kept values forward as the read pointer scans, and print the count after the loop. Printing before the loop ends would show 0."},{id:"r2-tp-dedupe-3sum",kind:"mcq",region:"R2",tags:["two-pointers","3sum"],prompt:"In 3Sum (sort, fix i, scan l and r), what stops the same trio from being reported twice?",choices:["Skip equal values at i, and after a hit move l and r past equal neighbours","Store every trio in a vector and rely on == to dedupe","Use only one pointer","Nothing: duplicates are impossible after sorting"],answer:0,explanation:"Sorted equal values sit next to each other, so skipping them at the fixed index and after each hit removes duplicate trios in O(1) per skip. This keeps the total at O(n²) without a set of vectors."},{id:"r2-tp-water-move",kind:"mcq",region:"R2",tags:["two-pointers","container-water"],prompt:"Container with most water: at each step you move one pointer. Which one, and why is it safe?",choices:["The one at the shorter wall: the shorter wall limits every container it can still form, and width only shrinks","The one at the taller wall: it shrinks the width faster","Always the left one","Whichever gives the larger next area, found by looking ahead"],answer:0,explanation:"Area = width × min(heights). Keeping the shorter wall and moving the taller one only reduces width while the height limit stays at most the short wall, so no better container uses that short wall. Move it and continue."},{id:"r2-tp-trap-cost",kind:"mcq",region:"R2",tags:["two-pointers","trapping-rain-water","big-o"],prompt:"Trapping rain water with two pointers and a running maximum from each side: time and extra space?",choices:["O(n) time, O(1) space","O(n log n) time, O(n) space","O(n²) time, O(1) space","O(n) time, O(n) space"],answer:0,explanation:"One pass moves the pointer on the side with the smaller maximum, and the water above that cell is that maximum minus its height. Two integers for the maxima are all the extra memory; the O(n)-space version stores prefix and suffix maxima arrays."},{id:"r2-tp-dutch",kind:"trace",region:"R2",tags:["two-pointers","dutch-flag"],prompt:"What does this program print (the array after one pass of the three-pointer partition)?",code:`#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> a = {2, 0, 1, 2, 0, 1};
    int lo = 0, i = 0, hi = 5;
    while (i <= hi) {
        if (a[i] == 0) std::swap(a[lo++], a[i++]);
        else if (a[i] == 2) std::swap(a[i], a[hi--]);
        else ++i;
    }
    for (int x : a) std::cout << x;
    std::cout << '\\n';
}
`,explanation:"Zeros are swapped toward the front, twos toward the back, ones are skipped. After the pass the array is sorted: 001122. When a 2 is swapped in from the end, i does not advance because the value that arrived has not been checked."},{id:"r2-tp-boats",kind:"mcq",region:"R2",tags:["two-pointers","greedy"],prompt:"Boats carry at most two people and a weight limit. Sorted weights, lightest at l and heaviest at r. The pair does not fit. What do you do?",choices:["Send the heaviest alone and move r left","Send the lightest alone and move l right","Move both pointers","Swap them and retry"],answer:0,explanation:"If the heaviest cannot ride with the lightest, it cannot ride with anyone, so it takes its own boat. If they do fit, pair them and move both. Each step uses one boat, giving O(n log n) with the sort."},{id:"r2-tp-palindrome-skip",kind:"cloze",region:"R2",tags:["two-pointers","palindrome"],prompt:"Fill the blanks so it prints 1 when the string is a palindrome after ignoring non-letters.",template:`#include <cctype>
#include <iostream>
#include <string>

int main() {
    std::string s = "ab,Ba";
    int l = 0, r = static_cast<int>(s.size()) - 1;
    bool ok = true;
    while (l < r) {
        if (!std::isalpha(static_cast<unsigned char>(s[l]))) { ++l; continue; }
        if (!std::isalpha(static_cast<unsigned char>(s[r]))) { ___; continue; }
        if (std::tolower(static_cast<unsigned char>(s[l])) != std::tolower(static_cast<unsigned char>(s[r]))) ok = false;
        ++l;
        ___;
    }
    std::cout << ok << "\\n";
}
`,blanks:[["--r"],["--r"]],explanation:"Move the pointer that sits on a junk character; when both point at letters, compare them case-insensitively and then step both inward. Casting to unsigned char keeps isalpha and tolower defined for every char value."},{id:"r2-tp-sort-cost",kind:"mcq",region:"R2",tags:["two-pointers","big-o","sorting"],prompt:"Unsorted input: sort the array, then run the two-pointer pair scan. What is the total time?",choices:["O(n log n)","O(n)","O(n²)","O(log n)"],answer:0,explanation:"Sequential steps add and the larger one wins: the sort is O(n log n), the scan O(n). If you need the original indices of the pair, sorting loses them unless you sort indices instead, and a hash map is simpler."},{id:"r2-ps-signal",kind:"mcq",region:"R2",tags:["prefix-sum","recognition"],prompt:"An array never changes, and you must answer 10^5 queries, each asking for the sum between two positions. Which technique?",choices:["Prefix sums: O(n) to build, O(1) per query","Re-sum the range for each query: O(n) per query","A sliding window","A monotonic stack"],answer:0,explanation:"Many range-sum queries on fixed data is the prefix-sum signal. Re-summing costs O(n·q) = 10^10 here, far over budget."},{id:"r2-ps-build",kind:"predict",region:"R2",tags:["prefix-sum"],prompt:"What does this program print?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {2, 5, 1, 4};
    std::vector<int> pre(a.size() + 1, 0);
    for (std::size_t i = 0; i < a.size(); ++i) pre[i + 1] = pre[i] + a[i];
    for (int x : pre) std::cout << x << ' ';
    std::cout << '\\n';
}
`,explanation:"pre[i] is the sum of the first i elements, so the table is 0, 2, 7, 8, 12 (the leading 0 is the empty prefix). Its length is n + 1, which is what makes the range formula uniform."},{id:"r2-ps-range",kind:"cloze",region:"R2",tags:["prefix-sum","cloze"],prompt:"Fill the blanks so it prints the sum of a[1..3] (inclusive) using the prefix table.",template:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {2, 5, 1, 4, 9};
    std::vector<int> pre = {0, 2, 7, 8, 12, 21};
    int l = 1, r = 3;
    std::cout << pre[___] - pre[___] << "\\n";
}
`,blanks:[["r + 1","r+1","4"],["l","1"]],explanation:"sum(a[l..r]) = pre[r + 1] - pre[l]. Here 12 - 2 = 10 = 5 + 1 + 4. Using pre[r] would drop the last element: the classic off-by-one."},{id:"r2-ps-subk-seed",kind:"mcq",region:"R2",tags:["prefix-sum","subarray-sum-k"],prompt:"Counting subarrays with sum k via prefix sums and a map. Why is the map initialised with {0: 1}?",choices:["So subarrays starting at index 0 are counted: they need the empty prefix 0","To avoid a division by zero","Because the map cannot be empty","To count the empty subarray in the answer"],answer:0,explanation:"A subarray a[0..i] has sum pre[i + 1] - 0, so it matches when pre[i + 1] - k equals the empty prefix. Without the seed, every subarray beginning at the front is missed and small tests may still pass."},{id:"r2-ps-subk-trace",kind:"predict",region:"R2",tags:["prefix-sum","subarray-sum-k"],prompt:"What does this program print (the number of subarrays with sum 3)?",code:`#include <iostream>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> a = {1, 2, 3, -3, 3};
    int k = 3;
    std::unordered_map<int, int> seen{{0, 1}};
    int pre = 0, answer = 0;
    for (int x : a) {
        pre += x;
        auto it = seen.find(pre - k);
        if (it != seen.end()) answer += it->second;
        ++seen[pre];
    }
    std::cout << answer << '\\n';
}
`,explanation:"The qualifying subarrays are [1,2], [3], [1,2,3,-3], [3,-3,3] and the final [3]. The negative value shows why a sliding window fails here while prefix sums with counts still work."},{id:"r2-ps-negatives",kind:"mcq",region:"R2",tags:["prefix-sum","sliding-window"],prompt:"'Count subarrays with sum exactly k', values may be negative. Why can a plain two-pointer window not solve it?",choices:["Extending the window no longer always increases the sum, so you cannot decide which end to move","Windows only work on sorted arrays","Windows use too much memory","Windows cannot count, only maximise"],answer:0,explanation:"A window relies on monotonicity: add a positive value and the sum grows, drop one and it shrinks. Negatives break both. Prefix sums plus a hash map make no such assumption."},{id:"r2-diff-array",kind:"predict",region:"R2",tags:["difference-array"],prompt:"What does this program print?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> d(6, 0);
    d[1] += 4; d[4] -= 4;      // add 4 to cells 1..3
    d[2] += 1; d[5] -= 1;      // add 1 to cells 2..4
    int run = 0;
    for (int i = 0; i < 5; ++i) { run += d[i]; std::cout << run << ' '; }
    std::cout << '\\n';
}
`,explanation:"Each update marks where an increase starts and ends; the running sum turns the marks into cell values: 0 4 5 5 1. Cell 4 gets only the +1 because the +4 ended before it."},{id:"r2-diff-order",kind:"parsons",region:"R2",tags:["difference-array","parsons"],prompt:"Order the lines so the program applies one range update (+7 on cells 1..2) and prints the rebuilt array.",lines:["#include <iostream>","#include <vector>","int main() {","    std::vector<int> d(5, 0);","    d[1] += 7;","    d[3] -= 7;","    int run = 0;","    for (int i = 0; i < 4; ++i) { run += d[i]; std::cout << run << ' '; }",'    std::cout << "\\n";',"}"],explanation:"Apply all the point updates first, then rebuild with one running sum. The difference array is sized n + 1 so d[r + 1] is always a valid index, even for a range ending at the last cell."},{id:"r2-kadane-restart",kind:"trace",region:"R2",tags:["kadane","trace"],prompt:"What does this program print?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {2, -5, 4, -1, 2, -3};
    int cur = a[0], best = a[0];
    for (std::size_t i = 1; i < a.size(); ++i) {
        cur = std::max(a[i], cur + a[i]);
        best = std::max(best, cur);
    }
    std::cout << best << '\\n';
}
`,explanation:"After the -5 the running sum (−3) is worse than starting fresh, so it restarts at 4, then grows to 3 and 5 at the next element. The best stretch is [4, -1, 2] with sum 5."},{id:"r2-kadane-negative",kind:"mcq",region:"R2",tags:["kadane","edge-cases"],prompt:"Why must Kadane start with cur = best = a[0] rather than 0 when the stretch must be non-empty?",choices:["With every value negative, starting at 0 would return 0, an empty stretch","Starting at 0 is slower","a[0] avoids integer overflow","It changes nothing"],answer:0,explanation:"For {-4, -2, -7} the correct answer is -2. A zero start never lets best go below 0, so it reports an empty stretch that is not allowed. Always test the all-negative case."},{id:"r2-circular",kind:"mcq",region:"R2",tags:["kadane","circular"],prompt:"Best subarray sum on a circular array. Which two candidates do you compare?",choices:["Plain Kadane maximum, and total sum minus the minimum stretch (with an all-negative guard)","Plain Kadane on the array doubled twice","The sum of the whole array, always","Maximum prefix minus minimum prefix, nothing else"],answer:0,explanation:"A circular best either does not wrap (ordinary Kadane) or wraps, in which case the unused middle is a minimum stretch, so the wrapped sum is total − minimum. If every value is negative the minimum stretch is the whole array and the wrap case would be empty, so return the plain Kadane answer."},{id:"r2-ps-overflow",kind:"mcq",region:"R2",tags:["prefix-sum","overflow"],prompt:"n = 10^5 values, each up to 10^9, are summed into prefix sums. What type should the prefix table use?",choices:["long long: the total can reach 10^14","int: values fit in 32 bits","unsigned int: the sums are non-negative","float: it holds large numbers"],answer:0,explanation:"Each value fits in an int but the sum can reach 10^14, far above 2.1·10^9. Signed overflow is undefined behaviour, so accumulate in long long and keep the table long long too."}],x=`#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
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
`,y=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class Solution {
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
`,z=[{id:"forge-prefix-hash-trace-basic",kind:"trace",region:"R2",tags:["forge","prefix-hash","trace"],prompt:"What does this program print?",code:`${x}
int main() {
    cout << Solution().countStretches({1, 2, 3}, 3) << "\\n";
}
`,explanation:"The stretches [1, 2] and [3] add to 3, so the answer is 2. [1, 2, 3] adds to 6."},{id:"forge-prefix-hash-trace-zeros",kind:"trace",region:"R2",tags:["forge","prefix-hash","trace"],prompt:"Every element is zero and the target is zero. What is printed?",code:`${x}
int main() {
    cout << Solution().countStretches({0, 0, 0}, 0) << "\\n";
}
`,explanation:"Every non-empty stretch sums to 0: three of length 1, two of length 2, one of length 3, so 6. The map counts duplicate prefixes (all 0), which is why we add the stored count and not just 1."},{id:"forge-prefix-hash-trace-negative",kind:"trace",region:"R2",tags:["forge","prefix-hash","trace"],prompt:"Negatives are allowed. What is printed?",code:`${x}
int main() {
    cout << Solution().countStretches({1, -1, 1, -1}, 0) << "\\n";
}
`,explanation:"Prefixes are 0, 1, 0, 1, 0. Pairs of equal prefixes are the zero-sum stretches: three 0s give 3 pairs, two 1s give 1 pair, so 4."},{id:"forge-prefix-hash-trace-none",kind:"trace",region:"R2",tags:["forge","prefix-hash","trace"],prompt:"No stretch reaches the target. What is printed?",code:`${x}
int main() {
    cout << Solution().countStretches({5, 6}, 100) << "\\n";
}
`,explanation:"No earlier prefix ever equals prefix - 100, so count stays 0. Using find means the misses do not insert anything into the map."},{id:"forge-prefix-hash-trace-wide",kind:"trace",region:"R2",tags:["forge","prefix-hash","trace"],prompt:"Large values and a long long target. What is printed?",code:`${x}
int main() {
    cout << Solution().countStretches({2000000000, 2000000000, 2000000000}, 4000000000LL) << "\\n";
}
`,explanation:"Prefixes are 2e9, 4e9, 6e9. The stretches [2e9, 2e9] starting at index 0 and at index 1 both sum to 4e9, so 2. The prefixes exceed int range, which is why they are long long."},{id:"forge-opposite-trace-basic",kind:"trace",region:"R2",tags:["forge","opposite","trace"],prompt:"What does this program print?",code:`${y}
int main() {
    cout << Solution().bestBasin({1, 8, 6, 2, 5, 4, 8, 3, 7}) << "\\n";
}
`,explanation:"The 8 at index 1 with the 7 at index 8 gives width 7 times height min(8, 7) = 7, so 49. The two 8s (indices 1 and 6) only give 5 * 8 = 40."},{id:"forge-opposite-trace-tie",kind:"trace",region:"R2",tags:["forge","opposite","trace"],prompt:"Three equal walls. What is printed?",code:`${y}
int main() {
    cout << Solution().bestBasin({5, 5, 5}) << "\\n";
}
`,explanation:"The outer pair has width 2 and height 5, so 10. When the walls tie, the else branch moves right inward, and the later pairs only get narrower."},{id:"forge-opposite-trace-single",kind:"trace",region:"R2",tags:["forge","opposite","trace"],prompt:"Only one wall. What is printed?",code:`${y}
int main() {
    cout << Solution().bestBasin({7}) << "\\n";
}
`,explanation:"left = 0 and right = 0, so the loop never runs and best stays 0. One wall cannot hold water."},{id:"forge-opposite-trace-valley",kind:"trace",region:"R2",tags:["forge","opposite","trace"],prompt:"Tall walls far apart, a low valley between. What is printed?",code:`${y}
int main() {
    cout << Solution().bestBasin({9, 1, 1, 1, 9}) << "\\n";
}
`,explanation:"The first pair is the two 9s at width 4: 4 * 9 = 36. Nothing narrower can do better."},{id:"forge-opposite-trace-wide",kind:"trace",region:"R2",tags:["forge","opposite","trace"],prompt:"Huge walls. What is printed?",code:`${y}
int main() {
    cout << Solution().bestBasin({2000000000, 0, 0, 0, 2000000000}) << "\\n";
}
`,explanation:"Width 4 times height 2e9 = 8e9, which needs long long. The width is widened before the multiplication, so nothing overflows."}],A=`#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

class Solution {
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
`,B=`#include <deque>
#include <iostream>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<int>& v) {
    for (size_t i = 0; i < v.size(); ++i) cout << (i ? " " : "") << v[i];
    cout << "\\n";
}
`,C=a=>["forge",a,"trace"],D=[{id:"forge-variable-window-trace-basic",kind:"trace",region:"R3",tags:C("variable-window"),prompt:"What does this program print?",code:`${A}
int main() {
    cout << Solution().longestTidy("abcabcbb", 1) << "\\n";
}
`,explanation:'With m = 1 no letter may repeat. The longest all-different stretch is "abc" (or "bca", "cab"), length 3. When the second a arrives, left moves past the first a.'},{id:"forge-variable-window-trace-limit",kind:"trace",region:"R3",tags:C("variable-window"),prompt:"Each letter may appear twice. What is printed?",code:`${A}
int main() {
    cout << Solution().longestTidy("aabaabaa", 2) << "\\n";
}
`,explanation:'The best stretch is "baab": two b and two a, length 4. Any stretch of 5 holds at least three a, so the window must shrink before best is recorded.'},{id:"forge-variable-window-trace-all-same",kind:"trace",region:"R3",tags:C("variable-window"),prompt:"The limit is larger than the tape. What is printed?",code:`${A}
int main() {
    cout << Solution().longestTidy("zzzz", 10) << "\\n";
}
`,explanation:"count[z] never exceeds 10, so the while loop never runs, left stays 0 and best becomes 4."},{id:"forge-variable-window-trace-empty",kind:"trace",region:"R3",tags:C("variable-window"),prompt:"An empty tape. What is printed?",code:`${A}
int main() {
    cout << Solution().longestTidy("", 1) << "\\n";
}
`,explanation:"The for loop never runs, so best keeps its initial value 0."},{id:"forge-variable-window-trace-tight",kind:"trace",region:"R3",tags:C("variable-window"),prompt:"One occurrence allowed, but only two letters alternate. What is printed?",code:`${A}
int main() {
    cout << Solution().longestTidy("ababab", 1) << "\\n";
}
`,explanation:'Each time a letter repeats, the window shrinks until the older copy is gone, so it never holds more than "ab" or "ba": 2.'},{id:"forge-monotonic-deque-trace-basic",kind:"trace",region:"R3",tags:C("monotonic-deque"),prompt:"What does this program print?",code:`${B}
int main() {
    show(Solution().paneMaxima({2, 7, 1, 5, 3}, 3));
}
`,explanation:"Frames are [2 7 1], [7 1 5], [1 5 3] with maxima 7, 7, 5. The 7 stays at the front until index 1 leaves the frame."},{id:"forge-monotonic-deque-trace-equal",kind:"trace",region:"R3",tags:C("monotonic-deque"),prompt:"All readings are equal. What is printed?",code:`${B}
int main() {
    show(Solution().paneMaxima({4, 4, 4}, 2));
}
`,explanation:"Popping with <= removes the older equal value, so the deque keeps only the newest index. Both frames have maximum 4."},{id:"forge-monotonic-deque-trace-width-one",kind:"trace",region:"R3",tags:C("monotonic-deque"),prompt:"Frame width 1 with negatives. What is printed?",code:`${B}
int main() {
    show(Solution().paneMaxima({-3, -8, -1}, 1));
}
`,explanation:"Each frame is a single pane, so the answer is the input itself. The front index expires at every step because i - width equals the previous index."},{id:"forge-monotonic-deque-trace-rising",kind:"trace",region:"R3",tags:C("monotonic-deque"),prompt:"Readings rise steadily. What is printed?",code:`${B}
int main() {
    show(Solution().paneMaxima({1, 2, 3, 4, 5}, 3));
}
`,explanation:"Each new value dominates and pops everything before it, so the deque has size 1 and the maximum is the newest pane: 3 4 5."},{id:"forge-monotonic-deque-trace-falling",kind:"trace",region:"R3",tags:C("monotonic-deque"),prompt:"Readings fall steadily. What is printed?",code:`${B}
int main() {
    show(Solution().paneMaxima({5, 4, 3, 2, 1}, 3));
}
`,explanation:"Nothing is ever popped from the back; the deque holds the whole frame. The front is the oldest pane, which expires one step at a time: 5 4 3."}],E=`#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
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
`,F=`#include <algorithm>
#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<string>& v) {
    cout << "[";
    for (size_t i = 0; i < v.size(); ++i) cout << (i ? ", " : "") << v[i];
    cout << "]\\n";
}
`,G=a=>["forge",a,"trace"],H=[{id:"forge-two-way-map-trace-basic",kind:"trace",region:"R4",tags:G("two-way-map"),prompt:"What does this program print?",code:`${E}
int main() {
    cout << Solution().matchingPrefix("abba", {"sun", "moon", "moon", "sun"}) << "\\n";
}
`,explanation:"Every line agrees: a is sun on lines 0 and 3, b is moon on lines 1 and 2. All four lines fit, so n = 4 is returned."},{id:"forge-two-way-map-trace-letter-clash",kind:"trace",region:"R4",tags:G("two-way-map"),prompt:"The last word breaks the pattern. What is printed?",code:`${E}
int main() {
    cout << Solution().matchingPrefix("abba", {"sun", "moon", "moon", "star"}) << "\\n";
}
`,explanation:"On line 3 the letter a is already tied to sun, but the word is star. The first check fires and returns i = 3."},{id:"forge-two-way-map-trace-word-clash",kind:"trace",region:"R4",tags:G("two-way-map"),prompt:"Two letters, one word. What is printed?",code:`${E}
int main() {
    cout << Solution().matchingPrefix("ab", {"x", "x"}) << "\\n";
}
`,explanation:"Line 0 ties a to x and x to a. On line 1 the letter b is new, but the word x is already tied to a, so only the second ledger catches it: 1."},{id:"forge-two-way-map-trace-short-words",kind:"trace",region:"R4",tags:G("two-way-map"),prompt:"The word list is shorter than the pattern. What is printed?",code:`${E}
int main() {
    cout << Solution().matchingPrefix("abcd", {"p", "q"}) << "\\n";
}
`,explanation:"n is min(4, 2) = 2. Both lines fit, so the loop ends and n = 2 is returned; the unmatched letters never count."},{id:"forge-two-way-map-trace-empty",kind:"trace",region:"R4",tags:G("two-way-map"),prompt:"An empty pattern. What is printed?",code:`${E}
int main() {
    cout << Solution().matchingPrefix("", {"a"}) << "\\n";
}
`,explanation:"n = min(0, 1) = 0, the loop never runs and 0 is returned: the empty prefix always fits."},{id:"forge-rolling-key-trace-basic",kind:"trace",region:"R4",tags:G("rolling-key"),prompt:"What does this program print?",code:`${F}
int main() {
    show(Solution().echoes("ACGACGAC", 3));
}
`,explanation:"Blocks ACG, CGA, GAC repeat at starts 3, 4, 5. Each is pushed on its second sighting, then the list is sorted: [ACG, CGA, GAC]."},{id:"forge-rolling-key-trace-overlap",kind:"trace",region:"R4",tags:G("rolling-key"),prompt:"All letters equal. What is printed?",code:`${F}
int main() {
    show(Solution().echoes("AAAAAA", 2));
}
`,explanation:"Every window is AA, so the key is 0 each time. The count reaches 2 at start 1 and the block is reported once; later sightings do not push again: AA."},{id:"forge-rolling-key-trace-none",kind:"trace",region:"R4",tags:G("rolling-key"),prompt:"No block repeats. What is printed?",code:`${F}
int main() {
    show(Solution().echoes("ACGT", 2));
}
`,explanation:"AC, CG and GT each occur once, so the answer vector stays empty and show prints []."},{id:"forge-rolling-key-trace-too-long",kind:"trace",region:"R4",tags:G("rolling-key"),prompt:"The block is longer than the strand. What is printed?",code:`${F}
int main() {
    show(Solution().echoes("ACG", 5));
}
`,explanation:"k > n triggers the early return with an empty vector. Without it, the mask would be fine but the substr indices would be nonsense."},{id:"forge-rolling-key-trace-thrice",kind:"trace",region:"R4",tags:G("rolling-key"),prompt:"One block appears three times. How often is it printed?",code:`${F}
int main() {
    show(Solution().echoes("TTTTT", 2));
}
`,explanation:"TT occurs at starts 0..3, but only the second sighting pushes it, so it is listed exactly once."}],I=`#include <initializer_list>
#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

class Solution {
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

ListNode* build(initializer_list<int> vals) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    for (const int v : vals) {
        tail->next = new ListNode(v);
        tail = tail->next;
    }
    return dummy.next;
}

void show(const ListNode* head) {
    cout << "[";
    for (const ListNode* cur = head; cur != nullptr; cur = cur->next) cout << (cur == head ? "" : ", ") << cur->val;
    cout << "]\\n";
}
`,J=`#include <iostream>
#include <list>
#include <unordered_map>
#include <utility>
using namespace std;

class BurrowCache {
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
`,K=a=>["forge",a,"trace"],L=[{id:"forge-list-reversal-trace-basic",kind:"trace",region:"R5",tags:K("list-reversal"),prompt:"What does this program print?",code:`${I}
int main() {
    show(Solution().flipChain(build({3, 8, 5, 1})));
}
`,explanation:"Each pass turns one link around, so after four passes the old tail 1 is the new head and the old head 3 is last: [1, 5, 8, 3]."},{id:"forge-list-reversal-trace-single",kind:"trace",region:"R5",tags:K("list-reversal"),prompt:"One node, then none. What is printed?",code:`${I}
int main() {
    show(Solution().flipChain(build({42})));
    show(Solution().flipChain(nullptr));
}
`,explanation:"One node: the loop runs once, pointing 42 at nullptr, and returns it: [42]. Empty: the loop never runs and reversed is still nullptr: []."},{id:"forge-list-reversal-trace-old-head",kind:"trace",region:"R5",tags:K("list-reversal"),prompt:"Keep a pointer to the old head. What is printed?",code:`${I}
int main() {
    ListNode* first = build({1, 2, 3});
    ListNode* front = Solution().flipChain(first);
    cout << first->val << ' ' << (first->next == nullptr ? "end" : "more") << ' ' << front->val << '\\n';
}
`,explanation:"Reversal rewires links, it does not move values. The old head node still holds 1, and it is now the tail, so its next is nullptr (end). The new front is the old tail, 3: 1 end 3."},{id:"forge-list-reversal-trace-twice",kind:"trace",region:"R5",tags:K("list-reversal"),prompt:"Reverse twice. What is printed?",code:`${I}
int main() {
    Solution s;
    show(s.flipChain(s.flipChain(build({6, 2, 9}))));
}
`,explanation:"Reversing twice restores the original order, and the original head is the head again: [6, 2, 9]."},{id:"forge-list-reversal-trace-prefix",kind:"trace",region:"R5",tags:K("list-reversal"),prompt:"Reverse only the first two nodes. What is printed?",code:`${I}
int main() {
    ListNode* head = build({1, 2, 3, 4, 5});
    ListNode* rest = head->next->next;
    head->next->next = nullptr;  // cut after the second node
    ListNode* front = Solution().flipChain(head);
    head->next = rest;  // the old head is now the tail of the flipped part
    show(front);
}
`,explanation:"Cutting after node 2 leaves the list 1 -> 2. Reversing gives 2 -> 1, and the old head (1) is its tail, so re-attaching rest there gives [2, 1, 3, 4, 5]. This cut, flip, re-attach step is the building block of reversing in groups of k."},{id:"forge-lru-cache-trace-basic",kind:"trace",region:"R5",tags:K("lru-cache"),prompt:"What does this program print?",code:`${J}
int main() {
    BurrowCache c(2);
    c.put(1, 1);
    c.put(2, 2);
    cout << c.get(1) << ' ';
    c.put(3, 3);
    cout << c.get(2) << ' ' << c.get(3) << '\\n';
}
`,explanation:"get(1) hits (1) and makes 1 the freshest, so 2 is the stalest. put(3) on a full cache evicts 2: get(2) is -1 and get(3) is 3. Output: 1 -1 3."},{id:"forge-lru-cache-trace-get-refresh",kind:"trace",region:"R5",tags:K("lru-cache"),prompt:"A get counts as a touch. What is printed?",code:`${J}
int main() {
    BurrowCache c(2);
    c.put(5, 50);
    c.put(6, 60);
    cout << c.get(5) << ' ';
    c.put(7, 70);
    cout << c.get(6) << ' ' << c.get(5) << ' ' << c.get(7) << '\\n';
}
`,explanation:"Key 5 was stored first, but get(5) moves it to the front, so 6 is now the stalest and is evicted by put(7). Output: 50 -1 50 70."},{id:"forge-lru-cache-trace-update",kind:"trace",region:"R5",tags:K("lru-cache"),prompt:"Updating a key. What is printed?",code:`${J}
int main() {
    BurrowCache c(2);
    c.put(1, 10);
    c.put(2, 20);
    c.put(1, 15);  // update
    c.put(3, 30);
    cout << c.get(1) << ' ' << c.get(2) << ' ' << c.get(3) << '\\n';
}
`,explanation:"put(1, 15) replaces the value without evicting and refreshes key 1, so 2 is the stalest when put(3) needs room. Output: 15 -1 30."},{id:"forge-lru-cache-trace-cap-one",kind:"trace",region:"R5",tags:K("lru-cache"),prompt:"Capacity 1. What is printed?",code:`${J}
int main() {
    BurrowCache c(1);
    c.put(4, 4);
    c.put(5, 5);
    cout << c.get(4) << ' ' << c.get(5) << ' ';
    c.put(5, 9);
    cout << c.get(5) << '\\n';
}
`,explanation:"With room for one item, put(5) evicts 4: -1 then 5. put(5, 9) is an update of the only key, so nothing is evicted and get(5) returns 9. Output: -1 5 9."},{id:"forge-lru-cache-trace-miss",kind:"trace",region:"R5",tags:K("lru-cache"),prompt:"A miss touches nothing. What is printed?",code:`${J}
int main() {
    BurrowCache c(2);
    c.put(1, 1);
    c.put(2, 2);
    cout << c.get(9) << ' ';
    c.put(3, 3);
    cout << c.get(1) << ' ' << c.get(2) << '\\n';
}
`,explanation:"get(9) misses, returns -1 and changes nothing: it neither inserts 9 nor refreshes anyone. So 1 is still the stalest and put(3) evicts it. Output: -1 -1 2."}],M=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<int>& v) {
    cout << "[";
    for (size_t i = 0; i < v.size(); ++i) cout << (i ? ", " : "") << v[i];
    cout << "]\\n";
}
`,N=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class Solution {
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

`,O=a=>["forge",a,"trace"],P=[{id:"forge-next-greater-trace-basic",kind:"trace",region:"R6",tags:O("next-greater"),prompt:"What does this program print?",code:`${M}
int main() {
    vector<int> t = {30, 40, 35, 50, 45}; show(Solution().waitDays(t));
}
`,explanation:"Day 0 (30) is beaten by day 1: 1. Day 1 (40) is first beaten by day 3 (50): 2. Day 2 (35) is beaten by day 3: 1. Days 3 and 4 never meet a hotter day: 0, 0."},{id:"forge-next-greater-trace-equal",kind:"trace",region:"R6",tags:O("next-greater"),prompt:"Equal readings. What is printed?",code:`${M}
int main() {
    vector<int> t = {60, 60, 60}; show(Solution().waitDays(t));
}
`,explanation:"The test is strictly less-than, so an equal reading never pops anything. All three days stay on the stack and keep their initial 0."},{id:"forge-next-greater-trace-dip",kind:"trace",region:"R6",tags:O("next-greater"),prompt:"A falling run, then a spike. What is printed?",code:`${M}
int main() {
    vector<int> t = {9, 8, 7, 10}; show(Solution().waitDays(t));
}
`,explanation:"The stack grows to indices 0, 1, 2. Day 3 (10) pops all three at once, writing 3 - 0, 3 - 1 and 3 - 2: 3, 2, 1, then 0 for day 3."},{id:"forge-next-greater-trace-empty",kind:"trace",region:"R6",tags:O("next-greater"),prompt:"An empty list. What is printed?",code:`${M}
int main() {
    vector<int> t; show(Solution().waitDays(t));
}
`,explanation:"n = 0, the loop never runs and the empty vector is returned, so show prints []."},{id:"forge-next-greater-trace-rising",kind:"trace",region:"R6",tags:O("next-greater"),prompt:"Every day hotter than the last. What is printed?",code:`${M}
int main() {
    vector<int> t = {1, 2, 3, 4}; show(Solution().waitDays(t));
}
`,explanation:"Each new day pops the single day before it, so the stack never holds more than one index: 1, 1, 1, and 0 for the last day."},{id:"forge-sentinel-sweep-trace-basic",kind:"trace",region:"R6",tags:O("sentinel-sweep"),prompt:"What does this program print?",code:`${N}
int main() {
    vector<int> h = {2, 1, 5, 6, 2, 3}; cout << Solution().largestHall(h) << "\\n";
}
`,explanation:"The 2 at index 4 pops the 6 (area 6) and then the 5, whose walls are the 1 and the 2: width 2, area 10. The later areas (3, 8 and 6 from the flush) are all smaller: 10."},{id:"forge-sentinel-sweep-trace-empty",kind:"trace",region:"R6",tags:O("sentinel-sweep"),prompt:"An empty histogram. What is printed?",code:`${N}
int main() {
    vector<int> h; cout << Solution().largestHall(h) << "\\n";
}
`,explanation:"n = 0, so the loop runs once for the sentinel at i = 0. The stack is empty so nothing is popped and best stays 0."},{id:"forge-sentinel-sweep-trace-flat",kind:"trace",region:"R6",tags:O("sentinel-sweep"),prompt:"Three equal bars. What is printed?",code:`${N}
int main() {
    vector<int> h = {4, 4, 4}; cout << Solution().largestHall(h) << "\\n";
}
`,explanation:"Equal heights are never popped by each other, so all three wait for the sentinel. The last pop has an empty stack (left = -1) and width 3 - (-1) - 1 = 3, so the area is 4 * 3 = 12."},{id:"forge-sentinel-sweep-trace-rising",kind:"trace",region:"R6",tags:O("sentinel-sweep"),prompt:"Strictly rising bars. What is printed?",code:`${N}
int main() {
    vector<int> h = {1, 2, 3, 4, 5}; cout << Solution().largestHall(h) << "\\n";
}
`,explanation:"Nothing pops until the sentinel, which flushes 5, 4, 3, 2, 1 with widths 1, 2, 3, 4, 5: areas 5, 8, 9, 8, 5. The best is 9 (the bar of height 3, width 3)."},{id:"forge-sentinel-sweep-trace-big",kind:"trace",region:"R6",tags:O("sentinel-sweep"),prompt:"Tall, wide bars. What is printed?",code:`${N}
int main() {
    vector<int> h = {2000000000, 2000000000, 2000000000}; cout << Solution().largestHall(h) << "\\n";
}
`,explanation:"The area is 2e9 * 3 = 6e9. best and the height h are long long, so the product is exact; with int it would overflow."}],Q=`#include <climits>
#include <iostream>
using namespace std;

class Solution {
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
`,R=`#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<int>& v) {
    for (size_t i = 0; i < v.size(); ++i) cout << (i == 0 ? "" : " ") << v[i];
    cout << "\\n";
}
`,S=`#include <iostream>
#include <random>
#include <utility>
#include <vector>
using namespace std;

class Solution {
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
`,T=a=>["forge",a,"trace"],U=[{id:"forge-fast-power-trace-basic",kind:"trace",region:"R7",tags:T("fast-power"),prompt:"What does this program print?",code:`${Q}
int main() {
    Solution s;
    cout << s.runeSurge(3, 5) << ' ' << s.runeSurge(2, 10) << ' ' << s.runeSurge(7, 0) << '\\n';
}
`,explanation:"Small powers never reach MOD, so the answers are the plain powers: 3^5 = 243, 2^10 = 1024, and any base to the power 0 is 1. Output: 243 1024 1."},{id:"forge-fast-power-trace-wrap",kind:"trace",region:"R7",tags:T("fast-power"),prompt:"These powers pass MOD = 1000000007. What is printed?",code:`${Q}
int main() {
    Solution s;
    cout << s.runeSurge(2, 29) << ' ' << s.runeSurge(2, 30) << ' ' << s.runeSurge(2, 31) << '\\n';
}
`,explanation:"2^29 = 536870912 is below MOD, so it is printed as is. 2^30 = 1073741824 is MOD + 73741817, so it reduces to 73741817. 2^31 = 2147483648 is 2 * MOD + 147483634, so it reduces to 147483634. Output: 536870912 73741817 147483634."},{id:"forge-fast-power-trace-negative-base",kind:"trace",region:"R7",tags:T("fast-power"),prompt:"Negative bases. What is printed?",code:`${Q}
int main() {
    Solution s;
    cout << s.runeSurge(-2, 3) << ' ' << s.runeSurge(-2, 4) << ' ' << s.runeSurge(-1, 7) << '\\n';
}
`,explanation:"The base is normalised first: -2 becomes MOD - 2. (-2)^3 = -8, reported as MOD - 8 = 999999999. (-2)^4 = 16 is positive. (-1)^7 = -1, reported as MOD - 1 = 1000000006. Output: 999999999 16 1000000006."},{id:"forge-fast-power-trace-inverse",kind:"trace",region:"R7",tags:T("fast-power"),prompt:"A negative exponent means an inverse. What is printed?",code:`${Q}
int main() {
    Solution s;
    const long long half = s.runeSurge(2, -1);
    const long long quarter = s.runeSurge(2, -2);
    cout << half << ' ' << half * 2 % 1000000007 << ' ' << (half * half % 1000000007 == quarter) << '\\n';
}
`,explanation:"2^-1 is the v with 2v = 1 (mod P): v = 500000004, since 2 * 500000004 = P + 1. Multiplying it back by 2 gives 1. Squaring the inverse of 2 gives the inverse of 4, which is exactly 2^-2, so the comparison prints 1. Output: 500000004 1 1."},{id:"forge-fast-power-trace-int-min",kind:"trace",region:"R7",tags:T("fast-power"),prompt:"The extreme exponents. What is printed?",code:`${Q}
int main() {
    Solution s;
    cout << s.runeSurge(-1, INT_MIN) << ' ' << s.runeSurge(-1, INT_MAX) << ' ' << s.runeSurge(1, INT_MIN) << '\\n';
}
`,explanation:"INT_MIN = -2^31 is widened to long long before it is negated, so -e = 2^31 is safe. (-1) to an even power is 1, and its inverse is also 1. INT_MAX is odd, so (-1)^INT_MAX = -1, reported as 1000000006. 1 to any power is 1. Output: 1 1000000006 1."},{id:"forge-merge-count-trace-basic",kind:"trace",region:"R7",tags:T("merge-count"),prompt:"What does this program print?",code:`${R}
int main() {
    vector<int> h = {3, 1, 2, 5, 4};
    cout << Solution().toppledPillars(h) << '\\n';
}
`,explanation:"The pairs i < j with h[i] > h[j] are (3,1), (3,2) and (5,4). Output: 3."},{id:"forge-merge-count-trace-ties",kind:"trace",region:"R7",tags:T("merge-count"),prompt:"Equal heights. What is printed?",code:`${R}
int main() {
    vector<int> h = {2, 2, 1, 2};
    cout << Solution().toppledPillars(h) << '\\n';
}
`,explanation:"Only strictly greater pairs count. Each of the first two 2s is greater than the 1 after it, and no pair of 2s counts, because <= sends ties to the left without counting. Output: 2."},{id:"forge-merge-count-trace-reversed",kind:"trace",region:"R7",tags:T("merge-count"),prompt:"Fully reversed rows. What is printed?",code:`${R}
int main() {
    vector<int> small = {6, 5, 4, 3, 2, 1};
    vector<int> big(100000);
    for (int i = 0; i < 100000; ++i) big[i] = 100000 - i;
    cout << Solution().toppledPillars(small) << ' ' << Solution().toppledPillars(big) << '\\n';
}
`,explanation:"In a strictly decreasing row every pair is an inversion: n(n - 1) / 2. That is 15 for n = 6 and 4999950000 for n = 100000, which is more than twice INT_MAX, so the count must be a long long. Output: 15 4999950000."},{id:"forge-merge-count-trace-sorted-after",kind:"trace",region:"R7",tags:T("merge-count"),prompt:"The function sorts as it counts. What is printed?",code:`${R}
int main() {
    vector<int> h = {4, 1, 3, 1};
    cout << Solution().toppledPillars(h) << '\\n';
    show(h);
}
`,explanation:"Inversions: (4,1), (4,3), (4,1) and (3,1) make 4. The vector is taken by reference and every merge copies its buffer back, so the caller sees it sorted afterwards: 1 1 3 4."},{id:"forge-merge-count-trace-one-merge",kind:"trace",region:"R7",tags:T("merge-count"),prompt:"Both halves are already sorted, so only the top-level merge counts anything. What is printed?",code:`${R}
int main() {
    vector<int> h = {1, 4, 6, 2, 3, 5};
    cout << Solution().toppledPillars(h) << '\\n';
}
`,explanation:"The merge of [1, 4, 6] and [2, 3, 5]: 2 wins while 4 and 6 wait (mid - i = 2), 3 wins while 4 and 6 wait (2 more), and 5 wins while only 6 waits (1 more). Total: 5."},{id:"forge-quickselect-trace-basic",kind:"trace",region:"R7",tags:T("quickselect"),prompt:"What does this program print?",code:`${S}
int main() {
    vector<int> a = {4, 9, 1, 7, 3};
    vector<int> b = a;
    vector<int> c = a;
    cout << Solution().relicRank(a, 1) << ' ' << Solution().relicRank(b, 3) << ' ' << Solution().relicRank(c, 5) << '\\n';
}
`,explanation:"From largest to smallest the relics are 9 7 4 3 1. The 1st largest is 9, the 3rd is 4 and the 5th is the minimum, 1. Output: 9 4 1."},{id:"forge-quickselect-trace-all-ranks",kind:"trace",region:"R7",tags:T("quickselect"),prompt:"Every rank in turn. What is printed?",code:`${S}
int main() {
    const vector<int> relics = {6, 2, 8, 2, 8, 1};
    for (int k = 1; k <= 6; ++k) {
        vector<int> copy = relics;
        cout << Solution().relicRank(copy, k) << (k == 6 ? '\\n' : ' ');
    }
}
`,explanation:"Equal values take separate positions, so ranks 1 to 6 read off the descending order 8 8 6 2 2 1. Output: 8 8 6 2 2 1."},{id:"forge-quickselect-trace-duplicates",kind:"trace",region:"R7",tags:T("quickselect"),prompt:"Lots of equal values. What is printed?",code:`${S}
int main() {
    vector<int> same = {5, 5, 5, 5};
    vector<int> mostly = {7, 7, 3, 7};
    cout << Solution().relicRank(same, 2) << ' ' << Solution().relicRank(mostly, 4) << '\\n';
}
`,explanation:"All 5s: the first partition puts everything in the equal block, the target is inside it, and the pivot 5 is returned at once. In 7 7 7 3 (descending) the 4th largest is 3. Output: 5 3."},{id:"forge-quickselect-trace-smallest",kind:"trace",region:"R7",tags:T("quickselect"),prompt:"Reuse the k-th largest function for the k-th smallest. What is printed?",code:`${S}
int main() {
    vector<int> v = {10, 40, 20, 30, 50};
    const int n = static_cast<int>(v.size());
    const int k = 2;  // we want the 2nd smallest
    cout << Solution().relicRank(v, n - k + 1) << '\\n';
}
`,explanation:"The k-th smallest is the (n - k + 1)-th largest. With n = 5 and k = 2 that is the 4th largest of 50 40 30 20 10, which is 20, the 2nd smallest. Output: 20."},{id:"forge-quickselect-trace-negatives",kind:"trace",region:"R7",tags:T("quickselect"),prompt:"Negative values. What is printed?",code:`${S}
int main() {
    vector<int> a = {-5, 0, -2, 3};
    vector<int> b = a;
    cout << Solution().relicRank(a, 2) << ' ' << Solution().relicRank(b, 4) << '\\n';
}
`,explanation:"Descending: 3 0 -2 -5. The 2nd largest is 0 and the 4th (the minimum) is -5. The partition only compares values, so signs need no special care. Output: 0 -5."}],V=`#include <iostream>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<vector<int>>& spans) {
    for (size_t i = 0; i < spans.size(); ++i) cout << (i == 0 ? "" : " ") << spans[i][0] << ',' << spans[i][1];
    cout << "\\n";
}
`,W=`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

class Solution {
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
`,X=a=>["forge",a,"trace"],Y=[{id:"forge-lower-bound-trace-basic",kind:"trace",region:"R8",tags:X("lower-bound"),prompt:"Each pair prints as first,last. What does this program print?",code:`${V}
int main() {
    show(Solution().tideSpan({2, 4, 4, 4, 7, 9}, {4, 9, 2, 5}));
}
`,explanation:"The 4s fill indices 1 to 3. The 9 is alone at the last index, 5, and the 2 alone at index 0. 5 is absent: its lower bound is index 4 (the 7), which is not 5, so the pair is -1,-1. Output: 1,3 5,5 0,0 -1,-1."},{id:"forge-lower-bound-trace-edges",kind:"trace",region:"R8",tags:X("lower-bound"),prompt:"Queries off both ends, and an empty log. What is printed?",code:`${V}
int main() {
    show(Solution().tideSpan({5, 5, 5, 5}, {5, 4, 6}));
    show(Solution().tideSpan({}, {0}));
}
`,explanation:"5 covers every index, 0 to 3. For 4 the lower bound is index 0, which holds a 5, so 4 is absent. For 6 the lower bound is n = 4, one past the end: the first == n check stops the read of readings[4]. In the empty log every lower bound is n = 0. Output: 0,3 -1,-1 -1,-1 then -1,-1."},{id:"forge-lower-bound-trace-run",kind:"trace",region:"R8",tags:X("lower-bound"),prompt:"last - first + 1 counts the copies of a value. What is printed?",code:`${V}
int main() {
    // A long run: 3 ones, 5000 sevens, 2 nines.
    vector<int> readings(3, 1);
    readings.insert(readings.end(), 5000, 7);
    readings.insert(readings.end(), 2, 9);
    const vector<int> queries = {7, 9, 1, 8};
    const auto spans = Solution().tideSpan(readings, queries);
    for (size_t i = 0; i < spans.size(); ++i) {
        const int count = spans[i][0] == -1 ? 0 : spans[i][1] - spans[i][0] + 1;
        cout << (i == 0 ? "" : " ") << count;
    }
    cout << "\\n";
}
`,explanation:"The 7s run from index 3 to 5002, so 5002 - 3 + 1 = 5000 copies, found with two searches of about 13 probes each instead of a 5000-step walk. The 9s are 2 copies, the 1s 3, and 8 is absent. Output: 5000 2 3 0."},{id:"forge-lower-bound-trace-window",kind:"trace",region:"R8",tags:X("lower-bound"),prompt:"This copy of the firstAtLeast loop prints its window before each probe. What is printed?",code:`${V}
// The same loop as firstAtLeast, printing the window [lo, hi) before each probe.
int tracedFirstAtLeast(const vector<int>& a, int h) {
    int lo = 0;
    int hi = static_cast<int>(a.size());
    while (lo < hi) {
        const int mid = lo + (hi - lo) / 2;
        cout << '[' << lo << ',' << hi << ") mid=" << mid << "\\n";
        if (a[mid] < h) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    const int answer = tracedFirstAtLeast({1, 3, 3, 5, 8, 9}, 4);
    cout << "answer " << answer << "\\n";
}
`,explanation:"[0,6): mid 3 holds 5, which is >= 4, so hi = 3. [0,3): mid 1 holds 3 < 4, so lo = 2. [2,3): mid 2 holds 3 < 4, so lo = 3. Now lo == hi and the loop stops: index 3 is the first reading >= 4. Output: [0,6) mid=3, [0,3) mid=1, [2,3) mid=2, answer 3, one per line."},{id:"forge-lower-bound-trace-extremes",kind:"trace",region:"R8",tags:X("lower-bound"),prompt:"Readings at the limits of the constraints. What is printed?",code:`${V}
int main() {
    show(Solution().tideSpan({-1000000000, 0, 0, 1000000000}, {1000000000, -1000000000, 0, -999999999}));
}
`,explanation:"Values never enter the index arithmetic, so the extremes are harmless: 10^9 is at index 3, -10^9 at index 0, the 0s at 1 and 2. -999999999 lands between the first two readings: its lower bound is index 1, which holds 0, so it is absent. Output: 3,3 0,0 1,2 -1,-1."},{id:"forge-answer-search-trace-basic",kind:"trace",region:"R8",tags:X("answer-search"),prompt:"The same crates with 1, 2 and 5 days. What is printed?",code:`${W}
int main() {
    const vector<int> crates = {7, 2, 5, 10, 8};
    cout << Solution().ferryLedger(crates, 1) << ' ' << Solution().ferryLedger(crates, 2) << ' ' << Solution().ferryLedger(crates, 5) << "\\n";
}
`,explanation:"One day means one crossing with everything, the total 32: the search's hi. Five days means one crate per crossing, so the answer is the heaviest crate, 10: the search's lo. Two days splits as [7,2,5] and [10,8], so 18. Output: 32 18 10."},{id:"forge-answer-search-trace-every-day",kind:"trace",region:"R8",tags:X("answer-search"),prompt:"Every day count from 1 to 5. What is printed?",code:`${W}
int main() {
    const vector<int> crates = {7, 2, 5, 10, 8};
    for (int days = 1; days <= 5; ++days) cout << Solution().ferryLedger(crates, days) << (days == 5 ? "\\n" : " ");
}
`,explanation:"More days never needs a bigger ferry. 1 day: 32. 2 days: [7,2,5] [10,8] needs 18. 3 days: [7,2,5] [10] [8] needs 14. 4 days: [7,2] [5] [10] [8] needs 10, the heaviest crate, and 5 days cannot go lower. Output: 32 18 14 10 10."},{id:"forge-answer-search-trace-overflow",kind:"trace",region:"R8",tags:X("answer-search"),prompt:"Three crates of 10^9. What is printed?",code:`${W}
int main() {
    const vector<int> crates(3, 1000000000);
    cout << Solution().ferryLedger(crates, 1) << ' ' << Solution().ferryLedger(crates, 2) << "\\n";
}
`,explanation:"One day needs all three on board: 3000000000, which is past INT_MAX (2147483647) and only works because accumulate starts from 0LL and lo, hi and mid are long long. Two days fit as two crates then one, so 2000000000. Output: 3000000000 2000000000."},{id:"forge-answer-search-trace-check-table",kind:"trace",region:"R8",tags:X("answer-search"),prompt:"This prints capacity:crossings for capacities 5 to 9, then the answer for 2 days. What is printed?",code:`${W}
// The same greedy check as crossingsNeeded, made public so the table can be printed.
int crossings(const vector<int>& crates, long long capacity) {
    int count = 1;
    long long load = 0;
    for (const int w : crates) {
        if (load + w > capacity) {
            ++count;
            load = 0;
        }
        load += w;
    }
    return count;
}

int main() {
    const vector<int> crates = {4, 3, 2, 5, 1};
    for (long long cap = 5; cap <= 9; ++cap) cout << cap << ':' << crossings(crates, cap) << ' ';
    cout << "-> " << Solution().ferryLedger(crates, 2) << "\\n";
}
`,explanation:"Capacity 5: [4] [3,2] [5] [1] is 4 crossings. 6: [4] [3,2] [5,1] is 3. 7: [4,3] [2,5] [1] is 3. 8: [4,3] [2,5,1] is 2, and 9 is also 2. The crossing counts never go up as capacity grows, which is why the search is valid, and the first capacity with at most 2 is 8. Output: 5:4 6:3 7:3 8:2 9:2 -> 8."},{id:"forge-answer-search-trace-probes",kind:"trace",region:"R8",tags:X("answer-search"),prompt:"This copy of the search prints each probe and whether it fits in 2 days. What is printed?",code:`${W}
// The same search as ferryLedger, printing each probe and its verdict.
long long tracedSearch(const vector<int>& crates, int days) {
    long long lo = *max_element(crates.begin(), crates.end());
    long long hi = accumulate(crates.begin(), crates.end(), 0LL);
    while (lo < hi) {
        const long long mid = lo + (hi - lo) / 2;
        int count = 1;
        long long load = 0;
        for (const int w : crates) {
            if (load + w > mid) {
                ++count;
                load = 0;
            }
            load += w;
        }
        const bool fits = count <= days;
        cout << mid << (fits ? " yes" : " no") << "\\n";
        if (fits) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    const long long answer = tracedSearch({7, 2, 5, 10, 8}, 2);
    cout << "answer " << answer << "\\n";
}
`,explanation:"The window starts at [10, 32]. mid 21 fits ([7,2,5] [10,8]), so hi = 21. mid 15 needs 3 crossings, so lo = 16. mid 18 fits, so hi = 18. mid 17 needs 3, so lo = 18 and the window closes. Four probes instead of trying 23 capacities. Output: 21 yes, 15 no, 18 yes, 17 no, answer 18, one per line."}],Z=`#include <iostream>
#include <utility>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<int>& line) {
    for (size_t i = 0; i < line.size(); ++i) cout << (i == 0 ? "" : " ") << line[i];
    cout << "\\n";
}
`,$=`#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Solution {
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
`,_=a=>["forge",a,"trace"],aa=[{id:"forge-three-way-partition-trace-basic",kind:"trace",region:"R9",tags:_("three-way-partition"),prompt:"One call on a mixed line. What is printed?",code:`${Z}
int main() {
    vector<int> line = {1, 2, 0, 2, 1, 0, 1};
    Solution().threeHerds(line);
    show(line);
}
`,explanation:"The method changes the vector itself. The line has two 0s, three 1s and two 2s, and they end up in that order. Output: 0 0 1 1 1 2 2."},{id:"forge-three-way-partition-trace-edges",kind:"trace",region:"R9",tags:_("three-way-partition"),prompt:"Three small lines, one output line each. What is printed?",code:`${Z}
int main() {
    vector<vector<int>> lines = {{2}, {1, 0}, {2, 2, 0}};
    for (vector<int>& line : lines) {
        Solution().threeHerds(line);
        show(line);
    }
}
`,explanation:"A single animal is one round: mid == high == 0 still enters the loop. In [1,0] the last round also has mid == high, which is why the test is <= and not <. In [2,2,0] the first swap brings the 0 to the front, where it is tested next. Output: 2, then 0 1, then 0 2 2."},{id:"forge-three-way-partition-trace-steps",kind:"trace",region:"R9",tags:_("three-way-partition"),prompt:"This copy of the loop prints low, mid, high and the line before each round. What is printed?",code:`${Z}
// The same loop as threeHerds, printing the pointers and the line before each round.
void traced(vector<int>& line) {
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(line.size()) - 1;
    while (mid <= high) {
        cout << low << ' ' << mid << ' ' << high << " | ";
        show(line);
        if (line[mid] == 0) swap(line[low++], line[mid++]);
        else if (line[mid] == 1) ++mid;
        else swap(line[mid], line[high--]);
    }
    cout << "end | ";
    show(line);
}

int main() {
    vector<int> line = {2, 0, 1};
    traced(line);
}
`,explanation:"Round 1 sees a 2: it trades places with the 1 at the back, and only high moves. Round 2 looks at that new arrival, a 1, so mid moves on. Round 3 sees a 0: it swaps with the 1 at low, and low and mid both move, so mid passes high. Output: 0 0 2 | 2 0 1, then 0 0 1 | 1 0 2, then 0 1 1 | 1 0 2, then end | 0 1 2."},{id:"forge-three-way-partition-trace-pens",kind:"trace",region:"R9",tags:_("three-way-partition"),prompt:"This copy counts its rounds and then prints the sizes of the three pens. What is printed?",code:`${Z}
int main() {
    vector<int> line = {2, 1, 1, 0, 2, 0, 1, 1};
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(line.size()) - 1;
    int rounds = 0;
    while (mid <= high) {
        ++rounds;
        if (line[mid] == 0) swap(line[low++], line[mid++]);
        else if (line[mid] == 1) ++mid;
        else swap(line[mid], line[high--]);
    }
    const int n = static_cast<int>(line.size());
    cout << rounds << ": " << low << ' ' << mid - low << ' ' << n - mid << "\\n";
}
`,explanation:"Every round shrinks the unseen part [mid, high] by exactly one, either from the left or from the right, so eight animals take eight rounds: O(n). At the end the pens are [0, low), [low, mid) and [mid, n), with two 0s, four 1s and two 2s. Output: 8: 2 4 2."},{id:"forge-three-way-partition-trace-bug",kind:"trace",region:"R9",tags:_("three-way-partition"),prompt:"This version has a bug: it also advances mid after a swap with the back. What is printed?",code:`${Z}
void buggy(vector<int>& line) {
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(line.size()) - 1;
    while (mid <= high) {
        if (line[mid] == 0) swap(line[low++], line[mid++]);
        else if (line[mid] == 1) ++mid;
        else swap(line[mid++], line[high--]);
    }
}

int main() {
    vector<int> line = {1, 2, 0};
    vector<int> same = line;
    buggy(line);
    show(line);
    Solution().threeHerds(same);
    show(same);
}
`,explanation:"The 1 stays. The 2 swaps with the 0 at the back, giving [1,0,2]. The buggy loop now steps past that 0 without testing it, and mid = 2 is beyond high = 1, so it stops. The correct loop tests the 0 and swaps it to the front. Output: 1 0 2, then 0 1 2."},{id:"forge-pairwise-order-trace-basic",kind:"trace",region:"R9",tags:_("pairwise-order"),prompt:"Four plates. What is printed?",code:`${$}
int main() {
    cout << Solution().bannerNumber({4, 41, 9, 45}) << "\\n";
}
`,explanation:"9 leads. 45 goes before 4 because 454 beats 445, and 4 goes before 41 because 441 beats 414. The order is 9, 45, 4, 41. Output: 945441."},{id:"forge-pairwise-order-trace-prefixes",kind:"trace",region:"R9",tags:_("pairwise-order"),prompt:"Plates that are prefixes of each other. What is printed?",code:`${$}
int main() {
    cout << Solution().bannerNumber({1, 12, 121, 2}) << "\\n";
}
`,explanation:"2 leads. 12 goes before 121 because 12121 beats 12112, and 121 goes before 1 because 1211 beats 1121. The order is 2, 12, 121, 1. Output: 2121211."},{id:"forge-pairwise-order-trace-text-order",kind:"trace",region:"R9",tags:_("pairwise-order"),prompt:"First the plates in descending text order, then the scroll's answer. What is printed?",code:`${$}
int main() {
    vector<string> parts = {"3", "30", "34"};
    sort(parts.begin(), parts.end(), greater<string>());
    for (const string& part : parts) cout << part;
    cout << ' ' << Solution().bannerNumber({3, 30, 34}) << "\\n";
}
`,explanation:"As text, a string is larger than its own prefix, so descending order is 34, 30, 3 and shows 34303. The pair rule compares 330 with 303 and puts 3 before 30, which shows 34330, a larger number. Output: 34303 34330."},{id:"forge-pairwise-order-trace-zeros",kind:"trace",region:"R9",tags:_("pairwise-order"),prompt:"Plates with zeros. What is printed?",code:`${$}
int main() {
    cout << Solution().bannerNumber({0, 0, 0}) << ' ' << Solution().bannerNumber({0, 10, 0}) << "\\n";
}
`,explanation:"All zeros: the leading part is 0, so the early return gives a single 0. With a 10 among them, 10 leads because 100 beats 010, and both zeros still hang behind it because every plate must be used. Output: 0 1000."},{id:"forge-pairwise-order-trace-ties",kind:"trace",region:"R9",tags:_("pairwise-order"),prompt:"The strict rule and a >= version, each asked about 12 and 1212 in both orders. What is printed?",code:`${$}
int main() {
    const auto strict = [](const string& a, const string& b) { return a + b > b + a; };
    const auto loose = [](const string& a, const string& b) { return a + b >= b + a; };
    cout << strict("12", "1212") << strict("1212", "12") << ' ' << loose("12", "1212") << loose("1212", "12") << "\\n";
}
`,explanation:"Both orders glue into 121212, so neither plate has to go first. The strict rule says false both ways, which sort reads as a tie. The >= rule says true both ways: each plate must go before the other, which is not a valid ordering, and passing it to std::sort is undefined behaviour. Output: 00 11."}],ab=[{id:"r3-win-signal",kind:"mcq",region:"R3",tags:["sliding-window","recognition"],prompt:"Which problem statement is a sliding-window problem?",choices:["Longest substring that holds at most two distinct letters","Count the ways to climb n stairs taking 1 or 2 steps","Shortest path through a grid with walls","Merge k sorted lists into one"],answer:0,explanation:"'Longest/shortest contiguous stretch with a rule' is the window signal: the answer is a substring or subarray and the rule can be repaired by moving one edge. Stairs is DP, grid paths are BFS, merging lists is a heap."},{id:"r3-win-fixed-cost",kind:"mcq",region:"R3",tags:["sliding-window","fixed-window"],prompt:"A window of size k moves one step right. How do you update its sum in O(1)?",choices:["Add the entering element and subtract the leaving one","Recompute the sum of all k elements","Sort the window and read the middle","Subtract the maximum of the window"],answer:0,explanation:"Exactly one element enters and one leaves, so `sum += a[i] - a[i - k]`. Recomputing would make the whole scan O(n·k)."},{id:"r3-win-fixed-sums",kind:"predict",region:"R3",tags:["sliding-window","fixed-window"],prompt:"What does this program print?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {1, 4, 2, 10, 2, 3};
    const int k = 3;
    int window = 0;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        window += a[i];
        if (i >= k) window -= a[i - k];
        if (i >= k - 1) std::cout << window << ' ';
    }
    std::cout << '\\n';
}
`,explanation:"Window sums of three neighbours: the leaver `a[i - k]` is subtracted once the window is full. There are n - k + 1 = 4 windows."},{id:"r3-win-monotone",kind:"mcq",region:"R3",tags:["sliding-window","invariants"],prompt:"Why is shrinking from the left enough to repair 'longest substring with at most k distinct letters'?",choices:["Removing letters can only lower the distinct count, so moving l right eventually restores validity","Strings are immutable so the right edge cannot move","The left pointer runs faster than the right","The window must stay sorted"],answer:0,explanation:"The rule is monotone: a valid window stays valid when you cut letters off its end. So once r breaks it, only l has to move, and nothing left of l can matter again."},{id:"r3-win-cost",kind:"mcq",region:"R3",tags:["sliding-window","big-o"],prompt:"A variable window has `for (r...)` with a `while (...) ++l;` inside. What is the time on n elements?",choices:["O(n): l and r each move at most n steps in total","O(n²) because of the nested loops","O(n log n)","O(n·k) for window size k"],answer:0,explanation:"The inner loop is not restarted: l only moves forward, so across the whole run it moves at most n times. Count total pointer moves, not nesting depth."},{id:"r3-win-longest-trace",kind:"trace",region:"R3",tags:["sliding-window","trace"],prompt:"What does this program print?",code:`#include <algorithm>
#include <iostream>
#include <string>

int main() {
    std::string s = "pwwkew";
    int cnt[26] = {};
    int best = 0, l = 0;
    for (int r = 0; r < static_cast<int>(s.size()); ++r) {
        ++cnt[s[r] - 'a'];
        while (cnt[s[r] - 'a'] > 1) --cnt[s[l++] - 'a'];
        best = std::max(best, r - l + 1);
    }
    std::cout << best << '\\n';
}
`,explanation:"The window shrinks past the older 'w' whenever a repeat arrives. The longest repeat-free stretch is 'wke' (or 'kew'), length 3."},{id:"r3-win-update-spot",kind:"mcq",region:"R3",tags:["sliding-window","shortest"],prompt:"For the SHORTEST window whose sum is at least a target (positive values), where do you record the answer?",choices:["Inside the shrink loop, before moving l","After the shrink loop","Before the for loop","Only when r reaches the last index"],answer:0,explanation:"Inside the loop the window is still valid, and each shrink may give an even shorter valid one. After the loop it is invalid. A 'longest' window is recorded after the loop instead."},{id:"r3-win-shortest-parsons",kind:"parsons",region:"R3",tags:["sliding-window","parsons"],prompt:"Order the lines so the program prints the length of the shortest stretch with sum at least 7.",lines:["#include <algorithm>","#include <iostream>","#include <vector>","int main() {","    std::vector<int> a = {2, 3, 1, 2, 4, 3};","    int sum = 0, l = 0, best = 99;","    for (int r = 0; r < 6; ++r) {","        sum += a[r];","        while (sum >= 7) {","            best = std::min(best, r - l + 1);","            sum -= a[l++];","        }","    }",'    std::cout << best << "\\n";',"}"],explanation:"Add on the right, then while the window is valid record its length and drop the left element. Recording after the loop would measure an invalid window."},{id:"r3-win-negatives",kind:"mcq",region:"R3",tags:["sliding-window","negatives"],prompt:"Why does the plain two-pointer window fail for 'shortest subarray with sum at least K' when values may be negative?",choices:["The sum is no longer monotone in the window, so you cannot tell which edge to move","Negative numbers cannot be stored in vector<int>","Prefix sums always overflow","std::deque rejects negative values"],answer:0,explanation:"With negatives, adding an element can lower the sum and removing one can raise it. A too-small window might become valid by growing, or a valid one might need its left end kept. Prefix sums plus a monotonic deque restore the argument."},{id:"r3-win-counts",kind:"mcq",region:"R3",tags:["sliding-window","frequency-table"],prompt:"The input contains only lowercase letters. What is the best structure for the window's letter counts?",choices:["int cnt[26], indexed by c - 'a'","std::set<char> that stores each letter once","std::vector<std::string>","A sorted copy of the window"],answer:0,explanation:"A fixed array gives O(1), cache-friendly updates and supports tracking a `distinct` counter. A set loses multiplicity: you need counts to know when a letter fully leaves."},{id:"r3-win-exactly-k",kind:"mcq",region:"R3",tags:["sliding-window","exactly-k"],prompt:"How do you count subarrays with EXACTLY K odd numbers using window passes?",choices:["atMost(K) - atMost(K - 1)","atMost(K) + atMost(K - 1)","2 * atMost(K)","atMost(K + 1) - atMost(K - 1)"],answer:0,explanation:"'At most K' includes 'exactly K' and everything with fewer. Subtracting 'at most K-1' leaves exactly K. 'At most' is monotone, so it fits a window; 'exactly' is not."},{id:"r3-win-atmost-count",kind:"predict",region:"R3",tags:["sliding-window","exactly-k"],prompt:"What does this program print? (counts subarrays with exactly 2 ones)",code:`#include <iostream>
#include <vector>

long long atMost(const std::vector<int>& a, int k) {
    if (k < 0) return 0;
    long long total = 0;
    int ones = 0, l = 0;
    for (int r = 0; r < static_cast<int>(a.size()); ++r) {
        ones += a[r];
        while (ones > k) ones -= a[l++];
        total += r - l + 1;
    }
    return total;
}

int main() {
    std::vector<int> a = {1, 0, 1, 0, 1};
    std::cout << atMost(a, 2) - atMost(a, 1) << '\\n';
}
`,explanation:"The ranges with exactly two ones are [0,2], [0,3], [1,4] and [2,4]: 4. The difference of two at-most passes removes everything with fewer than two ones."},{id:"r3-win-count-add",kind:"mcq",region:"R3",tags:["sliding-window","counting"],prompt:"In an 'at most K' counting window, after shrinking, why do you add r - l + 1 to the total?",choices:["Every start from l to r gives a valid subarray ending at r","It is the length of the longest answer so far","It counts only the single subarray [l, r]","It prevents integer overflow"],answer:0,explanation:"Validity is monotone, so if [l, r] is valid then [l+1, r], ..., [r, r] are valid too. That is r - l + 1 subarrays that end exactly at r; summing over r counts each subarray once."},{id:"r3-win-long-long",kind:"mcq",region:"R3",tags:["sliding-window","overflow"],prompt:"n = 100000 and you count every valid subarray. Which type should the total have?",choices:["long long: n(n+1)/2 is about 5·10^9","int: n fits in int","short","unsigned char"],answer:0,explanation:"The number of subarrays grows like n²/2, beyond 2^31 - 1 ≈ 2.1·10^9. The inputs fitting in int does not make the count fit."},{id:"r3-win-lambda-capture",kind:"compilerError",region:"R3",tags:["lambda","compiler-errors"],prompt:"This predicate does not compile. What is the cause?",code:`#include <vector>

int main() {
    int limit = 3;
    std::vector<int> a = {1, 2, 3};
    auto tooBig = [](int x) { return x > limit; };
    return tooBig(a[0]);
}
`,choices:["The lambda uses limit but does not capture it","A lambda cannot return bool","limit must be a global","tooBig must be declared with int, not auto"],answer:0,explanation:"A lambda with an empty capture list cannot see local variables. Write `[limit](int x) { ... }` (by value) or `[&]` (by reference)."},{id:"r3-win-fixed-cloze",kind:"cloze",region:"R3",tags:["sliding-window","fixed-window"],prompt:"Fill the blanks so the program prints the largest sum of 3 consecutive values.",template:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {4, 2, 1, 7, 8, 1, 2, 8, 1, 0};
    const int k = 3;
    int sum = 0;
    for (int i = 0; i < k; ++i) sum += a[i];
    int best = sum;
    for (int i = k; i < static_cast<int>(a.size()); ++i) {
        sum += a[i] ___ a[___];
        best = std::max(best, sum);
    }
    std::cout << best << "\\n";
}
`,blanks:[["-"],["i - k","i-k"]],explanation:"The entering element is added and the one k places behind is subtracted: `sum += a[i] - a[i - k]`. The best window is 7 + 8 + 1 = 16."},{id:"r3-win-shrink-cloze",kind:"cloze",region:"R3",tags:["sliding-window","variable-window"],prompt:"Fill the blanks so it prints the longest stretch with no repeated letter.",template:`#include <algorithm>
#include <iostream>
#include <string>

int main() {
    std::string s = "abcabcbb";
    int cnt[26] = {};
    int best = 0, l = 0;
    for (int r = 0; r < static_cast<int>(s.size()); ++r) {
        ++cnt[s[r] - 'a'];
        while (cnt[s[r] - 'a'] ___ 1) {
            --cnt[s[l] - 'a'];
            ___;
        }
        best = std::max(best, r - l + 1);
    }
    std::cout << best << "\\n";
}
`,blanks:[[">"],["++l","l++"]],explanation:"A letter seen more than once breaks the rule, so shrink while `cnt > 1`; the shrink must also advance `l`, otherwise the loop never ends."},{id:"r3-win-multi-signal",kind:"multi",region:"R3",tags:["sliding-window","recognition"],prompt:"Select every problem that fits a sliding window.",choices:["Longest substring with at most k distinct characters","Shortest subarray of positives with sum at least a target","Maximum of every window of size k","Count the ways to partition into equal-sum subsets","Minimum cost path through a DAG"],answers:[0,1,2],explanation:"The first three ask about contiguous stretches with a rule repaired by moving edges. Subset partition and DAG paths are DP problems: the chosen items are not contiguous."},{id:"r3-win-anagram",kind:"mcq",region:"R3",tags:["sliding-window","anagram"],prompt:"You slide a window of size |p| over s and compare two 26-slot count arrays with == at every step. What is the time?",choices:["O(26·n) = O(n)","O(n·|p|) for every input","O(n²)","O(26^n)"],answer:0,explanation:"Each step updates two counts and compares 26 slots, a constant. Keeping a `matches` counter for how many letters agree makes it O(n) without even the factor 26."},{id:"r3-dq-signal",kind:"mcq",region:"R3",tags:["monotonic-deque","recognition"],prompt:"You must report the maximum of every window of size k. What is the best-fit structure?",choices:["A monotonic deque of indices (O(n))","Sort each window","Memoised recursion","Union-Find"],answer:0,explanation:"A monotonic deque keeps the champion at the front and discards candidates that can never win, for O(n) in total. Sorting each window is O(n·k log k); a heap is O(n log n)."},{id:"r3-dq-why-pop",kind:"mcq",region:"R3",tags:["monotonic-deque","invariants"],prompt:"When a[i] arrives, why can an earlier, smaller element be dropped from a max-deque?",choices:["It leaves the window sooner and is smaller, so it can never be the maximum of a window that includes a[i]","Because it was already printed","Because the deque must be sorted by index","It would overflow the deque"],answer:0,explanation:"Any window containing the older element also contains the newer, larger one (windows are contiguous and slide right), and the older one expires first. So it is dominated forever."},{id:"r3-dq-indices",kind:"mcq",region:"R3",tags:["monotonic-deque","indices"],prompt:"Why does the deque store indices rather than values?",choices:["To know when the front has left the window","Because deque<int> cannot hold array values","Because values may be negative","To make push_back faster"],answer:0,explanation:"The value is always `a[idx]`, but an index also tells you its age: when `front <= i - k` it is outside the window and must be removed."},{id:"r3-dq-cost",kind:"mcq",region:"R3",tags:["monotonic-deque","big-o"],prompt:"What is the time complexity of the monotonic-deque window maximum?",choices:["O(n): each index is pushed once and popped at most once","O(n·k)","O(n log k)","O(n log n)"],answer:0,explanation:"The inner `while` pops elements that were pushed earlier, and nothing is pushed twice, so total pops are at most n. This amortised argument is what interviewers want to hear."},{id:"r3-dq-window-max",kind:"predict",region:"R3",tags:["monotonic-deque","trace"],prompt:"What does this program print?",code:`#include <deque>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {9, 4, 7, 1, 8, 2, 6};
    const int k = 4;
    std::deque<int> dq;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
        if (i >= k - 1) std::cout << a[dq.front()] << ' ';
    }
    std::cout << '\\n';
}
`,explanation:"The 9 is the champion until index 0 leaves the window; then 8 takes over. Each printed value is the front of the deque after the expiry check."},{id:"r3-dq-front-trace",kind:"trace",region:"R3",tags:["monotonic-deque","trace"],prompt:"What does this program print?",code:`#include <deque>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {5, 4, 3, 2, 1};
    const int k = 3;
    std::deque<int> dq;
    for (int i = 0; i < 5; ++i) {
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();
    }
    std::cout << dq.size() << '\\n';
}
`,explanation:"A strictly decreasing array never pops from the back, so the deque grows until old indices expire. At the end it holds the last k indices (2, 3, 4): size 3."},{id:"r3-dq-equal",kind:"mcq",region:"R3",tags:["monotonic-deque","ties"],prompt:"In a max-deque, a[back] equals a[i]. Which statement is true?",choices:["Popping with <= keeps one entry per run of equals; popping with < keeps all of them; both give correct maxima","Only <= is correct","Only < is correct","Equal elements must be removed from the array first"],answer:0,explanation:"Equal values give the same maximum. Popping them (<=) keeps the deque smaller, and the newer copy outlives the older, so nothing is lost. Keeping them (<) is also correct but wastes space."},{id:"r3-dq-slide-parsons",kind:"parsons",region:"R3",tags:["monotonic-deque","parsons"],prompt:"Order the lines so the program prints the maximum of each window of size 2.",lines:["#include <deque>","#include <iostream>","#include <vector>","int main() {","    std::vector<int> a = {4, 2, 12, 3};","    int k = 2;","    std::deque<int> dq;","    for (int i = 0; i < 4; ++i) {","        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();","        dq.push_back(i);","        if (dq.front() <= i - k) dq.pop_front();","        if (i >= k - 1) std::cout << a[dq.front()] << ' ';","    }",'    std::cout << "\\n";',"}"],explanation:"Pop dominated candidates from the back, push the new index, expire the front, then read the champion once a full window exists."},{id:"r3-dq-expire",kind:"mcq",region:"R3",tags:["monotonic-deque","off-by-one"],prompt:"The window ending at i covers indices i-k+1 .. i. When has the front index f expired?",choices:["f <= i - k","f < i - k","f >= i - k","f == i"],answer:0,explanation:"Index i-k is just outside [i-k+1, i]. Using `<` would keep a stale champion one step too long, a classic off-by-one."},{id:"r3-dq-api",kind:"multi",region:"R3",tags:["deque","api"],prompt:"Select every member function that exists on std::deque<int>.",choices:["push_back(x)","pop_front()","front()","push(x)","top()"],answers:[0,1,2],explanation:"`std::deque` has push_back/push_front, pop_back/pop_front, front, back, size and empty. `push` and `top` belong to `std::queue` and `std::stack` adaptors."},{id:"r3-dq-empty",kind:"mcq",region:"R3",tags:["deque","undefined-behaviour"],prompt:"What happens if you call dq.front() on an empty std::deque?",choices:["Undefined behaviour: guard with !dq.empty()","It throws std::out_of_range","It returns 0","It returns -1"],answer:0,explanation:"`front()` does not check. `at()` throws for out-of-range indexes but there is no checked front. Always test `empty()` first when the loop may have popped everything."},{id:"r3-dq-min-cloze",kind:"cloze",region:"R3",tags:["monotonic-deque","window-min"],prompt:"Fill the blanks so it prints the MINIMUM of every window of size 3.",template:`#include <deque>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {4, 2, 12, 3, 8, 1};
    const int k = 3;
    std::deque<int> dq;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        while (!dq.empty() && a[dq.back()] ___ a[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() ___ i - k) dq.pop_front();
        if (i >= k - 1) std::cout << a[dq.front()] << ' ';
    }
    std::cout << "\\n";
}
`,blanks:[[">=",">"],["<="]],explanation:"For a minimum, flip the pop test: drop back elements that are larger than (or equal to) the newcomer. Expiry is unchanged: `front <= i - k`."},{id:"r3-dq-prefix-why",kind:"mcq",region:"R3",tags:["monotonic-deque","prefix-sums"],prompt:"Why use prefix sums for 'shortest subarray with sum at least K' when negatives are allowed?",choices:["P[j] - P[i] is any range sum, so each end j needs the nearest start i with a small enough prefix","They remove the negative numbers","They sort the array","They make the plain window monotone"],answer:0,explanation:"Prefix sums turn a range sum into a difference of two entries. The problem becomes: for each j find the closest earlier i with P[i] <= P[j] - K, which a monotonic deque answers in amortised O(1)."},{id:"r3-dq-prefix-rules",kind:"mcq",region:"R3",tags:["monotonic-deque","prefix-sums"],prompt:"In the prefix-sum deque, why pop from the back while P[back] >= P[j]?",choices:["A later start with a smaller or equal prefix is shorter and at least as good for every future end","To keep the deque sorted by index","To avoid overflow","To remove duplicate indices"],answer:0,explanation:"For any future end, using start j instead of the older back start gives a shorter stretch and a sum that is at least as large. The older start is dominated and can be discarded."},{id:"r3-dq-prefix-shortest",kind:"predict",region:"R3",tags:["monotonic-deque","prefix-sums"],prompt:"What does this program print?",code:`#include <algorithm>
#include <deque>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {5, -3, 4, -2, 6};
    const long long K = 7;
    const int n = static_cast<int>(a.size());
    std::vector<long long> P(n + 1, 0);
    for (int i = 0; i < n; ++i) P[i + 1] = P[i] + a[i];
    int best = n + 1;
    std::deque<int> dq;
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
`,explanation:"No stretch of length 1 or 2 reaches 7; [4, -2, 6] sums to 8, so the answer is 3. The negative values would break a plain window, but the two pops handle them."},{id:"r3-dq-prefix-ll",kind:"mcq",region:"R3",tags:["prefix-sums","overflow"],prompt:"n = 10^5 and |a[i]| <= 10^5. How large can a prefix sum be, and what type should P use?",choices:["Up to 10^10: long long","Up to 10^5: int","Up to 10^7: int","Exactly 2^31: unsigned int"],answer:0,explanation:"10^5 values of up to 10^5 each sum to 10^10, past the int range. Declare `P` and `K` as `long long`; otherwise the comparison `P[j] - P[i] >= K` can wrap."},{id:"r3-dq-no-push",kind:"compilerError",region:"R3",tags:["deque","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`#include <deque>

int main() {
    std::deque<int> dq;
    dq.push(3);
    return dq.size();
}
`,choices:["std::deque has no push; use push_back or push_front","deque needs a size argument","The deque must be declared const","int cannot be stored in a deque"],answer:0,explanation:"`push` and `pop` are the interface of `std::queue` and `std::stack`. The deque itself spells the end explicitly: push_back, push_front, pop_back, pop_front."},{id:"r3-dq-vs-heap",kind:"mcq",region:"R3",tags:["monotonic-deque","heap"],prompt:"A max-heap with lazy deletion also solves window maximum. Compared with it, the monotonic deque…",choices:["Runs in O(n) instead of O(n log n) and needs no lazy deletion","Runs in O(n log n)","Only works on sorted arrays","Uses recursion"],answer:0,explanation:"A heap keeps stale entries until they reach the top; the deque keeps only live candidates and both of its ends are O(1). The heap is still a fine fallback when you forget the deque."}],ac=[{id:"r4-hash-signal",kind:"mcq",region:"R4",tags:["hash-map","recognition"],prompt:"Which job is the clearest signal to reach for a hash map or hash set?",choices:["Tell in O(1) whether a value was seen before, or how often","Visit nodes of a graph level by level","Find the k-th smallest value in a stream","Reverse the order of a list in place"],answer:0,explanation:"'Have I seen this? How many times?' is what a hash table is for: it turns a nested search into one lookup per item. Level order is BFS, k-th smallest is a heap or selection, reversal is two pointers."},{id:"r4-hash-avg",kind:"mcq",region:"R4",tags:["hash-map","big-o"],prompt:"What does a hash map guarantee for find with a good hash function and bounded load factor?",choices:["O(1) on average, O(n) in the worst case","O(log n) always","O(1) always, even for adversarial keys","O(n) on average"],answer:0,explanation:"Average cost is constant because chains stay short. The worst case is every key in one bucket, a single chain of length n. Say both in an interview."},{id:"r4-hash-chain-trace",kind:"trace",region:"R4",tags:["hash-map","collisions","trace"],prompt:"Keys go to bucket key % 5. What does this program print (the longest chain)?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> chain(5, 0);
    for (int key : {10, 15, 20, 7, 12, 25, 3}) ++chain[key % 5];
    int longest = 0;
    for (int len : chain) longest = std::max(longest, len);
    std::cout << longest << '\\n';
}
`,explanation:"10, 15, 20 and 25 are multiples of 5, so all four land in bucket 0. A hash that ignores structure in the keys builds exactly this long chain."},{id:"r4-hash-load",kind:"mcq",region:"R4",tags:["hash-map","load-factor"],prompt:"A chained table has 64 buckets and holds 96 entries. What is its load factor?",choices:["1.5","0.67","96","2.0"],answer:0,explanation:"Load factor = entries / buckets = 96 / 64 = 1.5. Past the limit (1.0 by default in std::unordered_map) the table grows and rehashes."},{id:"r4-hash-rehash",kind:"mcq",region:"R4",tags:["hash-map","amortized"],prompt:"Each rehash costs O(n). Why is insert still O(1) amortized?",choices:["Doubling the bucket count makes the total rehash work a geometric series, under 2n for n inserts","Rehash only happens on erase","The rehash runs in a background thread","The load factor never exceeds 0.5"],answer:0,explanation:"Rehashes happen at sizes 8, 16, 32, ... and move that many entries, which sums to less than twice the final size. Growing by a constant factor is the key; growing by a fixed +10 would make it O(n²)."},{id:"r4-hash-openaddr",kind:"mcq",region:"R4",tags:["hash-map","open-addressing"],prompt:"In an open-addressing table with linear probing, why does erase leave a tombstone marker?",choices:["A lookup stops at the first empty slot; clearing a slot in the middle of a probe run would hide later keys","To make the table smaller","Tombstones speed up insert only","Because the key must be zeroed for security"],answer:0,explanation:"Probing for key K walks from its home slot until it meets an empty slot. If an erase emptied a slot inside that run, keys placed after it would become unreachable, so the slot is marked 'deleted' instead."},{id:"r4-hash-subscript",kind:"predict",region:"R4",tags:["unordered_map","operator[]"],prompt:"What does this program print?",code:`#include <iostream>
#include <unordered_map>

int main() {
    std::unordered_map<int, int> stock;
    stock[4] = 2;
    int a = stock[9];
    int b = static_cast<int>(stock.count(7));
    std::cout << stock.size() << ' ' << a << ' ' << b << '\\n';
}
`,explanation:"`stock[9]` inserts 9 with value 0, so the size is 2 and `a` is 0. `count(7)` only looks, so it returns 0 and inserts nothing."},{id:"r4-hash-order",kind:"mcq",region:"R4",tags:["unordered_map","iteration-order"],prompt:"You must print the word counts in alphabetical order. What is safe?",choices:["Copy the pairs to a vector and sort, or use std::map","Iterate the unordered_map; it comes out sorted","Iterate the unordered_map; it comes out in insertion order","Reserve the right bucket count first"],answer:0,explanation:"The iteration order of an unordered container is unspecified and can change after inserts. If order matters, sort the pairs or use an ordered map (O(log n) per operation)."},{id:"r4-hash-pair-error",kind:"compilerError",region:"R4",tags:["unordered_map","pair","compiler-errors"],prompt:"This map of cell distances does not compile. What is the cause?",code:`#include <unordered_map>
#include <utility>

int main() {
    std::unordered_map<std::pair<int, int>, int> dist;
    dist[{0, 0}] = 1;
    return static_cast<int>(dist.size());
}
`,choices:["std::pair has no std::hash, so the map needs a hash functor","A map value cannot be int","The braces in dist[{0, 0}] are not allowed","unordered_map needs a comparison operator for pair"],answer:0,explanation:"The standard library has no `std::hash<std::pair<...>>`. Pass your own hash as the third template argument, or pack the pair into one `long long`."},{id:"r4-hash-anti",kind:"mcq",region:"R4",tags:["hash-map","anti-hash"],prompt:"Why might a contest solution use a custom mixed hash instead of the default for int keys?",choices:["Test data can be built so many keys share a bucket, turning O(1) lookups into O(n)","The default hash does not compile for int","Mixed hashes use less memory","The default hash is not deterministic within a run"],answer:0,explanation:"With a predictable hash and bucket count, an adversary can send keys that all collide. A bit-mixing function (and a random seed) removes the pattern. On trusted interview inputs the default is fine, but know the reason."},{id:"r4-hash-set-cloze",kind:"cloze",region:"R4",tags:["unordered_set","duplicates"],prompt:"Fill the blanks so it prints the first value that repeats.",template:`#include <iostream>
#include <unordered_set>
#include <vector>

int main() {
    std::vector<int> a = {2, 7, 4, 7, 2};
    std::unordered_set<int> seen;
    for (int x : a) {
        if (!seen.___(x).second) {
            std::cout << x << "\\n";
            ___;
        }
    }
}
`,blanks:[["insert"],["break"]],explanation:"`insert` returns a pair whose `.second` is false when the value was already there. That one call both tests and records. `break` stops at the first repeat."},{id:"r4-hash-freq-parsons",kind:"parsons",region:"R4",tags:["unordered_map","frequency","parsons"],prompt:"Order the lines so the program prints how many times 'a' appears in banana.",lines:["#include <iostream>","#include <string>","#include <unordered_map>","int main() {",'    std::string s = "banana";',"    std::unordered_map<char, int> count;","    for (char c : s) ++count[c];","    std::cout << count['a'] << \"\\n\";","}"],explanation:"Declare the string and map, count with `++count[c]` (operator[] creates a zero first), then read the answer. The headers come first."},{id:"r4-key-def",kind:"mcq",region:"R4",tags:["key-design","recognition"],prompt:"What is the test for a good map key in a grouping problem?",choices:["Two items have equal keys exactly when the problem calls them the same","The key is as short as possible","The key is always a string","The key is the first element of the item"],answer:0,explanation:"Equal keys must mean 'same group' in both directions. Too coarse a key merges groups that differ; too fine a key splits groups that should be together."},{id:"r4-key-anagram",kind:"predict",region:"R4",tags:["key-design","anagram"],prompt:"What does this program print?",code:`#include <algorithm>
#include <iostream>
#include <string>

std::string signature(std::string w) {
    std::sort(w.begin(), w.end());
    return w;
}

int main() {
    std::string a = signature("listen"), b = signature("silent"), c = signature("enlist!");
    std::cout << a << ' ' << (a == b) << ' ' << (a == c) << '\\n';
}
`,explanation:"Sorting the letters gives `eilnst` for both rearrangements. The extra `!` makes the third signature `!eilnst`, so it differs. The cost is O(L log L) per word."},{id:"r4-key-delim",kind:"mcq",region:"R4",tags:["key-design","encoding"],prompt:"You encode a list of ints as a string key by appending each number. What goes wrong without a separator?",choices:['{1, 11} and {11, 1} both become "111" and collide',"The string is too long to hash","Negative numbers become positive","to_string stops working for numbers over 9"],answer:0,explanation:"Plain concatenation is not injective. Append a delimiter after each number (such as '#'), use fixed width, or prefix lengths so two different lists never share a key."},{id:"r4-key-delim-trace",kind:"trace",region:"R4",tags:["key-design","encoding","trace"],prompt:"What does this program print?",code:`#include <iostream>
#include <set>
#include <string>
#include <vector>

std::string glue(const std::vector<int>& v) {
    std::string s;
    for (int x : v) s += std::to_string(x);
    return s;
}

int main() {
    std::set<std::string> keys;
    keys.insert(glue({1, 11}));
    keys.insert(glue({11, 1}));
    keys.insert(glue({111}));
    std::cout << keys.size() << '\\n';
}
`,explanation:'All three lists glue to "111", so the set holds one key. Three different inputs, one key: this is the collision a separator prevents.'},{id:"r4-key-cell-cloze",kind:"cloze",region:"R4",tags:["key-design","grid"],prompt:"Fill the blanks to turn a grid cell into one integer id and back.",template:`#include <iostream>

int main() {
    const int cols = 5;
    int r = 2, c = 3;
    int id = r * ___ + c;
    int back = id / ___;
    std::cout << id << ' ' << back << "\\n";
}
`,blanks:[["cols"],["cols"]],explanation:"Multiply the row by the number of columns, because `c` ranges over `0..cols-1`; dividing by `cols` recovers the row. Any other multiplier makes different cells collide."},{id:"r4-key-bijection",kind:"mcq",region:"R4",tags:["key-design","bijection"],prompt:"Why is a single map letter-of-s to letter-of-t not enough to test isomorphic strings?",choices:['"ab" and "aa" pass it, but two different letters cannot map to the same one',"A single map is slower","Maps cannot hold chars","It rejects strings of different length"],answer:0,explanation:"The first map only proves each source letter has one target. The target side must also have one source: keep the reverse map (or the last index per letter)."},{id:"r4-key-bijection-trace",kind:"trace",region:"R4",tags:["key-design","bijection","trace"],prompt:"What does this program print?",code:`#include <iostream>
#include <string>
#include <unordered_map>

bool isomorphic(const std::string& s, const std::string& t) {
    if (s.size() != t.size()) return false;
    std::unordered_map<char, char> fwd, back;
    for (std::size_t i = 0; i < s.size(); ++i) {
        auto f = fwd.find(s[i]);
        auto b = back.find(t[i]);
        if (f == fwd.end() && b == back.end()) {
            fwd[s[i]] = t[i];
            back[t[i]] = s[i];
        } else if (f == fwd.end() || b == back.end() || f->second != t[i]) {
            return false;
        }
    }
    return true;
}

int main() {
    std::cout << isomorphic("paper", "title") << isomorphic("badc", "baba") << isomorphic("ab", "aa") << '\\n';
}
`,explanation:"'paper' to 'title' is a consistent two-way pairing. In 'badc' to 'baba', 'd' is new but 'b' is already the target of 'b', so it fails; 'ab' to 'aa' fails the same way."},{id:"r4-key-prefix-predict",kind:"predict",region:"R4",tags:["prefix-sum","hash-map"],prompt:"What does this program print (subarrays with sum 7)?",code:`#include <iostream>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> a = {3, 4, -7, 1, 3, 3};
    const int k = 7;
    std::unordered_map<int, int> seen;
    seen[0] = 1;
    int sum = 0;
    long long ways = 0;
    for (int x : a) {
        sum += x;
        auto it = seen.find(sum - k);
        if (it != seen.end()) ways += it->second;
        ++seen[sum];
    }
    std::cout << ways << '\\n';
}
`,explanation:"A subarray ending here sums to k when an earlier prefix equals `sum - k`. The map counts earlier prefixes by value, so it handles negatives and repeated prefixes."},{id:"r4-key-prefix-parsons",kind:"parsons",region:"R4",tags:["prefix-sum","hash-map","parsons"],prompt:"Order the lines so the program prints the number of subarrays of {1, 1, 1} with sum 2.",lines:["#include <iostream>","#include <unordered_map>","#include <vector>","int main() {","    std::vector<int> a = {1, 1, 1};","    std::unordered_map<int, int> seen;","    seen[0] = 1;","    int sum = 0, ways = 0;","    for (int x : a) {","        sum += x;","        ways += seen[sum - 2];","        ++seen[sum];","    }",'    std::cout << ways << "\\n";',"}"],explanation:"Seed the empty prefix, then per element: extend the sum, count matches for `sum - k` first, and only then record the new prefix. Counting after recording would mis-handle k = 0."},{id:"r4-key-multi",kind:"multi",region:"R4",tags:["unordered_map","hashable-keys"],prompt:"Which key types work in std::unordered_map with no extra hash code?",choices:["int","std::string","long long","std::pair<int, int>","std::vector<int>"],answers:[0,1,2],explanation:"The standard provides hashes for integers, chars, strings and pointers. Pairs, tuples and vectors have none: pack them into a string or integer, or pass a hash functor."},{id:"r4-key-ordered",kind:"mcq",region:"R4",tags:["map-vs-unordered"],prompt:"For each query you need the smallest stored key that is >= x. Which container fits?",choices:["std::map (or std::set) with lower_bound, O(log n)","std::unordered_map, O(1)","std::unordered_set with find","A plain vector scanned each time"],answer:0,explanation:"Hash tables only answer exact-match questions. Order queries (lower_bound, predecessor, range) need a sorted structure; a hash table has no notion of 'next key'."},{id:"r4-key-const-error",kind:"compilerError",region:"R4",tags:["unordered_map","const","compiler-errors"],prompt:"This helper does not compile. What is the cause?",code:`#include <unordered_map>

int lookup(const std::unordered_map<int, int>& table, int key) {
    return table[key];
}

int main() {
    std::unordered_map<int, int> t = {{1, 2}};
    return lookup(t, 1);
}
`,choices:["operator[] can insert, so it is not allowed on a const map; use find or at","A map cannot be passed by reference","The key must be a long long","lookup must return a pointer"],answer:0,explanation:"`operator[]` is not a const member because it may add an entry. In a function that only reads, call `table.at(key)` (throws if missing) or `find` and check for `end()`."},{id:"r4-rh-signal",kind:"mcq",region:"R4",tags:["rolling-hash","recognition"],prompt:"Which prompt points to a rolling hash?",choices:["Find every window of a long text that equals a pattern or another window","Find the shortest path in a weighted graph","Merge overlapping intervals","Count paths in a grid"],answer:0,explanation:"Many windows compared against each other or a pattern: fingerprint each window in O(1) and compare numbers. The others are Dijkstra, sorting, and DP."},{id:"r4-rh-update",kind:"mcq",region:"R4",tags:["rolling-hash","update"],prompt:"With h = s[i]·B^(m-1) + ... + s[i+m-1] (mod M), how do you slide the window one step right?",choices:["Subtract s[i]·B^(m-1), multiply by B, add s[i+m]","Multiply by B and add s[i+m]; the old term vanishes by itself","Recompute all m terms","Add s[i+m] and subtract s[i] (no multiply)"],answer:0,explanation:"The leaving character holds the highest power, so remove that term first; multiplying by B then shifts everyone one place up, and the entering character takes the units place. All mod M."},{id:"r4-rh-collision",kind:"mcq",region:"R4",tags:["rolling-hash","collisions"],prompt:"Two windows have the same fingerprint. What do you know?",choices:["They are probably equal; verify them, or use a second modulus, to be sure","They are certainly equal","They are certainly different","Nothing; fingerprints are random"],answer:0,explanation:"Equal strings always give equal fingerprints, but the reverse can fail (a collision). Compare the actual characters on a fingerprint match, which is rare, or double-hash."},{id:"r4-rh-cost",kind:"mcq",region:"R4",tags:["rolling-hash","big-o"],prompt:"Rabin-Karp with verification on each fingerprint match: what is the time on text n and pattern m with a good hash?",choices:["O(n + m) expected, O(n·m) worst case","O(n log m)","O(n·m) always","O(m²)"],answer:0,explanation:"Building the pattern hash is O(m), each slide is O(1), and a verification costs O(m) but rarely happens for a spread-out hash. If every window matches by hash, or the pattern really occurs everywhere, the worst case is O(n·m)."},{id:"r4-rh-negative",kind:"mcq",region:"R4",tags:["rolling-hash","pitfalls"],prompt:"After subtracting the leaving term from the hash, why do you add MOD before taking % MOD?",choices:["In C++ a negative left operand gives a negative remainder","To make the hash larger","Because MOD is odd","To avoid division by zero"],answer:0,explanation:"`(a - b) % M` is negative when a < b. Writing `(a - b + M) % M` keeps the fingerprint in `[0, M)` so equal windows keep equal values."},{id:"r4-rh-overflow",kind:"mcq",region:"R4",tags:["rolling-hash","overflow"],prompt:"With MOD = 1,000,000,007, which type should hold hash * BASE before the % ?",choices:["long long","int","short","float"],answer:0,explanation:"The product can reach about 10^9 × 10^9 = 10^18, which fits in a signed 64-bit integer (up to 9.2·10^18) but overflows a 32-bit int. Keep all intermediate values in `long long`."},{id:"r4-rh-2bit-predict",kind:"predict",region:"R4",tags:["rolling-hash","bit-packing"],prompt:"A=0, C=1, G=2, T=3, two bits each. What does this program print?",code:`#include <iostream>
#include <string>

int code(char c) { return c == 'A' ? 0 : c == 'C' ? 1 : c == 'G' ? 2 : 3; }

int main() {
    std::string s = "ACGTAC";
    const int k = 4;
    const int mask = (1 << (2 * k)) - 1;
    int key = 0;
    for (int i = 0; i < static_cast<int>(s.size()); ++i) {
        key = ((key << 2) | code(s[i])) & mask;
        if (i >= k - 1) std::cout << key << ' ';
    }
    std::cout << '\\n';
}
`,explanation:"ACGT is 00 01 10 11 in binary = 27; the next window CGTA is 01 10 11 00 = 108; GTAC is 10 11 00 01 = 177. The mask drops the oldest letter each step."},{id:"r4-rh-mask-cloze",kind:"cloze",region:"R4",tags:["rolling-hash","bit-packing"],prompt:"Fill the blanks to keep only the newest k letters of the key (2 bits per letter).",template:`#include <iostream>
#include <string>

int main() {
    std::string s = "GATTACA";
    const int k = 3;
    const int mask = (1 << (2 * k)) - 1;
    int key = 0, last = 0;
    for (char ch : s) {
        int code = ch == 'A' ? 0 : ch == 'C' ? 1 : ch == 'G' ? 2 : 3;
        key = ((key << ___) | code) & ___;
        last = key;
    }
    std::cout << last << "\\n";
}
`,blanks:[["2"],["mask"]],explanation:"Shift left by the bits per letter (2), OR in the new code, then AND with the mask to discard letters older than k. The last window, ACA, is 00 01 00 = 4."},{id:"r4-rh-bsearch-why",kind:"mcq",region:"R4",tags:["rolling-hash","binary-search"],prompt:"Why can you binary search the length of the longest repeated substring?",choices:["If a repeat of length L exists, trimming a letter gives a repeat of length L-1, so 'has a repeat' is monotone in L","Because substrings are sorted","Because the hash is monotone","Because the string length is a power of two"],answer:0,explanation:"Monotone yes/no answers are what binary search needs. Each probe checks one length in O(n) with a rolling hash, so the total is O(n log n) instead of trying every length."},{id:"r4-rh-bsearch-trace",kind:"trace",region:"R4",tags:["rolling-hash","binary-search","trace"],prompt:"What does this program print?",code:`#include <iostream>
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
    int lo = 0, hi = static_cast<int>(s.size()) - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (hasRepeat(s, mid)) lo = mid; else hi = mid - 1;
    }
    std::cout << lo << '\\n';
}
`,explanation:"'ana' occurs at 1 and 3, so length 3 works, while no length-4 substring repeats. Rounding mid up (+1) is required when the branch sets `lo = mid`, or the loop can stall."},{id:"r4-rh-bsearch-parsons",kind:"parsons",region:"R4",tags:["binary-search","parsons"],prompt:"Order the lines: the largest value in [0, 9] for which ok(v) is true, where ok(v) means v * v <= 40.",lines:["#include <iostream>","int main() {","    int lo = 0, hi = 9;","    while (lo < hi) {","        int mid = (lo + hi + 1) / 2;","        if (mid * mid <= 40) lo = mid;","        else hi = mid - 1;","    }",'    std::cout << lo << "\\n";',"}"],explanation:"The 'largest true' template: round mid up, move `lo = mid` on success and `hi = mid - 1` on failure. The answer is 6 since 6·6 = 36 and 7·7 = 49."},{id:"r4-rh-anti",kind:"mcq",region:"R4",tags:["rolling-hash","anti-hash"],prompt:"A rolling hash uses unsigned 64-bit overflow (mod 2^64) with one fixed base. What is the danger?",choices:["Structured strings such as Thue-Morse sequences can force collisions whatever the base","It is slower than a prime modulus","The result is always negative","Overflow is a compile error"],answer:0,explanation:"A power-of-two modulus has algebraic weaknesses: long Thue-Morse strings collide for every base. Use a large prime modulus (two of them, or a random base) and verify matches."},{id:"r4-rh-words",kind:"mcq",region:"R4",tags:["rolling-hash","word-window"],prompt:"All words have equal length w. To find windows that are a concatenation of every word once, how many alignments must you try?",choices:["w, one per starting offset 0..w-1, each a window over word-sized steps","1; it is enough to start at 0","n, one per start index in the text","2^w"],answer:0,explanation:"A valid window starts at some index; its words sit at that start modulo w. Slide a count-based window over words for each of the w offsets: total about O(n) word checks per offset, using word ids instead of rehashing strings."}],ad=[{id:"r5-ptr-signal",kind:"mcq",region:"R5",tags:["linked-list","recognition"],prompt:"Which job is a natural fit for a linked list rather than an array?",choices:["Splice a block of nodes out of the middle and reinsert it elsewhere when you already hold pointers to the ends","Read the 500th element many times","Binary search for a value","Sort by comparing elements at random indexes"],answer:0,explanation:"A list has no index, so random access and binary search cost O(n). Its strength is O(1) splicing once you hold the neighbouring nodes: only pointers change and nothing shifts."},{id:"r5-ptr-save-next",kind:"mcq",region:"R5",tags:["linked-list","reverse"],prompt:"In iterative reversal, why must `cur->next` be saved before it is overwritten with `prev`?",choices:["Otherwise the rest of the list becomes unreachable","Because next is a const pointer","To keep the list sorted","So the old head can be deleted"],answer:0,explanation:"`cur->next` is the only link to the untouched suffix. Overwrite it first and nothing points at the remaining nodes any more: the loop ends after one node and the rest leaks."},{id:"r5-ptr-predict",kind:"predict",region:"R5",tags:["linked-list","traversal"],prompt:"What does this program print?",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(4, new ListNode(7, new ListNode(1)));
    int count = 0, best = 0;
    for (ListNode* cur = head; cur->next != nullptr; cur = cur->next) {
        ++count;
        if (cur->val > best) best = cur->val;
    }
    std::cout << count << ' ' << best << '\\n';
}
`,explanation:"The condition `cur->next != nullptr` stops ON the last node, so the loop body runs only for the first two nodes (4 and 7). The last node (1) is never counted. Use `cur != nullptr` when every node must be visited."},{id:"r5-ptr-reverse-trace",kind:"trace",region:"R5",tags:["linked-list","reverse","trace"],prompt:"What does this program print (the values in list order after reversing)?",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(3, new ListNode(8, new ListNode(5, new ListNode(2))));
    ListNode* prev = nullptr;
    ListNode* cur = head;
    while (cur) {
        ListNode* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    for (ListNode* p = prev; p; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`,explanation:"Every link is flipped, so the list reads from the old tail to the old head. The loop touches each node once: O(n) time, O(1) extra space."},{id:"r5-ptr-arrow-error",kind:"compilerError",region:"R5",tags:["linked-list","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`struct ListNode {
    int val;
    ListNode* next;
};

int length(ListNode* head) {
    int n = 0;
    for (ListNode* cur = head; cur != nullptr; cur = cur.next) ++n;
    return n;
}
`,choices:["`cur` is a pointer, so the member must be reached with `->`, not `.`","A struct cannot hold a pointer to itself","`nullptr` cannot be compared with a pointer","The function must be declared before the struct"],answer:0,explanation:"Use `cur->next` on a pointer and `cur.next` on an object. A struct may hold a pointer to its own type (the type is incomplete but a pointer to it is fine)."},{id:"r5-ptr-dummy-uses",kind:"multi",region:"R5",tags:["linked-list","dummy-node"],prompt:"When does a dummy node make the code simpler? Select all that apply.",choices:["Removing a node that may be the head","Building a result list by appending to a tail","Merging two sorted lists","Reading the value at the 10th position"],answers:[0,1,2],explanation:"A dummy gives the first node a predecessor, so head removal, result building and merging need no special case for the first node. Reading the 10th value is a plain walk and needs no rewiring."},{id:"r5-ptr-reverse-parsons",kind:"parsons",region:"R5",tags:["linked-list","reverse","parsons"],prompt:"Order the lines so the program reverses the list 1 -> 2 -> 3 and prints it.",lines:["#include <iostream>","struct ListNode {","    int val;","    ListNode* next;","};","int main() {","    ListNode c{3, nullptr}, b{2, &c}, a{1, &b};","    ListNode* prev = nullptr;","    ListNode* cur = &a;","    while (cur != nullptr) {","        ListNode* nxt = cur->next;","        cur->next = prev;","        prev = cur;","        cur = nxt;","    }","    for (ListNode* p = prev; p; p = p->next) std::cout << p->val << ' ';","}"],explanation:"Save the next node, flip the link, then advance both cursors. When `cur` is null, `prev` is the old tail and the new head."},{id:"r5-ptr-reverse-cloze",kind:"cloze",region:"R5",tags:["linked-list","reverse","cloze"],prompt:"Fill the blanks so the program prints 3 2 1.",template:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3)));
    ListNode* prev = nullptr;
    while (head != nullptr) {
        ListNode* nxt = head->___;
        head->next = ___;
        prev = head;
        head = nxt;
    }
    for (ListNode* p = prev; p; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`,blanks:[["next"],["prev"]],explanation:"Save `head->next` first, then point the node back at the reversed part (`prev`)."},{id:"r5-ptr-null-loop",kind:"mcq",region:"R5",tags:["linked-list","null"],prompt:"You must append a node to the END of a non-empty list. Which loop leaves `cur` on the last node?",choices:["while (cur->next != nullptr) cur = cur->next;","while (cur != nullptr) cur = cur->next;","while (cur->val != 0) cur = cur->next;","for (int i = 0; i < 2; ++i) cur = cur->next;"],answer:0,explanation:"Stopping when `cur->next` is null leaves `cur` on the last node, so `cur->next = new ListNode(x)` works. The second loop ends with `cur == nullptr`, and you have lost the tail."},{id:"r5-ptr-dummy-trace",kind:"trace",region:"R5",tags:["linked-list","dummy-node","trace"],prompt:"What does this program print (the list after the call)?",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* dropRuns(ListNode* head, int bad) {
    ListNode dummy(0, head);
    ListNode* prev = &dummy;
    while (prev->next) {
        if (prev->next->val == bad) prev->next = prev->next->next;
        else prev = prev->next;
    }
    return dummy.next;
}

int main() {
    ListNode* head = new ListNode(6, new ListNode(6, new ListNode(1, new ListNode(6, new ListNode(6, new ListNode(9))))));
    head = dropRuns(head, 6);
    for (ListNode* p = head; p; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`,explanation:"`prev` stays put after a removal, so consecutive bad values (6, 6) are both skipped. The head itself is removed with no special case because the dummy sits in front of it."},{id:"r5-ptr-complexity",kind:"mcq",region:"R5",tags:["linked-list","complexity"],prompt:"What are the time and extra space of iterative reversal of an n-node list, versus the recursive version?",choices:["Both O(n) time; iterative O(1) space, recursive O(n) stack","Iterative O(n^2) time, recursive O(n)","Both O(1) space","Iterative O(log n) time"],answer:0,explanation:"Each node is visited once either way. Recursion keeps one frame per node on the call stack, which can overflow for very long lists; the loop uses three pointers."},{id:"r5-ptr-partial-predict",kind:"predict",region:"R5",tags:["linked-list","reverse","predict"],prompt:"What does this program print?",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
    ListNode* prev = nullptr;
    ListNode* cur = head;
    for (int i = 0; i < 3; ++i) {
        ListNode* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    head->next = cur;
    head = prev;
    for (ListNode* p = head; p; p = p->next) std::cout << p->val << ' ';
    std::cout << '\\n';
}
`,explanation:"The loop reverses only the first three nodes. The old head (1) is now the end of the reversed block, so `head->next = cur` reconnects it to the untouched suffix (4, 5). This reconnect step is the heart of reversing in blocks of k."},{id:"r5-fs-signal",kind:"mcq",region:"R5",tags:["linked-list","fast-slow","recognition"],prompt:"You need the middle node of a singly linked list of unknown length, in one pass and O(1) extra space. Which technique?",choices:["Two cursors, one moving twice as fast as the other","Copy the list into a vector and index it","Recursion that returns the length","Sort the list first"],answer:0,explanation:"When the fast cursor reaches the end, the slow one has travelled half as far, so it stands on the middle. A vector costs O(n) space, and recursion costs O(n) stack."},{id:"r5-fs-middle-predict",kind:"predict",region:"R5",tags:["linked-list","fast-slow","predict"],prompt:"What does this program print?",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(5, new ListNode(8, new ListNode(2, new ListNode(9, new ListNode(4, new ListNode(7))))));
    ListNode* slow = head;
    ListNode* fast = head;
    int rounds = 0;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        ++rounds;
    }
    std::cout << slow->val << ' ' << rounds << '\\n';
}
`,explanation:"With six nodes the loop runs n / 2 = 3 times, and slow ends on the fourth node (9), the second of the two middle nodes. Using only `fast->next != nullptr` as the condition would stop one round earlier for an even length."},{id:"r5-fs-floyd-trace",kind:"trace",region:"R5",tags:["linked-list","fast-slow","cycle","trace"],prompt:"Nodes 0 to 6 hold the values 0, 10, ..., 60, and node 6 links back to node 2. What does this program print?",code:`#include <iostream>

struct Node {
    int val;
    Node* next;
};

int main() {
    Node n[7];
    for (int i = 0; i < 7; ++i) n[i] = {i * 10, i + 1 < 7 ? &n[i + 1] : &n[2]};
    Node* slow = &n[0];
    Node* fast = &n[0];
    int steps = 0;
    do {
        slow = slow->next;
        fast = fast->next->next;
        ++steps;
    } while (slow != fast);
    std::cout << steps << ' ' << slow->val << '\\n';
    Node* p = &n[0];
    while (p != slow) {
        p = p->next;
        slow = slow->next;
    }
    std::cout << p->val << '\\n';
}
`,explanation:"The tail is 2 nodes long and the cycle has 5, so the gap closes by one per step and the cursors meet after 5 steps, on the node holding 50. Phase 2 walks one cursor from the head and one from the meeting node at the same speed: after 2 steps both stand on the cycle entry, the node holding 20."},{id:"r5-fs-no-skip",kind:"mcq",region:"R5",tags:["linked-list","fast-slow","cycle","proof"],prompt:"Inside a cycle, why can the fast cursor never jump over the slow one without landing on it?",choices:["The gap between them changes by exactly one node per step, so it must pass through zero","Fast moves three nodes per step","Slow stops when fast is close","The cycle length is always even"],answer:0,explanation:"Fast gains two nodes and slow gains one, so the distance changes by exactly one per step. A gap that shrinks one at a time cannot go from positive to negative without being zero. (With a speed ratio of 3 the gap could change by 2 and skip, depending on the cycle length.)"},{id:"r5-fs-entry-reset",kind:"mcq",region:"R5",tags:["linked-list","fast-slow","cycle","proof"],prompt:"The cursors have met inside the cycle. How do you find the node where the cycle begins?",choices:["Put one cursor back on the head and move both one step at a time until they meet","Keep running fast and slow until they meet again","Count the cycle length and walk that far from the head","Reverse the list and look for the old head"],answer:0,explanation:"With a = head to entry, b = entry to meeting point and c = cycle length, a + b = k * c, so a = (k - 1) * c + (c - b). Walking a steps from the head, and a steps from the meeting point, both end on the entry."},{id:"r5-fs-decl-error",kind:"compilerError",region:"R5",tags:["linked-list","fast-slow","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`struct ListNode {
    int val;
    ListNode* next;
};

ListNode* middle(ListNode* head) {
    ListNode* slow = head, fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}
`,choices:["In `ListNode* slow = head, fast = head;` only `slow` is a pointer: `fast` is a ListNode","A function cannot return a pointer to a struct","`fast->next->next` is not allowed","`nullptr` cannot be compared with `!=`"],answer:0,explanation:"The `*` binds to the name, not the type: one declaration with two names makes `slow` a pointer and `fast` an object. Write two statements, or `ListNode *slow = head, *fast = head;`."},{id:"r5-fs-which-problems",kind:"multi",region:"R5",tags:["linked-list","fast-slow","recognition"],prompt:"Which tasks are solved by fast and slow pointers? Select all that apply.",choices:["Detect a cycle in a linked list","Find the middle node of a list","Find the duplicate in an array of n + 1 values in 1..n by treating i -> a[i] as a pointer","Binary search a sorted array","Reverse a list in place"],answers:[0,1,2],explanation:"Cycle detection, the middle and the array-as-pointers duplicate all rely on a speed gap. Binary search halves a range instead, and reversal needs prev/cur/next, not two speeds."},{id:"r5-fs-hascycle-parsons",kind:"parsons",region:"R5",tags:["linked-list","fast-slow","cycle","parsons"],prompt:"Order the lines so the program detects the cycle (c links back to b) and prints 1.",lines:["#include <iostream>","struct ListNode {","    int val;","    ListNode* next;","};","bool hasCycle(ListNode* head) {","    ListNode* slow = head;","    ListNode* fast = head;","    while (fast != nullptr && fast->next != nullptr) {","        slow = slow->next;","        fast = fast->next->next;","        if (slow == fast) return true;","    }","    return false;","}","int main() {","    ListNode c{3, nullptr}, b{2, &c}, a{1, &b};","    c.next = &b;","    std::cout << hasCycle(&a) << '\\n';","}"],explanation:"Both cursors start on the head, move, and only then are compared: comparing before moving would report a cycle on the very first check. Falling off the end (`fast` or `fast->next` null) means no cycle."},{id:"r5-fs-middle-cloze",kind:"cloze",region:"R5",tags:["linked-list","fast-slow","cloze"],prompt:"Fill the blanks so the program prints the middle value, 3.",template:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* head = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->___ != nullptr) {
        slow = slow->___;
        fast = fast->next->___;
    }
    std::cout << slow->val << '\\n';
}
`,blanks:[["next"],["next"],["next"]],explanation:"Check `fast->next` before taking two steps, advance slow by one `next` and fast by two."},{id:"r5-fs-intersect-why",kind:"mcq",region:"R5",tags:["linked-list","intersection"],prompt:"In the intersection trick each cursor jumps to the other list's head when it reaches the end. Why do they meet at the shared node?",choices:["Each cursor walks lenA + lenB nodes, so they reach the common tail on the same step","The longer list is cut shorter first","Both cursors move at double speed","The lists are sorted"],answer:0,explanation:"Cursor A walks its own prefix, the shared tail, then B's prefix; cursor B does the mirror image. Both distances are the sum of the two private parts plus the tail, so the length difference cancels. With no shared node both become nullptr on the same step and the loop stops."},{id:"r5-fs-intersect-predict",kind:"predict",region:"R5",tags:["linked-list","intersection","predict"],prompt:"List A is 1, 2, 7, 8, 9 and list B is 5, 7, 8, 9, where the 7, 8, 9 nodes are shared. What does this program print?",code:`#include <iostream>

struct Node {
    int val;
    Node* next;
};

int main() {
    Node t3{9, nullptr}, t2{8, &t3}, t1{7, &t2};
    Node a2{2, &t1}, a1{1, &a2};
    Node b1{5, &t1};
    Node* pa = &a1;
    Node* pb = &b1;
    int steps = 0;
    while (pa != pb) {
        pa = pa ? pa->next : &b1;
        pb = pb ? pb->next : &a1;
        ++steps;
    }
    std::cout << (pa ? pa->val : -1) << ' ' << steps << '\\n';
}
`,explanation:"The private parts have 2 and 1 nodes and the shared tail has 3. Each cursor walks its private part, the tail, one step through nullptr, and then the other private part, so they meet on the first shared node (7) after 2 + 1 + 3 + 1 = 7 steps."},{id:"r5-fs-palindrome-cost",kind:"mcq",region:"R5",tags:["linked-list","palindrome","complexity"],prompt:"What does the middle, reverse-second-half, compare approach to a palindrome list cost, and what must you mention?",choices:["O(n) time and O(1) extra space, and it modifies the list unless you reverse the half back","O(n log n) time and O(1) space, and it is read-only","O(n) time and O(n) extra space, and it is read-only","O(n^2) time and O(1) space"],answer:0,explanation:"Finding the middle, reversing and comparing are three linear passes with a few pointers. The reversal damages the list, so say so and offer to restore it. Copying to a vector is the read-only O(n)-space alternative."},{id:"r5-ms-dummy-why",kind:"mcq",region:"R5",tags:["linked-list","merge","dummy-node"],prompt:"Why does the merge function start from a dummy node?",choices:["The answer's first node needs no special case, because there is always a tail to attach to","It makes the merge run in O(1)","It keeps the original lists unchanged","It sorts equal values for you"],answer:0,explanation:"Without a dummy you must decide separately which list supplies the head. With one, every node, including the first, is appended with `tail->next = ...`, and `dummy.next` is the result."},{id:"r5-ms-merge-predict",kind:"predict",region:"R5",tags:["linked-list","merge","predict"],prompt:"What does this program print?",code:`#include <iostream>

struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int v = 0, ListNode* n = nullptr) : val(v), next(n) {}
};

int main() {
    ListNode* a = new ListNode(1, new ListNode(5, new ListNode(7)));
    ListNode* b = new ListNode(2, new ListNode(5, new ListNode(6, new ListNode(8))));
    ListNode dummy;
    ListNode* tail = &dummy;
    int moves = 0;
    while (a != nullptr && b != nullptr) {
        if (b->val < a->val) { tail->next = b; b = b->next; }
        else { tail->next = a; a = a->next; }
        tail = tail->next;
        ++moves;
    }
    tail->next = a != nullptr ? a : b;
    for (ListNode* cur = dummy.next; cur != nullptr; cur = cur->next) std::cout << cur->val << ' ';
    std::cout << moves << '\\n';
}
`,explanation:"The loop relinks nodes one at a time until list a is used up, which takes 6 moves (1, 2, 5, 5, 6, 7). The 5 from a goes before the 5 from b because of the strict `<`, so the merge is stable. The leftover node 8 is attached by one assignment, so the move counter never sees it."},{id:"r5-ms-carry-trace",kind:"trace",region:"R5",tags:["linked-list","carry","trace"],prompt:"Digits are stored least significant first, so 5 -> 8 -> 9 is the number 985. What does this program print?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {5, 8, 9};
    std::vector<int> b = {7, 4};
    std::vector<int> out;
    int carry = 0;
    for (std::size_t i = 0; i < a.size() || i < b.size() || carry != 0; ++i) {
        int sum = carry;
        if (i < a.size()) sum += a[i];
        if (i < b.size()) sum += b[i];
        out.push_back(sum % 10);
        carry = sum / 10;
    }
    for (int d : out) std::cout << d << ' ';
    std::cout << '\\n';
}
`,explanation:"985 + 47 = 1032, stored backwards as 2, 3, 0, 1. The last digit exists only because the loop condition includes `carry != 0`: after the third column the carry is still 1, so a fourth node is produced."},{id:"r5-ms-split-why",kind:"mcq",region:"R5",tags:["linked-list","merge-sort","fast-slow"],prompt:"When splitting a list for merge sort, `fast` starts at `head->next`. What goes wrong if both cursors start at `head` and you cut after `slow`?",choices:["A two-node list splits into the whole list and an empty one, so the recursion never terminates","The merge step becomes O(n^2)","The list loses its first node","Nothing; the two starts are equivalent"],answer:0,explanation:"With both starting on the head, an even length puts `slow` on the second middle. For two nodes `slow` ends on the second node, so the left half is still both nodes and sortList(left) calls itself on the same input. Starting `fast` one node ahead makes `slow` the last node of the left half."},{id:"r5-ms-sort-cost",kind:"mcq",region:"R5",tags:["linked-list","merge-sort","complexity"],prompt:"What are the time and extra space of recursive merge sort on a linked list of n nodes?",choices:["O(n log n) time and O(log n) extra space for the recursion stack","O(n log n) time and O(n) extra space","O(n^2) time and O(1) space","O(n) time and O(1) space"],answer:0,explanation:"There are log n levels, and every level merges all n nodes once. Merging relinks existing nodes, so no node storage is allocated; only the call stack of depth log n is used. A bottom-up version avoids even that."},{id:"r5-ms-decl-error",kind:"compilerError",region:"R5",tags:["linked-list","dummy-node","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`struct ListNode {
    int val;
    ListNode* next;
};

ListNode* appendAll(ListNode* a) {
    ListNode dummy{0, nullptr};
    ListNode* tail = dummy;
    while (a != nullptr) {
        tail->next = a;
        tail = a;
        a = a->next;
    }
    return dummy.next;
}
`,choices:["`dummy` is a ListNode object, so it cannot initialise a ListNode*: write `&dummy`","A struct cannot contain a pointer to itself","`dummy.next` must be written `dummy->next`","A local object cannot be named dummy"],answer:0,explanation:"A pointer holds an address: `ListNode* tail = &dummy;`. Assigning the object itself has no conversion. Note also that the function returns `dummy.next`, a node owned by the caller, and never the address of the local dummy."},{id:"r5-ms-kway-cost",kind:"mcq",region:"R5",tags:["linked-list","heap","k-way-merge","complexity"],prompt:"k sorted lists hold N nodes in total. Which approach costs O(N log k)?",choices:["A min-heap holding the front node of each list, popping and pushing the successor","Merging the lists one after another into a growing answer","Concatenating the lists and bubble sorting","Merging only the first two lists and ignoring the rest"],answer:0,explanation:"Every node is pushed and popped once, and the heap never holds more than k nodes, so each operation costs O(log k). The sequential accumulator re-walks an answer that keeps growing and costs O(N * k) in the worst case."},{id:"r5-ms-merge-parsons",kind:"parsons",region:"R5",tags:["linked-list","merge","parsons"],prompt:"Order the lines so the program merges two sorted lists and prints 1 2 3 4.",lines:["#include <iostream>","struct ListNode {","    int val;","    ListNode* next;","};","ListNode* merge(ListNode* a, ListNode* b) {","    ListNode dummy{0, nullptr};","    ListNode* tail = &dummy;","    while (a != nullptr && b != nullptr) {","        if (b->val < a->val) { tail->next = b; b = b->next; }","        else { tail->next = a; a = a->next; }","        tail = tail->next;","    }","    tail->next = a != nullptr ? a : b;","    return dummy.next;","}","int main() {","    ListNode a2{3, nullptr}, a1{1, &a2};","    ListNode b2{4, nullptr}, b1{2, &b2};","    for (ListNode* c = merge(&a1, &b1); c != nullptr; c = c->next) std::cout << c->val << ' ';","}"],explanation:"The dummy and tail are set up first, the loop relinks the smaller front node and advances the tail, and the leftover run is spliced after the loop. Returning `dummy.next` skips the placeholder."},{id:"r5-ms-lru-cloze",kind:"cloze",region:"R5",tags:["linked-list","lru","cloze"],prompt:"Fill the blanks so the touched entry moves to the front of the list and the program prints 3 3.",template:`#include <iostream>
#include <iterator>
#include <list>

int main() {
    std::list<int> order = {1, 2, 3};
    auto it = std::next(order.begin(), 2);
    order.___(order.begin(), order, it);
    std::cout << order.front() << ' ' << order.size() << '\\n';
}
`,blanks:[["splice"]],explanation:"`splice(pos, other, it)` moves one element in O(1) without copying it, and iterators to it stay valid. An LRU cache uses exactly this to mark a key as most recently used."},{id:"r5-ms-lru-predict",kind:"predict",region:"R5",tags:["linked-list","lru","predict"],prompt:"A cache of capacity 2 holds keys in recency order. What does this program print?",code:`#include <iostream>
#include <list>
#include <unordered_map>

int main() {
    std::list<int> order;
    std::unordered_map<int, std::list<int>::iterator> where;
    const int capacity = 2;
    auto touch = [&](int key) {
        auto it = where.find(key);
        if (it != where.end()) {
            order.splice(order.begin(), order, it->second);
            return;
        }
        if (static_cast<int>(order.size()) == capacity) {
            where.erase(order.back());
            order.pop_back();
        }
        order.push_front(key);
        where[key] = order.begin();
    };
    for (int key : {1, 2, 1, 3, 2}) touch(key);
    for (int key : order) std::cout << key << ' ';
    std::cout << '\\n';
}
`,explanation:"Keys 1 and 2 fill the cache (order 2, 1). Touching 1 moves it to the front (1, 2). Key 3 is new and the cache is full, so it evicts the least recent, 2 (order 3, 1). Key 2 is now missing again and evicts 1. The final order from most to least recent is 2, 3."},{id:"r5-ms-copy-why",kind:"mcq",region:"R5",tags:["linked-list","random-pointer","hash-map"],prompt:"To deep-copy a list whose nodes have a `random` pointer, the hash map should be keyed by:",choices:["The original node's address, mapping to its clone","The node's value","The node's position counted from the tail","Nothing; a map is never needed"],answer:0,explanation:"Values can repeat, so two different nodes with the same value would share one clone. The address is unique, and the map then answers 'which clone belongs to this original?' for both `next` and `random` in O(1). An O(1)-space weave exists, but the map is the clear first answer."},{id:"r5-ms-which-structure",kind:"multi",region:"R5",tags:["linked-list","lru","recognition"],prompt:"Which parts of an LRU cache give O(1) get and put? Select all that apply.",choices:["A hash map from key to a list iterator","A doubly linked list ordered by recency","A sorted array of keys searched with binary search","Moving a touched node to the front by splicing","Scanning the list for the key on every get"],answers:[0,1,3],explanation:"The map finds a node in O(1), the list holds the recency order, and splicing relinks a node without shifting anything. A sorted array needs O(n) shifts, and scanning for the key makes get O(n)."}],ae=[{id:"r6-stk-signal",kind:"mcq",region:"R6",tags:["stack","recognition"],prompt:"Which problem statement is the clearest signal for a stack?",choices:["Check that every opening bracket is closed by the matching bracket in the right order","Find the shortest path between two cities","Count how many times each word appears","Find two values that add up to a target"],answer:0,explanation:"Nesting means the newest unfinished item must be finished first, which is last-in first-out. Shortest path is BFS, counting is a hash map, and the target sum is a map or two pointers."},{id:"r6-stk-pop-void",kind:"mcq",region:"R6",tags:["stack","std-stack"],prompt:"What does std::stack<int>::pop() return?",choices:["Nothing (void): read top() first, then pop()","The removed element","A reference to the new top","true if an element was removed"],answer:0,explanation:"pop only removes. To use the value, call top() before pop(). On an empty stack both are undefined behaviour, so check empty() first."},{id:"r6-stk-predict",kind:"predict",region:"R6",tags:["stack","std-stack"],prompt:"What does this program print?",code:`#include <iostream>
#include <stack>

int main() {
    std::stack<int> st;
    for (int x : {5, 1, 8}) st.push(x);
    st.pop();
    st.push(3);
    std::cout << st.top() << ' ' << st.size() << '\\n';
}
`,explanation:"After pushing 5, 1, 8 the top is 8. `pop` removes 8, `push(3)` puts 3 on top of 1. The top is 3 and the stack holds 5, 1, 3."},{id:"r6-stk-depth-trace",kind:"trace",region:"R6",tags:["stack","brackets","trace"],prompt:"What does this program print (the deepest nesting seen)?",code:`#include <algorithm>
#include <iostream>
#include <string>

int main() {
    std::string s = "(()(()))()";
    int depth = 0, deepest = 0;
    for (char c : s) {
        if (c == '(') deepest = std::max(deepest, ++depth);
        else --depth;
    }
    std::cout << deepest << '\\n';
}
`,explanation:"Reading left to right the depth goes 1, 2, 1, 2, 3, 2, 1, 0, 1, 0, so the deepest point is 3 (inside `(()(()))`). A counter is enough when there is only one bracket kind; with several kinds you need the stack to know which closer is owed."},{id:"r6-stk-match-checks",kind:"multi",region:"R6",tags:["stack","brackets"],prompt:"Which situations make a bracket string invalid? Select all that apply.",choices:["A closer arrives while the stack is empty","A closer arrives and the top is a different kind of bracket","The stack still holds openers after the last character","The string contains more than one kind of bracket"],answers:[0,1,2],explanation:"Those are the three failures: nothing open to close, the wrong kind on top, and unfinished openers at the end. Mixing kinds is fine as long as they nest properly."},{id:"r6-stk-pop-error",kind:"compilerError",region:"R6",tags:["stack","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`#include <stack>

int main() {
    std::stack<int> st;
    st.push(7);
    int x = st.pop();
    return x;
}
`,choices:["pop() returns void, so there is no value to assign","A stack of int must be created with a size","push cannot take a literal","The variable x must be declared before the stack"],answer:0,explanation:"`std::stack::pop` has return type `void`. Write `int x = st.top(); st.pop();`."},{id:"r6-stk-uses",kind:"multi",region:"R6",tags:["stack","recognition"],prompt:"Which tasks fit a stack naturally? Select all that apply.",choices:["Undo the last edit","Evaluate a nested expression such as 2*(3+4)","Serve customers in the order they arrived","Backtrack to the previous choice in a search"],answers:[0,1,3],explanation:"Undo, nested evaluation and backtracking all return to the newest unfinished thing. Serving in arrival order is first-in first-out: a queue."},{id:"r6-stk-reverse-parsons",kind:"parsons",region:"R6",tags:["stack","parsons"],prompt:"Order the lines so the program prints the word reversed using a stack.",lines:["#include <iostream>","#include <stack>","#include <string>","int main() {","    std::stack<char> st;",'    for (char c : std::string("stack")) st.push(c);',"    while (!st.empty()) {","        std::cout << st.top();","        st.pop();","    }",'    std::cout << "\\n";',"}"],explanation:"Push every letter, then read `top()` and `pop()` until empty. Last in comes out first, which reverses the word."},{id:"r6-stk-match-cloze",kind:"cloze",region:"R6",tags:["stack","brackets","cloze"],prompt:"Fill the blanks so the program prints 1 for a balanced string.",template:`#include <iostream>
#include <stack>
#include <string>

int main() {
    std::string s = "([]{})";
    std::stack<char> want;
    for (char c : s) {
        if (c == '(') want.push(')');
        else if (c == '[') want.push(']');
        else if (c == '{') want.push('}');
        else {
            if (want.___() || want.top() != c) { std::cout << 0 << "\\n"; return 0; }
            want.___();
        }
    }
    std::cout << want.empty() << "\\n";
}
`,blanks:[["empty"],["pop"]],explanation:"Test `empty()` before `top()`: the `||` short-circuits so `top()` is never called on an empty stack. A match is consumed with `pop()`."},{id:"r6-stk-two-stack",kind:"mcq",region:"R6",tags:["queue","two-stacks","amortized"],prompt:"A queue is built from two stacks (in and out). Why is pop O(1) amortized?",choices:["Each item is moved from in to out at most once, so n operations move at most n items in total","Pouring takes O(1) because stacks are linked lists","The out stack is never empty","Pop never needs to pour"],answer:0,explanation:"A single pop can pour many items (O(n)), but every item is poured once in its life. Total pouring is at most the number of pushes, so the average per operation is constant."},{id:"r6-stk-ring-trace",kind:"trace",region:"R6",tags:["queue","circular-buffer","trace"],prompt:"What does this program print (the slot index where the last item is stored)?",code:`#include <iostream>

int main() {
    const int cap = 5;
    int head = 0, size = 0, last = -1;
    for (int step = 0; step < 9; ++step) {
        if (step % 3 == 2) {
            head = (head + 1) % cap;
            --size;
        } else {
            last = (head + size) % cap;
            ++size;
        }
    }
    std::cout << last << '\\n';
}
`,explanation:"Pops happen at steps 2, 5 and 8; the other six steps push. The last push is step 7, with head = 2 and size = 3 at that moment: slot (2 + 3) % 5 = 0. The modulo wraps the ring past the end of the array."},{id:"r6-stk-ring-full",kind:"mcq",region:"R6",tags:["queue","circular-buffer"],prompt:"A ring buffer tracks only head and tail indexes. Why can it not tell empty from full, and what is the usual fix?",choices:["Both states have head == tail; keep a separate size (or leave one slot unused)","The ring is always full after the first wrap; reset head to 0","Tail must always be smaller than head; swap them","Use floating-point indexes"],answer:0,explanation:"When the tail catches up with the head the ring may hold 0 or `cap` items. Storing `size` is the simplest cure; the other classic fix reserves one empty slot so `full` means `tail + 1 == head` (mod cap)."},{id:"r6-mono-signal",kind:"mcq",region:"R6",tags:["monotonic-stack","recognition"],prompt:"For every element you must find the nearest element to its right that is larger. Which technique gives O(n)?",choices:["A stack of indices kept in decreasing value order","Sort the array and binary search","A hash map from value to index","Two pointers moving inward from both ends"],answer:0,explanation:"Each new value resolves every waiting smaller value on top of the stack, then waits itself. Sorting loses the positions, a hash map has no notion of 'nearest', and two pointers need a sorted or symmetric structure."},{id:"r6-mono-invariant",kind:"mcq",region:"R6",tags:["monotonic-stack","invariant"],prompt:"In the 'next warmer day' loop, you pop while temp[top] < temp[i] and then push i. What do the temperatures on the stack look like from bottom to top?",choices:["Never increasing (equal values may sit next to each other)","Strictly increasing","Strictly decreasing, with no repeats","In no particular order"],answer:0,explanation:"A value is popped only when something strictly larger arrives, so equal values stay and larger ones never sit on top of smaller ones: the stack is non-increasing."},{id:"r6-mono-predict",kind:"predict",region:"R6",tags:["monotonic-stack","predict"],prompt:"What does this program print?",code:`#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> a = {4, 2, 7, 3, 5, 1};
    std::vector<int> next(a.size(), -1);
    std::stack<int> st;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        while (!st.empty() && a[st.top()] < a[i]) {
            next[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    for (int v : next) std::cout << v << ' ';
    std::cout << '\\n';
}
`,explanation:"Value 7 arrives and pops 2 and 4, so both get 7. Value 5 pops 3. The values 7, 5 and 1 are still waiting at the end, so they keep -1."},{id:"r6-mono-pops-trace",kind:"trace",region:"R6",tags:["monotonic-stack","trace","amortized"],prompt:"What does this program print (total pops, then the biggest stack size)?",code:`#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> a = {3, 1, 4, 1, 5, 9, 2, 6};
    std::stack<int> st;
    int pops = 0, peak = 0;
    for (int x : a) {
        while (!st.empty() && st.top() < x) {
            st.pop();
            ++pops;
        }
        st.push(x);
        peak = std::max(peak, static_cast<int>(st.size()));
    }
    std::cout << pops << ' ' << peak << '\\n';
}
`,explanation:"4 pops 1 and 3; 5 pops 1 and 4; 9 pops 5; 6 pops 2. That is 2 + 2 + 1 + 1 = 6 pops, never more than the 8 pushes. The stack never holds more than 2 values here, because each big value clears what is below it."},{id:"r6-mono-uses",kind:"multi",region:"R6",tags:["monotonic-stack","recognition"],prompt:"Which problems are solved with a monotonic stack? Select all that apply.",choices:["Days until a warmer temperature","Largest rectangle in a histogram","Count the words in a sentence","Trapping rain water, layer by layer"],answers:[0,1,3],explanation:"All three need the nearest taller or shorter neighbour of each element. Counting words is a single linear scan with a counter."},{id:"r6-mono-vector-error",kind:"compilerError",region:"R6",tags:["monotonic-stack","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`#include <vector>

int main() {
    std::vector<int> st;
    st.push_back(3);
    st.push_back(8);
    st.pop();
    return static_cast<int>(st.size());
}
`,choices:["std::vector has no member named pop; the call is pop_back()","push_back needs two arguments","A vector cannot be empty at the start","size() returns a string"],answer:0,explanation:"`std::stack` has `pop`, but `std::vector` uses `pop_back`. Many solutions use a vector as the stack so they can peek below the top: `st.back()`, `st.pop_back()`."},{id:"r6-mono-parsons",kind:"parsons",region:"R6",tags:["monotonic-stack","parsons"],prompt:"Order the lines so the program prints how many days each day waits for a warmer one.",lines:["#include <iostream>","#include <stack>","#include <vector>","int main() {","    std::vector<int> a = {2, 1, 5};","    std::vector<int> wait(a.size(), 0);","    std::stack<int> st;","    for (int i = 0; i < 3; ++i) {","        while (!st.empty() && a[st.top()] < a[i]) {","            wait[st.top()] = i - st.top();","            st.pop();","        }","        st.push(i);","    }","    for (int w : wait) std::cout << w << ' ';",'    std::cout << "\\n";',"}"],explanation:"The `while` resolves waiting days before the new index joins the stack. The record `wait[st.top()] = ...` must come before `pop()`, otherwise `top()` already points at a different index."},{id:"r6-mono-cloze",kind:"cloze",region:"R6",tags:["monotonic-stack","cloze"],prompt:"Fill the blanks so the program prints the distance each element waits for a larger one.",template:`#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> a = {1, 3, 2, 4};
    std::vector<int> wait(a.size(), 0);
    std::stack<int> st;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        while (!st.empty() && a[st.___()] < a[i]) {
            wait[st.top()] = i - st.top();
            st.___();
        }
        st.push(i);
    }
    for (int w : wait) std::cout << w << ' ';
    std::cout << "\\n";
}
`,blanks:[["top"],["pop"]],explanation:"Peek with `top()` to compare, and `pop()` once the waiting index is answered. Here 1 waits 1 day for 3, 3 waits 2 days for 4, and 2 waits 1 day for 4."},{id:"r6-mono-amortized",kind:"mcq",region:"R6",tags:["monotonic-stack","complexity","amortized"],prompt:"The monotonic-stack loop has a while inside a for. Why is the total time O(n) and not O(n^2)?",choices:["Each index is pushed once and popped at most once, so all pops together are at most n","The while loop runs at most twice per iteration","The stack never holds more than log n items","Pop is free, so only pushes count"],answer:0,explanation:"One iteration can pop many items, but an item can only be popped after it was pushed, and only once. The total number of pops across the run is bounded by n, so total work is O(n)."},{id:"r6-mono-ties",kind:"mcq",region:"R6",tags:["monotonic-stack","ties","edge-cases"],prompt:"When counting, for each element, the stretch in which it is the minimum of a subarray, the array has equal values. What keeps every subarray counted exactly once?",choices:["Stop on strictly smaller on one side and on smaller-or-equal on the other","Stop on strictly smaller on both sides","Stop on smaller-or-equal on both sides","Skip every duplicated value"],answer:0,explanation:"A subarray like [2, 2] has two positions that could claim the minimum. Making exactly one side strict gives that subarray to exactly one of them. Strict on both sides counts it twice; non-strict on both counts it for neither."},{id:"r6-mono-hist-trace",kind:"trace",region:"R6",tags:["monotonic-stack","histogram","trace"],prompt:"What does this program print (the largest rectangle)?",code:`#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::vector<int> h = {4, 2, 6, 3, 5, 5, 0};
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
`,explanation:"The bar of height 2 reaches both ends of the six real bars, so it spans width 6 and gives 12. The pair of 5s gives 10, and 3, 5, 5 gives 9, so 12 wins."},{id:"r6-mono-sentinel",kind:"mcq",region:"R6",tags:["monotonic-stack","histogram","edge-cases"],prompt:"A histogram solution appends a bar of height 0 to the input. What is it for?",choices:["It pops and measures every bar still on the stack at the end","It makes the array length even","It avoids integer overflow","It sorts the bars"],answer:0,explanation:"Bars that are never followed by a shorter bar would stay on the stack and never be measured. A 0 is shorter than every real bar, so it forces all of them to be popped and measured. Forgetting it is the classic bug."},{id:"r6-expr-signal",kind:"mcq",region:"R6",tags:["stack","expressions","recognition"],prompt:"A tape lists numbers and operators like `4 5 + 2 *`, where each operator uses the two most recent unused values. Which structure evaluates it in one pass?",choices:["A stack of values","A queue of values","A hash map from operator to result","A sorted array"],answer:0,explanation:"An operator always needs the two newest unused values, which is exactly what the top of a stack holds. A queue would hand back the oldest values instead."},{id:"r6-expr-operand-order",kind:"mcq",region:"R6",tags:["stack","expressions","edge-cases"],prompt:"While evaluating the postfix tape `10 4 -`, the evaluator pops `x` first and `y` second. Which expression gives the correct 6?",choices:["y - x","x - y","x + y","x * y - 34"],answer:0,explanation:"The first value popped is the newest one, which is the right operand (4). So the older value minus the newer one is `y - x`. Swapping them is harmless for + and *, but wrong for - and /."},{id:"r6-expr-predict",kind:"predict",region:"R6",tags:["stack","expressions","rpn"],prompt:"What does this program print?",code:`#include <iostream>
#include <stack>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> tape = {"3", "4", "+", "2", "*", "5", "-"};
    std::stack<int> vals;
    for (const auto& tok : tape) {
        if (tok == "+" || tok == "-" || tok == "*") {
            const int right = vals.top();
            vals.pop();
            const int left = vals.top();
            vals.pop();
            vals.push(tok == "+" ? left + right : tok == "-" ? left - right : left * right);
        } else {
            vals.push(std::stoi(tok));
        }
    }
    std::cout << vals.top() << '\\n';
}
`,explanation:"`3 4 +` is 7, `7 2 *` is 14, and `14 5 -` is 9. The final subtraction is the older value 14 minus the newer value 5."},{id:"r6-expr-div-trace",kind:"trace",region:"R6",tags:["stack","expressions","trace","integer-division"],prompt:"What does this program print?",code:`#include <iostream>
#include <stack>
#include <vector>

int main() {
    std::stack<int> vals;
    for (int x : {-7, 2}) vals.push(x);
    const int right = vals.top();
    vals.pop();
    const int left = vals.top();
    vals.pop();
    vals.push(left / right);
    vals.push(5);
    const int b = vals.top();
    vals.pop();
    const int a = vals.top();
    vals.pop();
    std::cout << a * b << ' ' << -7 % 2 << '\\n';
}
`,explanation:"C++ integer division truncates toward zero, so `-7 / 2` is `-3` (not `-4`), and `-3 * 5` is `-15`. The remainder takes the sign of the dividend, so `-7 % 2` is `-1`."},{id:"r6-expr-prec",kind:"mcq",region:"R6",tags:["stack","expressions","precedence"],prompt:"In a two-stack infix evaluator, a `-` arrives and the operator stack has `*` on top. What happens first?",choices:["Apply the `*` to the top two values, then continue; the new `-` is pushed afterwards","Push `-` on top of `*` immediately","Discard the `*`","Apply the `-` first"],answer:0,explanation:"`*` binds tighter than `-`, so everything it needs is already known and it must be finished first. Leaving it waiting under `-` would let a later operator be applied to the wrong operands. With equal precedence the same rule keeps left-to-right grouping: `8 - 3 - 2` is `(8 - 3) - 2`."},{id:"r6-expr-uses",kind:"multi",region:"R6",tags:["stack","expressions","recognition"],prompt:"Which tasks are naturally solved with a stack? Select all that apply.",choices:["Decode `3[a2[c]]` into a full string","Simplify the path `/a/./b/../c`","Evaluate `(1+2)*3` with brackets","Sort a list of numbers with the STL"],answers:[0,1,2],explanation:"Nested brackets, `..` undoing the last name, and bracketed arithmetic all finish the newest unfinished piece first. Sorting needs no stack."},{id:"r6-expr-switch-error",kind:"compilerError",region:"R6",tags:["expressions","compiler-errors","switch"],prompt:"This code does not compile. What is the cause?",code:`#include <iostream>
#include <string>

int main() {
    const std::string tok = "+";
    switch (tok) {
        case "+": std::cout << "plus\\n"; break;
        default: std::cout << "other\\n";
    }
}
`,choices:["switch needs an integral value (such as char or int), and a std::string is not one","std::string cannot hold a plus sign","case labels must be uppercase","default must come first"],answer:0,explanation:"`switch` works on integers and enums only. Use `switch (tok[0])` with character labels for single-character tokens, or an `if / else if` chain on the whole string as the tape evaluator does."},{id:"r6-expr-path-parsons",kind:"parsons",region:"R6",tags:["stack","paths","parsons"],prompt:"Order the lines so the program prints the names left after applying `.` and `..`.",lines:["#include <iostream>","#include <string>","#include <vector>","int main() {",'    const std::vector<std::string> parts = {"a", ".", "b", "..", "c"};',"    std::vector<std::string> st;","    for (const auto& p : parts) {",'        if (p == ".") continue;','        if (p == "..") {',"            if (!st.empty()) st.pop_back();","        } else {","            st.push_back(p);","        }","    }","    for (const auto& s : st) std::cout << s << ' ';",'    std::cout << "\\n";',"}"],explanation:"A `.` does nothing, `..` removes the last kept name only if there is one (going up from the top stays at the top), and every other name is pushed. Here `a`, `b` are kept, `..` removes `b`, and `c` is added, leaving `a c`."},{id:"r6-expr-cloze",kind:"cloze",region:"R6",tags:["stack","expressions","cloze"],prompt:"Fill the blanks so the program applies a subtraction to the two newest values.",template:`#include <iostream>
#include <stack>

int main() {
    std::stack<int> vals;
    vals.push(10);
    vals.push(2);
    const int b = vals.top();
    vals.pop();
    const int a = vals.___();
    vals.___();
    vals.push(a - b);
    std::cout << vals.top() << "\\n";
}
`,blanks:[["top"],["pop"]],explanation:"Read the older value with `top()`, then remove it with `pop()`. Subtracting the newer value `b` from the older `a` gives 10 - 2 = 8."},{id:"r6-expr-unary",kind:"mcq",region:"R6",tags:["expressions","unary-minus","edge-cases"],prompt:"A calculator rewrites every `-` that has no left operand into `0 -`. Which input breaks it?",choices:["2 * -3","-3 + 4","(-3)","5 - 1"],answer:0,explanation:"Inserting a 0 gives `2 * 0 - 3`, which multiplies first and yields -3, but the correct answer is -6. The trick survives a leading minus or a minus after `(`, but not after `*` or `/`. A real unary operator with its own precedence handles all cases."},{id:"r6-expr-decode-trace",kind:"trace",region:"R6",tags:["stack","expressions","trace","decode"],prompt:"What does this program print?",code:`#include <cctype>
#include <iostream>
#include <stack>
#include <string>

int main() {
    const std::string code = "2[a2[b]]";
    std::string cur;
    int num = 0;
    std::stack<int> counts;
    std::stack<std::string> parked;
    for (const char c : code) {
        if (std::isdigit(static_cast<unsigned char>(c))) {
            num = num * 10 + (c - '0');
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
`,explanation:"The inner `2[b]` becomes `bb`, so the outer text is `abb`, and the outer `2[...]` repeats it twice: `abbabb`."},{id:"r6-expr-depth",kind:"mcq",region:"R6",tags:["expressions","recursion","stack-overflow","complexity"],prompt:"A calculator input has up to 100000 levels of nested brackets. Why prefer an explicit stack over a recursive evaluator?",choices:["Recursion depth that large can overflow the call stack, while an explicit stack lives on the heap","Recursion is always O(n^2)","Explicit stacks make the answer exact","Recursive code cannot handle brackets"],answer:0,explanation:"Both approaches are correct and O(n), but each recursive call uses call-stack memory, and a hundred thousand frames can crash. A std::stack or vector grows on the heap, so depth is limited only by memory."}],af=[{id:"r7-rec-signal",kind:"mcq",region:"R7",tags:["recursion","recognition"],prompt:"What makes a recursive function correct by induction?",choices:["A base case answered without recursing, and every other call made on a strictly smaller input that moves toward a base case","At least two recursive calls per invocation","A global counter that stops the recursion after enough calls","Every call receives the same arguments as its caller"],answer:0,explanation:"The base case is the induction's starting point and the shrinking call is the step. If each call is on something smaller and every chain of calls ends in a base case, trusting the call for the smaller input is justified."},{id:"r7-rec-order-predict",kind:"predict",region:"R7",tags:["recursion","call-order"],prompt:"What does this program print?",code:`#include <iostream>

void walk(int n) {
    if (n == 0) return;
    std::cout << n << ' ';
    walk(n - 1);
    std::cout << n * 10 << ' ';
}

int main() {
    walk(3);
    std::cout << '\\n';
}
`,explanation:"Output before the call happens on the way down (3, 2, 1). Output after the call happens on the way back up, innermost first (10, 20, 30)."},{id:"r7-rec-missing-base",kind:"mcq",region:"R7",tags:["recursion","base-case"],prompt:"`int f(int n) { if (n == 1) return 1; return n * f(n - 2); }` What happens when you call `f(6)`?",choices:["The calls go 6, 4, 2, 0, -2, ... and never hit the base case, so the stack overflows","It returns 48","It returns 0","It does not compile because f calls itself"],answer:0,explanation:"Stepping by 2 from an even number skips 1. Write the base case as `n <= 1` so every path the input can take ends in it."},{id:"r7-rec-calls-trace",kind:"trace",region:"R7",tags:["recursion","recursion-tree","trace"],prompt:"How many times is `f` called in total (the number of nodes in the recursion tree)? Type what the program prints.",code:`#include <iostream>

int calls = 0;

int f(int n) {
    ++calls;
    if (n < 2) return n;
    return f(n - 1) + f(n - 2);
}

int main() {
    f(7);
    std::cout << calls << '\\n';
}
`,explanation:"Let C(n) be the calls for f(n): C(0) = C(1) = 1 and C(n) = 1 + C(n - 1) + C(n - 2). That gives 1, 1, 3, 5, 9, 15, 25, 41. In general C(n) = 2 * fib(n + 1) - 1, which grows exponentially."},{id:"r7-rec-two-calls-predict",kind:"predict",region:"R7",tags:["recursion","recursion-tree","call-order"],prompt:"What does this program print?",code:`#include <iostream>

void ruler(int n) {
    if (n == 0) return;
    ruler(n - 1);
    std::cout << n;
    ruler(n - 1);
}

int main() {
    ruler(3);
    std::cout << '\\n';
}
`,explanation:"Each call prints its left subtree, then itself, then its right subtree: an in-order walk of the recursion tree. ruler(1) prints 1, ruler(2) prints 121 and ruler(3) prints 121 3 121. The output has 2^n - 1 digits."},{id:"r7-rec-memo-trace",kind:"trace",region:"R7",tags:["recursion","memoisation","trace"],prompt:"With the memo in place, how many times is `f` called for n = 40? Type what the program prints.",code:`#include <iostream>
#include <vector>

long long calls = 0;

long long f(int n, std::vector<long long>& memo) {
    ++calls;
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = f(n - 1, memo) + f(n - 2, memo);
}

int main() {
    std::vector<long long> memo(41, -1);
    long long value = f(40, memo);
    std::cout << value << ' ' << calls << '\\n';
}
`,explanation:"Each n from 40 down to 2 is expanded once and makes two calls. The first call, f(n - 1), goes all the way down; by the time f(n - 2) is called, it is already in the memo (or a base case) and returns at once. So there are 1 + 2 * 39 = 79 calls instead of about 330 million."},{id:"r7-rec-sum-parsons",kind:"parsons",region:"R7",tags:["recursion","parsons"],prompt:"Order the lines so the program sums the vector recursively and prints 20.",lines:["#include <iostream>","#include <vector>","int sumFrom(const std::vector<int>& v, std::size_t i) {","    if (i == v.size()) return 0;","    return v[i] + sumFrom(v, i + 1);","}","int main() {","    std::vector<int> v{2, 7, 1, 8, 2};","    std::cout << sumFrom(v, 0) << '\\n';","}"],explanation:"The base case comes first so the empty suffix returns before indexing. The step adds one element and trusts the call for the shorter suffix."},{id:"r7-rec-sum-cloze",kind:"cloze",region:"R7",tags:["recursion","cloze"],prompt:"Fill the blanks so the function returns the largest element of v[i..end] and the program prints 9.",template:`#include <algorithm>
#include <iostream>
#include <vector>

int maxFrom(const std::vector<int>& v, std::size_t i) {
    if (i == v.size() - ___) return v[i];
    return std::max(v[i], maxFrom(v, ___));
}

int main() {
    std::vector<int> v{4, 9, 2, 6};
    std::cout << maxFrom(v, 0) << '\\n';
}
`,blanks:[["1"],["i + 1","1 + i","++i","i += 1"]],explanation:"A maximum needs at least one element, so the base case is the last element (`i == v.size() - 1`), not the empty suffix. The step shrinks the suffix by one."},{id:"r7-rec-lambda-error",kind:"compilerError",region:"R7",tags:["recursion","lambda","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`#include <iostream>

int main() {
    auto fact = [&](int n) -> long long {
        return n <= 1 ? 1 : n * fact(n - 1);
    };
    std::cout << fact(5) << '\\n';
}
`,choices:["The lambda names `fact` inside its own initialiser, before the type of `fact` has been deduced","A lambda cannot return `long long`","`[&]` cannot capture a local variable","The ternary operator cannot mix `int` and `long long`"],answer:0,explanation:"An `auto` variable has no type until its initialiser is finished, so the lambda body cannot call it. Write a named function, store the lambda in a `std::function<long long(int)>`, or pass the lambda to itself as a parameter (in C++23, use an explicit `this` parameter)."},{id:"r7-rec-depth",kind:"mcq",region:"R7",tags:["recursion","complexity","stack"],prompt:"`sumFrom(v, i)` recurses once per element. What is its extra space for a vector of n elements, and why does it matter?",choices:["O(n) call-stack frames; for n near 10^6 it can overflow a default stack even though the work is only O(n)","O(1), because the function stores no containers","O(log n), like binary search","O(n^2), because each frame copies the vector"],answer:0,explanation:"The recursion tree is a path of n nodes, and all of them are on the stack at the deepest point. The vector is passed by const reference, so frames are small, but there are n of them. A loop computes the same sum in O(1) extra space."},{id:"r7-rec-tail",kind:"multi",region:"R7",tags:["recursion","tail-call"],prompt:"Which of these statements about tail calls in C++ are true? Select all that apply.",choices:["`return gcd(b, a % b);` is a tail call","`return n * fact(n - 1);` is a tail call","The C++ standard guarantees that tail calls do not grow the stack","A tail-recursive function can be rewritten as a loop that updates its parameters"],answers:[0,3],explanation:"In `n * fact(n - 1)` the multiplication still waits for the result, so the frame must stay. Compilers often optimise true tail calls at -O2, but the standard does not require it, so deep recursion should be turned into a loop by hand."},{id:"r7-rec-glyph-state",kind:"mcq",region:"R7",tags:["recursion","memoisation","divide-and-conquer"],prompt:"Glyph Brackets asks for the smallest and largest value over every bracketing of n numbers. You recurse by choosing the operator that runs last. What should the memo key be, and what does the memoised solution cost?",choices:["The range of numbers (i, j): O(n^2) states with O(n) split points each, so O(n^3) time","The whole expression string: one state, O(n) time","The number of brackets placed so far: O(n) states, O(n) time","No memo is possible; the time is Catalan(n - 1)"],answer:0,explanation:"Every subproblem is a contiguous range, so the same range appears under many bracketings. Store the (min, max) pair per range: the extremes of a product or difference can come from any pairing of the two sides' extremes (two negative minimums multiply to a large maximum), so both are needed."},{id:"r7-dc-signal",kind:"mcq",region:"R7",tags:["divide-and-conquer","recognition"],prompt:"Which task is the clearest fit for divide and conquer with a merge-style combine step?",choices:["Count the pairs i < j with a[i] > 3 * a[j] in an array of 10^5 integers","Find the first repeated value while scanning a stream","Check whether a string of brackets is balanced","Return the most frequent element of an array"],answer:0,explanation:"A pair either lies inside one half or crosses the middle. Recursion counts the inside pairs, and once both halves are sorted the crossing pairs take one two-pointer pass, for O(n log n) overall. The other tasks are single scans with a hash set, a stack or a hash map."},{id:"r7-dc-merge-cost",kind:"mcq",region:"R7",tags:["divide-and-conquer","merge-sort","complexity"],prompt:"Top-down merge sort on n elements with one shared buffer. What are its time and extra space?",choices:["O(n log n) time; O(n) for the buffer plus O(log n) stack frames","O(n log n) time; O(1) extra space","O(n) time; O(n) extra space","O(n^2) time in the worst case; O(log n) extra space"],answer:0,explanation:"Each of the about log2 n levels of the recursion tree merges n elements in total. The merge writes into a buffer of size n, and the call stack is only as deep as the tree. Unlike quicksort, merge sort has no bad inputs: the split is always in the middle."},{id:"r7-dc-merge-predict",kind:"predict",region:"R7",tags:["divide-and-conquer","merge-sort","stability"],prompt:"Each value is tagged with the side it came from. What does this program print?",code:`#include <iostream>
#include <vector>

int main() {
    const std::vector<int> left{1, 4, 4, 9};
    const std::vector<int> right{2, 4, 7};
    std::size_t i = 0, j = 0;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) std::cout << left[i++] << "L ";
        else std::cout << right[j++] << "R ";
    }
    while (i < left.size()) std::cout << left[i++] << "L ";
    while (j < right.size()) std::cout << right[j++] << "R ";
    std::cout << '\\n';
}
`,explanation:"With `<=`, a tie is taken from the left first, so both left 4s come out before the right 4. That keeps equal values in their original order, which makes merge sort stable. After the right side runs out at 7, the leftover 9 from the left comes out last."},{id:"r7-dc-inversions-trace",kind:"trace",region:"R7",tags:["divide-and-conquer","inversions","trace"],prompt:"The merge adds `mid - i` whenever the right element is taken first. Type what the program prints.",code:`#include <iostream>
#include <vector>

long long sortCount(std::vector<int>& v, std::vector<int>& buf, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    const int mid = lo + (hi - lo) / 2;
    long long count = sortCount(v, buf, lo, mid) + sortCount(v, buf, mid, hi);
    int i = lo, j = mid, out = lo;
    while (i < mid && j < hi) {
        if (v[i] <= v[j]) {
            buf[out++] = v[i++];
        } else {
            count += mid - i;
            buf[out++] = v[j++];
        }
    }
    while (i < mid) buf[out++] = v[i++];
    while (j < hi) buf[out++] = v[j++];
    for (int k = lo; k < hi; ++k) v[k] = buf[k];
    return count;
}

int main() {
    std::vector<int> v{4, 1, 3, 2, 5, 0};
    std::vector<int> buf(v.size());
    std::cout << sortCount(v, buf, 0, 6) << '\\n';
}
`,explanation:"The count is the number of pairs i < j with v[i] > v[j]. Count them by the larger element on the left: 4 beats 1, 3, 2 and 0 (4 pairs); 1 beats 0; 3 beats 2 and 0; 2 beats 0; 5 beats 0. That is 4 + 1 + 2 + 1 + 1 = 9, and the merge finds the same 9 in O(n log n)."},{id:"r7-dc-ties",kind:"mcq",region:"R7",tags:["divide-and-conquer","inversions","bugs"],prompt:"In the inversion-counting merge, someone writes `if (v[i] < v[j])` instead of `if (v[i] <= v[j])`. What goes wrong?",choices:["When the two fronts are equal, the right one is taken first and `mid - i` is added, so pairs of equal values are counted as inversions","Nothing: the count is the same, only the order of equal elements changes","The array is no longer sorted after the merge","The function recurses forever on equal values"],answer:0,explanation:"An inversion needs a[i] > a[j] strictly. On a tie the left element must leave first, so the right one is never credited for being 'smaller' than an equal value. On an input of n equal values the bug reports n(n - 1)/2 instead of 0."},{id:"r7-dc-merge-parsons",kind:"parsons",region:"R7",tags:["divide-and-conquer","merge-sort","parsons"],prompt:"Order the lines so the program merges two sorted vectors and prints `1 2 3 5 6 8 `.",lines:["#include <iostream>","#include <vector>","int main() {","    const std::vector<int> a{1, 3, 6}, b{2, 5, 8};","    std::vector<int> out;","    std::size_t i = 0, j = 0;","    while (i < a.size() && j < b.size()) {","        if (a[i] <= b[j]) out.push_back(a[i++]);","        else out.push_back(b[j++]);","    }","    while (i < a.size()) out.push_back(a[i++]);","    while (j < b.size()) out.push_back(b[j++]);","    for (const int x : out) std::cout << x << ' ';","    std::cout << '\\n';","}"],explanation:"The main loop runs while both sides have elements and always takes the smaller front. When one side runs out, the leftovers of the other are already sorted and larger, so they are copied over as they are."},{id:"r7-dc-count-cloze",kind:"cloze",region:"R7",tags:["divide-and-conquer","inversions","cloze"],prompt:"Fill the blanks so the merge counts crossing inversions (pairs with the larger value in the left half) and the program prints 6.",template:`#include <iostream>
#include <vector>

int main() {
    // Two sorted halves of one array: left = v[0..3), right = v[3..6).
    const std::vector<int> v{2, 5, 7, 1, 3, 6};
    const int mid = 3, hi = 6;
    int i = 0, j = mid;
    long long count = 0;
    while (i < mid && j < hi) {
        if (v[i] <= v[j]) {
            ++i;
        } else {
            count += ___;
            ++___;
        }
    }
    std::cout << count << '\\n';
}
`,blanks:[["mid - i"],["j"]],explanation:"When the right front v[j] is smaller than the left front v[i], it is also smaller than every v[i..mid), because the left half is sorted. That adds mid - i pairs at once: 1 is beaten by 2, 5 and 7, 3 by 5 and 7, and 6 by 7, so 3 + 2 + 1 = 6."},{id:"r7-dc-sort-error",kind:"compilerError",region:"R7",tags:["sorting","stl","compiler-errors"],prompt:"This code does not compile with g++ in C++20 mode. What is the fix?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 1, 2};
    std::sort(v);
    std::cout << v.front() << '\\n';
}
`,choices:["`std::sort` takes an iterator range: write `std::sort(v.begin(), v.end())`, or use `std::ranges::sort(v)`","Add `#include <ranges>`, after which `std::sort(v)` works","A `std::vector` cannot be sorted in place; copy it to an array first","`std::sort` needs a comparator argument"],answer:0,explanation:"The classic algorithms in `<algorithm>` take a pair of iterators. C++20 added range versions in the `std::ranges` namespace that accept the container itself. Including `<ranges>` does not add a container overload to `std::sort`."},{id:"r7-dc-reverse-pairs",kind:"mcq",region:"R7",tags:["divide-and-conquer","reverse-pairs"],prompt:"Shattered Mirrors counts pairs i < j with a[i] > k * a[j]. Why does the reference count in a separate pass before merging, instead of inside the merge?",choices:["The merge must order elements by value; the counting condition differs from that order when k > 1, so steering the merge by it leaves the range unsorted and breaks the counts above it","A separate pass is faster than counting inside the merge","Counting inside the merge cannot use `long long`","Merging first would destroy the original indices"],answer:0,explanation:"Both halves are sorted, so for each left element the right elements with k * a[j] < a[i] form a prefix whose end only moves forward: one O(n) two-pointer pass per level. Then an ordinary merge keeps the invariant that each finished range is sorted."},{id:"r7-dc-census",kind:"mcq",region:"R7",tags:["divide-and-conquer","counting"],prompt:"Shadow Census needs, for every position, how many smaller values lie to its right. How does the merge-sort solution know whose count to increase?",choices:["It sorts an array of original indices by value; when a left index leaves the merge, it adds the number of right elements already taken to that original index's count","It sorts the values and adds to the count of the slot where each value ends up","It runs a separate merge sort for every position","It reads the counts from the final sorted order at the end"],answer:0,explanation:"The right elements taken before a left element are exactly the right-half values smaller than it, and all of them were to its right in the input. Moving indices instead of values keeps track of which original position earns the credit. Crediting the slot instead is a classic wrong answer."},{id:"r7-dc-partition-trace",kind:"trace",region:"R7",tags:["quickselect","partition","trace"],prompt:"A three-way partition around the pivot 4. Type what the program prints: the array after the pass, then lt and gt.",code:`#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{4, 9, 1, 4, 7, 2, 4, 6};
    const int pivot = 4;
    int lt = 0, i = 0, gt = static_cast<int>(v.size()) - 1;
    while (i <= gt) {
        if (v[i] < pivot) std::swap(v[lt++], v[i++]);
        else if (v[i] > pivot) std::swap(v[i], v[gt--]);
        else ++i;
    }
    for (const int x : v) std::cout << x << ' ';
    std::cout << "| " << lt << ' ' << gt << '\\n';
}
`,explanation:"Smaller values are swapped to the front, larger values to the back, and equal values stay in the middle. The pass ends with v[0, lt) < 4, v[lt..gt] == 4 and v(gt, end) > 4. Quickselect then checks which block holds the target index; the values inside the outer blocks are not sorted."},{id:"r7-dc-quickselect",kind:"multi",region:"R7",tags:["quickselect","complexity"],prompt:"Which statements about quickselect for the k-th largest element are true? Select all that apply.",choices:["With a random pivot the expected time is O(n), because the kept side shrinks geometrically","Its worst case is O(n log n), like merge sort","A three-way partition keeps it fast when most values are equal","`std::nth_element(v.begin(), v.begin() + (n - k), v.end())` leaves the k-th largest at index n - k","It never reorders the input array"],answers:[0,2,3],explanation:"Expected O(n) comes from the series n + (3/4)n + ..., but a run of bad pivots gives O(n^2), so the worst case is quadratic. With many duplicates a two-way partition removes almost nothing per round; the three-way split finishes as soon as the target falls in the pivot block. Partitioning reorders the array in place, so copy it first if the caller needs the original."},{id:"r7-fp-signal",kind:"mcq",region:"R7",tags:["fast-power","recognition"],prompt:"A task asks for x^n modulo 1,000,000,007 with n up to 10^18. Which approach fits?",choices:["Binary exponentiation: square for each halving of n and multiply in x for each set bit, O(log n) multiplications","A loop that multiplies by x n times, reducing modulo the prime each time","`std::pow(x, n)` followed by `% 1000000007`","Precompute every power of x up to n in a vector"],answer:0,explanation:"About 60 squarings cover any n below 2^60. A loop of 10^18 steps never finishes, a precomputed table cannot even be allocated, and `std::pow` works in double, which loses the exact integer long before the modulus is applied (and `%` does not compile on a double)."},{id:"r7-fp-two-calls",kind:"mcq",region:"R7",tags:["fast-power","complexity","bugs"],prompt:"`if (e % 2 == 0) return power(b, e / 2) * power(b, e / 2);` gives the right answer. What is its running time in e?",choices:["O(e): each level makes two calls on the same half, so the tree has between 2e and 4e nodes","O(log e): the exponent halves at every level","O(log^2 e): log e levels with log e work each","O(e^2): every call recomputes all smaller powers"],answer:0,explanation:"The recurrence is T(e) = 2T(e/2) + O(1). By the Master theorem (a = 2, b = 2, d = 0, so log_b a = 1 > d) that is O(e). Storing the half in a variable makes it T(e) = T(e/2) + O(1), which is O(log e)."},{id:"r7-fp-calls-trace",kind:"trace",region:"R7",tags:["fast-power","recursion","trace"],prompt:"Type what the program prints: the result, then how many times `power` was called.",code:`#include <iostream>

int calls = 0;

long long power(long long b, long long e) {
    ++calls;
    if (e == 0) return 1;
    const long long half = power(b, e / 2);
    return e % 2 == 1 ? half * half * b : half * half;
}

int main() {
    const long long r = power(2, 20);
    std::cout << r << ' ' << calls << '\\n';
}
`,explanation:"The exponents visited are 20, 10, 5, 2, 1 and finally 0, the base case: 6 calls, which is floor(log2 20) + 2. The result is 2^20 = 1048576."},{id:"r7-fp-mod-predict",kind:"predict",region:"R7",tags:["modular-arithmetic","operators"],prompt:"What does this program print?",code:`#include <iostream>

int main() {
    std::cout << -7 % 3 << ' ' << 7 % -3 << ' ' << (-7 % 3 + 3) % 3 << '\\n';
}
`,explanation:"Since C++11, integer division truncates toward zero and `a % b` has the sign of `a`, so -7 % 3 is -1 and 7 % -3 is 1. Adding the modulus and reducing again maps -1 to 2, the value a mathematician means by -7 mod 3."},{id:"r7-fp-int-min",kind:"mcq",region:"R7",tags:["fast-power","overflow","edge-cases"],prompt:"`int runeSurge(int base, int n)` handles a negative n with `if (n < 0) { n = -n; ... }`. What goes wrong when n = -2147483648?",choices:["-n is 2^31, which does not fit in int: signed overflow is undefined behaviour, and in practice n stays negative","Nothing: -n is 2147483648, a valid int","The compiler rejects `-n` when n might be INT_MIN","The result is correct but takes 2^31 steps"],answer:0,explanation:"int holds -2^31 to 2^31 - 1, so the negation has no representable result. Copy n into a long long first, then negate the long long. The same trap is in `abs(n)` and `-n` anywhere an int can reach its minimum."},{id:"r7-fp-overflow",kind:"mcq",region:"R7",tags:["modular-arithmetic","overflow"],prompt:"a and b are already reduced modulo 1,000,000,007. Why must `a * b % MOD` be computed in long long rather than int?",choices:["The product can be close to 10^18, far above int's limit of about 2.1 * 10^9, and long long holds up to about 9.2 * 10^18","The % operator only works on long long","int multiplication is slower than long long","MOD itself does not fit in an int"],answer:0,explanation:"The modulus is about 10^9 and fits in an int, but the product of two reduced values does not: (10^9)^2 = 10^18. Reduce only after the product is safely in a 64-bit type. Converting the result back to int afterwards is fine, because it is below the modulus again."},{id:"r7-fp-inverse",kind:"multi",region:"R7",tags:["modular-arithmetic","inverse"],prompt:"MOD = 1,000,000,007 is prime. Which statements about modular inverses are true? Select all that apply.",choices:["For a not divisible by MOD, a^(MOD - 2) % MOD is the inverse of a","To divide x by a modulo MOD, multiply x by the inverse of a","Every integer a has an inverse modulo MOD, including a = 0","If the modulus were not prime, Fermat's shortcut could fail; the extended Euclidean algorithm finds an inverse whenever gcd(a, m) = 1","(x / a) % MOD always equals x * inverse(a) % MOD with C++ integer division"],answers:[0,1,3],explanation:"Fermat gives a^(p-1) = 1 (mod p), so a * a^(p-2) = 1. Zero (and every multiple of p) has no inverse. C++ `/` truncates, so (7 / 2) % MOD is 3, while 7 * inverse(2) % MOD is 500000007: the modular quotient is a different number unless the division is exact."},{id:"r7-fp-iter-parsons",kind:"parsons",region:"R7",tags:["fast-power","parsons"],prompt:"Order the lines so the program computes 3^13 modulo 1000 by binary exponentiation and prints 323.",lines:["#include <iostream>","int main() {","    long long base = 3, e = 13, result = 1;","    const long long mod = 1000;","    while (e > 0) {","        if (e & 1) result = result * base % mod;","        base = base * base % mod;","        e >>= 1;","    }","    std::cout << result << '\\n';","}"],explanation:"Check the lowest bit, multiply in the current base if it is set, then square the base and shift e. The squaring must come after the check, so that `base` is b^(2^k) when bit k is tested. 3^13 = 1594323, which ends in 323."},{id:"r7-fp-half-cloze",kind:"cloze",region:"R7",tags:["fast-power","recursion","cloze"],prompt:"Fill the blanks so `power` makes one recursive call per level and the program prints 1594323.",template:`#include <iostream>

long long power(long long b, long long e) {
    if (e == 0) return ___;
    const long long half = power(b, ___);
    const long long square = half * half;
    return e % 2 == 1 ? square * b : square;
}

int main() {
    std::cout << power(3, 13) << '\\n';
}
`,blanks:[["1"],["e / 2","e/2","e >> 1","e>>1"]],explanation:"b^0 is 1, the base case. Rounding e/2 down is what the odd branch fixes: for e = 13 the half is 3^6, squared to 3^12, then times 3. The exponents visited are 13, 6, 3, 1, 0."},{id:"r7-fp-narrow-error",kind:"compilerError",region:"R7",tags:["modular-arithmetic","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`#include <iostream>

int main() {
    constexpr long long MOD{1e9 + 7};
    std::cout << 5 * 7 % MOD << '\\n';
}
`,choices:["`1e9 + 7` is a double, and brace initialisation of an integer from a double is a narrowing conversion","A constexpr variable cannot use braces","`MOD` must be declared outside main","`%` cannot take a constexpr operand"],answer:0,explanation:"Floating literals such as `1e9` have type double. Braces forbid narrowing, and double to integer always counts as narrowing, even for a constant whose value is a whole number. Write the integer literal `1'000'000'007LL` instead."},{id:"r7-fp-master-case",kind:"mcq",region:"R7",tags:["master-theorem","complexity"],prompt:"An algorithm makes 3 recursive calls on inputs of half the size and does O(n) work to combine them. What is its running time?",choices:["O(n^(log2 3)), about O(n^1.585): log_2 3 > 1, so the leaves dominate","O(n log n): halving with linear combine work is always n log n","O(n): the combine work is linear","O(3^n): three calls per level"],answer:0,explanation:"T(n) = 3T(n/2) + O(n): a = 3, b = 2, d = 1, and log_2 3 is about 1.585 > d. Level i does n (3/2)^i work, a growing series, so the n^(log2 3) leaves dominate. This is Karatsuba's recurrence. With 2 calls instead of 3 it would be the balanced case, O(n log n)."},{id:"r7-fp-master-limits",kind:"mcq",region:"R7",tags:["master-theorem","complexity"],prompt:"Which recurrence can the Master theorem NOT be applied to directly?",choices:["T(n) = T(n - 1) + O(n), quicksort's worst case","T(n) = 2T(n/2) + O(n), merge sort","T(n) = T(n/2) + O(1), binary search","T(n) = 4T(n/2) + O(n^2)"],answer:0,explanation:"The theorem needs subproblems of size n/b for a constant b > 1. Subtracting 1 gives n levels with n, n - 1, ..., 1 work: a sum of O(n^2). The others fit: merge sort and 4T(n/2) + n^2 are balanced cases (O(n log n) and O(n^2 log n)), and binary search is O(log n)."}],ag=[{id:"r8-bs-signal",kind:"mcq",region:"R8",tags:["binary-search","recognition"],prompt:"What does binary search actually need from the thing you search?",choices:["A yes/no question whose answers are all no and then all yes (monotone), so one probe rules out half of what is left","A sorted array of distinct integers","Random access to a container of at least two elements","A target value that is known to be present"],answer:0,explanation:"Sorted arrays are just one source of a monotone question ('is a[i] >= x?'). Any question that flips once, such as 'can it be done with capacity c?', can be binary searched, and the target does not have to exist: the search returns the boundary either way."},{id:"r8-bs-mids-predict",kind:"predict",region:"R8",tags:["binary-search","trace"],prompt:"The loop prints each index it probes. What does the program print?",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 3, 5, 7, 9, 11, 13, 15};
    int target = 10;
    int lo = -1, hi = static_cast<int>(a.size());
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;
        std::cout << mid << ' ';
        if (a[mid] >= target) hi = mid;
        else lo = mid;
    }
    std::cout << "-> " << hi << '\\n';
}
`,explanation:"lo = -1, hi = 8: mid 3 (7 < 10, lo = 3); mid 5 (11 >= 10, hi = 5); mid 4 (9 < 10, lo = 4). Now hi - lo = 1, so hi = 5 is the first index with a value of at least 10."},{id:"r8-bs-probes-trace",kind:"trace",region:"R8",tags:["binary-search","complexity","trace"],prompt:"How many probes does the loop make on a million elements? Type what the program prints.",code:`#include <iostream>

int main() {
    const int n = 1000000;
    int target = 777777;  // a[i] == i, so the first i with a[i] >= target is target
    int lo = -1, hi = n, probes = 0;
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;
        ++probes;
        if (mid >= target) hi = mid;
        else lo = mid;
    }
    std::cout << hi << ' ' << probes << '\\n';
}
`,explanation:"The gap starts at n + 1 and roughly halves each probe, so the loop runs about log2(1000001), just under 20, rounded up. A linear scan would look at 777778 elements."},{id:"r8-bs-bounds-predict",kind:"predict",region:"R8",tags:["binary-search","stl","lower-bound"],prompt:"What does this program print?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 4, 4, 4, 6, 9};
    auto lo = std::lower_bound(v.begin(), v.end(), 4) - v.begin();
    auto up = std::upper_bound(v.begin(), v.end(), 4) - v.begin();
    auto gap = std::lower_bound(v.begin(), v.end(), 5) - v.begin();
    std::cout << lo << ' ' << up << ' ' << up - lo << ' ' << gap << '\\n';
}
`,explanation:"lower_bound(4) is the first 4 (index 1), upper_bound(4) is the first value above 4 (index 4), and their difference is how many 4s there are. 5 is absent, so lower_bound(5) is where it would be inserted: index 4, the same place as upper_bound(4)."},{id:"r8-bs-invariant",kind:"multi",region:"R8",tags:["binary-search","invariant"],prompt:"In the sentinel template (`lo = -1`, `hi = n`, loop while `hi - lo > 1`, looking for the first i with `a[i] >= x`), which statements are true? Select all that apply.",choices:["`a[mid]` is never read with mid equal to -1 or n","When the loop ends, `hi == n` means every element is smaller than x","The loop needs a separate check for an empty array","`hi = mid - 1` would also be correct, since mid is already known to be a yes"],answers:[0,1],explanation:"mid is strictly between lo and hi, so it is always a real index, and for n = 0 the loop simply never runs and returns 0. If hi is still the sentinel n, no index was ever a yes. Setting hi = mid - 1 throws away mid, which may be the very boundary you are looking for."},{id:"r8-bs-overflow",kind:"mcq",region:"R8",tags:["binary-search","overflow"],prompt:"You binary search over values with `int lo = 0, hi = 2000000000;`. Why is `int mid = (lo + hi) / 2;` a bug?",choices:["`lo + hi` can exceed INT_MAX (about 2.147 * 10^9): signed overflow is undefined behaviour and in practice gives a negative mid","Integer division rounds the wrong way for even sums","mid can equal hi, so the loop never ends","It is not a bug; the compiler widens the sum to long long"],answer:0,explanation:"Once lo passes about 1.5 * 10^9, the sum no longer fits in an int. `lo + (hi - lo) / 2` never goes above hi, and C++20's `std::midpoint` does the same safely. Nothing widens an int + int sum automatically."},{id:"r8-bs-stuck",kind:"mcq",region:"R8",tags:["binary-search","off-by-one","debugging"],prompt:"`while (lo < hi) { int mid = lo + (hi - lo) / 2; if (ok(mid)) lo = mid; else hi = mid - 1; } return lo;` looks for the last index where `ok` is true. When does it fail?",choices:["As soon as `hi == lo + 1` and `ok(lo)` is true: mid rounds down to lo, `lo = mid` changes nothing, and the loop never ends","Only when the range is empty","Only when `ok` is never true","It never fails; rounding down always shrinks the range"],answer:0,explanation:"Searching for the last yes with `lo = mid` needs mid to round up: `mid = lo + (hi - lo + 1) / 2`. Better, flip the question to 'first no' and use the standard template, then subtract one."},{id:"r8-bs-lower-cloze",kind:"cloze",region:"R8",tags:["binary-search","lower-bound","cloze"],prompt:"Fill the blanks so `lowerBound` returns the first index with `a[i] >= x` (half-open template) and the program prints `0 2 5`.",template:`#include <iostream>
#include <vector>

int lowerBound(const std::vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo ___ hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = ___;
        else hi = ___;
    }
    return lo;
}

int main() {
    std::vector<int> a{2, 5, 7, 7, 10};
    std::cout << lowerBound(a, 1) << ' ' << lowerBound(a, 7) << ' ' << lowerBound(a, 11) << '\\n';
}
`,blanks:[["<","!="],["mid + 1","mid+1","1 + mid"],["mid"]],explanation:"The answer always lies in [lo, hi], so the loop runs while that range has more than one candidate (lo < hi). A too-small mid is excluded (mid + 1); a big-enough mid may be the answer, so it is kept (hi = mid)."},{id:"r8-bs-count-parsons",kind:"parsons",region:"R8",tags:["binary-search","stl","parsons"],prompt:"Order the lines so the program counts the 7s in the sorted vector with two boundary searches and prints 3.",lines:["#include <algorithm>","#include <iostream>","#include <vector>","int main() {","    std::vector<int> v{1, 7, 7, 7, 8, 12};","    auto first = std::lower_bound(v.begin(), v.end(), 7);","    auto last = std::upper_bound(first, v.end(), 7);","    std::cout << (last - first) << '\\n';","}"],explanation:"lower_bound finds the first 7 and upper_bound the first value after the run. The upper search can start at `first`, because the run cannot begin before it. The difference of the two iterators is the run's length."},{id:"r8-bs-iterator-error",kind:"compilerError",region:"R8",tags:["binary-search","stl","iterators","compiler-errors"],prompt:"This code does not compile. What is the cause?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 6, 9, 12};
    int index = std::lower_bound(v.begin(), v.end(), 9);
    std::cout << index << '\\n';
}
`,choices:["`std::lower_bound` returns an iterator, not an index; write `std::lower_bound(...) - v.begin()`","`std::lower_bound` needs a comparator argument","`std::lower_bound` only works on `std::set`","The vector must be passed by pointer"],answer:0,explanation:"The standard search algorithms return iterators so that they work on any container. Subtracting `v.begin()` from a vector iterator gives its position (a `std::ptrdiff_t`). If nothing is big enough, the iterator is `v.end()` and the index is `v.size()`."},{id:"r8-bs-floor-trace",kind:"trace",region:"R8",tags:["binary-search","upper-bound","trace"],prompt:"`lastAtMost` returns the largest value that is not above t, or -1. Type what the program prints.",code:`#include <algorithm>
#include <iostream>
#include <vector>

int lastAtMost(const std::vector<int>& times, int t) {
    auto it = std::upper_bound(times.begin(), times.end(), t);
    if (it == times.begin()) return -1;
    return *std::prev(it);
}

int main() {
    std::vector<int> times{4, 9, 9, 16, 30};
    std::cout << lastAtMost(times, 3) << ' ' << lastAtMost(times, 9) << ' '
              << lastAtMost(times, 15) << ' ' << lastAtMost(times, 99) << '\\n';
}
`,explanation:"upper_bound(t) is the first value greater than t, so the element just before it is the last one at most t. For t = 3 there is no such element (upper_bound is the very first position). This is Harbour Log's lookup on one ship's times."},{id:"r8-bs-span",kind:"mcq",region:"R8",tags:["binary-search","complexity","tide-span"],prompt:"Tide Span: for each of q queries h, return the first and last index of h in a sorted log of n readings. A friend finds any copy of h with a binary search, then walks left and right to the ends of the run. What is the worst case, and the fix?",choices:["O(n * q), because one value can fill the whole log; use lower_bound(h) and upper_bound(h) - 1 for O(log n) per query","O(q log n), the walk is free because the run is contiguous","O(n log n) once, then O(1) per query","O(n + q), because each element is walked over at most once in total"],answer:0,explanation:"Runs can be as long as the log, and every query can ask about the same long run, so the walking is paid again each time. Two boundary searches cost O(log n) whatever the run length, for O(q log n) in total."},{id:"r8-ans-signal",kind:"mcq",region:"R8",tags:["binary-search","answer-search","recognition"],prompt:"A problem asks for the smallest daily budget that finishes a list of jobs, in order, within d days. Checking one budget takes a single O(n) pass. Which approach fits?",choices:["Binary search on the budget: a bigger budget never needs more days, so 'does budget b finish in time?' flips from no to yes once","Sort the jobs and take the d-th largest","Dynamic programming over (job, day) pairs, O(n * d)","Try every budget from the largest job upward until one works"],answer:0,explanation:"'Smallest value that works' plus a cheap, monotone check is the signal for binary search on the answer: O(n log S) with S the total work. Sorting breaks the required order, the DP is far slower for large d, and the linear scan over budgets can take S checks."},{id:"r8-ans-table-predict",kind:"predict",region:"R8",tags:["binary-search","answer-search","greedy","trace"],prompt:"The greedy check from Ferry Ledger, run for capacities 15 to 19 with two days. What does the program print?",code:`#include <iostream>
#include <vector>

bool canShip(const std::vector<int>& crates, int days, long long capacity) {
    int used = 1;
    long long load = 0;
    for (const auto& w : crates) {
        if (w > capacity) return false;
        if (load + w > capacity) { ++used; load = 0; }
        load += w;
    }
    return used <= days;
}

int main() {
    std::vector<int> crates{7, 2, 5, 10, 8};
    for (long long c = 15; c <= 19; ++c) std::cout << (canShip(crates, 2, c) ? 'Y' : 'n');
    std::cout << '\\n';
}
`,explanation:"At 15, 16 and 17 the greedy loads [7, 2, 5], then 10, then 8 needs a third crossing. At 18 it loads [7, 2, 5] and [10, 8]. Once a capacity works, every larger one does too, so the answer (18) is the first Y."},{id:"r8-ans-ceil-trace",kind:"trace",region:"R8",tags:["binary-search","answer-search","integer-math","trace"],prompt:"Lantern Oil's check: hours needed to fill every lantern at each pour rate. Type what the program prints.",code:`#include <iostream>
#include <vector>

long long hoursNeeded(const std::vector<int>& lanterns, int rate) {
    long long hours = 0;
    for (const auto& oil : lanterns) hours += (oil + rate - 1) / rate;  // round up
    return hours;
}

int main() {
    std::vector<int> lanterns{3, 6, 7, 11};
    for (int rate : {1, 3, 4, 11}) std::cout << hoursNeeded(lanterns, rate) << ' ';
    std::cout << '\\n';
}
`,explanation:"Each lantern takes ceil(oil / rate) whole hours. Rate 3: 1 + 2 + 3 + 4 = 10. Rate 4: 1 + 2 + 2 + 3 = 8. At the largest lantern (11) every lantern takes one hour, so the total is the lantern count. With 8 hours available, 4 is the slowest rate that works."},{id:"r8-ans-bounds",kind:"mcq",region:"R8",tags:["binary-search","answer-search","bounds"],prompt:"Lantern Oil: n lanterns, at least n hours available. Which search range is guaranteed to contain the slowest pour rate that works, while staying small?",choices:["lo = 1, hi = the largest lantern: at that rate every lantern takes exactly one hour, and hours >= n","lo = 0, hi = the total oil","lo = the smallest lantern, hi = the largest lantern","lo = 1, hi = hours"],answer:0,explanation:"Any rate above the largest lantern still needs n hours, the same as the largest lantern itself, and since hours >= n that rate always works. The smallest lantern is not a valid lower bound: with plenty of hours the answer can be far below it. The hours are not a valid upper bound either: one lantern of 10^9 oil with 2 hours needs rate 5 * 10^8. Rate 0 would divide by zero."},{id:"r8-ans-hours-overflow",kind:"mcq",region:"R8",tags:["binary-search","answer-search","overflow"],prompt:"A Lantern Oil solution keeps `int hours = 0;` and adds each lantern's hours. With 10^5 lanterns of 10^9 oil each, what goes wrong when the search probes rate 1?",choices:["The true total is 10^14, which overflows int (undefined behaviour); the wrapped value can be small, so the check says rate 1 is fast enough","Nothing: the search never probes rate 1","Division by zero","The loop runs 10^14 times and times out"],answer:0,explanation:"The first probes are near the middle of the range, but later probes can reach small rates, where each lantern needs up to 10^9 hours. Keep the total in `long long`, or stop adding as soon as it passes the available hours."},{id:"r8-ans-monotone",kind:"multi",region:"R8",tags:["binary-search","answer-search","monotonicity"],prompt:"Which of these yes/no checks are monotone in the searched value (they flip only once), so binary search on that value is valid? Select all that apply.",choices:["'Can every crate cross in at most d trips with capacity c?' as c grows","'Can b buoys be placed on these moorings with every pair at least g apart?' as g grows","'Do exactly k pairs have a gap of exactly d?' as d grows","'Are at least k grid levels at most v?' as v grows","'Is the sum of the first m values of an array with negative numbers above T?' as m grows"],answers:[0,1,3],explanation:"More capacity never hurts, a bigger gap never helps, and the count of levels at most v never decreases, so those three flip once (the buoy check flips from yes to no). 'Exactly k pairs at exactly d' can be true for scattered d values, and a prefix sum with negative numbers can rise and fall."},{id:"r8-ans-maxmin-cloze",kind:"cloze",region:"R8",tags:["binary-search","answer-search","max-min","cloze"],prompt:"Buoy Spacing wants the last gap that still fits. `lo` always fits and `hi` never does. Fill the blanks so the program prints `3 999999999`.",template:`#include <algorithm>
#include <iostream>
#include <vector>

bool fits(const std::vector<int>& sorted, int buoys, int gap) {
    int placed = 1, last = sorted[0];
    for (size_t i = 1; i < sorted.size(); ++i)
        if (sorted[i] - last >= gap) { ++placed; last = sorted[i]; }
    return placed >= buoys;
}

int largestMinGap(std::vector<int> moorings, int buoys) {
    std::sort(moorings.begin(), moorings.end());
    int lo = 0, hi = moorings.back() - moorings.front() + 1;
    while (___) {
        int mid = lo + (hi - lo) / 2;
        if (fits(moorings, buoys, mid)) ___ = mid;
        else ___ = mid;
    }
    return lo;
}

int main() {
    std::cout << largestMinGap({1, 2, 3, 4, 7}, 3) << ' '
              << largestMinGap({5, 4, 3, 2, 1, 1000000000}, 2) << '\\n';
}
`,blanks:[["hi - lo > 1","hi-lo>1","lo + 1 < hi","lo + 1 != hi"],["lo"],["hi"]],explanation:"With 'lo fits, hi does not', the loop runs while something is strictly between them. A gap that fits becomes the new lo (look for bigger), a gap that does not becomes the new hi. When they are neighbours, lo is the largest gap that fits."},{id:"r8-ans-check-parsons",kind:"parsons",region:"R8",tags:["binary-search","answer-search","parsons"],prompt:"Order the lines so the program finds the slowest pour rate that fills every lantern within 8 hours, and prints 4.",lines:["#include <algorithm>","#include <iostream>","#include <vector>","int main() {","    std::vector<int> lanterns{3, 6, 7, 11};","    long long limit = 8;","    int lo = 1, hi = *std::max_element(lanterns.begin(), lanterns.end());","    while (lo < hi) {","        int mid = lo + (hi - lo) / 2;","        long long hours = 0;","        for (const auto& oil : lanterns) hours += (oil + mid - 1) / mid;","        if (hours <= limit) hi = mid;","        else lo = mid + 1;","    }","    std::cout << lo << '\\n';","}"],explanation:"The range [1, largest lantern] always holds the answer. Each probe computes the hours at rate mid; if they fit, mid may be the answer (hi = mid), otherwise every slower rate fails too (lo = mid + 1)."},{id:"r8-ans-count-trace",kind:"trace",region:"R8",tags:["binary-search","answer-search","counting","matrix","trace"],prompt:"`countAtMost` walks a staircase through a grid sorted by rows and columns. Type what the program prints.",code:`#include <iostream>
#include <vector>

// How many levels are <= v? Rows and columns are non-decreasing.
long long countAtMost(const std::vector<std::vector<int>>& g, int v) {
    int n = static_cast<int>(g.size()), row = n - 1;
    long long count = 0;
    for (int col = 0; col < n; ++col) {
        while (row >= 0 && g[row][col] > v) --row;
        count += row + 1;
    }
    return count;
}

int main() {
    std::vector<std::vector<int>> g{{1, 4, 9}, {3, 8, 10}, {5, 11, 15}};
    for (int v : {0, 4, 8, 15}) std::cout << countAtMost(g, v) << ' ';
    int lo = 1, hi = 15;                  // smallest v with at least 5 levels <= v
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (countAtMost(g, mid) >= 5) hi = mid;
        else lo = mid + 1;
    }
    std::cout << "| " << lo << '\\n';
}
`,explanation:"Levels at most 4 are 1, 3, 4; at most 8 add 5 and 8. The search returns the smallest v whose count reaches 5, which is 8: the 5th smallest level. The row pointer only moves up, so each count is O(n)."},{id:"r8-ans-in-grid",kind:"mcq",region:"R8",tags:["binary-search","answer-search","k-th-smallest"],prompt:"Grid Rank searches every integer v in [min, max] for the smallest v with countAtMost(v) >= k. Most integers are not grid levels. Why is the result always a real level?",choices:["If v were not a level, countAtMost(v - 1) would equal countAtMost(v), so v - 1 would also pass and v would not be the smallest","Because the search only probes values that appear on the diagonal","It is not; the code must snap the result to the nearest level afterwards","Because the grid's rows are sorted, every integer between min and max is a level"],answer:0,explanation:"The count only changes at values that are in the grid. The smallest passing v is where the count first reaches k, so it is exactly where some level sits. No snapping step is needed."},{id:"r8-ans-max-error",kind:"compilerError",region:"R8",tags:["binary-search","answer-search","types","compiler-errors"],prompt:"This search setup does not compile. What is the cause?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> crates{3, 1, 4, 1, 5};
    int heaviest = 0;
    long long total = 0;
    for (const auto& w : crates) { heaviest = std::max(heaviest, w); total += w; }
    long long lo = std::max(heaviest, total / 5);
    std::cout << lo << ' ' << total << '\\n';
}
`,choices:["`std::max` takes two arguments of the same type; `int` and `long long` do not deduce one T. Write `std::max<long long>(heaviest, total / 5)`","`std::max` cannot be called inside a loop","`total / 5` is a double","`const auto&` cannot bind to an `int` in the vector"],answer:0,explanation:"`std::max(const T&, const T&)` deduces T from both arguments, and int vs long long is a conflict, so no overload matches. Mixing int bounds with long long totals is common in answer searches; give the template argument explicitly or make both values `long long`."},{id:"r8-ans-gap-cost",kind:"mcq",region:"R8",tags:["binary-search","answer-search","complexity","gap-rank"],prompt:"Gap Rank: n = 10^5 marks with values up to 10^6, return the k-th smallest gap over all pairs. What does the value search cost, and why not list the pairs?",choices:["O(n log n + n log W) with W the value range: about 20 window counts of O(n) each. Listing all pairs is about 5 * 10^9 gaps, too slow and too much memory","O(n^2), the same as listing the pairs","O(k log n) with a heap, which is always faster","O(n log n): the sort alone gives the answer"],answer:0,explanation:"Sorting costs O(n log n), then each probe of the gap search counts pairs within d with a sliding window in O(n), and log2(10^6) is about 20 probes. The heap approach costs O(k log n) and k can be about 5 * 10^9."},{id:"r8-shp-signal",kind:"mcq",region:"R8",tags:["binary-search","rotated-array","recognition"],prompt:"A strictly increasing array was cut once and its two parts swapped. You must answer many lookups. Which plan gives O(log n) per lookup?",choices:["Find the rotation point once with a binary search, then run a lower bound inside the one sorted run that could hold the value","Call `std::lower_bound` on the whole array: the rotation keeps most of it sorted","Scan linearly per lookup: binary search needs a fully sorted array","Call `std::rotate` to undo the cut before every lookup"],answer:0,explanation:"The array is two sorted runs, and the first run's values are all bigger than the second's. One O(log n) search finds where the second run starts; after that each lookup is a plain lower bound in one run. A lower bound over the whole array is not valid because the array is not sorted, and rotating or scanning is O(n) per lookup."},{id:"r8-shp-pivot-predict",kind:"predict",region:"R8",tags:["binary-search","rotated-array","trace"],prompt:"`rotationPoint` returns the index of the smallest value. What does the program print?",code:`#include <iostream>
#include <vector>

int rotationPoint(const std::vector<int>& a) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    for (const auto& a : std::vector<std::vector<int>>{{4, 5, 6, 7, 0, 1, 2}, {1, 2, 3}, {2, 1}, {7}, {3, 4, 5, 1, 2}})
        std::cout << rotationPoint(a) << ' ';
    std::cout << '\\n';
}
`,explanation:"Each result is where the second sorted run starts: index 4 for the 0, index 0 when nothing was rotated, index 1 for `{2, 1}`, 0 for a single value, and index 3 for the 1. A mid bigger than a[hi] is in the first run, so the drop is to its right."},{id:"r8-shp-compare-hi",kind:"mcq",region:"R8",tags:["binary-search","rotated-array","verification"],prompt:"A teammate rewrites the rotation-point loop to compare with the left end: `if (a[mid] >= a[lo]) lo = mid + 1; else hi = mid;`. Which input makes it return the wrong index?",choices:["`[1, 2, 3, 4, 5]`: nothing is rotated, every mid passes `a[mid] >= a[lo]`, and lo walks to the last index (the maximum)","`[4, 5, 1, 2, 3]`","`[2, 1]`","None: comparing with a[lo] and with a[hi] are equivalent"],answer:0,explanation:"On the unrotated array the left-end test is true everywhere, so it cannot tell 'the drop is to the right' from 'there is no drop' and returns 4. On both rotated inputs it happens to land on the minimum. The last element always belongs to the second run, which is why the reference compares with a[hi]."},{id:"r8-shp-dups",kind:"mcq",region:"R8",tags:["binary-search","rotated-array","duplicates","complexity"],prompt:"Turned Charts promises distinct values. If repeats were allowed, as in `[1, 1, 1, 0, 1]`, what happens to the rotation-point search?",choices:["When `a[mid] == a[hi]` the test cannot tell which side holds the drop; the safe move is `--hi`, which makes the worst case O(n)","Nothing: the same loop still returns the minimum in O(log n)","The loop never ends","Switch to `upper_bound` and it stays O(log n)"],answer:0,explanation:"The unchanged loop returns 0 on `[1, 1, 1, 0, 1]` (it moves hi left past the 0), and `[1, 0, 1, 1, 1]` has the same mid and hi values with the drop on the other side. Dropping only hi keeps the minimum inside the range, because a[hi] has a copy at mid, but an array of equal values with one dip forces about n steps."},{id:"r8-shp-peak-trace",kind:"trace",region:"R8",tags:["binary-search","peak","trace"],prompt:"The crest search prints every index it probes. Type what the program prints.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> w{1, 3, 7, 12, 15, 11, 6, 2, 0};
    int lo = 0, hi = static_cast<int>(w.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        std::cout << mid << ' ';
        if (w[mid] < w[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    std::cout << "-> " << lo << '\\n';
}
`,explanation:"Index 4 (15) is above its right neighbour, so the crest is at or left of it. Index 2 (7) and then index 3 (12) are still climbing, so lo moves past them and meets hi at 4."},{id:"r8-shp-peak-facts",kind:"multi",region:"R8",tags:["binary-search","peak"],prompt:"The slope test `if (a[mid] < a[mid + 1]) lo = mid + 1; else hi = mid;` runs while `lo < hi`, starting at 0 and n - 1. Which statements are true? Select all that apply.",choices:["`mid + 1` is always a valid index inside the loop, because mid rounds down and mid < hi","On any array with no two equal neighbours it returns a local peak, if values outside the array count as minus infinity","On any array it returns the index of the global maximum","It only terminates if the array rises once and then falls once","On a strict rise followed by a strict fall it returns the crest"],answers:[0,1,4],explanation:"Moving towards the larger neighbour keeps a peak inside [lo, hi], so the search always ends on a local peak. On a single mountain the only local peak is the crest. On `[1, 9, 2, 3, 4, 5, 0]` it climbs right from the middle and returns index 5 (value 5), not the 9, so it does not promise the global maximum. The range shrinks every step, so it always terminates."},{id:"r8-shp-flat-trace",kind:"trace",region:"R8",tags:["binary-search","matrix","trace"],prompt:"Chart Grid's lower bound over a 3 x 4 grid read row by row. The program prints each probed cell as row,col. Type what it prints.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> g{{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};
    const int cols = 4;
    int lo = 0, hi = 12, x = 23;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        std::cout << mid / cols << ',' << mid % cols << ' ';
        if (g[mid / cols][mid % cols] < x) lo = mid + 1;
        else hi = mid;
    }
    std::cout << "-> " << lo / cols << ',' << lo % cols << '\\n';
}
`,explanation:"Flat index k is row k / 4, column k % 4. The probes are k = 6 (16, too small), 9 (30), 8 (23, which may be the answer) and 7 (20, too small), so lo stops at 8: row 2, column 0."},{id:"r8-shp-staircase",kind:"mcq",region:"R8",tags:["binary-search","matrix","recognition"],prompt:"Grid Rank's grid has sorted rows and sorted columns, but a row can start below the previous row's end. Why can't you search it as one flat sorted list, as in Chart Grid?",choices:["Read row by row it is not sorted (`[[1, 4], [2, 5]]` reads 1, 4, 2, 5), so a flat search can discard the half that holds the value. Walk the staircase from the top-right corner in O(m + n), or binary search each row in O(m log n)","It can: only the index arithmetic changes","Flattening only works on square grids","Its values may repeat, and binary search needs distinct values"],answer:0,explanation:"The flat trick needs the whole grid to be one sorted sequence, which Chart Grid guarantees (each row starts above the previous row's end). With rows and columns sorted separately, use the staircase: from the top-right, a value too big rules out its column and a value too small rules out its row. Duplicates are fine for lower-bound searches."},{id:"r8-shp-cut-cloze",kind:"cloze",region:"R8",tags:["binary-search","two-arrays","median","cloze"],prompt:"Twin Tides' cut search over the shorter list a: i values from a and the rest of the left half from b. Fill the blanks so the program prints `4 3.5 -0.5`.",template:`#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

double median(const std::vector<int>& a, const std::vector<int>& b) {
    if (a.size() > b.size()) return median(b, a);
    const int m = static_cast<int>(a.size()), n = static_cast<int>(b.size());
    const int leftSize = (m + n + 1) / 2;
    int lo = 0, hi = m;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = ___;
        int aLeft = i > 0 ? a[i - 1] : INT_MIN, aRight = i < m ? a[i] : INT_MAX;
        int bLeft = j > 0 ? b[j - 1] : INT_MIN, bRight = j < n ? b[j] : INT_MAX;
        if (aLeft > bRight) ___;
        else if (bLeft > aRight) ___;
        else {
            int leftMax = std::max(aLeft, bLeft);
            if ((m + n) % 2 == 1) return leftMax;
            return (static_cast<double>(leftMax) + std::min(aRight, bRight)) / 2.0;
        }
    }
    return 0.0;
}

int main() {
    std::cout << median({1, 3, 8}, {2, 4, 9, 10}) << ' ' << median({1, 3, 8}, {2, 4, 9}) << ' '
              << median({-4, -1, 6}, {0}) << '\\n';
}
`,blanks:[["leftSize - i","(m + n + 1) / 2 - i"],["hi = i - 1","hi=i-1"],["lo = i + 1","lo=i+1"]],explanation:"Choosing i fixes j, because the left half always has leftSize values. If a's last left value is bigger than b's first right value, the cut took too many from a, so i must shrink; if b's last left value is bigger than a's first right value, it took too few. When both checks pass, the median comes from the values next to the cut."},{id:"r8-shp-real-parsons",kind:"parsons",region:"R8",tags:["binary-search","real-valued","parsons"],prompt:"Order the lines so the program finds the square root of 2 with a fixed number of halvings and prints `1.414214`.",lines:["#include <iomanip>","#include <iostream>","int main() {","    double c = 2.0, lo = 0.0, hi = 2.0;","    for (int step = 0; step < 100; ++step) {","        double mid = lo + (hi - lo) / 2;","        if (mid * mid < c) lo = mid;","        else hi = mid;","    }","    std::cout << std::fixed << std::setprecision(6) << hi << '\\n';","}"],explanation:"Over real numbers there is no 'mid + 1', so both ends move to mid. The invariant is lo * lo < c <= hi * hi, and 100 halvings shrink the range [0, 2] to neighbouring doubles, so the loop needs no epsilon test."},{id:"r8-shp-eps-loop",kind:"mcq",region:"R8",tags:["binary-search","real-valued","floating-point"],prompt:"`double lo = 0, hi = 2e9; while (hi - lo > 1e-9) { double mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }` hangs when the answer is near 10^9. Why?",choices:["Neighbouring doubles near 10^9 are about 1.2 * 10^-7 apart, so hi - lo can never drop below 1e-9: mid rounds to lo or hi and the loop stops making progress. Run a fixed number of halvings (about 100) instead","`(lo + hi) / 2` overflows a double near 2 * 10^9","`1e-9` is rounded to zero, so the condition is always true","`ok(mid)` is evaluated in integer arithmetic"],answer:0,explanation:"A double has 53 significant bits, so its spacing grows with its size: near 10^9 it is 2^-23. Once lo and hi are neighbours their gap is that spacing, which is bigger than 1e-9, and the midpoint equals one of them. Doubles go up to about 1.8 * 10^308, so 4 * 10^9 does not overflow."},{id:"r8-shp-greater-error",kind:"compilerError",region:"R8",tags:["binary-search","stl","comparators","compiler-errors"],prompt:"This search on a falling slope does not compile. What is the cause?",code:`#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> falling{9, 7, 4, 4, 1};
    auto it = std::lower_bound(falling.begin(), falling.end(), 4, std::greater<int>);
    std::cout << it - falling.begin() << '\\n';
}
`,choices:["`std::greater<int>` names a type, but the fourth argument must be an object: write `std::greater<int>()` or `std::greater<>{}`","`lower_bound` cannot search a decreasing range","`<functional>` does not declare `std::greater`","`it - falling.begin()` cannot be printed"],answer:0,explanation:"The comparator is passed by value, so it needs an instance. With `std::greater<int>()` the code compiles and prints 2: on a decreasing range, `lower_bound` with `greater` returns the first element that is not greater than 4, which is Crest Finder's falling-slope search."}],ah=[{id:"r9-el-signal",kind:"mcq",region:"R9",tags:["sorting","insertion-sort","recognition"],prompt:"A log of a million entries is almost in time order: every entry is at most 3 places from where it belongs. Which simple sort is a good fit, and why?",choices:["Selection sort, because it makes at most n - 1 swaps","Insertion sort, because it does one shift per inversion, and here each entry has at most a handful","Bubble sort, because it always finishes in one pass on nearly sorted data","None of the simple sorts: they all take O(n^2) on any input"],answer:1,explanation:"Insertion sort costs O(n + inversions). With every entry at most k places out, each shifts past at most 2k others, so the total is O(nk): linear for k = 3. Selection sort makes n(n - 1)/2 comparisons whatever the input. Bubble sort needs more than one pass as soon as anything is out of place, because it must also see a pass without swaps."},{id:"r9-el-invariants",kind:"multi",region:"R9",tags:["sorting","invariants"],prompt:"Which promises are true for every input? Select all that apply.",choices:["Once insertion sort has handled i elements, the first i places hold the i smallest values of the whole array","After i rounds of selection sort, the first i places hold the i smallest values, and they never move again","Once insertion sort has handled i elements, the first i places hold the values that started there, in sorted order","Selection sort makes fewer comparisons when the input is already sorted","After k passes of bubble sort (moving large values right), the last k places are final"],answers:[1,2,4],explanation:"Insertion sort's prefix is sorted but not final: a small value may still arrive and push everything along. Selection sort's prefix is final, and so is bubble sort's suffix. Selection sort always scans the whole unsorted part to find its minimum, so its comparison count does not depend on the input."},{id:"r9-el-shifts-trace",kind:"trace",region:"R9",tags:["sorting","insertion-sort","inversions","trace"],prompt:"This insertion sort counts its shifts. Type what the program prints.",code:`#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{3, 1, 4, 1, 5, 9, 2, 6};
    int shifts = 0;
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int x = a[i], j = i;
        while (j > 0 && a[j - 1] > x) {
            a[j] = a[j - 1];
            --j;
            ++shifts;
        }
        a[j] = x;
    }
    std::cout << shifts << '\\n';
}
`,explanation:"Each shift fixes one inversion, so count the pairs where a bigger value stands before a smaller one. The 3 stands before 1, 1 and 2 (three pairs), the 4 before 1 and 2 (two), the 5 before 2 (one), and the 9 before 2 and 6 (two): 8 in total. You never need to simulate the array."},{id:"r9-el-passes-predict",kind:"predict",region:"R9",tags:["sorting","bubble-sort","trace"],prompt:"Bubble sort that stops after a pass without swaps. How many passes does it make on each input?",code:`#include <iostream>
#include <utility>
#include <vector>

int passes(std::vector<int> a) {
    int count = 0;
    bool swapped = true;
    while (swapped) {
        swapped = false;
        ++count;
        for (size_t j = 1; j < a.size(); ++j)
            if (a[j - 1] > a[j]) { std::swap(a[j - 1], a[j]); swapped = true; }
    }
    return count;
}

int main() {
    std::cout << passes({1, 2, 3, 4}) << ' ' << passes({4, 1, 2, 3}) << ' ' << passes({2, 3, 4, 1}) << '\\n';
}
`,explanation:"Sorted input still needs one pass to notice that nothing moves. In `{4, 1, 2, 3}` the large value rides all the way right in one pass, plus one quiet pass. In `{2, 3, 4, 1}` the small value moves left only one place per pass, so it takes three passes plus the quiet one. One misplaced element can cost bubble sort O(n^2)."},{id:"r9-el-insertion-parsons",kind:"parsons",region:"R9",tags:["sorting","insertion-sort","parsons"],prompt:"Order the lines so the program runs an insertion sort and prints `1 2 4 5`.",lines:["#include <iostream>","int main() {","    int a[] = {5, 2, 4, 1};","    for (int i = 1; i < 4; ++i) {","        int x = a[i], j = i;","        while (j > 0 && a[j - 1] > x) {","            a[j] = a[j - 1];","            --j;","        }","        a[j] = x;","    }","    for (int v : a) std::cout << v << ' ';","}"],explanation:"Save the new value, slide every strictly bigger value one place right, then drop the saved value into the gap. The shift must come before `--j`, and `j > 0` must be checked before `a[j - 1]` is read."},{id:"r9-el-const-error",kind:"compilerError",region:"R9",tags:["sorting","insertion-sort","const","compiler-errors"],prompt:"This insertion sort does not compile. What is the cause?",code:`#include <iostream>
#include <vector>

void insertionSort(const std::vector<int>& a) {
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int x = a[i], j = i;
        for (; j > 0 && a[j - 1] > x; --j) a[j] = a[j - 1];
        a[j] = x;
    }
}

int main() {
    std::vector<int> v{3, 1, 2};
    insertionSort(v);
    std::cout << v[0] << '\\n';
}
`,choices:["`v` must be declared `const` before it can be passed to a `const` reference","`x` and `j` cannot be declared in one statement","The parameter is a `const` reference, so its elements are read-only. Take `std::vector<int>& a` to sort in place","The inner `for` loop needs an initialiser"],answer:2,explanation:"Through a `const` reference, `a[j]` is a `const int&`, and assigning to it is an error. An in-place sort has to take a non-const reference. Taking the vector by value would also compile, but it would sort a copy and leave `v` as it was."},{id:"r9-el-unstable-predict",kind:"predict",region:"R9",tags:["sorting","selection-sort","stability"],prompt:"Selection sort on pairs, comparing only the number. The program prints the letters. What does it print?",code:`#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<std::pair<int, char>> v{{5, 'a'}, {5, 'b'}, {2, 'c'}, {7, 'd'}};
    for (size_t i = 0; i < v.size(); ++i) {
        size_t best = i;
        for (size_t j = i + 1; j < v.size(); ++j)
            if (v[j].first < v[best].first) best = j;
        std::swap(v[i], v[best]);
    }
    for (const auto& [key, letter] : v) std::cout << letter;
    std::cout << '\\n';
}
`,explanation:"Round 0 swaps `{2, 'c'}` with `{5, 'a'}`, so a lands behind b. After that nothing is out of order: 5b, 5a and 7d stay put. The keys are sorted, but the two 5s have changed places, so selection sort is not stable."},{id:"r9-el-ties",kind:"mcq",region:"R9",tags:["sorting","stability","stl","bugs"],prompt:"A leaderboard starts in sign-up order and is sorted by score with `std::sort`. Players with equal scores must stay in sign-up order. The 10-row test passes, but with 5,000 rows some ties are shuffled. What is the right fix?",choices:["Change the comparator from `>` to `>=` so that ties count as ordered","Call `std::sort` twice, so the second pass repairs the ties","Nothing is wrong with the sort: 5,000 rows must contain corrupt data","Use `std::stable_sort`, or compare sign-up numbers when the scores are equal"],answer:3,explanation:"`std::sort` never promises to keep ties in order. Small inputs hide this because common libraries hand short ranges to insertion sort, which is stable. A `>=` comparator is not a strict ordering (it says an element comes before itself), so the behaviour becomes undefined. A second `std::sort` gives no promise either."},{id:"r9-el-two-pass-cloze",kind:"cloze",region:"R9",tags:["sorting","stability","comparators","cloze"],prompt:"Sort by clan (A to Z), and within a clan by height, tallest first, using two passes. Fill the blanks so the result is guaranteed, not lucky. It prints `A9 A4 B7 B2`.",template:`#include <algorithm>
#include <iostream>
#include <vector>

struct Marcher { char clan; int height; };

int main() {
    std::vector<Marcher> v{{'B', 2}, {'A', 4}, {'B', 7}, {'A', 9}};
    std::sort(v.begin(), v.end(),
              [](const Marcher& a, const Marcher& b) { return ___; });
    std::___(v.begin(), v.end(),
              [](const Marcher& a, const Marcher& b) { return ___; });
    for (const auto& m : v) std::cout << m.clan << m.height << ' ';
    std::cout << '\\n';
}
`,blanks:[["a.height > b.height","b.height < a.height"],["stable_sort"],["a.clan < b.clan","b.clan > a.clan"]],explanation:"Sort by the least important field first and the most important last. The last pass must be `stable_sort`, because marchers of one clan are ties there and have to keep the height order from the first pass. Plain `sort` would print the same thing for four marchers, but nothing guarantees it. One comparator that checks clan and then height does the job in a single pass."},{id:"r9-el-five-items",kind:"mcq",region:"R9",tags:["sorting","lower-bound","complexity"],prompt:"A sort may only compare pairs of elements. What is the fewest comparisons that could be enough for 5 distinct values in the worst case, according to the counting argument?",choices:["7, because 5! = 120 orders must be told apart and 2^6 = 64 is too few, while 2^7 = 128 is enough","4, because each new element needs one comparison","10, because every pair has to be compared","5, because log2(5) rounds up to 3 and a sort needs at least n comparisons"],answer:0,explanation:"Six yes/no answers give at most 64 different outcomes, so two of the 120 orders would look the same and one would be sorted wrongly. The argument shows that 7 are needed; a careful method does manage it with 7. Four comparisons can confirm that a sorted array is sorted, but cannot sort every order."},{id:"r9-el-counting-limit",kind:"mcq",region:"R9",tags:["sorting","lower-bound","counting-sort"],prompt:"Counting sort orders n exam marks between 0 and 100 in O(n) time. Why does this not break the Ω(n log n) limit?",choices:["The limit applies only when n is larger than the range of keys","The limit counts swaps, and counting sort does not swap","The limit covers sorts that learn only by comparing elements. Counting sort uses each mark as an array index and never compares two marks","Counting sort is really O(n log n) once you count the time to build the table"],answer:2,explanation:"A comparison has two outcomes, which is where log2(n!) comes from. Indexing into a table has as many outcomes as there are keys, so the argument does not apply. The price is a condition on the keys: the time is O(n + range), which is only useful when the range is small."},{id:"r9-el-magic-queue",kind:"mcq",region:"R9",tags:["sorting","lower-bound","heap","reasoning"],prompt:"A colleague claims a priority queue that only compares keys and does both `push` and `pop_min` in O(1) worst case. What is the quickest way to respond?",choices:["It is plausible: a Fibonacci heap already does this","It cannot exist: n pushes and then n pops would sort n keys in O(n) comparisons, below the Ω(n log n) limit","It cannot exist, because any heap needs O(n) time to be built","It is fine as long as the keys are distinct"],answer:1,explanation:"This is a reduction: if the queue existed, it would give a comparison sort that beats the limit. So push and pop_min cannot both be O(1). A Fibonacci heap has O(1) push but pays O(log n) amortised for pop_min. Building a binary heap from n known keys does take O(n), which breaks no rule, because the pops still pay the log."},{id:"r9-fs-signal",kind:"mcq",region:"R9",tags:["sorting","heap-sort","recognition"],prompt:"A device must sort sensor readings (arbitrary doubles) in place. It has only O(1) spare memory, and a slow worst case is not acceptable. Which sort fits?",choices:["Merge sort, because it is O(n log n) in every case","Quicksort with a random pivot, because its expected time is O(n log n)","Counting sort, because it avoids comparisons","Heap sort, because it is O(n log n) in every case and works inside the array"],answer:3,explanation:"Two conditions decide it. Merge sort has the time guarantee, but the usual array version needs an O(n) buffer. Quicksort needs little memory, but its O(n^2) case remains possible, and its recursion takes O(log n) stack. Counting sort needs integer keys from a small range. Heap sort meets both conditions; what it gives up is stability and some speed on average."},{id:"r9-fs-lomuto-trace",kind:"trace",region:"R9",tags:["sorting","quicksort","partition","trace"],prompt:"One Lomuto partition with the last value as pivot. Type what the program prints: the array, then the pivot's index.",code:`#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{6, 2, 8, 3, 9, 5};
    int hi = static_cast<int>(v.size()) - 1, border = 0;
    for (int i = 0; i < hi; ++i)
        if (v[i] < v[hi]) std::swap(v[i], v[border++]);
    std::swap(v[border], v[hi]);
    for (int x : v) std::cout << x << ' ';
    std::cout << border << '\\n';
}
`,explanation:"Only 2 and 3 are smaller than the pivot 5. The 2 trades places with the 6 at index 0, giving 2 6 8 3 9 5. The 3 trades with the 6 at index 1, giving 2 3 8 6 9 5. Last, the pivot trades with the 8 at the border: 2 3 5 6 9 8, with the pivot at index 2. The larger side is not sorted yet, only separated."},{id:"r9-fs-hoare-ranges",kind:"mcq",region:"R9",tags:["sorting","quicksort","partition","bugs"],prompt:"A Hoare partition returns the index `j` where the right finger stopped. Which recursive calls are correct?",choices:["`[lo, j]` and `[j + 1, hi]`, because `j` is a cut and the value there may still have to move","`[lo, j - 1]` and `[j + 1, hi]`, because the pivot is at `j` in its final place","`[lo, j - 1]` and `[j, hi]`, because the value at `j` belongs to the larger side","`[lo, hi - 1]` and `[j, hi]`, because the two sides must overlap by one value"],answer:0,explanation:"Hoare only promises that nothing in `[lo, j]` is larger than the pivot and nothing in `[j + 1, hi]` is smaller. The pivot itself may be anywhere on its side, so skipping index `j` can leave a value unsorted. Skipping the returned index is right for Lomuto, which does put the pivot in its final place."},{id:"r9-fs-equal-predict",kind:"predict",region:"R9",tags:["sorting","quicksort","duplicates","complexity"],prompt:"This quicksort uses a Lomuto partition and counts its comparisons. What does it print for six equal values, and then for six other values?",code:`#include <iostream>
#include <utility>
#include <vector>

int compares = 0;

void quickSort(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    int border = lo;
    for (int i = lo; i < hi; ++i) {
        ++compares;
        if (v[i] < v[hi]) std::swap(v[i], v[border++]);
    }
    std::swap(v[border], v[hi]);
    quickSort(v, lo, border - 1);
    quickSort(v, border + 1, hi);
}

int main() {
    std::vector<int> equal{4, 4, 4, 4, 4, 4}, mixed{1, 3, 2, 6, 5, 4};
    quickSort(equal, 0, 5);
    std::cout << compares << ' ';
    compares = 0;
    quickSort(mixed, 0, 5);
    std::cout << compares << '\\n';
}
`,explanation:"With equal values nothing is smaller than the pivot, so the left side is always empty and each call removes one value: 5 + 4 + 3 + 2 + 1 = 15. In the second array the pivot 4 splits off three smaller and two larger values: 5 comparisons, then 2 for `{1, 3, 2}` (its pivot 2 splits evenly) and 1 for the pair, 8 in total. A random pivot would not help the equal array; a three-way partition would."},{id:"r9-fs-pivots",kind:"multi",region:"R9",tags:["sorting","quicksort","complexity"],prompt:"Which statements about quicksort are true? Select all that apply.",choices:["With the last value as pivot, an array that is already sorted takes O(n^2) time","A random pivot makes the worst case O(n log n)","With a random pivot and distinct values, the expected time is O(n log n) for every starting order","Recursing into the smaller side and looping over the larger one keeps the stack at O(log n)","The usual in-place version is stable"],answers:[0,2,3],explanation:"On sorted input the last value is always the largest, so each partition removes one element. Randomness changes who controls the bad case (luck, not the input), but O(n^2) stays possible. Always recursing into the smaller side at least halves the range per call, which limits the depth and not the time. Partition swaps over long distances, so ties can change places."},{id:"r9-fs-seed-error",kind:"compilerError",region:"R9",tags:["sorting","quicksort","random","compiler-errors"],prompt:"This random pivot helper does not compile. What is the cause?",code:`#include <iostream>
#include <random>

int randomIndex(int lo, int hi) {
    static std::random_device device;
    static std::mt19937 rng(device);
    return std::uniform_int_distribution<int>(lo, hi)(rng);
}

int main() {
    int p = randomIndex(3, 9);
    std::cout << (3 <= p && p <= 9) << '\\n';
}
`,choices:["`static` variables cannot be objects with constructors","`std::mt19937` needs a number as its seed. Call the device to get one: `rng(device())`","`std::uniform_int_distribution` must be a named variable before it can be called","`std::random_device` is declared in `<cstdlib>`, which is not included"],answer:1,explanation:"`device` is the object and `device()` draws a number from it. The generator can be seeded with a number, not with the device itself. `static` is right here: the generator is built once and then keeps moving. Building a new one in every call would be slow, and with a fixed seed it would return the same first draw each time."},{id:"r9-fs-three-way-cloze",kind:"cloze",region:"R9",tags:["sorting","quicksort","partition","duplicates","cloze"],prompt:"Fill the blanks of this three-way partition around 5, so that it prints `2 1 5 5 5 9 7`.",template:`#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{5, 7, 2, 5, 9, 1, 5};
    const int pivot = 5;
    int lt = 0, i = 0, gt = static_cast<int>(v.size()) - 1;
    while (___) {
        if (v[i] < pivot) std::swap(v[lt++], v[___]);
        else if (v[i] > pivot) std::swap(v[i], v[___]);
        else ++i;
    }
    for (int x : v) std::cout << x << ' ';
    std::cout << '\\n';
}
`,blanks:[["i <= gt","gt >= i"],["i++"],["gt--"]],explanation:"Positions `i` to `gt` have not been looked at, so the loop runs while that range is not empty, and that includes `i == gt`. A value swapped in from `lt` was already scanned, so `i` moves on. A value swapped in from `gt` is new, so only `gt` moves and the same `i` is checked again."},{id:"r9-fs-heapify-trace",kind:"trace",region:"R9",tags:["sorting","heap-sort","heap","trace"],prompt:"This program builds a max-heap from the bottom up. Type the array it prints.",code:`#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{2, 7, 4, 9, 1, 8};
    const int n = static_cast<int>(v.size());
    for (int start = n / 2 - 1; start >= 0; --start) {
        int i = start;
        while (2 * i + 1 < n) {
            int child = 2 * i + 1;
            if (child + 1 < n && v[child + 1] > v[child]) ++child;
            if (v[i] >= v[child]) break;
            std::swap(v[i], v[child]);
            i = child;
        }
    }
    for (int x : v) std::cout << x << ' ';
    std::cout << '\\n';
}
`,explanation:"Index 2 holds 4 with the single child 8: swap, giving 2 7 8 9 1 4. Index 1 holds 7 with children 9 and 1: swap with 9, giving 2 9 8 7 1 4. Index 0 holds 2 with children 9 and 8: swap with 9, and then the 2 at index 1 has children 7 and 1 and swaps with 7. The result is 9 7 8 2 1 4, a heap but not a sorted array."},{id:"r9-fs-build-cost",kind:"mcq",region:"R9",tags:["sorting","heap-sort","heap","complexity"],prompt:"Building a heap from the bottom up calls `siftDown` about n/2 times, and one call can take log n steps. Why is the total still O(n)?",choices:["Because `siftDown` is O(1) amortised over any sequence of calls","Because the array is almost a heap before the first call","Because most nodes are near the bottom and can sink only a few levels; the sum of all the heights is less than n","It is not: building a heap takes O(n log n), like the rest of heap sort"],answer:2,explanation:"About n/4 nodes can sink one level, n/8 two levels, n/16 three, and so on. That series stays below n. Multiplying the number of calls by the worst single call gives a true upper bound, but a loose one. The second phase of heap sort is different: there almost every sink starts at the root, so it does cost O(n log n)."},{id:"r9-fs-counting-parsons",kind:"parsons",region:"R9",tags:["sorting","counting-sort","prefix-sums","parsons"],prompt:"Order the lines into a stable counting sort for the keys 0 to 2. It prints `0 1 2 2`.",lines:["#include <iostream>","int main() {","    int a[] = {2, 0, 2, 1}, sorted[4], next[4] = {};","    for (int x : a) ++next[x + 1];","    for (int k = 1; k < 4; ++k) next[k] += next[k - 1];","    for (int x : a) sorted[next[x]++] = x;","    for (int x : sorted) std::cout << x << ' ';","}"],explanation:"Count, add up, place. Counting into slot `x + 1` means that after the running sum `next[k]` is the number of keys below k, which is where the first k belongs. Each placement moves that position on by one, so equal keys keep their arrival order."},{id:"r9-fs-radix-predict",kind:"predict",region:"R9",tags:["sorting","radix-sort","stability","trace"],prompt:"Radix sort prints the array after each pass: first by the units, then by the tens. What are the two lines?",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{42, 31, 12, 41, 32, 11};
    for (int power : {1, 10}) {
        std::stable_sort(v.begin(), v.end(), [power](int a, int b) {
            return a / power % 10 < b / power % 10;
        });
        for (int x : v) std::cout << x << ' ';
        std::cout << '\\n';
    }
}
`,explanation:"The first pass looks only at the units: the numbers ending in 1 come first in arrival order (31 41 11), then those ending in 2 (42 12 32). The second pass groups by tens, and within each group the units are already in order from the first pass: 11 12 31 32 41 42. Without a stable second pass, 12 could land before 11."},{id:"r9-fs-radix-negative",kind:"mcq",region:"R9",tags:["sorting","radix-sort","bugs"],prompt:"A radix sort on `int` keys takes the digits with shifts and masks from the raw 32-bit pattern. The non-negative numbers come out right, but every negative number lands after them. What is the smallest correct fix?",choices:["Run the passes from the most significant digit to the least significant one","Flip the sign bit of the key before taking digits, so that the negative numbers get the smaller patterns","Use a smaller digit size, so that the sign fits in a pass of its own","Sort by absolute value, which puts each negative number next to its positive twin"],answer:1,explanation:"In two's complement the negative numbers have the top bit set, so read as unsigned patterns they are the largest. Within the negatives the order is already right. Flipping the top bit swaps the two halves and changes nothing else. The digit size and the direction of the passes do not change what the top bit means."},{id:"r9-cmp-signal",kind:"mcq",region:"R9",tags:["sorting","intervals","recognition"],prompt:"You get up to 200,000 bookings (start, end) in no particular order and must say whether any two overlap. What is the best first move?",choices:["Compare every booking with every other one","Put all bookings in a hash map keyed by start time","Sort by start time, then compare each booking with the one before it","Sort by length, so that the short bookings are checked first"],answer:2,explanation:"After sorting by start, if any two bookings overlap, then some two neighbours do. One O(n) sweep after an O(n log n) sort is enough. Comparing all pairs means about 2 * 10^10 checks. A hash map finds equal start times, not overlaps, and an order by length says nothing about who is on the road at the same time."},{id:"r9-cmp-valid",kind:"multi",region:"R9",tags:["sorting","comparators","strict-weak-ordering"],prompt:"Which of these may be returned by a comparator `(a, b)` for `std::sort` on pairs of ints? Select all that are legal.",choices:["`a.first < b.first`","`a.first <= b.first`","`a.second > b.second`","`a.first < b.first || a.second < b.second`","`a.first != b.first ? a.first < b.first : a.second > b.second`"],answers:[0,2,4],explanation:"Comparing one field is legal: pairs with the same field are ties. The conditional one is a proper two-level order with the second level reversed. With `<=`, an element comes before itself. The version with `||` puts (0, 1) before (1, 0) and also (1, 0) before (0, 1)."},{id:"r9-cmp-crash",kind:"mcq",region:"R9",tags:["sorting","comparators","bugs"],prompt:"A solution sorts scores with `[](int a, int b) { return a >= b; }`. It passes the samples, then crashes on a hidden test with 100,000 equal scores. Why?",choices:["Sorting equal values takes O(n^2) time, so the judge stops the program","The lambda should take its parameters by reference","Descending order needs `rbegin()` and `rend()`","The comparator says that equal elements come before each other, so a scan inside `sort` can run past the end of the array"],answer:3,explanation:"`sort` relies on `comp(x, x)` being false. Its inner loops use that instead of a bounds check, so a comparator that is true for equal values can send them outside the array. That is undefined behaviour, and small tests often hide it. Write `a > b`."},{id:"r9-cmp-member-error",kind:"compilerError",region:"R9",tags:["sorting","comparators","compiler-errors"],prompt:"This class does not compile. What is the cause?",code:`#include <algorithm>
#include <iostream>
#include <vector>

class Solution {
public:
    bool larger(int a, int b) { return a > b; }

    int second(std::vector<int> v) {
        std::sort(v.begin(), v.end(), larger);
        return v[1];
    }
};

int main() {
    std::cout << Solution().second({4, 9, 7}) << '\\n';
}
`,choices:["`larger` is a non-static member function, so it needs an object to be called on. Make it `static` or use a lambda","`larger` must be written after `second`","A comparator has to return `int`, not `bool`","`std::sort` cannot sort a vector that was passed by value"],answer:0,explanation:"A non-static member function has a hidden `this` parameter, so it cannot be used as a plain function of two ints. A `static` member function or a function outside the class has no `this`. A lambda such as `[](int a, int b) { return a > b; }` is the usual choice."},{id:"r9-cmp-tie-cloze",kind:"cloze",region:"R9",tags:["sorting","comparators","cloze"],prompt:"Highest score first; equal scores by name, A to Z. Fill the blanks so that it prints `Bo Ada Cy`.",template:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Player { std::string name; int score; };

int main() {
    std::vector<Player> v{{"Cy", 4}, {"Bo", 9}, {"Ada", 4}};
    std::sort(v.begin(), v.end(), [](const Player& a, const Player& b) {
        if (a.score ___ b.score) return ___;
        return ___;
    });
    for (const auto& p : v) std::cout << p.name << ' ';
    std::cout << '\\n';
}
`,blanks:[["!="],["a.score > b.score","b.score < a.score"],["a.name < b.name","b.name > a.name"]],explanation:"Decide on the first level where the two players differ. If the scores differ, the higher one goes first. Only when they are equal does the name decide. For two identical players the last line returns `false`, as it must."},{id:"r9-cmp-index-trace",kind:"trace",region:"R9",tags:["sorting","comparators","trace"],prompt:"This program sorts positions, not values. Type what it prints.",code:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> v{30, 10, 40, 20};
    std::vector<int> order{0, 1, 2, 3};
    std::sort(order.begin(), order.end(), [&v](int i, int j) { return v[i] < v[j]; });
    for (int i : order) std::cout << i << ' ';
    std::cout << '\\n';
}
`,explanation:"The elements being sorted are the positions, and the comparator looks up their values. The smallest value, 10, is at position 1, then 20 at 3, 30 at 0 and 40 at 2. The vector `v` never changes, so the original positions are not lost."},{id:"r9-cmp-set-predict",kind:"predict",region:"R9",tags:["comparators","set","strict-weak-ordering"],prompt:"A set of words with a comparator that looks only at the length. What does the program print?",code:`#include <iostream>
#include <set>
#include <string>

struct Shorter {
    bool operator()(const std::string& a, const std::string& b) const { return a.size() < b.size(); }
};

int main() {
    std::set<std::string, Shorter> words;
    for (const char* w : {"tent", "ox", "goat", "camel", "by"}) words.insert(w);
    for (const auto& w : words) std::cout << w << ' ';
    std::cout << words.size() << '\\n';
}
`,explanation:"A set treats two keys as the same when neither comes before the other. Words of equal length tie, so `goat` counts as a duplicate of `tent`, and `by` as a duplicate of `ox`. The first one inserted stays. Compare the words themselves as a second level to keep them all."},{id:"r9-cmp-heap-predict",kind:"predict",region:"R9",tags:["comparators","priority-queue"],prompt:"The same comparator is used for a sort and for a priority queue. What does the program print?",code:`#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::vector<int> v{5, 8, 2};
    std::priority_queue<int, std::vector<int>, std::greater<int>> pq(v.begin(), v.end());
    std::sort(v.begin(), v.end(), std::greater<int>());
    std::cout << v.front() << ' ' << pq.top() << '\\n';
}
`,explanation:"`greater` sorts from large to small, so the vector starts with 8. A priority queue has on top the element that would come last in that order, which is 2. That is why `greater` gives a min-heap."},{id:"r9-cmp-pairwise",kind:"mcq",region:"R9",tags:["sorting","comparators","greedy","exchange-argument"],prompt:'Plates must be ordered so that, read as one number, they are as large as possible. You sort with "a goes first if the text a + b is larger than b + a". Which argument shows that the sorted order is the best one?',choices:["The rule is a comparison, and every comparison gives the best order","If two neighbours are in the wrong order, swapping them makes the number larger and leaves the rest as it was","Larger numbers always go first, so the largest digit is in front","All orders give a number of the same length, so it does not matter which one is chosen"],answer:1,explanation:"This is an exchange argument: any order with a wrong pair of neighbours can be improved, so the best order has none. It also needs the rule to be a legal comparator, which holds because each plate has a hidden key, its value divided by 10^digits - 1. Larger plates do not always go first: 9 goes before 10."},{id:"r9-cmp-subtract",kind:"mcq",region:"R9",tags:["comparators","overflow","bugs"],prompt:"A comparator for arbitrary 32-bit ints is written as `return a - b < 0;`. What is the problem?",choices:["It sorts in descending order","It returns true when `a` equals `b`","The subtraction can overflow, for example with a = 2,000,000,000 and b = -2,000,000,000. Write `a < b`","Nothing: it means exactly the same as `a < b` for every int"],answer:2,explanation:"The true difference is 4,000,000,000, which does not fit in an `int`. Signed overflow is undefined behaviour, and in practice the result often wraps to a negative number, which gives the wrong order. A direct comparison cannot overflow. The habit comes from C's `qsort`, whose comparator returns a negative, zero or positive int."},{id:"r9-cmp-gap-parsons",kind:"parsons",region:"R9",tags:["sorting","parsons"],prompt:"Order the lines so the program finds the smallest difference between any two numbers. It prints `3`.",lines:["#include <bits/stdc++.h>","int main() {","    int a[] = {40, 7, 22, 90, 25}, best = 1000;","    std::sort(a, a + 5);","    for (int i = 1; i < 5; ++i)","        best = std::min(best, a[i] - a[i - 1]);","    std::cout << best;","}"],explanation:"In sorted order, the closest partner of any value is one of its neighbours, so four subtractions replace all ten pairs. The sort has to come before the loop. Afterwards `a[i] - a[i - 1]` is never negative, so no absolute value is needed."},{id:"r9-cmp-window",kind:"mcq",region:"R9",tags:["sorting","recognition","bugs"],prompt:"For which of these tasks would sorting the input first destroy information that you need?",choices:["Find the longest contiguous stretch of days with a total of at most k","Find whether any value appears twice","Find the k smallest values","Count the pairs of values with a sum below a limit"],answer:0,explanation:'"Contiguous" refers to the arrival order, and a sort mixes the days up. That task calls for a sliding window or prefix sums. Duplicates, smallest values and pair counts depend only on which values exist, not on where they stand, so sorting is safe there, though not always the fastest way.'}],ai=[{id:"s1-endl-vs-newline",kind:"mcq",region:"R0",tags:["io","endl"],prompt:"A solution prints 200,000 lines. Why do experienced C++ programmers write '\\n' instead of std::endl?",choices:["endl flushes the stream every time, which is slow for many lines","endl was removed in C++20","'\\n' flushes the buffer more safely","endl prints two line breaks"],answer:0,explanation:"std::endl writes '\\n' and then flushes the output buffer. Flushing 200,000 times costs real time; '\\n' only appends to the buffer. Flush explicitly only when you need the text to appear immediately."},{id:"s1-sync-stdio",kind:"mcq",region:"R0",tags:["io","sync_with_stdio"],prompt:"What does std::ios::sync_with_stdio(false) change?",choices:["cin and cout stop sharing buffers with C stdio, which makes them faster, so you must not mix them with scanf/printf","cout becomes safe to use from several threads","Output is no longer buffered at all","cin reads a whole line at a time instead of one token"],answer:0,explanation:"By default the C++ streams stay synchronised with C's stdin/stdout so mixing scanf and cin is safe, at a speed cost. Turning it off removes that cost, and mixing the two styles afterwards gives out-of-order results."},{id:"s1-wide-types",kind:"multi",region:"R0",tags:["types","ranges"],prompt:"Select every type guaranteed to hold at least 64 bits on any conforming platform (assume <cstdint> is included).",choices:["long long","std::int64_t","unsigned long long","int","unsigned int","short"],answers:[0,1,2],explanation:"The standard promises long long (and unsigned long long) at least 64 bits, and int64_t is exactly 64. int is only guaranteed 16 bits (32 in practice) and short 16, so never assume they are wide enough for sums that can reach 10^10."},{id:"s1-unsigned-wrap",kind:"predict",region:"R0",tags:["types","unsigned","overflow"],prompt:"What does this program print (32-bit unsigned int)?",code:`#include <iostream>
int main() {
    unsigned int u = 0;
    u -= 1;
    std::cout << u << "\\n";
}
`,explanation:"Unsigned arithmetic wraps modulo 2^32, so 0 - 1 becomes 4294967295. This is the same trap as v.size() - 1 on an empty vector. (Signed overflow, by contrast, is undefined behaviour, not wrapping.)"},{id:"s1-negative-mod",kind:"predict",region:"R0",tags:["arithmetic","modulo","negatives"],prompt:"What does this program print? Three lines.",code:`#include <iostream>
int main() {
    int a = -7, b = 2;
    std::cout << a / b << "\\n";
    std::cout << a % b << "\\n";
    std::cout << ((a % b) + b) % b << "\\n";
}
`,explanation:"C++ division truncates toward zero, so -7 / 2 is -3, and the remainder takes the sign of the dividend: -7 % 2 is -1. Adding the divisor and taking % again gives the non-negative remainder 1, the idiom for indexing a ring."},{id:"s1-int-division-double",kind:"predict",region:"R0",tags:["arithmetic","conversions"],prompt:"What does this program print? Two lines.",code:`#include <iostream>
int main() {
    double d = 7 / 2;
    double e = 7 / 2.0;
    std::cout << d << "\\n";
    std::cout << e << "\\n";
}
`,explanation:"7 / 2 is an integer division, so it yields 3 before it is stored in the double. Making one operand a double (2.0) makes the division floating-point: 3.5. Where you convert matters."},{id:"s1-auto-sizeof",kind:"predict",region:"R0",tags:["auto","types","sizeof"],prompt:"What does this program print? Four lines (a typical desktop or server target).",code:`#include <iostream>
int main() {
    auto a = 5;
    auto b = 5.0;
    auto c = 5LL;
    auto d = 'x';
    std::cout << sizeof(a) << "\\n" << sizeof(b) << "\\n" << sizeof(c) << "\\n" << sizeof(d) << "\\n";
}
`,explanation:"auto takes the type of its initialiser: 5 is int (4 bytes), 5.0 is double (8), 5LL is long long (8) and 'x' is char (1). Pick the literal suffix on purpose, because auto will faithfully give you an int when you wanted 64 bits."},{id:"s1-halving-steps",kind:"trace",region:"R0",tags:["loops","integer-division","trace"],prompt:"Trace the loop. What is printed?",code:`#include <iostream>
int main() {
    int x = 100;
    int steps = 0;
    while (x > 1) {
        x /= 3;
        ++steps;
    }
    std::cout << steps << "\\n";
}
`,explanation:"Integer division floors positive values: x goes 100, 33, 11, 3, 1, so the loop body runs 4 times. Counting how many times you can divide before reaching 1 is the shape of every logarithmic loop."},{id:"s1-literal-1e9",kind:"trace",region:"R0",tags:["literals","types","trace"],prompt:"Trace the program. What is printed?",code:`#include <iostream>
int main() {
    long long a = 1e9;
    long long b = a * 5;
    std::cout << b << "\\n";
}
`,explanation:"1e9 is a double literal, but 1,000,000,000 is exactly representable, so converting it to long long is safe. The multiplication a * 5 then happens in 64 bits: 5,000,000,000, which would have overflowed a 32-bit int."},{id:"s1-narrowing-error",kind:"compilerError",region:"R0",tags:["conversions","narrowing","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`int main() {
    int x{3.5};
    return x;
}
`,choices:["Brace initialisation forbids a narrowing conversion from double to int","3.5 is not a valid number","x must be declared double before it is used","main cannot return a variable"],answer:0,explanation:"Initialising with braces refuses conversions that can lose information. int x = 3.5; would compile silently and truncate, which is why braces are a useful guard. Use static_cast<int>(3.5) when you really mean it."},{id:"s1-missing-include",kind:"compilerError",region:"R0",tags:["includes","stl","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`#include <iostream>
using namespace std;
int main() {
    vector<int> v = {1, 2, 3};
    cout << v.size() << "\\n";
}
`,choices:["vector is declared in <vector>, which was never included","using namespace std must come after main","v.size() returns void","the braces make the vector const"],answer:0,explanation:"using namespace std only makes names visible; it does not declare them. Include the header that defines the container. In an interview, name your headers explicitly rather than hoping another one pulls them in."},{id:"s1-auto-noinit-error",kind:"compilerError",region:"R0",tags:["auto","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`int main() {
    auto total;
    total = 10;
    return total;
}
`,choices:["auto needs an initialiser to deduce the type from","total is a reserved word","auto can only be used for floating-point values","10 is too large for an auto variable"],answer:0,explanation:"auto asks the compiler to read the type off the initialiser, so there must be one. Write auto total = 0LL; (and choose the suffix deliberately) or spell out the type."},{id:"s1-big-sum-order",kind:"parsons",region:"R0",tags:["types","long-long","parsons"],prompt:"Put the lines in order so the program prints the sum of the two large values without overflow.",lines:["#include <iostream>","int main() {","    long long a = 3000000000LL;","    long long b = 4000000000LL;",'    std::cout << a + b << "\\n";',"}"],explanation:"Headers, then main; declare both 64-bit values before the statement that uses them. Both need the LL suffix because 3,000,000,000 does not fit in an int."},{id:"s1-fast-io-cloze",kind:"cloze",region:"R0",tags:["io","cloze"],prompt:"Fill the blanks with the standard fast-I/O preamble: stop syncing with C stdio and untie cin from cout.",template:`#include <iostream>
int main() {
    std::ios::sync_with_stdio(___);
    std::cin.tie(___);
    std::cout << "ready" << '\\n';
}
`,blanks:[["false","0"],["nullptr","0","NULL"]],explanation:"sync_with_stdio(false) detaches the C++ streams from C stdio. cin.tie(nullptr) stops cin from flushing cout before every read, so a read-heavy loop is not slowed by constant flushes."},{id:"s1-widen-cloze",kind:"cloze",region:"R0",tags:["types","overflow","cloze"],prompt:"Fill the blanks so the product of two 100000s is computed in 64 bits.",template:`#include <iostream>
int main() {
    int n = 100000;
    ___ area = (___)n * n;
    std::cout << area << "\\n";
}
`,blanks:[["long long","auto"],["long long"]],explanation:"int * int is computed in int and overflows before any assignment can rescue it. Widening one operand first (the cast) makes the whole multiplication 64-bit; storing into a long long alone would be too late."}],aj=[{id:"s2-switch-fallthrough",kind:"predict",region:"R0",tags:["switch","fallthrough"],prompt:"What does this program print? Two lines.",code:`#include <iostream>
int main() {
    int x = 2;
    switch (x) {
        case 1: std::cout << "one\\n";
        case 2: std::cout << "two\\n";
        case 3: std::cout << "three\\n"; break;
        default: std::cout << "other\\n";
    }
}
`,explanation:"A switch jumps to the matching label and then keeps running until a break or the closing brace. Without `break` after case 2, control falls through into case 3, so you see two and three. Fallthrough is rarely intended; end every case with break or return."},{id:"s2-dangling-else",kind:"predict",region:"R0",tags:["if-else","braces"],prompt:"What does this program print? Two lines.",code:`#include <iostream>
int main() {
    int a = 1, b = 0;
    if (a)
        if (b) std::cout << "A\\n";
        else std::cout << "B\\n";
    std::cout << "C\\n";
}
`,explanation:"An `else` belongs to the nearest unmatched `if`, whatever the indentation suggests. Here it pairs with `if (b)`, so with a = 1 and b = 0 the program prints B, then C. Braces around every branch make the pairing visible and immune to this mistake."},{id:"s2-continue-trace",kind:"trace",region:"R0",tags:["loops","break","continue","trace"],prompt:"Trace the loop. What is printed?",code:`#include <iostream>
int main() {
    int sum = 0;
    for (int i = 1; i <= 10; ++i) {
        if (i % 3 == 0) continue;
        sum += i;
        if (sum > 20) break;
    }
    std::cout << sum << "\\n";
}
`,explanation:"`continue` skips the rest of this iteration (3, 6 and 9 are never added); `break` leaves the loop at once. The running sum is 1, 3, 7, 12, 19 and then 27 at i = 8, which exceeds 20, so the loop stops and prints 27."},{id:"s2-break-nested",kind:"mcq",region:"R0",tags:["loops","break","nested"],prompt:"A `break` statement runs inside the inner of two nested for loops. What does it leave?",choices:["Only the innermost loop; the outer loop continues with its next iteration","Both loops at once","The whole function","Nothing; break only works inside a switch"],answer:0,explanation:"`break` exits the nearest enclosing loop or switch only. To leave several loops at once, move them into a function and `return`, or set a flag the outer loop checks. Returning from a helper is usually the cleanest."},{id:"s2-switch-types",kind:"multi",region:"R0",tags:["switch","types"],prompt:"Select every type that can be the controlling expression of a switch statement.",choices:["int","char","an enum","long long","std::string","double"],answers:[0,1,2,3],explanation:"A switch needs an integral or enumeration type, because each case label is a compile-time integer constant. `char`, `int`, `long long` and enums all qualify. `std::string` and `double` do not: use an if/else chain, or a map, for those."},{id:"s2-switch-init-error",kind:"compilerError",region:"R0",tags:["switch","compiler-errors","scope"],prompt:"The compiler rejects this. What is the cause?",code:`int main() {
    int x = 1;
    switch (x) {
        case 1:
            int y = 5;
            return y;
        case 2:
            return 0;
    }
}
`,choices:["The jump to `case 2` would skip over the initialisation of y, which is still in scope","A switch cannot contain a return statement","y must be declared before the switch keyword","case labels must be written in descending order"],answer:0,explanation:"All cases share one scope, so jumping to `case 2` would enter the scope of `y` without running its initialiser. Wrap the case body in braces (`case 1: { int y = 5; ... }`) to give the variable its own scope."},{id:"s2-by-value-tle",kind:"mcq",region:"R0",tags:["functions","const-reference","performance"],prompt:"`int count(vector<int> v, int x)` is called 100,000 times on a vector of 100,000 elements, and the solution times out. What is the cheapest correct fix?",choices:["Take the vector as `const vector<int>& v`, so no copy is made on each call","Take it as `vector<int> v` but call `v.shrink_to_fit()` first","Return the result as `long long` instead of `int`","Mark the function `static`"],answer:0,explanation:"Passing a vector by value copies all its elements on every call: 100,000 calls times 100,000 elements is 10^10 element copies. A `const&` parameter binds to the caller's vector with no copy and forbids accidental modification. Default to `const T&` for anything bigger than a few machine words that the function only reads."},{id:"s2-ref-vs-value",kind:"predict",region:"R0",tags:["functions","references"],prompt:"What does this program print? Two lines.",code:`#include <iostream>
void bumpCopy(int x) { ++x; }
void bumpRef(int& x) { ++x; }
int main() {
    int a = 5;
    bumpCopy(a);
    std::cout << a << "\\n";
    bumpRef(a);
    std::cout << a << "\\n";
}
`,explanation:"`bumpCopy` receives its own copy of `a`, so the increment is lost when the function returns. `bumpRef` receives a reference to the caller's variable, so the change is visible. Use `T&` for out-parameters and `const T&` for large read-only inputs."},{id:"s2-const-ref-error",kind:"compilerError",region:"R0",tags:["const","references","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`#include <vector>
void addOne(const std::vector<int>& v) {
    v.push_back(1);
}
int main() {
    std::vector<int> v;
    addOne(v);
}
`,choices:["push_back modifies the vector, but v is a reference to const and cannot be modified","push_back does not exist on vectors","References cannot refer to vectors","addOne must return a value"],answer:0,explanation:"`const` on the parameter is a promise not to modify the argument, and the compiler enforces it: only const member functions may be called on `v`. If the function must change the caller's vector, take `vector<int>&`; if it only reads, keep `const&`."},{id:"s2-overload-pick",kind:"predict",region:"R0",tags:["overloading","conversions"],prompt:"What does this program print? Four lines.",code:`#include <iostream>
void show(int) { std::cout << "int\\n"; }
void show(long long) { std::cout << "long long\\n"; }
void show(double) { std::cout << "double\\n"; }
int main() {
    show(3);
    show(3LL);
    show('a');
    show(2.5f);
}
`,explanation:"The compiler prefers an exact match, then a promotion, then a conversion. `3` is an int and `3LL` a long long. A `char` promotes to `int`, and a `float` promotes to `double`, so those pick the promotion over a conversion to the other types. When two overloads are equally good the call is ambiguous and does not compile."},{id:"s2-default-arg-cloze",kind:"cloze",region:"R0",tags:["functions","default-arguments","cloze"],prompt:"Give `factor` a default so that `scale(7)` returns 70 while `scale(7, 3)` still returns 21.",template:`#include <iostream>
int scale(int x, int factor = ___) {
    return x * factor;
}
int main() {
    std::cout << scale(7) << " " << scale(7, 3) << "\\n";
}
`,blanks:[["10"]],explanation:"A default argument is filled in by the caller's compiler when the argument is omitted, so `scale(7)` becomes `scale(7, 10)`. Defaults go on the rightmost parameters, and they are written once, in the declaration the caller sees."},{id:"s2-recursion-trace",kind:"trace",region:"R0",tags:["recursion","call-stack","trace"],prompt:"Trace the recursion. What is printed?",code:`#include <iostream>
int f(int n) {
    if (n <= 1) return 1;
    return f(n - 1) + f(n - 2);
}
int main() {
    std::cout << f(6) << "\\n";
}
`,explanation:"Each call splits into two smaller calls until it hits the base case n <= 1, which returns 1. That gives f(2)=2, f(3)=3, f(4)=5, f(5)=8 and f(6)=13. The call tree has about 2^n nodes, which is why naive Fibonacci recursion is exponential and needs memoisation later in the game."},{id:"s2-missing-base-case",kind:"mcq",region:"R0",tags:["recursion","call-stack","stack-overflow"],prompt:"A recursive function has no reachable base case. What happens when it runs?",choices:["Each call adds a stack frame until the stack is exhausted and the program crashes (stack overflow)","The compiler detects it and refuses to build the program","The function returns 0 after a fixed number of calls","It loops forever using constant memory"],answer:0,explanation:"Every active call keeps a frame (parameters, locals, return address) on the call stack, typically one to a few megabytes in total. Without a base case the frames pile up until the stack runs out and the process dies. Even correct recursion that goes 10^6 levels deep can overflow, so estimate the depth before choosing it."},{id:"s2-static-local",kind:"predict",region:"R0",tags:["static","functions"],prompt:"What does this program print? Three lines.",code:`#include <iostream>
int next() {
    static int calls = 0;
    ++calls;
    return calls;
}
int main() {
    std::cout << next() << "\\n";
    std::cout << next() << "\\n";
    std::cout << next() << "\\n";
}
`,explanation:"A `static` local is initialised once, the first time control reaches it, and keeps its value between calls. A plain local would be re-created as 0 each time and print 1 three times. Use static locals for one-time tables; be wary of mutable ones, because hidden state makes functions harder to test."},{id:"s2-digit-sum-parsons",kind:"parsons",region:"R0",tags:["recursion","parsons"],prompt:"Put the lines in order so the program prints the digit sum of 1234 using recursion.",lines:["#include <iostream>","int digitSum(int n) {","    if (n == 0) return 0;","    return n % 10 + digitSum(n / 10);","}","int main() {",'    std::cout << digitSum(1234) << "\\n";',"}"],explanation:"The base case comes first, so the recursion stops at 0; then the recursive step peels off the last digit (n % 10) and recurses on the rest (n / 10). The function must be defined before `main` uses it. The output is 10."}],ak=[{id:"s3-ctor-forms",kind:"predict",region:"R0",tags:["vector","constructors"],prompt:"What does this program print? Four numbers on one line.",code:`#include <iostream>
#include <vector>
int main() {
    std::vector<int> a(5);
    std::vector<int> b{5};
    std::vector<int> c(2, 9);
    std::cout << a.size() << ' ' << b.size() << ' ' << b[0] << ' ' << c[1] << "\\n";
}
`,explanation:'Parentheses call the count constructor: `a(5)` is five zeros and `c(2, 9)` is two nines. Braces are a literal element list, so `b{5}` is a single element whose value is 5. Reach for parentheses for "n copies" and braces only for explicit values.'},{id:"s3-reserve-resize",kind:"predict",region:"R0",tags:["vector","reserve","resize"],prompt:"What does this program print? Two lines.",code:`#include <iostream>
#include <vector>
int main() {
    std::vector<int> v;
    v.reserve(50);
    std::cout << v.size() << "\\n";
    v.resize(3);
    v.push_back(4);
    std::cout << v.size() << ' ' << v[0] << ' ' << v[3] << "\\n";
}
`,explanation:"`reserve` only prepares capacity; the size is still 0, and writing `v[0]` at that point would be undefined behaviour. `resize(3)` creates three value-initialised elements (zeros), and `push_back(4)` then appends a fourth, so the size is 4 with v[0] = 0 and v[3] = 4."},{id:"s3-oob-index",kind:"multi",region:"R0",tags:["vector","at","undefined-behaviour"],prompt:"Select every true statement about indexing a `vector<int> v` with an index `i >= v.size()`.",choices:["`v[i]` is undefined behaviour: no check is made","`v.at(i)` throws `std::out_of_range`","`v[i]` grows the vector so that index i exists","`v[i]` always throws an exception when i is out of range"],answers:[0,1],explanation:"`operator[]` trusts you: out of range it reads or writes memory that is not yours, which may crash, may silently corrupt data, or may appear to work. `at` checks the bound and throws. Unlike `map::operator[]`, a vector never grows on indexing; use `push_back` or `resize`."},{id:"s3-size-unsigned",kind:"mcq",region:"R0",tags:["vector","size","unsigned","off-by-one"],prompt:"`v` is an empty `vector<int>`. What does `for (size_t i = 0; i < v.size() - 1; ++i) use(v[i]);` do?",choices:["`v.size() - 1` wraps around to a huge unsigned number, so the loop runs far past the end of the vector","It does nothing, because 0 - 1 is -1 and 0 < -1 is false","It does not compile, because size() cannot be subtracted from","It throws `std::out_of_range` on the first iteration"],answer:0,explanation:"`size()` is unsigned, so on an empty vector `size() - 1` is 2^64 - 1, and the loop condition stays true until it crashes. Rewrite the condition as `i + 1 < v.size()`, which never subtracts, or guard against empty input first."},{id:"s3-2d-init",kind:"mcq",region:"R0",tags:["vector","2d","grid"],prompt:"Which line creates an `n` by `m` grid of zeros that you can index as `g[r][c]` straight away?",choices:["`vector<vector<int>> g(n, vector<int>(m, 0));`","`vector<vector<int>> g(n);`","`vector<int> g(n * m);`","`vector<vector<int>> g; g.reserve(n);`"],answer:0,explanation:"The second constructor argument is the row that is copied n times, so every row exists and has m zeros. `g(n)` makes n empty rows, so `g[r][c]` is out of range. A flat `vector<int>` is indexed `g[r * m + c]`, not `g[r][c]`. `reserve` leaves the size at 0."},{id:"s3-erase-cost",kind:"mcq",region:"R0",tags:["vector","erase","complexity"],prompt:"A loop removes every zero from a vector of n integers by calling `v.erase(v.begin() + i)` on each zero it finds. What is the worst-case total cost?",choices:["O(n^2), because each erase shifts every later element left","O(n), because erase is constant time","O(n log n), because erase rebalances the vector","O(1), because only the zeros are touched"],answer:0,explanation:"Erasing from the middle of a vector moves all the elements after it, which is O(n) per call, so removing up to n/2 zeros costs O(n^2). The erase-remove idiom, `v.erase(remove(v.begin(), v.end(), 0), v.end())`, compacts the survivors in one pass and erases the tail once: O(n)."},{id:"s3-auto-ref",kind:"predict",region:"R0",tags:["range-for","auto","references"],prompt:"What does this program print?",code:`#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{1, 2, 3};
    for (auto x : v) x += 5;
    for (auto& y : v) y *= 2;
    for (const auto& z : v) std::cout << z << ' ';
    std::cout << "\\n";
}
`,explanation:"The first loop's `auto x` is a copy, so adding 5 changes nothing in the vector. The second loop's `auto& y` is a reference to each element, so doubling it changes the vector to 2 4 6. The third only reads, so `const auto&` avoids a copy."},{id:"s3-const-auto-error",kind:"compilerError",region:"R0",tags:["range-for","const","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`#include <vector>
int main() {
    std::vector<int> v{1, 2, 3};
    for (const auto& x : v) {
        x += 1;
    }
}
`,choices:["`x` is a reference to const, so the loop body may not modify it; use `auto&` to edit elements","A range-for cannot iterate a vector of ints","`+=` is not defined for int","`x` must be declared before the loop"],answer:0,explanation:"`const auto&` promises read-only access and the compiler enforces it. If the loop should change the elements, write `auto&`; if it only reads, keep `const auto&`, which is also the cheapest form for large element types."},{id:"s3-substr-args",kind:"predict",region:"R0",tags:["string","substr"],prompt:"What does this program print? Four parts separated by `|`.",code:`#include <iostream>
#include <string>
int main() {
    std::string s = "interview";
    std::cout << s.substr(2, 3) << '|' << s.substr(5) << '|' << s.substr(0, 0) << '|' << s.substr(6, 100) << "\\n";
}
`,explanation:'The second argument of `substr` is a length, not an end index: `substr(2, 3)` takes three characters from index 2 ("ter"). Leaving it out takes everything from the start position ("view"). A length of 0 gives an empty string, and a length that is too large is clipped to the end ("iew"). Only a start position past the end throws.'},{id:"s3-find-npos",kind:"predict",region:"R0",tags:["string","find","npos"],prompt:"What does this program print? Three values on one line.",code:`#include <iostream>
#include <string>
int main() {
    std::string s = "mississippi";
    std::cout << s.find("ss") << ' ' << s.find('s', 4) << ' ' << (s.find('z') == std::string::npos) << "\\n";
}
`,explanation:"`find(\"ss\")` returns the first index where the pattern starts (2). `find('s', 4)` starts looking at index 4, so it skips the first two s characters and finds the one at index 5. A missing character returns `npos`, and the comparison prints 1. Never test the result against -1 through an `int`; compare with `npos`."},{id:"s3-char-arith",kind:"trace",region:"R0",tags:["string","char","arithmetic"],prompt:"Trace the character arithmetic. What is printed?",code:`#include <iostream>
int main() {
    char c = 'a';
    c += 3;
    std::cout << c << ' ' << ('z' - c) << ' ' << char(c + 1) << ' ' << c + 1 << "\\n";
}
`,explanation:"`c += 3` moves 'a' to 'd'. `'z' - c` is integer arithmetic on the character codes, 122 - 100 = 22. `char(c + 1)` casts back to a character ('e'), while the bare `c + 1` is promoted to an `int` and prints its code, 101. Cast back to `char` whenever you want a letter."},{id:"s3-to-string-stoi",kind:"predict",region:"R0",tags:["string","to_string","stoi"],prompt:"What does this program print?",code:`#include <iostream>
#include <string>
int main() {
    std::string s = std::to_string(7) + std::to_string(8);
    int n = std::stoi(s) + 1;
    std::cout << s.size() << ' ' << n << "\\n";
}
`,explanation:'`to_string` produces text, so the `+` concatenates "7" and "8" into "78" (length 2) instead of adding. `stoi` parses it back to the integer 78, and adding 1 gives 79. Use `stoll` when the value can exceed 32 bits, and remember both throw on text that is not a number.'},{id:"s3-substr-tle",kind:"mcq",region:"R0",tags:["string","substr","performance"],prompt:"A loop over a 200,000-character string calls `s.substr(i)` once per position `i` just to compare the suffix, and times out. What is the cause?",choices:["Each `substr(i)` copies the rest of the string, so the loop copies O(n^2) characters in total","`substr` runs a regular expression engine internally","A string can only be indexed once per loop","`substr` modifies the original string and forces a reallocation"],answer:0,explanation:"`substr` returns a brand-new string, so every call allocates and copies up to n characters: about n^2 / 2 copies for the loop. Compare in place with `s.compare(i, len, pat)`, walk indices manually, or use `find` with a start position, which does not copy anything."},{id:"s3-letter-count-cloze",kind:"cloze",region:"R0",tags:["string","counting","cloze"],prompt:"Fill the blank so the loop counts each lowercase letter into its slot.",template:`#include <iostream>
#include <string>
#include <vector>
int main() {
    std::string s = "banana";
    std::vector<int> cnt(26, 0);
    for (char c : s) ++cnt[___];
    std::cout << cnt['a' - 'a'] << cnt['n' - 'a'] << "\\n";
}
`,blanks:[["c - 'a'","c-'a'"]],explanation:"Subtracting 'a' turns the letter's code into a slot number: 'a' maps to 0, 'b' to 1 and 'z' to 25. This needs lowercase-only input; with other characters the index would leave 0..25, so ask about the alphabet first. In \"banana\" the letter a appears three times and n twice, so it prints 32."},{id:"s3-split-parsons",kind:"parsons",region:"R0",tags:["string","split","stringstream","parsons"],prompt:"Put the lines in order so the program prints the length of each comma-separated colour name.",lines:["#include <iostream>","#include <sstream>","#include <string>","int main() {",'    std::stringstream ss("red,green,blue");',"    std::string part;","    while (std::getline(ss, part, ',')) {",'        std::cout << part.size() << " ";',"    }",'    std::cout << "\\n";',"}"],explanation:"The stream and the string it reads into are declared first. `getline(ss, part, ',')` reads up to each comma and returns false at the end of the stream, which ends the loop; the body prints the length of each field. The program prints 3 5 4."}],al=[{id:"s4-struct-class-access",kind:"mcq",region:"R0",tags:["struct","class","access"],prompt:"What is the only language-level difference between 'struct' and 'class' in C++?",choices:["The default access: struct members are public, class members are private (and the default inheritance follows the same rule)","A struct cannot have member functions or constructors","A class is stored on the heap and a struct on the stack","A struct cannot be passed by reference"],answer:0,explanation:"Both can have fields, constructors, methods and inheritance, and both can live on the stack or the heap. Only the default access differs: `struct` starts public, `class` starts private. By convention, `struct` marks plain data and `class` marks a type with invariants."},{id:"s4-init-order",kind:"predict",region:"R0",tags:["constructor","initialiser-list","order"],prompt:"What does this program print?",code:`#include <iostream>
struct Loud {
    explicit Loud(int x) { std::cout << x; }
};
struct Pair {
    Loud first;
    Loud second;
    Pair() : second(2), first(1) {}
};
int main() {
    Pair p;
    std::cout << "\\n";
}
`,explanation:"Members are constructed in the order they are declared in the struct (`first`, then `second`), not in the order written in the initialiser list, so it prints 12 even though the list says `second(2)` first. Compilers warn about the mismatch (-Wreorder); keep the list in declaration order so nobody has to remember the rule, and never make one member's initialiser depend on a later member."},{id:"s4-this-shadow",kind:"predict",region:"R0",tags:["constructor","this","shadowing"],prompt:"What does this program print?",code:`#include <iostream>
struct Meter {
    int n;
    explicit Meter(int n) : n(n) { n += 5; }
};
int main() {
    Meter m(1);
    std::cout << m.n << "\\n";
}
`,explanation:"In `n(n)` the outer `n` is the member and the inner `n` is the parameter, so the member becomes 1. In the body, the bare `n` is the parameter, so `n += 5` changes a local copy and the member stays 1. To change the member there you would write `this->n += 5;`."},{id:"s4-no-default-ctor",kind:"compilerError",region:"R0",tags:["constructor","default-constructor","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`struct P {
    int x;
    P(int x) : x(x) {}
};
int main() {
    P p;
}
`,choices:["Once a struct declares any constructor, the compiler no longer generates a default one, and `P p;` needs a no-argument constructor","A struct cannot have a constructor with a parameter named like a member","`P p;` must be written `P p = P;`","Constructors must be declared after `main`"],answer:0,explanation:"A user-declared constructor suppresses the implicit default constructor. Either construct with an argument (`P p(3);`), add `P() : x(0) {}`, or give the parameter a default (`P(int x = 0)`). The same rule explains why a `ListNode` with a constructor needs `ListNode(0)`, not `ListNode n;`."},{id:"s4-operator-less",kind:"cloze",region:"R0",tags:["operator<","sort","struct","cloze"],prompt:"Fill the blank so 'sort' puts the lightest item first.",template:`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
struct Item {
    int w;
    std::string name;
    bool operator<(const Item& o) const { return ___; }
};
int main() {
    std::vector<Item> v{{3, "c"}, {1, "a"}, {2, "b"}};
    std::sort(v.begin(), v.end());
    for (const auto& it : v) std::cout << it.name;
    std::cout << "\\n";
}
`,blanks:[["w < o.w","this->w < o.w","w<o.w"]],explanation:'`operator<` answers "must `*this` come before `o`?". Comparing the weights with `<` gives ascending order, so the program prints abc. Use `<`, never `<=`: the ordering must be strict, or `sort` can misbehave on equal elements. The `const` after the parameter list lets it be called on const objects.'},{id:"s4-nullptr",kind:"mcq",region:"R0",tags:["nullptr","pointers"],prompt:"Why do modern C++ solutions write 'nullptr' instead of '0' or 'NULL' for an empty pointer?",choices:["`nullptr` has its own pointer type, so it can never be mistaken for the integer 0 in overloads or templates","`nullptr` is faster at run time than `0`","`0` cannot be assigned to a pointer in C++","`nullptr` frees the memory the pointer was holding"],answer:0,explanation:"`0` and `NULL` are integers that happen to convert to pointers, so a call like `f(NULL)` can pick the `int` overload. `nullptr` has type `std::nullptr_t`, which converts only to pointer types. It costs nothing at run time and it does not free anything."},{id:"s4-list-walk",kind:"trace",region:"R0",tags:["linked-list","pointer","traversal"],prompt:"What does this program print?",code:`#include <iostream>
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
    std::cout << acc << "\\n";
}
`,explanation:"The loop visits the nodes in link order 1, 2, 3 and stops when `p` becomes null at the end of the list. Each step shifts `acc` one decimal place and adds the node value, so it prints 123. Note that the loop never dereferences a null pointer, because the check happens before `p->val`."},{id:"s4-dummy-head",kind:"mcq",region:"R0",tags:["linked-list","dummy-head"],prompt:"You build a result list node by node. What does a dummy head node buy you?",choices:["The first real node is appended like any other, so there is no special case for an empty result; you return `dummy.next`","It makes the list doubly linked","It stops the nodes from needing `new`","It makes traversal O(1) instead of O(n)"],answer:0,explanation:'With a dummy, `tail` always points at a real node object, so `tail->next = ...` works even for the first element. It does not change complexity or ownership; it only removes the "is the list empty yet?" branch, which is the usual source of head bugs when you also delete the first node.'},{id:"s4-new-pointer",kind:"compilerError",region:"R0",tags:["new","pointers","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`struct ListNode {
    int val;
    ListNode* next;
    explicit ListNode(int x) : val(x), next(nullptr) {}
};
int main() {
    ListNode node = new ListNode(1);
}
`,choices:["`new` returns a `ListNode*`, which cannot initialise a `ListNode` object; declare `ListNode* node`","`new` cannot be used with a struct that has a constructor","A `ListNode` must be declared with `auto&`","`next` must be initialised to `0`, not `nullptr`"],answer:0,explanation:"`new T(args)` allocates on the heap and returns a pointer. Store it in a `T*`: `ListNode* node = new ListNode(1);`. To make a stack object you would write `ListNode node(1);` with no `new`. In interview code you normally leave heap nodes undeleted."},{id:"s4-append-parsons",kind:"parsons",region:"R0",tags:["linked-list","tail","parsons"],prompt:"Put the lines in order so the program builds the list 1, 2, 3 with a dummy head and prints it.",lines:["#include <iostream>","struct ListNode { int val; ListNode* next; ListNode(int x) : val(x), next(nullptr) {} };","int main() {","    ListNode dummy(0);","    ListNode* tail = &dummy;","    for (int x = 1; x <= 3; ++x) {","        tail->next = new ListNode(x);","        tail = tail->next;","    }",'    for (ListNode* p = dummy.next; p; p = p->next) std::cout << p->val << " ";','    std::cout << "\\n";',"}"],explanation:"The dummy and the tail pointer come first. Each loop pass hangs a new node off `tail->next` and then moves `tail` onto it, so appending is O(1). The final loop starts at `dummy.next`, the real head, and prints 1 2 3."},{id:"s4-tree-height",kind:"predict",region:"R0",tags:["tree","recursion","height"],prompt:"What does this program print?",code:`#include <algorithm>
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
    TreeNode a(1), b(2), c(3), d(4);
    a.left = &b;
    b.left = &c;
    b.right = &d;
    std::cout << height(&a) << ' ' << height(&b) << ' ' << height(nullptr) << "\\n";
}
`,explanation:"A null tree has height 0. Node `c` and `d` are leaves of height 1, so `b` has height 2 and the root `a`, whose only child is `b`, has height 3. The three calls therefore print 3 2 0."},{id:"s4-arrow-dot",kind:"compilerError",region:"R0",tags:["pointers","arrow","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};
int main() {
    TreeNode* p = new TreeNode(4);
    int v = p.val;
}
`,choices:["`p` is a pointer, so its member is reached with `p->val` (or `(*p).val`), not `p.val`","`val` is private and cannot be read from `main`","A `TreeNode*` cannot be initialised with `new`","`int v` must be declared before `p`"],answer:0,explanation:"`.` works on an object or a reference, `->` on a pointer. The compiler says that a member was requested on a pointer type. In recursive tree code this decides most of the typos: `root->left`, but `node.left` when `node` is an object."},{id:"s4-tree-null-base",kind:"mcq",region:"R0",tags:["tree","recursion","null","undefined-behaviour"],prompt:"A recursive 'height(TreeNode* root)' omits the line 'if (root == nullptr) return 0;'. What happens on any non-empty tree?",choices:["The recursion reaches a leaf and then evaluates `root->left` on a null pointer: undefined behaviour, in practice a crash","It returns 0 for every tree","It loops forever on a finite tree without crashing","The compiler inserts the check automatically"],answer:0,explanation:"A leaf's children are null. Without the base case, the call on that null child reads `->left` from address 0, which is undefined behaviour and normally a segmentation fault. The compiler does not add null checks for you. Write the null case first, and decide what it returns (0 for height, 0 for a sum, an empty result for a collection)."},{id:"s4-leaf-cloze",kind:"cloze",region:"R0",tags:["tree","leaf","cloze"],prompt:"Fill the blank so the function counts leaves (nodes with no children).",template:`#include <iostream>
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};
int leaves(const TreeNode* root) {
    if (root == nullptr) return 0;
    if (___) return 1;
    return leaves(root->left) + leaves(root->right);
}
int main() {
    TreeNode a(1), b(2), c(3), d(4);
    a.left = &b;
    a.right = &c;
    b.left = &d;
    std::cout << leaves(&a) << "\\n";
}
`,blanks:[["!root->left && !root->right","root->left == nullptr && root->right == nullptr","!root->left&&!root->right"]],explanation:"A leaf is a non-null node whose left and right children are both null. A null child is falsy, so `!root->left && !root->right` says exactly that. The tree has leaves c (3) and d (4), while b has a child and a is internal, so it prints 2."},{id:"s4-solution-private",kind:"compilerError",region:"R0",tags:["class","access","solution","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`class Solution {
    int twice(int x) { return 2 * x; }
};
int main() {
    Solution s;
    return s.twice(3);
}
`,choices:["Members of a `class` are private by default; add `public:` before the method","A method cannot be called on a local object","`twice` must be declared `static`","`class` types cannot be returned from `main`"],answer:0,explanation:"Everything in a `class` is private until a `public:` label. The judge calls your method from outside the class, so it must be public: `class Solution { public: int twice(int x) {...} };`. A `struct` would have worked, but LeetCode's template uses `class Solution { public: ... };`, so keep the label."}],am=[{id:"r0-vector-header",kind:"mcq",region:"R0",tags:["stl","includes"],prompt:"Which header gives you std::vector?",choices:["<array>","<vector>","<list>","<cstddef>"],answer:1,explanation:"std::vector lives in <vector>. <array> is the fixed-size std::array, <list> is the doubly linked list."},{id:"r0-contiguous",kind:"multi",region:"R0",tags:["stl","memory"],prompt:"Select every container that stores its elements in one contiguous block.",choices:["std::vector<int>","std::array<int, 4>","std::list<int>","std::deque<int>","std::string"],answers:[0,1,4],explanation:"vector, array and string are contiguous, so &v[0] + i reaches element i. list is nodes linked by pointers, and deque is a set of separate blocks, so neither guarantees contiguity."},{id:"r0-int-division",kind:"predict",region:"R0",tags:["arithmetic","integer-division"],prompt:"What does this program print? Two lines.",code:`#include <iostream>
int main() {
    int a = 17, b = 5;
    std::cout << a / b << "\\n";
    std::cout << a % b << "\\n";
}
`,explanation:"Integer division truncates toward zero: 17 / 5 is 3, and 17 % 5 is the remainder 2."},{id:"r0-loop-sum",kind:"trace",region:"R0",tags:["loops","trace"],prompt:"Trace the loop. What is printed?",code:`#include <iostream>
int main() {
    long long total = 0;
    for (int i = 1; i <= 10; i += 3) {
        total += i;
    }
    std::cout << total << "\\n";
}
`,explanation:"i takes 1, 4, 7, 10 and each is added: 1 + 4 + 7 + 10 = 22. The bound is inclusive, so 10 counts."},{id:"r0-scope-error",kind:"compilerError",region:"R0",tags:["scope","compiler-errors"],prompt:"The compiler rejects this. What is the cause?",code:`#include <iostream>
int main() {
    for (int i = 0; i < 3; ++i) {
    }
    std::cout << i << "\\n";
}
`,choices:["A missing semicolon","i only exists inside the for loop","iostream was not included","i must be declared long long"],answer:1,explanation:"A variable declared in the for-init lives only for that loop. Declare it before the loop if you need it afterwards."},{id:"r0-const-error",kind:"compilerError",region:"R0",tags:["const","compiler-errors"],prompt:"Why does this not compile?",code:`int main() {
    const int limit = 10;
    limit = 20;
    return limit;
}
`,choices:["limit is const, so it cannot be assigned to","main must return void","20 does not fit in an int","limit is declared too early"],answer:0,explanation:"A const object cannot be modified after initialisation. Drop const, or compute a new value instead of reassigning."},{id:"r0-sum-vector-order",kind:"parsons",region:"R0",tags:["vector","loops","parsons"],prompt:"Put the lines in order so the program prints the sum of the vector.",lines:["#include <iostream>","#include <vector>","int main() {","    std::vector<int> v = {4, 8, 15, 16};","    long long sum = 0;","    for (int x : v) sum += x;",'    std::cout << sum << "\\n";',"}"],explanation:"Headers first, then main: build the data, initialise the accumulator before the loop, loop, print. Declaring sum after the loop would not compile."},{id:"r0-count-up-cloze",kind:"cloze",region:"R0",tags:["loops","cloze"],prompt:"Fill the blanks so it prints 0 1 2 3 4 (one per line).",template:`#include <iostream>
int main() {
    int n = 5;
    for (int i = ___; i ___ n; ++i) {
        std::cout << i << "\\n";
    }
}
`,blanks:[["0"],["<"]],explanation:"Zero-based loops start at 0 and use i < n, so exactly n iterations run. i <= n would print 5 as well."}];a.s(["f",0,am],77421);let an=[...am,...ai,...aj,...ak,...al,...o,...v,...w,...z,...ab,...D,...ac,...H,...ad,...L,...ae,...P,...af,...U,...ag,...Y,...ah,...aa],ao=m.default;a.s(["F",0,ao,"_",0,an],7583)},82134,(a,b,c)=>{b.exports=JSON.parse('{"r0-vector-header":{},"r0-contiguous":{},"r0-int-division":{"output":"3\\n2\\n"},"r0-loop-sum":{"output":"22\\n"},"r0-scope-error":{"diagnostic":"line 5: \'i\' was not declared in this scope"},"r0-const-error":{"diagnostic":"line 3: assignment of read-only variable \'limit\'"},"r0-sum-vector-order":{"output":"43\\n"},"r0-count-up-cloze":{"output":"0\\n1\\n2\\n3\\n4\\n"},"s1-endl-vs-newline":{},"s1-sync-stdio":{},"s1-wide-types":{},"s1-unsigned-wrap":{"output":"4294967295\\n"},"s1-negative-mod":{"output":"-3\\n-1\\n1\\n"},"s1-int-division-double":{"output":"3\\n3.5\\n"},"s1-auto-sizeof":{"output":"4\\n8\\n8\\n1\\n"},"s1-halving-steps":{"output":"4\\n"},"s1-literal-1e9":{"output":"5000000000\\n"},"s1-narrowing-error":{"diagnostic":"line 2: narrowing conversion of \'3.5e+0\' from \'double\' to \'int\' [-Wnarrowing]"},"s1-missing-include":{"diagnostic":"line 4: \'vector\' was not declared in this scope"},"s1-auto-noinit-error":{"diagnostic":"line 2: declaration of \'auto total\' has no initializer"},"s1-big-sum-order":{"output":"7000000000\\n"},"s1-fast-io-cloze":{"output":"ready\\n"},"s1-widen-cloze":{"output":"10000000000\\n"},"s2-switch-fallthrough":{"output":"two\\nthree\\n"},"s2-dangling-else":{"output":"B\\nC\\n"},"s2-continue-trace":{"output":"27\\n"},"s2-break-nested":{},"s2-switch-types":{},"s2-switch-init-error":{"diagnostic":"line 7: jump to case label"},"s2-by-value-tle":{},"s2-ref-vs-value":{"output":"5\\n6\\n"},"s2-const-ref-error":{"diagnostic":"line 3: passing \'const std::vector<int>\' as \'this\' argument discards qualifiers [-fpermissive]"},"s2-overload-pick":{"output":"int\\nlong long\\nint\\ndouble\\n"},"s2-default-arg-cloze":{"output":"70 21\\n"},"s2-recursion-trace":{"output":"13\\n"},"s2-missing-base-case":{},"s2-static-local":{"output":"1\\n2\\n3\\n"},"s2-digit-sum-parsons":{"output":"10\\n"},"s3-ctor-forms":{"output":"5 1 5 9\\n"},"s3-reserve-resize":{"output":"0\\n4 0 4\\n"},"s3-oob-index":{},"s3-size-unsigned":{},"s3-2d-init":{},"s3-erase-cost":{},"s3-auto-ref":{"output":"2 4 6 \\n"},"s3-const-auto-error":{"diagnostic":"line 5: assignment of read-only reference \'x\'"},"s3-substr-args":{"output":"ter|view||iew\\n"},"s3-find-npos":{"output":"2 5 1\\n"},"s3-char-arith":{"output":"d 22 e 101\\n"},"s3-to-string-stoi":{"output":"2 79\\n"},"s3-substr-tle":{},"s3-letter-count-cloze":{"output":"32\\n"},"s3-split-parsons":{"output":"3 5 4 \\n"},"s4-struct-class-access":{},"s4-init-order":{"output":"12\\n"},"s4-this-shadow":{"output":"1\\n"},"s4-no-default-ctor":{"diagnostic":"line 6: no matching function for call to \'P::P()\'"},"s4-operator-less":{"output":"abc\\n"},"s4-nullptr":{},"s4-list-walk":{"output":"123\\n"},"s4-dummy-head":{},"s4-new-pointer":{"diagnostic":"line 7: conversion from \'ListNode*\' to non-scalar type \'ListNode\' requested"},"s4-append-parsons":{"output":"1 2 3 \\n"},"s4-tree-height":{"output":"3 2 0\\n"},"s4-arrow-dot":{"diagnostic":"line 9: request for member \'val\' in \'p\', which is of pointer type \'TreeNode*\' (maybe you meant to use \'->\' ?)"},"s4-tree-null-base":{},"s4-leaf-cloze":{"output":"2\\n"},"s4-solution-private":{"diagnostic":"line 6: \'int Solution::twice(int)\' is private within this context"},"forge-accumulate-trace-basic":{"output":"12\\n"},"forge-accumulate-trace-boundary":{"output":"12\\n"},"forge-accumulate-trace-wide":{"output":"4000000000\\n"},"forge-accumulate-trace-adds":{"output":"5 3\\n"},"forge-accumulate-trace-empty":{"output":"0 0\\n"},"r1-drop-constants":{},"r1-triangle-loop":{"output":"45\\n"},"r1-halving-loop":{"output":"9\\n"},"r1-sqrt-loop":{"output":"1000\\n"},"r1-amortized-push":{},"r1-sort-then-scan":{},"r1-bsearch-in-loop":{},"r1-recursion-space":{},"r1-which-linear":{},"r1-budget-1":{},"r1-budget-2":{},"r1-budget-3":{},"r1-budget-4":{},"r1-budget-5":{},"r1-budget-6":{},"r1-recurrence-1":{},"r1-recurrence-2":{},"r1-recurrence-3":{},"r1-recurrence-4":{},"r1-recurrence-5":{},"r1-recurrence-6":{},"r2-hash-signal":{},"r2-hash-cost":{},"r2-map-bracket-insert":{"output":"0 2\\n"},"r2-count-loop":{"output":"3 2 1 3\\n"},"r2-pair-complement":{"output":"0 1\\n"},"r2-set-insert-result":{"output":"11010\\n"},"r2-hash-pair-order":{},"r2-find-vs-count":{},"r2-hash-key-sorted":{"output":"3\\n"},"r2-hash-const-bracket":{"diagnostic":"line 5: passing \'const std::unordered_map<std::__cxx11::basic_string<char>, int>\' as \'this\' argument discards qualifiers [-fpermissive]"},"r2-hash-chain-start":{},"r2-hash-iteration-order":{},"r2-tp-signal":{},"r2-tp-why-move":{},"r2-tp-sorted-pair":{"output":"4\\n"},"r2-tp-compact":{"output":"4 3355\\n"},"r2-tp-compact-order":{"output":"3\\n"},"r2-tp-dedupe-3sum":{},"r2-tp-water-move":{},"r2-tp-trap-cost":{},"r2-tp-dutch":{"output":"001122\\n"},"r2-tp-boats":{},"r2-tp-palindrome-skip":{"output":"1\\n"},"r2-tp-sort-cost":{},"r2-ps-signal":{},"r2-ps-build":{"output":"0 2 7 8 12 \\n"},"r2-ps-range":{"output":"10\\n"},"r2-ps-subk-seed":{},"r2-ps-subk-trace":{"output":"5\\n"},"r2-ps-negatives":{},"r2-diff-array":{"output":"0 4 5 5 1 \\n"},"r2-diff-order":{"output":"0 7 7 0 \\n"},"r2-kadane-restart":{"output":"5\\n"},"r2-kadane-negative":{},"r2-circular":{},"r2-ps-overflow":{},"forge-prefix-hash-trace-basic":{"output":"2\\n"},"forge-prefix-hash-trace-zeros":{"output":"6\\n"},"forge-prefix-hash-trace-negative":{"output":"4\\n"},"forge-prefix-hash-trace-none":{"output":"0\\n"},"forge-prefix-hash-trace-wide":{"output":"2\\n"},"forge-opposite-trace-basic":{"output":"49\\n"},"forge-opposite-trace-tie":{"output":"10\\n"},"forge-opposite-trace-single":{"output":"0\\n"},"forge-opposite-trace-valley":{"output":"36\\n"},"forge-opposite-trace-wide":{"output":"8000000000\\n"},"r3-win-signal":{},"r3-win-fixed-cost":{},"r3-win-fixed-sums":{"output":"7 16 14 15 \\n"},"r3-win-monotone":{},"r3-win-cost":{},"r3-win-longest-trace":{"output":"3\\n"},"r3-win-update-spot":{},"r3-win-shortest-parsons":{"output":"2\\n"},"r3-win-negatives":{},"r3-win-counts":{},"r3-win-exactly-k":{},"r3-win-atmost-count":{"output":"4\\n"},"r3-win-count-add":{},"r3-win-long-long":{},"r3-win-lambda-capture":{"diagnostic":"line 6: \'limit\' is not captured"},"r3-win-fixed-cloze":{"output":"16\\n"},"r3-win-shrink-cloze":{"output":"3\\n"},"r3-win-multi-signal":{},"r3-win-anagram":{},"r3-dq-signal":{},"r3-dq-why-pop":{},"r3-dq-indices":{},"r3-dq-cost":{},"r3-dq-window-max":{"output":"9 8 8 8 \\n"},"r3-dq-front-trace":{"output":"3\\n"},"r3-dq-equal":{},"r3-dq-slide-parsons":{"output":"4 12 12 \\n"},"r3-dq-expire":{},"r3-dq-api":{},"r3-dq-empty":{},"r3-dq-min-cloze":{"output":"2 2 3 1 \\n"},"r3-dq-prefix-why":{},"r3-dq-prefix-rules":{},"r3-dq-prefix-shortest":{"output":"3\\n"},"r3-dq-prefix-ll":{},"r3-dq-no-push":{"diagnostic":"line 5: \'class std::deque<int>\' has no member named \'push\'"},"r3-dq-vs-heap":{},"forge-variable-window-trace-basic":{"output":"3\\n"},"forge-variable-window-trace-limit":{"output":"4\\n"},"forge-variable-window-trace-all-same":{"output":"4\\n"},"forge-variable-window-trace-empty":{"output":"0\\n"},"forge-variable-window-trace-tight":{"output":"2\\n"},"forge-monotonic-deque-trace-basic":{"output":"7 7 5\\n"},"forge-monotonic-deque-trace-equal":{"output":"4 4\\n"},"forge-monotonic-deque-trace-width-one":{"output":"-3 -8 -1\\n"},"forge-monotonic-deque-trace-rising":{"output":"3 4 5\\n"},"forge-monotonic-deque-trace-falling":{"output":"5 4 3\\n"},"r4-hash-signal":{},"r4-hash-avg":{},"r4-hash-chain-trace":{"output":"4\\n"},"r4-hash-load":{},"r4-hash-rehash":{},"r4-hash-openaddr":{},"r4-hash-subscript":{"output":"2 0 0\\n"},"r4-hash-order":{},"r4-hash-pair-error":{"diagnostic":"line 5: use of deleted function \'std::unordered_map<_Key, _Tp, _Hash, _Pred, _Alloc>::unordered_map() [with _Key = std::pair<int, int>; _Tp = int; _Hash = std::hash<std::pair<int, int> >; _Pred = std::equal_to<std::pair<int, int> >; _Alloc = std::allocator<std::pair<const std::pair<int, int>, int> >]\'"},"r4-hash-anti":{},"r4-hash-set-cloze":{"output":"7\\n"},"r4-hash-freq-parsons":{"output":"3\\n"},"r4-key-def":{},"r4-key-anagram":{"output":"eilnst 1 0\\n"},"r4-key-delim":{},"r4-key-delim-trace":{"output":"1\\n"},"r4-key-cell-cloze":{"output":"13 2\\n"},"r4-key-bijection":{},"r4-key-bijection-trace":{"output":"100\\n"},"r4-key-prefix-predict":{"output":"3\\n"},"r4-key-prefix-parsons":{"output":"2\\n"},"r4-key-multi":{},"r4-key-ordered":{},"r4-key-const-error":{"diagnostic":"line 4: passing \'const std::unordered_map<int, int>\' as \'this\' argument discards qualifiers [-fpermissive]"},"r4-rh-signal":{},"r4-rh-update":{},"r4-rh-collision":{},"r4-rh-cost":{},"r4-rh-negative":{},"r4-rh-overflow":{},"r4-rh-2bit-predict":{"output":"27 108 177 \\n"},"r4-rh-mask-cloze":{"output":"4\\n"},"r4-rh-bsearch-why":{},"r4-rh-bsearch-trace":{"output":"3\\n"},"r4-rh-bsearch-parsons":{"output":"6\\n"},"r4-rh-anti":{},"r4-rh-words":{},"forge-two-way-map-trace-basic":{"output":"4\\n"},"forge-two-way-map-trace-letter-clash":{"output":"3\\n"},"forge-two-way-map-trace-word-clash":{"output":"1\\n"},"forge-two-way-map-trace-short-words":{"output":"2\\n"},"forge-two-way-map-trace-empty":{"output":"0\\n"},"forge-rolling-key-trace-basic":{"output":"[ACG, CGA, GAC]\\n"},"forge-rolling-key-trace-overlap":{"output":"[AA]\\n"},"forge-rolling-key-trace-none":{"output":"[]\\n"},"forge-rolling-key-trace-too-long":{"output":"[]\\n"},"forge-rolling-key-trace-thrice":{"output":"[TT]\\n"},"r5-ptr-signal":{},"r5-ptr-save-next":{},"r5-ptr-predict":{"output":"2 7\\n"},"r5-ptr-reverse-trace":{"output":"2 5 8 3 \\n"},"r5-ptr-arrow-error":{"diagnostic":"line 8: request for member \'next\' in \'cur\', which is of pointer type \'ListNode*\' (maybe you meant to use \'->\' ?)"},"r5-ptr-dummy-uses":{},"r5-ptr-reverse-parsons":{"output":"3 2 1 "},"r5-ptr-reverse-cloze":{"output":"3 2 1 \\n"},"r5-ptr-null-loop":{},"r5-ptr-dummy-trace":{"output":"1 9 \\n"},"r5-ptr-complexity":{},"r5-ptr-partial-predict":{"output":"3 2 1 4 5 \\n"},"r5-fs-signal":{},"r5-fs-middle-predict":{"output":"9 3\\n"},"r5-fs-floyd-trace":{"output":"5 50\\n20\\n"},"r5-fs-no-skip":{},"r5-fs-entry-reset":{},"r5-fs-decl-error":{"diagnostic":"line 7: conversion from \'ListNode*\' to non-scalar type \'ListNode\' requested"},"r5-fs-which-problems":{},"r5-fs-hascycle-parsons":{"output":"1\\n"},"r5-fs-middle-cloze":{"output":"3\\n"},"r5-fs-intersect-why":{},"r5-fs-intersect-predict":{"output":"7 7\\n"},"r5-fs-palindrome-cost":{},"r5-ms-dummy-why":{},"r5-ms-merge-predict":{"output":"1 2 5 5 6 7 8 6\\n"},"r5-ms-carry-trace":{"output":"2 3 0 1 \\n"},"r5-ms-split-why":{},"r5-ms-sort-cost":{},"r5-ms-decl-error":{"diagnostic":"line 8: cannot convert \'ListNode\' to \'ListNode*\' in initialization"},"r5-ms-kway-cost":{},"r5-ms-merge-parsons":{"output":"1 2 3 4 "},"r5-ms-lru-cloze":{"output":"3 3\\n"},"r5-ms-lru-predict":{"output":"2 3 \\n"},"r5-ms-copy-why":{},"r5-ms-which-structure":{},"forge-list-reversal-trace-basic":{"output":"[1, 5, 8, 3]\\n"},"forge-list-reversal-trace-single":{"output":"[42]\\n[]\\n"},"forge-list-reversal-trace-old-head":{"output":"1 end 3\\n"},"forge-list-reversal-trace-twice":{"output":"[6, 2, 9]\\n"},"forge-list-reversal-trace-prefix":{"output":"[2, 1, 3, 4, 5]\\n"},"forge-lru-cache-trace-basic":{"output":"1 -1 3\\n"},"forge-lru-cache-trace-get-refresh":{"output":"50 -1 50 70\\n"},"forge-lru-cache-trace-update":{"output":"15 -1 30\\n"},"forge-lru-cache-trace-cap-one":{"output":"-1 5 9\\n"},"forge-lru-cache-trace-miss":{"output":"-1 -1 2\\n"},"r6-stk-signal":{},"r6-stk-pop-void":{},"r6-stk-predict":{"output":"3 3\\n"},"r6-stk-depth-trace":{"output":"3\\n"},"r6-stk-match-checks":{},"r6-stk-pop-error":{"diagnostic":"line 6: void value not ignored as it ought to be"},"r6-stk-uses":{},"r6-stk-reverse-parsons":{"output":"kcats\\n"},"r6-stk-match-cloze":{"output":"1\\n"},"r6-stk-two-stack":{},"r6-stk-ring-trace":{"output":"0\\n"},"r6-stk-ring-full":{},"r6-mono-signal":{},"r6-mono-invariant":{},"r6-mono-predict":{"output":"7 7 -1 5 -1 -1 \\n"},"r6-mono-pops-trace":{"output":"6 2\\n"},"r6-mono-uses":{},"r6-mono-vector-error":{"diagnostic":"line 7: \'class std::vector<int>\' has no member named \'pop\'"},"r6-mono-parsons":{"output":"2 1 0 \\n"},"r6-mono-cloze":{"output":"1 2 1 0 \\n"},"r6-mono-amortized":{},"r6-mono-ties":{},"r6-mono-hist-trace":{"output":"12\\n"},"r6-mono-sentinel":{},"r6-expr-signal":{},"r6-expr-operand-order":{},"r6-expr-predict":{"output":"9\\n"},"r6-expr-div-trace":{"output":"-15 -1\\n"},"r6-expr-prec":{},"r6-expr-uses":{},"r6-expr-switch-error":{"diagnostic":"line 6: switch quantity not an integer"},"r6-expr-path-parsons":{"output":"a c \\n"},"r6-expr-cloze":{"output":"8\\n"},"r6-expr-unary":{},"r6-expr-decode-trace":{"output":"abbabb\\n"},"r6-expr-depth":{},"forge-next-greater-trace-basic":{"output":"[1, 2, 1, 0, 0]\\n"},"forge-next-greater-trace-equal":{"output":"[0, 0, 0]\\n"},"forge-next-greater-trace-dip":{"output":"[3, 2, 1, 0]\\n"},"forge-next-greater-trace-empty":{"output":"[]\\n"},"forge-next-greater-trace-rising":{"output":"[1, 1, 1, 0]\\n"},"forge-sentinel-sweep-trace-basic":{"output":"10\\n"},"forge-sentinel-sweep-trace-empty":{"output":"0\\n"},"forge-sentinel-sweep-trace-flat":{"output":"12\\n"},"forge-sentinel-sweep-trace-rising":{"output":"9\\n"},"forge-sentinel-sweep-trace-big":{"output":"6000000000\\n"},"r7-rec-signal":{},"r7-rec-order-predict":{"output":"3 2 1 10 20 30 \\n"},"r7-rec-missing-base":{},"r7-rec-calls-trace":{"output":"41\\n"},"r7-rec-two-calls-predict":{"output":"1213121\\n"},"r7-rec-memo-trace":{"output":"102334155 79\\n"},"r7-rec-sum-parsons":{"output":"20\\n"},"r7-rec-sum-cloze":{"output":"9\\n"},"r7-rec-lambda-error":{"diagnostic":"line 5: use of \'fact\' before deduction of \'auto\'"},"r7-rec-depth":{},"r7-rec-tail":{},"r7-rec-glyph-state":{},"r7-dc-signal":{},"r7-dc-merge-cost":{},"r7-dc-merge-predict":{"output":"1L 2R 4L 4L 4R 7R 9L \\n"},"r7-dc-inversions-trace":{"output":"9\\n"},"r7-dc-ties":{},"r7-dc-merge-parsons":{"output":"1 2 3 5 6 8 \\n"},"r7-dc-count-cloze":{"output":"6\\n"},"r7-dc-sort-error":{"diagnostic":"line 7: no matching function for call to \'sort(std::vector<int>&)\'"},"r7-dc-reverse-pairs":{},"r7-dc-census":{},"r7-dc-partition-trace":{"output":"1 2 4 4 4 7 6 9 | 2 4\\n"},"r7-dc-quickselect":{},"r7-fp-signal":{},"r7-fp-two-calls":{},"r7-fp-calls-trace":{"output":"1048576 6\\n"},"r7-fp-mod-predict":{"output":"-1 1 2\\n"},"r7-fp-int-min":{},"r7-fp-overflow":{},"r7-fp-inverse":{},"r7-fp-iter-parsons":{"output":"323\\n"},"r7-fp-half-cloze":{"output":"1594323\\n"},"r7-fp-narrow-error":{"diagnostic":"line 4: narrowing conversion of \'1.000000007e+9\' from \'double\' to \'long long int\' [-Wnarrowing]"},"r7-fp-master-case":{},"r7-fp-master-limits":{},"forge-fast-power-trace-basic":{"output":"243 1024 1\\n"},"forge-fast-power-trace-wrap":{"output":"536870912 73741817 147483634\\n"},"forge-fast-power-trace-negative-base":{"output":"999999999 16 1000000006\\n"},"forge-fast-power-trace-inverse":{"output":"500000004 1 1\\n"},"forge-fast-power-trace-int-min":{"output":"1 1000000006 1\\n"},"forge-merge-count-trace-basic":{"output":"3\\n"},"forge-merge-count-trace-ties":{"output":"2\\n"},"forge-merge-count-trace-reversed":{"output":"15 4999950000\\n"},"forge-merge-count-trace-sorted-after":{"output":"4\\n1 1 3 4\\n"},"forge-merge-count-trace-one-merge":{"output":"5\\n"},"forge-quickselect-trace-basic":{"output":"9 4 1\\n"},"forge-quickselect-trace-all-ranks":{"output":"8 8 6 2 2 1\\n"},"forge-quickselect-trace-duplicates":{"output":"5 3\\n"},"forge-quickselect-trace-smallest":{"output":"20\\n"},"forge-quickselect-trace-negatives":{"output":"0 -5\\n"},"r8-bs-signal":{},"r8-bs-mids-predict":{"output":"3 5 4 -> 5\\n"},"r8-bs-probes-trace":{"output":"777777 20\\n"},"r8-bs-bounds-predict":{"output":"1 4 3 4\\n"},"r8-bs-invariant":{},"r8-bs-overflow":{},"r8-bs-stuck":{},"r8-bs-lower-cloze":{"output":"0 2 5\\n"},"r8-bs-count-parsons":{"output":"3\\n"},"r8-bs-iterator-error":{"diagnostic":"line 7: cannot convert \'__gnu_cxx::__normal_iterator<int*, std::vector<int> >\' to \'int\' in initialization"},"r8-bs-floor-trace":{"output":"-1 9 9 30\\n"},"r8-bs-span":{},"r8-ans-signal":{},"r8-ans-table-predict":{"output":"nnnYY\\n"},"r8-ans-ceil-trace":{"output":"27 10 8 4 \\n"},"r8-ans-bounds":{},"r8-ans-hours-overflow":{},"r8-ans-monotone":{},"r8-ans-maxmin-cloze":{"output":"3 999999999\\n"},"r8-ans-check-parsons":{"output":"4\\n"},"r8-ans-count-trace":{"output":"0 3 5 9 | 8\\n"},"r8-ans-in-grid":{},"r8-ans-max-error":{"diagnostic":"line 10: no matching function for call to \'max(int&, long long int)\'"},"r8-ans-gap-cost":{},"r8-shp-signal":{},"r8-shp-pivot-predict":{"output":"4 0 1 0 3 \\n"},"r8-shp-compare-hi":{},"r8-shp-dups":{},"r8-shp-peak-trace":{"output":"4 2 3 -> 4\\n"},"r8-shp-peak-facts":{},"r8-shp-flat-trace":{"output":"1,2 2,1 2,0 1,3 -> 2,0\\n"},"r8-shp-staircase":{},"r8-shp-cut-cloze":{"output":"4 3.5 -0.5\\n"},"r8-shp-real-parsons":{"output":"1.414214\\n"},"r8-shp-eps-loop":{},"r8-shp-greater-error":{"diagnostic":"line 8: expected primary-expression before \')\' token"},"forge-lower-bound-trace-basic":{"output":"1,3 5,5 0,0 -1,-1\\n"},"forge-lower-bound-trace-edges":{"output":"0,3 -1,-1 -1,-1\\n-1,-1\\n"},"forge-lower-bound-trace-run":{"output":"5000 2 3 0\\n"},"forge-lower-bound-trace-window":{"output":"[0,6) mid=3\\n[0,3) mid=1\\n[2,3) mid=2\\nanswer 3\\n"},"forge-lower-bound-trace-extremes":{"output":"3,3 0,0 1,2 -1,-1\\n"},"forge-answer-search-trace-basic":{"output":"32 18 10\\n"},"forge-answer-search-trace-every-day":{"output":"32 18 14 10 10\\n"},"forge-answer-search-trace-overflow":{"output":"3000000000 2000000000\\n"},"forge-answer-search-trace-check-table":{"output":"5:4 6:3 7:3 8:2 9:2 -> 8\\n"},"forge-answer-search-trace-probes":{"output":"21 yes\\n15 no\\n18 yes\\n17 no\\nanswer 18\\n"},"r9-el-signal":{},"r9-el-invariants":{},"r9-el-shifts-trace":{"output":"8\\n"},"r9-el-passes-predict":{"output":"1 2 4\\n"},"r9-el-insertion-parsons":{"output":"1 2 4 5 "},"r9-el-const-error":{"diagnostic":"line 7: assignment of read-only location \'(& a)->std::vector<int>::operator[](((std::vector<int>::size_type)j))\'"},"r9-el-unstable-predict":{"output":"cbad\\n"},"r9-el-ties":{},"r9-el-two-pass-cloze":{"output":"A9 A4 B7 B2 \\n"},"r9-el-five-items":{},"r9-el-counting-limit":{},"r9-el-magic-queue":{},"r9-fs-signal":{},"r9-fs-lomuto-trace":{"output":"2 3 5 6 9 8 2\\n"},"r9-fs-hoare-ranges":{},"r9-fs-equal-predict":{"output":"15 8\\n"},"r9-fs-pivots":{},"r9-fs-seed-error":{"diagnostic":"line 6: no matching function for call to \'std::mersenne_twister_engine<long unsigned int, 32, 624, 397, 31, 2567483615, 11, 4294967295, 7, 2636928640, 15, 4022730752, 18, 1812433253>::mersenne_twister_engine(std::random_device&)\'"},"r9-fs-three-way-cloze":{"output":"2 1 5 5 5 9 7 \\n"},"r9-fs-heapify-trace":{"output":"9 7 8 2 1 4 \\n"},"r9-fs-build-cost":{},"r9-fs-counting-parsons":{"output":"0 1 2 2 "},"r9-fs-radix-predict":{"output":"31 41 11 42 12 32 \\n11 12 31 32 41 42 \\n"},"r9-fs-radix-negative":{},"r9-cmp-signal":{},"r9-cmp-valid":{},"r9-cmp-crash":{},"r9-cmp-member-error":{"diagnostic":"line 10: invalid use of non-static member function \'bool Solution::larger(int, int)\'"},"r9-cmp-tie-cloze":{"output":"Bo Ada Cy \\n"},"r9-cmp-index-trace":{"output":"1 3 0 2 \\n"},"r9-cmp-set-predict":{"output":"ox tent camel 3\\n"},"r9-cmp-heap-predict":{"output":"8 2\\n"},"r9-cmp-pairwise":{},"r9-cmp-subtract":{},"r9-cmp-gap-parsons":{"output":"3"},"r9-cmp-window":{},"forge-three-way-partition-trace-basic":{"output":"0 0 1 1 1 2 2\\n"},"forge-three-way-partition-trace-edges":{"output":"2\\n0 1\\n0 2 2\\n"},"forge-three-way-partition-trace-steps":{"output":"0 0 2 | 2 0 1\\n0 0 1 | 1 0 2\\n0 1 1 | 1 0 2\\nend | 0 1 2\\n"},"forge-three-way-partition-trace-pens":{"output":"8: 2 4 2\\n"},"forge-three-way-partition-trace-bug":{"output":"1 0 2\\n0 1 2\\n"},"forge-pairwise-order-trace-basic":{"output":"945441\\n"},"forge-pairwise-order-trace-prefixes":{"output":"2121211\\n"},"forge-pairwise-order-trace-text-order":{"output":"34303 34330\\n"},"forge-pairwise-order-trace-zeros":{"output":"0 1000\\n"},"forge-pairwise-order-trace-ties":{"output":"00 11\\n"}}')}]);