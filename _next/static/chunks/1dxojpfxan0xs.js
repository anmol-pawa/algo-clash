(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,77671,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(83587),e=a.i(64517),f=a.i(40097);let g={kind:"function",name:"twoSum",returns:"vector<int>",params:[{type:"vector<int>&",name:"nums"},{type:"int",name:"target"}]},h=[{input:"[2,7,11,15]\n9",expected:"[0,1]"},{input:"[3,2,4]\n6",expected:"[1,2]"},{input:"[3,3]\n6",expected:"[0,1]"}],i=[{input:"8\n5",expected:"5"},{input:"4\n4",expected:"4"},{input:"1\n1",expected:"1"},{input:"2147483647\n2000000000",expected:"2000000000"}],j=`#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < (int)nums.size(); ++i) {
            auto it = seen.find(target - nums[i]);
            if (it != seen.end()) return {it->second, i};
            seen[nums[i]] = i;
        }
        return {};
    }
};

int depth(int n) { volatile int pad[8]; pad[0] = n; return n == 0 ? 0 : 1 + depth(n - 1) + pad[0] * 0; }

int main(int argc, char** argv) {
    int n; cin >> n;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    int target; cin >> target;
    Solution s;
    auto r = s.twoSum(v, target);
    priority_queue<int> pq(v.begin(), v.end());
    map<string, int> m; m["top"] = pq.top();
    cout << r[0] << " " << r[1] << " top=" << m["top"] << "\\n";
    if (argc > 1) cout << "depth " << depth(atoi(argv[1])) << "\\n";
}
`;a.s(["default",0,function(){let[a,k]=(0,c.useState)(j),[l,m]=(0,c.useState)("4\n2 7 11 15\n9\n"),[n,o]=(0,c.useState)(""),[p,q]=(0,c.useState)("-O2"),[r,s]=(0,c.useState)(""),[t,u]=(0,c.useState)(!1);return(0,b.jsxs)("main",{className:"mx-auto flex min-h-dvh max-w-3xl flex-col gap-3 px-4 py-6",children:[(0,b.jsx)("h1",{className:"font-display text-2xl text-[var(--gold)]",children:"Judge playground"}),(0,b.jsx)("textarea",{"aria-label":"source",className:"panel h-64 w-full p-2 font-mono text-xs",value:a,onChange:a=>k(a.target.value)}),(0,b.jsx)("textarea",{"aria-label":"stdin",className:"panel h-16 w-full p-2 font-mono text-xs",value:l,onChange:a=>m(a.target.value)}),(0,b.jsxs)("div",{className:"flex flex-wrap items-center gap-2 text-sm",children:[(0,b.jsxs)("label",{children:["flags"," ",(0,b.jsxs)("select",{"aria-label":"flags",className:"panel p-1",value:p,onChange:a=>q(a.target.value),children:[(0,b.jsx)("option",{children:"-O0"}),(0,b.jsx)("option",{children:"-O1"}),(0,b.jsx)("option",{children:"-O2"})]})]}),(0,b.jsxs)("label",{children:["arg ",(0,b.jsx)("input",{"aria-label":"arg",className:"panel w-28 p-1",value:n,onChange:a=>o(a.target.value)})]}),(0,b.jsx)("button",{id:"go",className:"px-btn px-5",disabled:t,onClick:async function(){u(!0),s("compiling… (first compile downloads ~105 MB of toolchain)");let b=await (0,d.S)(a,[p]),c=`compile ${b.ok?"OK":"FAILED"}  ${JSON.stringify(b.timings)}  wasm=${b.wasm?.length??0} bytes
${b.diagnostics}
`;if(b.ok&&b.wasm){let a=await (0,d.N)(b.wasm,l,5e3,n?[n]:[]);c+=`run ${a.status} exit=${a.exitCode} wall=${a.wallMs}ms pages=${a.memPages} ${a.detail}
--- stdout ---
${a.stdout}
--- stderr ---
${a.stderr}`}s(c),u(!1)},children:t?"Running…":"Compile & run"}),(0,b.jsx)("button",{id:"judge",className:"px-btn px-5",disabled:t,onClick:async function(){u(!0),s("judging…");let b=await (0,e.f)(g,a,h,{timeLimitMs:2e3},{compile:a=>(0,d.S)(a),run:d.N}),c=b.firstError;s(`verdict ${b.verdict} failedAt=${b.failedAt} maxMs=${b.maxMs}
${b.outcomes.map((a,b)=>`#${b} ${a.verdict} ${a.reason??""} ${a.got??""}`).join("\n")}${c?`
first error L${c.line}: ${c.entry?.title??c.message}`:""}`),u(!1)},children:"Judge two-sum"}),(0,b.jsx)("button",{id:"judge-interactive",className:"px-btn px-5",disabled:t,onClick:async function(){u(!0),s("judging…");let b=await (0,e.f)(f.f.spec,a,i,{timeLimitMs:2e3},{compile:a=>(0,d.S)(a),run:d.N}),c=b.probes?`
probes ${b.probes.used}/${b.probes.budget} on test ${b.probes.test}`:"";s(`verdict ${b.verdict} failedAt=${b.failedAt} maxMs=${b.maxMs}${c}
${b.outcomes.map((a,b)=>`#${b} ${a.verdict} ${a.reason??""} ${a.got??""}`).join("\n")}${b.diagnostics?`
${b.diagnostics}`:""}`),u(!1)},children:"Judge First Flood (interactive)"})]}),(0,b.jsx)("pre",{id:"log",className:"panel min-h-24 overflow-x-auto whitespace-pre-wrap p-2 text-xs",children:r})]})}])},40097,a=>{a.s(["f",0,{id:"first-flood",region:"R8",title:"First Flood",difficulty:"E",patterns:["binary-search"],signals:["you can only ask yes/no questions","from some point on every answer is yes","a strict limit on the number of questions","n up to 2^31 - 1"],prerequisites:["shelf-rank","tide-span"],parSeconds:600,complexity:{time:"O(log n)",space:"O(1)"},timeLimitMs:1e3,testWeights:{basic:.2,edge:.3,adversarial:.35,perf:.15},similar:[{name:"First Bad Version",lcNumber:278},{name:"Guess Number Higher or Lower",lcNumber:374}],spec:{kind:"interactive",name:"firstFlooded",returns:"int",params:[{type:"int",name:"n"}],probe:{name:"isFlooded",returns:"bool",param:{type:"int",name:"chart"}},hidden:[{type:"int",name:"firstWet"}],reply:"chart >= firstWet",valid:"chart >= 1 && chart <= n",budget:"ceilLog2(n)",budgetText:"at most ceil(log2 n) calls per test"}}])}]);})()