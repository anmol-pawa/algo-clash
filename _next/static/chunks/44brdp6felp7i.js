(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,83587,64517,a=>{"use strict";let b="/algo-clash",c=null,d=1,e=["-O2","-fwrapv","-fsanitize=null","-fsanitize-trap=null"];a.s(["M",0,e,"N",0,function(a,c,d,e=[]){let f=new Worker(`${b}/judge/run-worker.js`);return new Promise(b=>{let g=setTimeout(()=>{f.terminate(),b({status:"TLE",exitCode:-1,stdout:"",stderr:"",wallMs:d,detail:"timeout",memPages:0})},d);f.onmessage=a=>{clearTimeout(g),f.terminate(),b(a.data)},f.onerror=a=>{clearTimeout(g),f.terminate(),b({status:"RE",exitCode:-1,stdout:"",stderr:"",wallMs:0,detail:String(a.message),memPages:0})},f.postMessage({wasm:a.slice(),stdin:c,args:e})})},"S",0,function(a,f=e){let g=c??=new Worker(`${b}/judge/compile-worker.js`,{type:"module"}),h=d++;return new Promise(b=>{let c=a=>{a.data.id===h&&(g.removeEventListener("message",c),b(a.data))};g.addEventListener("message",c),g.postMessage({id:h,source:a,flags:f})})}],83587);let f="#include <vector>\n#include <string>\n#include <map>\n#include <unordered_map>\n#include <algorithm>\n",g=a=>`${f}int main() {
${a}
  return 0;
}
`,h=[{id:"expected-semicolon",pattern:/expected ';'(?! after (class|struct|enum))/,title:"Missing semicolon",why:"A statement or declaration must end with `;`. Clang reports it at the end of the previous line.",fix:"Add `;` after the statement just before the reported position (also after a `struct`/`class` closing brace).",snippet:g("  int x = 1\n  x++;")},{id:"undeclared-identifier",pattern:/use of undeclared identifier '/,title:"Unknown name",why:"The name is not declared at this point: a typo, a missing variable declaration, a missing `#include`, or it is declared in an inner scope.",fix:"Check spelling and case, declare the variable before use, and make sure it is in scope.",snippet:g("  total = 5;")},{id:"no-member-named",pattern:/no member named '/,title:"No such member",why:"The type has no field or method with that name. Common with STL: `v.length()` on a vector, `s.push()` on a string.",fix:"Look up the right name (`size()`, `push_back`, `emplace`, `top` vs `front`).",snippet:g("  std::vector<int> v;\n  int n = v.length();")},{id:"no-matching-function",pattern:/no matching function for call to/,title:"No function fits these arguments",why:"No overload accepts the argument types or count you passed (too few or too many arguments also land here).",fix:"Compare your call with the signature in the notes below the error: argument count, order, and const-ness.",snippet:g("  std::vector<int> v;\n  std::sort(v);")},{id:"no-matching-member",pattern:/no matching member function for call to/,title:"No method fits these arguments",why:"The method exists but not with these argument types or count.",fix:"Check the method's parameters in the candidate notes below.",snippet:g("  std::vector<int> v;\n  v.push_back(1, 2);")},{id:"cannot-initialize",pattern:/cannot initialize a (variable|parameter|return object) of type '[^'*]*'/,title:"Type mismatch on initialisation",why:"You are giving a value of one type to something of an incompatible type, such as a string literal to an `int` or a pointer to a `bool` vector element.",fix:"Convert explicitly, or change the declared type to match the value.",snippet:g('  int x = "hello";')},{id:"no-viable-conversion",pattern:/no viable conversion from/,title:"No conversion between these types",why:"There is no implicit conversion between the two types, for example `std::string` to `int` or `vector<int>` to `vector<long long>`.",fix:"Convert element by element, use `std::stoi`/`std::to_string`, or declare the right type.",snippet:g('  std::string s = "12";\n  int n = s;')},{id:"invalid-operands",pattern:/invalid operands to binary expression/,title:"Operator does not apply to these types",why:"The operator is not defined for the operand types, e.g. `+` on two `vector`s or `==` on a struct without `operator==`.",fix:"Use a function that does what you mean (`insert`, a loop) or define the operator.",snippet:g("  std::vector<int> a, b;\n  auto c = a + b;")},{id:"const-assign",pattern:/cannot assign to (variable|return value|non-static data member|.*) .*const|read-only variable is not assignable|cannot assign to variable '.*' with const-qualified type/,title:"Assigning to a const value",why:"The target is `const` (or a `const&` parameter), so it cannot change.",fix:"Remove `const` if you need to modify it, or copy it into a local variable first.",snippet:g("  const int x = 1;\n  x = 2;")},{id:"discards-qualifiers",pattern:/(drops|discards) '?const'? qualifier|'const' qualifier|is not marked const/,title:"Calling a mutating method through const",why:"You called a non-const method on a `const` object or `const&` parameter.",fix:"Take the parameter by non-const reference, or mark the method `const` if it does not modify the object.",snippet:`${f}struct A { void bump() { n++; } int n = 0; };
void f(const A& a) { a.bump(); }
int main() { A a; f(a); }
`},{id:"non-const-ref-temp",pattern:/non-const lvalue reference to type '.*' cannot bind to/,title:"Reference cannot bind to this value",why:"A non-const `T&` only binds to a named variable of exactly that type, not to a temporary or a different type.",fix:"Pass a variable of the right type, or take `const T&` / by value.",snippet:g("  int& r = 5;")},{id:"redefinition",pattern:/redefinition of '/,title:"Declared twice",why:"The same name is declared twice in the same scope.",fix:"Rename one, or drop the second type (`int`) to reuse the variable.",snippet:g("  int x = 1;\n  int x = 2;")},{id:"unknown-type",pattern:/unknown type name '/,title:"Unknown type",why:"Clang does not know this type: missing `#include`, missing `std::`, or a typo (`string` without `std::` in a header).",fix:"Add the right `#include` and write `std::string`, `std::vector`, ... or `using namespace std;` in solution files.",snippet:"int f() { Foo x; return 0; }\nint main() { return f(); }\n"},{id:"not-member-of-std",pattern:/no (type|template) named '.*' in namespace 'std'|no member named '.*' in namespace 'std'/,title:"That is not in std",why:"The name does not exist in `std`, or its header is not included.",fix:"Check the spelling (`unordered_map`, `priority_queue`) and include the matching header.",snippet:"#include <vector>\nint main() { std::vektor<int> v; }\n"},{id:"missing-template-args",pattern:/requires template arguments|no viable constructor or deduction guide/,title:"Template arguments missing",why:"`vector`, `map` and friends need their type arguments.",fix:"Write `vector<int>` (C++17 can deduce some from constructor arguments, but not from nothing).",snippet:"#include <vector>\nint main() { std::vector v; }\n"},{id:"expected-expression",pattern:/expected expression/,title:"Expression expected here",why:"Clang found a token that cannot start an expression: an unfinished line, a stray `)` or an operator with nothing after it.",fix:"Look at the caret: finish the expression or remove the extra token.",snippet:g("  int x = ;")},{id:"expected-rparen",pattern:/expected '\)'/,title:"Missing closing parenthesis",why:"A `(` was opened but not closed.",fix:"Count your parentheses in the condition or call on that line.",snippet:g("  int x = 1;\n  if (x > 0 {\n  }")},{id:"expected-brace",pattern:/expected '}'|extraneous closing brace/,title:"Unbalanced braces",why:"A `{` is never closed, or there is one `}` too many.",fix:"Re-indent the function and match each brace; let the editor highlight the pair.",snippet:"int main() {\n  int x = 1;\n"},{id:"expected-unqualified-id",pattern:/expected unqualified-id|a type specifier is required/,title:"Declaration or name expected",why:"Something sits where a name or declaration should be, often an extra `}` or `;`, or a statement outside a function.",fix:"Check braces above the caret and make sure statements are inside a function.",snippet:"int x = 1;\nx = 2;\nint main() {}\n"},{id:"extra-tokens",pattern:/extraneous '\)' before ';'|expected ';' after (class|struct|enum)|extra tokens/,title:"Stray token",why:"A class/struct/enum definition must end with `;`, or there is an extra `)` or token.",fix:"Add `;` after the closing `}` of the class, or remove the stray token.",snippet:"struct P { int x; }\nint main() {}\n"},{id:"return-type-void",pattern:/void function '.*' should not return a value|should not return a value/,title:"Returning a value from void",why:"The function is declared `void`, so `return x;` is not allowed.",fix:"Change the return type, or write `return;`.",snippet:"void f() { return 1; }\nint main() { f(); }\n"},{id:"return-missing-value",pattern:/non-void function '.*' should return a value|non-void (function|lambda) should return a value/,title:"Missing return value",why:"The function promises a value but a path returns nothing.",fix:"Return a value of the declared type on every path.",snippet:"int f() { return; }\nint main() { f(); }\n"},{id:"member-ptr",pattern:/member reference type '.*' is a pointer; did you mean to use '->'/,title:"Use -> on pointers",why:"`.` accesses members of an object; through a pointer you need `->`.",fix:"Write `node->next` instead of `node.next` (or `(*node).next`).",snippet:"struct N { int v; N* next; };\nint f(N* n) { return n.v; }\nint main() {}\n"},{id:"member-nonptr",pattern:/member reference type '.*' is not a pointer; did you mean to use '\.'|is not a pointer/,title:"Use . on objects",why:"`->` is for pointers; this is an object or reference.",fix:"Write `node.next` instead of `node->next`.",snippet:"struct N { int v; };\nint f(N n) { return n->v; }\nint main() {}\n"},{id:"not-subscriptable",pattern:/type '.*' does not provide a subscript operator|subscripted value is not an array/,title:"Cannot index this type",why:"`[]` does not exist for this type, e.g. `std::set`, `std::list`, or an `int`.",fix:"Use iterators, `std::next`, or a different container (`vector`, `map`).",snippet:"#include <set>\nint main() { std::set<int> s; return s[0]; }\n"},{id:"private-member",pattern:/is a private member of/,title:"Private member",why:"Members of a `class` are private by default, and code outside cannot touch them.",fix:"Put the member in a `public:` section, or use a public method.",snippet:"class A { int x = 0; };\nint main() { A a; return a.x; }\n"},{id:"abstract-class",pattern:/allocating an object of abstract class type|is an abstract class/,title:"Cannot create an abstract class",why:"The class has a pure virtual function (`= 0`) that nothing overrides.",fix:"Create a derived class that overrides every pure virtual method and instantiate that.",snippet:"struct I { virtual void f() = 0; };\nint main() { I i; }\n"},{id:"no-default-ctor",pattern:/no matching constructor for initialization of|no default constructor exists/,title:"No constructor fits",why:"The type has no constructor matching these arguments (or no default constructor, when you gave none).",fix:"Pass the constructor arguments, or add the constructor.",snippet:"struct A { A(int) {} };\nint main() { A a; }\n"},{id:"break-outside",pattern:/'(break|continue)' statement not in (loop|switch)/,title:"break/continue outside a loop",why:"`break` and `continue` only work inside a loop (`break` also in a `switch`). Usually a brace is misplaced and the loop ended early.",fix:"Check the braces around the loop body.",snippet:g("  break;")},{id:"deduce-auto",pattern:/(cannot deduce type for|declaration of variable '.*' with deduced type 'auto' requires an initializer)/,title:"auto needs an initial value",why:"`auto` copies the type of its initialiser, so it must have one.",fix:"Write the type or give an initial value.",snippet:g("  auto x;")},{id:"jump-bypasses",pattern:/cannot jump from switch statement to this case label|jump bypasses variable initialization/,title:"Declaration inside a case",why:"A `case` jumps past a variable's initialisation. Declare it inside braces.",fix:"Wrap the case body in `{ ... }`.",snippet:g("  int k = 1;\n  switch (k) {\n    case 0:\n      int y = 3;\n      break;\n    case 1:\n      break;\n  }")},{id:"narrowing",pattern:/(type '.*' cannot be narrowed to '.*' in initializer list|non-constant-expression cannot be narrowed)/,title:"Narrowing in braces",why:"Brace-initialisation refuses to silently lose information (e.g. `long long` to `int`).",fix:"Use the matching type or an explicit cast.",snippet:g("  long long big = 5;\n  int x{big};")},{id:"lambda-capture",pattern:/variable '.*' cannot be implicitly captured in a lambda with no capture-default specified/,title:"Lambda needs a capture",why:"A lambda cannot see local variables unless you capture them.",fix:"Use `[&]` (by reference) or `[=]`, or list the variable in `[...]`.",snippet:g("  int k = 2;\n  auto f = [](int x) { return x * k; };\n  f(1);")},{id:"recursive-lambda",pattern:/variable '.*' declared with deduced type 'auto' cannot appear in its own initializer/,title:"auto lambda cannot call itself",why:"The type of an `auto` variable is unknown while its own initialiser is being compiled.",fix:"Declare it as `std::function<int(int)> f = [&](int x) { ... f(x-1) ... };` or use a named helper.",snippet:g("  auto f = [&](int n) -> int { return n ? f(n - 1) : 0; };\n  f(2);")},{id:"ptr-compare-int",pattern:/ordered comparison between pointer and integer|comparison between pointer and integer/,title:"Comparing a pointer with a number",why:"A pointer such as a `ListNode*` cannot be compared with an integer other than `nullptr`/`0`.",fix:"Compare `node->val` with the number, or `node` with `nullptr`.",snippet:"struct N { int v; };\nbool f(N* n) { return n > 5; }\nint main() {}\n"},{id:"ptr-int-conv",pattern:/(incompatible (integer to pointer|pointer to integer) conversion|cannot initialize a variable of type '.*\*' with an (lvalue|rvalue) of type 'int')/,title:"Integer where a pointer is expected",why:'A number cannot become a pointer. Use `nullptr` for "no node".',fix:"Write `nullptr` (or `new Node(x)` for a real node).",snippet:"struct N { int v; };\nint main() { N* p = 5; }\n"},{id:"static-nonstatic",pattern:/(call to non-static member function without an object argument|invalid use of non-static data member|invalid use of member '.*' in static member function)/,title:"Instance member used without an object",why:"A non-static member needs an object (`this`); static functions and free functions have none.",fix:"Make the helper `static`, or call it on an object.",snippet:"struct S { int f(); static int g() { return f(); } };\nint S::f() { return 1; }\nint main() {}\n"},{id:"undefined-ref",pattern:/undefined (reference|symbol)|function '.*' is not defined|use of undeclared identifier 'main'/,title:"Declared but never defined",why:"The linker found a call to a function with no body.",fix:"Provide the definition (and check its signature matches the declaration exactly).",snippet:"int missing();\nint main() { return missing(); }\n"},{id:"conflicting-types",pattern:/(conflicting types for|functions that differ only in their return type cannot be overloaded|out-of-line definition of '.*' does not match any declaration)/,title:"Declaration mismatch",why:"Two declarations of the same function disagree on parameters or return type.",fix:"Make the declaration and definition signatures identical.",snippet:"int f(int a);\nlong f(int a) { return a; }\nint main() {}\n"},{id:"unused-or-err-ternary",pattern:/(incompatible operand types|different types for the operands of '\?:')/,title:"Ternary branches differ",why:"Both branches of `a ? b : c` must have compatible types.",fix:"Convert one branch so both are the same type.",snippet:'#include <string>\nint main() { bool b = true; auto x = b ? 1 : std::string("s"); }\n'}],i=/^(?:.*?):(\d+):(\d+): (?:fatal )?error: (.*)$/gm,j=String.raw`#ifndef LCH_HARNESS_H
#define LCH_HARNESS_H
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <queue>
#include <string>
#include <type_traits>
#include <unordered_map>
#include <vector>

struct ListNode {
  int val;
  ListNode* next;
  ListNode() : val(0), next(nullptr) {}
  ListNode(int x) : val(x), next(nullptr) {}
  ListNode(int x, ListNode* next) : val(x), next(next) {}
};

struct TreeNode {
  int val;
  TreeNode* left;
  TreeNode* right;
  TreeNode() : val(0), left(nullptr), right(nullptr) {}
  TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
  TreeNode(int x, TreeNode* left, TreeNode* right) : val(x), left(left), right(right) {}
};

#ifdef LCH_GRAPH_NODE
class Node {
 public:
  int val;
  std::vector<Node*> neighbors;
  Node() : val(0) {}
  Node(int _val) : val(_val) {}
  Node(int _val, std::vector<Node*> _neighbors) : val(_val), neighbors(_neighbors) {}
};
#endif

#ifdef LCH_RANDOM_NODE
class Node {
 public:
  int val;
  Node* next;
  Node* random;
  Node(int _val) : val(_val), next(nullptr), random(nullptr) {}
};
#endif

namespace lch {

[[noreturn]] inline void fail(const char* what) {
  std::fprintf(stderr, "harness: %s\n", what);
  std::abort();
}

// Next line of stdin without its newline; false at the end of the input. Reads 64 KiB blocks: libc++'s std::cin fetches
// one character at a time even after sync_with_stdio(false), which took most of a test's time in the browser.
inline bool readLine(std::string& line) {
  static char buf[1 << 16];
  static size_t at = 0, have = 0;
  line.clear();
  bool any = false;
  for (;;) {
    if (at == have) {
      at = 0;
      have = std::fread(buf, 1, sizeof buf, stdin);
      if (have == 0) return any;
    }
    any = true;
    const char* from = buf + at;
    if (const void* hit = std::memchr(from, '\n', have - at)) {
      const size_t n = static_cast<size_t>(static_cast<const char*>(hit) - from);
      line.append(from, n);
      at += n + 1;
      return true;
    }
    line.append(from, have - at);
    at = have;
  }
}

// Cursor over one LC literal such as [1,2,null], [["a"],[]], "abc", true, -3, 1.5.
struct Reader {
  const std::string& s;
  size_t p = 0;
  explicit Reader(const std::string& text) : s(text) {}
  void ws() { while (p < s.size() && (s[p] == ' ' || s[p] == '\t' || s[p] == '\r' || s[p] == '\n')) ++p; }
  char peek() { ws(); return p < s.size() ? s[p] : '\0'; }
  void expect(char c) { if (peek() != c) fail("malformed input literal"); ++p; }
  bool take(char c) { if (peek() != c) return false; ++p; return true; }
  bool takeWord(const char* w) {
    ws();
    size_t n = std::strlen(w);
    if (s.compare(p, n, w) != 0) return false;
    p += n;
    return true;
  }
  bool atEnd() { ws(); return p >= s.size(); }
  long long integer() {
    ws();
    const char* b = s.c_str() + p;
    char* e = nullptr;
    long long v = std::strtoll(b, &e, 10);
    if (e == b) fail("expected an integer");
    p += static_cast<size_t>(e - b);
    return v;
  }
  double real() {
    ws();
    const char* b = s.c_str() + p;
    char* e = nullptr;
    double v = std::strtod(b, &e);
    if (e == b) fail("expected a number");
    p += static_cast<size_t>(e - b);
    return v;
  }
  std::string str() {
    expect('"');
    std::string out;
    while (p < s.size() && s[p] != '"') {
      if (s[p] == '\\' && p + 1 < s.size()) {
        ++p;
        out += s[p] == 'n' ? '\n' : s[p] == 't' ? '\t' : s[p];
      } else {
        out += s[p];
      }
      ++p;
    }
    expect('"');
    return out;
  }
};

template <class T> struct IsVector : std::false_type {};
template <class T, class A> struct IsVector<std::vector<T, A>> : std::true_type {};

template <class T> void read(Reader& r, T& out);

inline void readTree(Reader& r, TreeNode*& out) {
  r.expect('[');
  out = nullptr;
  if (r.take(']')) return;
  auto slot = [&r]() -> TreeNode* {
    if (r.takeWord("null")) return nullptr;
    return new TreeNode(static_cast<int>(r.integer()));
  };
  out = slot();
  if (!out) fail("tree literal must not start with null");
  std::vector<TreeNode*> level{out};  // parents in level order; null slots are not stored
  size_t parent = 0;
  bool wantLeft = true;
  while (r.take(',')) {
    if (parent >= level.size()) fail("tree literal has more nodes than parents");
    TreeNode* made = slot();
    (wantLeft ? level[parent]->left : level[parent]->right) = made;
    if (made) level.push_back(made);
    if (!wantLeft) ++parent;
    wantLeft = !wantLeft;
  }
  r.expect(']');
}

// Nodes of the most recently read list, and whether the input used a position suffix (identity mode).
// Cyclic list: [3,2,0,-4]@1 links the tail back to index 1; @-1 means no cycle.
// Shared tail (second list of a pair): [5,6]^1 links the tail to index 1 of the PREVIOUS list; ^-1 means
// the lists are disjoint. In identity mode a returned ListNode* prints as its index in the base list
// (-1 for null); a node that only the second list owns prints as "b<index>" so it fails as a wrong answer.
inline std::vector<ListNode*>& listNodes() { static std::vector<ListNode*> v; return v; }
inline std::vector<ListNode*>& prevListNodes() { static std::vector<ListNode*> v; return v; }
inline std::vector<ListNode*>& printBase() { static std::vector<ListNode*> v; return v; }
inline std::vector<ListNode*>& printExtra() { static std::vector<ListNode*> v; return v; }
inline bool& listCyclic() { static bool b = false; return b; }

inline void readList(Reader& r, ListNode*& out) {
  r.expect('[');
  out = nullptr;
  ListNode* tail = nullptr;
  auto& nodes = listNodes();
  prevListNodes() = nodes;
  nodes.clear();
  listCyclic() = false;
  if (!r.take(']')) {
    do {
      ListNode* n = new ListNode(static_cast<int>(r.integer()));
      if (tail) tail->next = n; else out = n;
      tail = n;
      nodes.push_back(n);
    } while (r.take(','));
    r.expect(']');
  }
  if (r.take('@')) {
    const long long pos = r.integer();
    if (pos < -1 || pos >= static_cast<long long>(nodes.size())) fail("cycle position out of range");
    if (pos >= 0) tail->next = nodes[static_cast<size_t>(pos)];
    printBase() = nodes;
    printExtra().clear();
    listCyclic() = true;  // '@' present: results print as indexes, even when the list has no cycle
  } else if (r.take('^')) {
    const auto& base = prevListNodes();
    const long long pos = r.integer();
    if (pos < -1 || pos >= static_cast<long long>(base.size())) fail("shared position out of range");
    if (pos >= 0) {
      ListNode* shared = base[static_cast<size_t>(pos)];
      if (tail) tail->next = shared; else out = shared;
    }
    printBase() = base;
    printExtra() = nodes;
    listCyclic() = true;
  }
}

#ifdef LCH_RANDOM_NODE
// Random-pointer list: [[7,null],[13,0],[11,4]] is [val, index of random target or null] per node.
// The originals are remembered (with their expected links) so the printer can reject a copy that
// reuses an original node and a solution that damages the original list.
struct RandomOriginal { std::vector<Node*> nodes; std::vector<long long> randoms; };
inline RandomOriginal& randomOriginal() { static RandomOriginal o; return o; }

inline void readRandomList(Reader& r, Node*& out) {
  r.expect('[');
  out = nullptr;
  auto& orig = randomOriginal();
  orig.nodes.clear();
  orig.randoms.clear();
  if (r.take(']')) return;
  do {
    r.expect('[');
    Node* n = new Node(static_cast<int>(r.integer()));
    r.expect(',');
    orig.randoms.push_back(r.takeWord("null") ? -1 : r.integer());
    r.expect(']');
    if (!orig.nodes.empty()) orig.nodes.back()->next = n;
    orig.nodes.push_back(n);
  } while (r.take(','));
  r.expect(']');
  for (size_t i = 0; i < orig.nodes.size(); ++i) {
    const long long to = orig.randoms[i];
    if (to < -1 || to >= static_cast<long long>(orig.nodes.size())) fail("random index out of range");
    if (to >= 0) orig.nodes[i]->random = orig.nodes[static_cast<size_t>(to)];
  }
  out = orig.nodes[0];
}
#endif

#ifdef LCH_GRAPH_NODE
// Adjacency list, 1-indexed like LeetCode: [[2,4],[1,3],[2,4],[1,3]]. Reads node 1 (null if empty).
inline void readGraph(Reader& r, Node*& out) {
  std::vector<std::vector<int>> adj;
  read(r, adj);
  out = nullptr;
  if (adj.empty()) return;
  std::vector<Node*> nodes(adj.size() + 1, nullptr);
  for (size_t i = 1; i <= adj.size(); ++i) nodes[i] = new Node(static_cast<int>(i));
  for (size_t i = 0; i < adj.size(); ++i)
    for (int to : adj[i]) {
      if (to < 1 || static_cast<size_t>(to) > adj.size()) fail("graph neighbour out of range");
      nodes[i + 1]->neighbors.push_back(nodes[to]);
    }
  out = nodes[1];
}
#endif

template <class T> void read(Reader& r, T& out) {
  if constexpr (std::is_same_v<T, bool>) {
    if (r.takeWord("true")) out = true;
    else if (r.takeWord("false")) out = false;
    else fail("expected true or false");
  } else if constexpr (std::is_same_v<T, char>) {
    std::string s = r.str();
    if (s.size() != 1) fail("expected a one-character string");
    out = s[0];
  } else if constexpr (std::is_integral_v<T>) {
    out = static_cast<T>(r.integer());
  } else if constexpr (std::is_floating_point_v<T>) {
    out = static_cast<T>(r.real());
  } else if constexpr (std::is_same_v<T, std::string>) {
    out = r.str();
  } else if constexpr (std::is_same_v<T, ListNode*>) {
    readList(r, out);
  } else if constexpr (std::is_same_v<T, TreeNode*>) {
    readTree(r, out);
#ifdef LCH_GRAPH_NODE
  } else if constexpr (std::is_same_v<T, Node*>) {
    readGraph(r, out);
#endif
#ifdef LCH_RANDOM_NODE
  } else if constexpr (std::is_same_v<T, Node*>) {
    readRandomList(r, out);
#endif
  } else if constexpr (IsVector<T>::value) {
    out.clear();
    r.expect('[');
    if (r.take(']')) return;
    do {
      typename T::value_type item{};
      read(r, item);
      out.push_back(std::move(item));
    } while (r.take(','));
    r.expect(']');
  } else {
    static_assert(sizeof(T) == 0, "lch::read: unsupported type");
  }
}

template <class T> void print(std::string& out, const T& v);

inline void printString(std::string& out, const std::string& s) {
  out += '"';
  for (char c : s) {
    if (c == '"') out += "\\\"";
    else if (c == '\\') out += "\\\\";
    else if (c == '\n') out += "\\n";
    else if (c == '\t') out += "\\t";
    else out += c;
  }
  out += '"';
}

inline void printReal(std::string& out, double d) {
  if (std::isnan(d) || std::isinf(d)) fail("cannot print a non-finite number");
  char buf[40];
  std::snprintf(buf, sizeof buf, "%.10g", d);
  out += buf;
}

inline void printTree(std::string& out, const TreeNode* root) {
  std::vector<std::string> items;
  std::queue<const TreeNode*> q;
  q.push(root);
  while (!q.empty()) {
    const TreeNode* n = q.front();
    q.pop();
    if (!n) { items.push_back("null"); continue; }
    items.push_back(std::to_string(n->val));
    q.push(n->left);
    q.push(n->right);
  }
  while (!items.empty() && items.back() == "null") items.pop_back();
  out += '[';
  for (size_t i = 0; i < items.size(); ++i) { if (i) out += ','; out += items[i]; }
  out += ']';
}

inline void printList(std::string& out, const ListNode* head) {
  if (listCyclic()) {
    // Identity mode: name the returned node by its position in the list(s) that were read.
    if (!head) { out += "-1"; return; }
    const auto& base = printBase();
    for (size_t i = 0; i < base.size(); ++i)
      if (base[i] == head) { out += std::to_string(i); return; }
    const auto& extra = printExtra();
    for (size_t i = 0; i < extra.size(); ++i)
      if (extra[i] == head) { out += "b" + std::to_string(i); return; }
    fail("returned node does not belong to the list");
  }
  out += '[';
  bool first = true;
  size_t guard = 0;
  for (const ListNode* n = head; n; n = n->next) {
    if (++guard > 10000000) fail("linked list is cyclic or too long to print");
    if (!first) out += ',';
    first = false;
    out += std::to_string(n->val);
  }
  out += ']';
}

#ifdef LCH_RANDOM_NODE
// Prints the copy in the input format. A copy that reuses an original node, a random pointer that
// leaves the copy, a cyclic copy, or a damaged original list prints a message, so it is a wrong answer.
inline void printRandomList(std::string& out, const Node* head) {
  const auto& orig = randomOriginal();
  for (size_t i = 0; i < orig.nodes.size(); ++i) {
    const Node* o = orig.nodes[i];
    const Node* wantNext = i + 1 < orig.nodes.size() ? orig.nodes[i + 1] : nullptr;
    const Node* wantRandom = orig.randoms[i] >= 0 ? orig.nodes[static_cast<size_t>(orig.randoms[i])] : nullptr;
    if (o->next != wantNext || o->random != wantRandom) { out += "\"the original list was modified\""; return; }
  }
  std::unordered_map<const Node*, size_t> index;
  std::vector<const Node*> order;
  for (const Node* n = head; n; n = n->next) {
    if (!index.emplace(n, order.size()).second) { out += "\"the copy is cyclic\""; return; }
    order.push_back(n);
  }
  std::unordered_map<const Node*, bool> isOriginal;
  for (const Node* o : orig.nodes) isOriginal[o] = true;
  for (const Node* n : order)
    if (isOriginal.count(n)) { out += "\"the copy reuses an original node\""; return; }
  out += '[';
  for (size_t i = 0; i < order.size(); ++i) {
    if (i) out += ',';
    out += '[' + std::to_string(order[i]->val) + ',';
    const Node* rnd = order[i]->random;
    if (!rnd) out += "null";
    else {
      auto it = index.find(rnd);
      if (it == index.end()) { out.clear(); out += "\"a random pointer leaves the copy\""; return; }
      out += std::to_string(it->second);
    }
    out += ']';
  }
  out += ']';
}
#endif

#ifdef LCH_GRAPH_NODE
// Adjacency list ordered by node value, so any traversal order of a correct clone prints alike.
inline void printGraph(std::string& out, const Node* start) {
  if (!start) { out += "[]"; return; }
  std::unordered_map<int, const Node*> byVal;
  std::queue<const Node*> q;
  q.push(start);
  byVal[start->val] = start;
  int maxVal = start->val;
  while (!q.empty()) {
    const Node* n = q.front();
    q.pop();
    for (const Node* m : n->neighbors)
      if (byVal.emplace(m->val, m).second) { q.push(m); if (m->val > maxVal) maxVal = m->val; }
  }
  out += '[';
  for (int v = 1; v <= maxVal; ++v) {
    if (v > 1) out += ',';
    out += '[';
    auto it = byVal.find(v);
    if (it != byVal.end()) {
      bool first = true;
      for (const Node* m : it->second->neighbors) { if (!first) out += ','; first = false; out += std::to_string(m->val); }
    }
    out += ']';
  }
  out += ']';
}
#endif

template <class T> void print(std::string& out, const T& v) {
  if constexpr (std::is_same_v<T, bool>) {
    out += v ? "true" : "false";
  } else if constexpr (std::is_same_v<T, char>) {
    printString(out, std::string(1, v));
  } else if constexpr (std::is_integral_v<T>) {
    out += std::to_string(v);
  } else if constexpr (std::is_floating_point_v<T>) {
    printReal(out, static_cast<double>(v));
  } else if constexpr (std::is_same_v<T, std::string>) {
    printString(out, v);
  } else if constexpr (std::is_same_v<T, ListNode*>) {
    printList(out, v);
  } else if constexpr (std::is_same_v<T, TreeNode*>) {
    printTree(out, v);
#ifdef LCH_GRAPH_NODE
  } else if constexpr (std::is_same_v<T, Node*>) {
    printGraph(out, v);
#endif
#ifdef LCH_RANDOM_NODE
  } else if constexpr (std::is_same_v<T, Node*>) {
    printRandomList(out, v);
#endif
  } else if constexpr (IsVector<T>::value) {
    out += '[';
    bool first = true;
    for (const auto& item : v) { if (!first) out += ','; first = false; print(out, item); }
    out += ']';
  } else {
    static_assert(sizeof(T) == 0, "lch::print: unsupported type");
  }
}

}  // namespace lch

#endif  // LCH_HARNESS_H
`,k="judge: ",l=/^[A-Za-z_]\w*$/;function m(a){return a.replace(/\bconst\b/g,"").replace(/&/g,"").replace(/\s+/g," ").trim()}let n=`#include <bits/stdc++.h>
using namespace std;
`,o=`
template <class T> static void readArg(T& v) {
  std::string line;
  if (!lch::readLine(line)) lch::fail("missing input line");
  lch::Reader r(line);
  lch::read(r, v);
}
`;function p(a,b){return`${a}lch::print(out, ${b});
`}function q(a){return`${a.length}
${a.map(a=>a.join("\n")).join("\n")}
`}function r(a){let b=new s(a),c=b.value();if(b.ws(),!b.done())throw Error(`unexpected '${b.peek()}' at ${b.pos}`);return c}class s{s;pos;constructor(a){this.s=a,this.pos=0}done(){return this.pos>=this.s.length}peek(){return this.s[this.pos]??""}ws(){for(;/\s/.test(this.peek())&&!this.done();)this.pos++}value(){this.ws();let a=this.peek();if("["===a)return this.array();if('"'===a)return this.string();if(this.s.startsWith("null",this.pos))return this.pos+=4,null;if(this.s.startsWith("true",this.pos))return this.pos+=4,!0;if(this.s.startsWith("false",this.pos))return this.pos+=5,!1;let b=/^-?\d+(\.\d+)?([eE][+-]?\d+)?/.exec(this.s.slice(this.pos));if(!b)throw Error(this.done()?"unexpected end":`unexpected '${a}' at ${this.pos}`);return this.pos+=b[0].length,Number(b[0])}array(){this.pos++;let a=[];if(this.ws(),"]"===this.peek())return this.pos++,a;for(;;){a.push(this.value()),this.ws();let b=this.peek();if(this.pos++,"]"===b)return a;if(","!==b)throw Error(`expected ',' or ']' at ${this.pos-1}`)}}string(){this.pos++;let a="";for(;!this.done()&&'"'!==this.peek();){if("\\"===this.peek()){this.pos++;let b=this.peek();a+="n"===b?"\n":"t"===b?"	":b}else a+=this.peek();this.pos++}if(this.done())throw Error("unterminated string");return this.pos++,a}}function t(a){try{return function a(b){return null===b?"null":"string"==typeof b?`"${b.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\t/g,"\\t")}"`:Array.isArray(b)?`[${b.map(a).join(",")}]`:String(b)}(r(a.trim()))}catch{return a.trim().split(/\s+/).join(" ")}}function u(a){try{let b=r(a.trim());return Array.isArray(b)&&b.every(a=>Number.isInteger(a))?b:null}catch{return null}}let v={"strict-wiggle":(a,b)=>{let c=u(a.split("\n")[0]),d=u(b);if(!c)throw Error("strict-wiggle: the test input is not a list of integers");if(!d)return"The output is not a list of integers.";if(d.length!==c.length)return`Expected ${c.length} values, got ${d.length}.`;let e=new Map;for(let a of c)e.set(a,(e.get(a)??0)+1);for(let a of d){let b=e.get(a)??0;if(0===b)return`Not a rearrangement of the input: ${a} appears too many times.`;e.set(a,b-1)}for(let a=1;a<d.length;a++){let[b,c]=[d[a-1],d[a]];if(a%2==1?b>=c:b<=c)return`The pattern breaks at index ${a}: ${c} must be ${a%2==1?"greater":"less"} than ${b}.`}return null}};function w(a,b,c={}){var d,e,f,g,h;if("TLE"===b.status)return{verdict:"TLE",wallMs:b.wallMs,reason:"Time limit exceeded: try a better complexity."};if("RE"===b.status){let a;return{verdict:"RE",wallMs:b.wallMs,reason:(d=b.detail,e=b.stderr,(a=`${d}
${e}`.toLowerCase()).includes("stack overflow")||a.includes("call stack")?"Stack overflow: your recursion is too deep or never stops.":a.includes("out of bounds")||a.includes("memory access")?"Out-of-bounds access: an index or iterator went outside its container.":a.includes("unreachable")||a.includes("abort")||a.includes("assert")?"The program aborted: a null pointer was used, an assertion failed, or something like .at()/pop ran on an empty container.":a.includes("divide")||a.includes("division")?"Division by zero.":a.includes("memory")&&a.includes("grow")?"Out of memory.":"Runtime error: the program crashed. Check indices, null pointers and empty containers.")}}if(c.checker){let d=(f=c.checker,g=a.input,h=b.stdout,v[f](g,h));return null===d?{verdict:"AC",wallMs:b.wallMs}:{verdict:"WA",wallMs:b.wallMs,got:b.stdout.trim(),expected:a.expected.trim(),anyValid:!0,reason:d}}if(function(a,b,c){let d,e;if(void 0===c)return t(a)===t(b);try{d=r(a.trim()),e=r(b.trim())}catch{return!1}return function a(b,c,d){return"number"==typeof b&&"number"==typeof c?Math.abs(b-c)<=d*Math.max(1,Math.abs(b)):Array.isArray(b)&&Array.isArray(c)?b.length===c.length&&b.every((b,e)=>a(b,c[e],d)):b===c}(d,e,c)}(a.expected,b.stdout,c.floatTol))return{verdict:"AC",wallMs:b.wallMs};let i=b.stdout.trim();return i.startsWith(k)?{verdict:"WA",wallMs:b.wallMs,got:i,expected:a.expected.trim(),reason:`Rejected by the judge: ${i.slice(k.length)}.`}:{verdict:"WA",wallMs:b.wallMs,got:i,expected:a.expected.trim(),reason:"Wrong answer."}}function x(a){return a.input.split("\n")}a.s(["f",0,async function(a,b,c,d,e){var f;let g,r,s=function(a,b,c={}){var d,e,f,g;let h,i,q,r,s,t,u,v,w,x=["design"===a.kind?a.className:a.name,...("design"===(g=a).kind?[...g.ctor,...g.methods.flatMap(a=>a.params)]:g.params).map(a=>a.name)];for(let b of("interactive"===a.kind&&x.push(a.probe.name,a.probe.param.name,...a.hidden.map(a=>a.name)),x))if(!l.test(b))throw Error(`bad identifier '${b}'`);for(let b of"design"===a.kind?a.methods:[a]){if(!l.test(b.name))throw Error(`bad identifier '${b.name}'`);if("void"===b.returns.trim()&&!b.outParam&&"design"!==a.kind)throw Error(`void ${b.name} needs outParam`);if(b.outParam&&!b.params.some(a=>a.name===b.outParam))throw Error(`outParam '${b.outParam}' is not a parameter of ${b.name}`)}let y=("interactive"!==a.kind&&a.graphNode?"#define LCH_GRAPH_NODE 1\n":"")+("function"===a.kind&&a.randomNode?"#define LCH_RANDOM_NODE 1\n":""),z="function"===a.kind?(h=`sol.${a.name}(${a.params.map(a=>a.name).join(", ")})`,i="void"===a.returns.trim()?`    ${h};
${p("    ",a.outParam)}`:`    auto result = ${h};
${p("    ","result")}`,`${o}
int main() {
  std::ios::sync_with_stdio(false);
  std::string header;
  if (!lch::readLine(header)) lch::fail("missing test count");
  const int tests = std::atoi(header.c_str());
  for (int t = 0; t < tests; ++t) {
${d=a.params,e="    ",f=a=>`readArg(${a.name});`,d.map(a=>`${e}${m(a.type)} ${a.name}{};
${e}${f(a)}
`).join("")}    ${a.className??"Solution"} sol;
    std::string out;
${i}    std::puts(out.c_str());
  }
  return 0;
}
`):"design"===a.kind?(q=a=>a.map((a,b)=>`${b?"        args.expect(',');\n":""}        ${m(a.type)} ${a.name}{};
        lch::read(args, ${a.name});
`).join(""),r=a.ctor.map(a=>a.name).join(", "),s=a.methods.map(a=>{let b=`obj->${a.name}(${a.params.map(a=>a.name).join(", ")})`,c="void"===a.returns.trim()?`        ${b};
        out += "null";
`:`        auto result = ${b};
${p("        ","result")}`;return`      } else if (ops[i] == "${a.name}") {
        if (!obj) lch::fail("method called before construction");
${q(a.params)}${c}`}),`${o}
int main() {
  std::ios::sync_with_stdio(false);
  std::string header;
  if (!lch::readLine(header)) lch::fail("missing test count");
  const int tests = std::atoi(header.c_str());
  for (int t = 0; t < tests; ++t) {
    std::vector<std::string> ops;
    readArg(ops);
    std::string argsLine;
    if (!lch::readLine(argsLine)) lch::fail("missing arguments line");
    lch::Reader args(argsLine);
    args.expect('[');
    std::unique_ptr<${a.className}> obj;
    std::string out = "[";
    for (size_t i = 0; i < ops.size(); ++i) {
      if (i) { args.expect(','); out += ','; }
      args.expect('[');
      if (ops[i] == "${a.className}") {
${q(a.ctor)}        obj = std::make_unique<${a.className}>(${r});
        out += "null";
${s.join("")}      } else {
        lch::fail("unknown operation");
      }
      args.expect(']');
    }
    out += ']';
    std::puts(out.c_str());
  }
  return 0;
}
`):(t=`sol.${a.name}(${a.params.map(a=>a.name).join(", ")})`,u=[...a.params,...a.hidden].map(a=>`    readArg(lch_judge::${a.name});
`).join(""),v=a.params.map(a=>`    ${m(a.type)} ${a.name} = lch_judge::${a.name};
`).join(""),w="void"===a.returns.trim()?`    ${t};
${p("    ",a.outParam)}`:`    auto result = ${t};
${p("    ","result")}`,`${o}
int main() {
  std::ios::sync_with_stdio(false);
  std::string header;
  if (!lch::readLine(header)) lch::fail("missing test count");
  const int tests = std::atoi(header.c_str());
  for (int t = 0; t < tests; ++t) {
${u}    lch_judge::reset();
${v}    ${a.className??"Solution"} sol;
    std::string out;
${w}    std::puts(out.c_str());
    std::fprintf(stderr, "lch-probes %lld %lld\\n", lch_judge::probes, lch_judge::budget);
  }
  return 0;
}
`),A="interactive"===a.kind?`#line 1 "judge.cpp"
${function(a,b){let c=[...a.params,...a.hidden].map(a=>`  ${m(a.type)} ${a.name}{};
`).join(""),{probe:d}=a,e=b.unlimitedProbes?"LLONG_MAX":`static_cast<long long>(${a.budget})`;return`namespace lch_judge {
${c}  long long probes = 0;
  long long budget = 0;
  // Smallest k with 2^k >= n (0 for n <= 1).
  inline long long ceilLog2(long long n) { long long k = 0; while ((1LL << k) < n) ++k; return k; }
  [[noreturn]] inline void stop(const std::string& why) {
    std::printf("${k}%s\\n", why.c_str());
    std::fflush(stdout);
    std::exit(0);
  }
  inline void reset() { probes = 0; budget = ${e}; }
}  // namespace lch_judge

${d.returns} ${d.name}(${m(d.param.type)} ${d.param.name}) {
  using namespace lch_judge;
  if (!(${a.valid})) stop("${d.name}(" + std::to_string(${d.param.name}) + ") is outside the allowed range");
  if (++probes > budget) stop("probe budget exceeded: more than " + std::to_string(budget) + " calls to ${d.name} (${a.budgetText})");
  return ${a.reply};
}
`}(a,c)}`:"";return`${y}${n}${j}
${A}#line 1 "solution.cpp"
${b}
#line 1 "driver.cpp"
${z}`}(a,b),t=await e.compile(s);if(!t.ok||!t.wasm)return{verdict:"CE",failedAt:null,outcomes:[],maxMs:0,diagnostics:t.diagnostics,firstError:function(a,b=0){return function(a,b=0){let c=[];for(let d of a.matchAll(i)){let a=d[3].trim();c.push({line:Number(d[1])-b,column:Number(d[2]),message:a,entry:h.find(b=>b.pattern.test(a))??null})}return c}(a,b)[0]??null}(t.diagnostics),compileMs:t.timings.compileMs};let u=t.wasm,v={floatTol:d.floatTol,checker:"function"===a.kind?a.checker:void 0},y=d.batchCapMs??2e4,z=await e.run(u,q(c.map(x)),Math.min(y,d.timeLimitMs*c.length)),A=[],B=async()=>{let a=[];for(let b of c){let c=w(b,await e.run(u,q([x(b)]),d.timeLimitMs),v);if(a.push(c),"AC"!==c.verdict)break}return a},C="interactive"===a.kind&&"ok"===z.status?function(a){let b,c=0;for(let d of a.matchAll(/^lch-probes (\d+) (\d+)$/gm)){let a={used:Number(d[1]),budget:Number(d[2]),test:c++},e=a=>a.budget-a.used;(!b||e(a)<e(b)||e(a)===e(b)&&a.used>b.used)&&(b=a)}return b}(z.stderr):void 0;if("ok"===z.status){let a=z.stdout.split("\n"),b=Math.round(z.wallMs/Math.max(1,c.length));if(c.forEach((c,d)=>A.push(w(c,{...z,stdout:a[d]??"",wallMs:b},v))),a.filter(a=>""!==a).length<c.length){let d=A.findIndex((b,d)=>"AC"===b.verdict&&(a[d]??"")===""&&""!==c[d].expected.trim());d>=0&&(A[d]={verdict:"RE",wallMs:b,reason:"The program produced no output for this test."})}z.wallMs>d.timeLimitMs&&A.every(a=>"AC"===a.verdict)&&(A=await B())}else A=await B();return{...(g=(f=A).reduce((a,b)=>Math.max(a,b.wallMs),0),(r=f.findIndex(a=>"AC"!==a.verdict))<0?{verdict:"AC",failedAt:null,maxMs:g}:{verdict:f[r].verdict,failedAt:r,maxMs:g}),outcomes:A,compileMs:t.timings.compileMs,...C?{probes:C}:{}}}],64517)}]);