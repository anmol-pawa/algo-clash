import type { DialogueScript } from "./script";

/**
 * Original Recursion Ruins dialogue. Archivist Odo teaches recursion as induction (base case, trust the smaller
 * call, depth); Mason Yara carries the region's story beat (the Team Undefined grunt Overflow squared a seal's
 * power in a plain int until it wrapped negative, GDD §3) with the safe fast-power recipe, and sets up the
 * Mirror Wraith's "No borrowed mirrors" rule (GDD §5.5).
 */
export const RUINS_DIALOGUES: Record<string, DialogueScript> = {
  "ruins-odo": {
    id: "ruins-odo",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Archivist Odo",
        pages: [
          "Mind the courts. Each one is a smaller copy of the one around it, all the way down to a single rune pad in the middle. The builders wrote this temple as a recursion.",
          "A recursive function is a proof by induction. Prove the base case. Then assume the call on the smaller input is correct, and show you can finish the job with one more step.",
        ],
        choices: [
          { text: "How deep can the calls go?", next: "depth" },
          { text: "Thanks, Odo.", set: ["ruins.odo"] },
        ],
      },
      depth: {
        speaker: "Odo",
        pages: [
          "Every call waiting for its child keeps a frame on the stack. Halve the input each time and the stack is only about log n deep. Shrink it by one each time and it is n deep.",
          "A few megabytes of stack is typical, so a recursion a hundred thousand levels deep can crash where a loop would not. And if two calls solve the same subproblem, remember the answer. That is memoisation, and it turns the tree of calls into a short list.",
        ],
        set: ["ruins.odo"],
      },
      again: {
        speaker: "Archivist Odo", when: "ruins.odo",
        pages: ["The rune pads hum when a Structling is near. Find the base case first, then trust the call."],
      },
    },
  },
  "ruins-yara": {
    id: "ruins-yara",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Mason Yara",
        pages: [
          "Careful near the gate. A Team Undefined grunt called Overflow was here before you.",
          "He tried to charge the seal by squaring its power over and over, and he kept the number in a plain int. Past about two billion it wrapped around to a negative number and the seal cracked down the middle.",
        ],
        set: ["story.overflow"],
        choices: [
          { text: "How should he have done it?", next: "safe" },
          { text: "I'll watch for him.", set: ["ruins.yara"] },
        ],
      },
      safe: {
        speaker: "Yara",
        pages: [
          "Square and halve: x to the e is (x squared) to the e/2, times one more x when e is odd. That is O(log e) multiplications instead of e.",
          "Keep every value in a long long and take the modulus after every multiply. Two numbers below a billion and seven multiply to about 10^18, well under the long long limit of about 9.2 times 10^18.",
          "The Wraith behind this gate keeps a rule called No borrowed mirrors: no library sort or merge, no set or map to keep things ordered for you. Count across the seam inside your own merge.",
        ],
        set: ["ruins.yara"],
      },
      again: {
        speaker: "Mason Yara", when: "ruins.yara",
        pages: ["The Compiler Shard sits behind the Wraith's gate, past the base case. Split, solve, merge, and count as you merge."],
      },
    },
  },
};
