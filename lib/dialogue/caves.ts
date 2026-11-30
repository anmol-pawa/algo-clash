import type { DialogueScript } from "./script";

/**
 * Original Chainlink Caves dialogue. Pell teaches walking a list and the fast/slow pointers; Tamsin carries the
 * region's story beat (the Team Undefined grunt Dangler left a dangling pointer in the great chain, GDD §2) and
 * sets up the Matriarch's "Bound links" rule (GDD §5.5).
 */
export const CAVES_DIALOGUES: Record<string, DialogueScript> = {
  "caves-pell": {
    id: "caves-pell",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Delver Pell",
        pages: [
          "Watch your step. Every glowing pad on this path is a node, and the iron between pads is its next pointer. You follow it one link at a time: there is no jumping straight to the fifth pad.",
          "That is the linked-list trade. Splicing a node in or out is O(1) once you hold its neighbour, but reaching the k-th node costs O(k).",
        ],
        choices: [
          { text: "How do I find the middle without counting?", next: "fastslow" },
          { text: "Thanks, Pell.", set: ["caves.pell"] },
        ],
      },
      fastslow: {
        speaker: "Pell",
        pages: [
          "Send two walkers from the head. The slow one moves one pad per step, the fast one two. When the fast one runs out of path, the slow one is standing on the middle.",
          "If the path loops back on itself, the fast walker laps the slow one and they meet inside the loop. Put one back at the head, move both one pad at a time, and they meet again exactly at the loop's entrance. O(n) time, O(1) extra space.",
        ],
        set: ["caves.pell"],
      },
      again: {
        speaker: "Delver Pell", when: "caves.pell",
        pages: ["The pads hum when a Structling is near. Stand on one and see what answers."],
      },
    },
  },
  "caves-tamsin": {
    id: "caves-tamsin",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Keeper Tamsin",
        pages: [
          "You came down from Stackspire? Then you just missed him: a Team Undefined grunt called Dangler.",
          "He deleted a link in the middle of the great chain and kept walking with his pointer to it. Everything after that link went dark, and his pointer now points at freed memory. Use it and anything can happen.",
        ],
        set: ["story.dangler"],
        choices: [
          { text: "How do I cut a link safely?", next: "safe" },
          { text: "I'll watch for him.", set: ["caves.tamsin"] },
        ],
      },
      safe: {
        speaker: "Tamsin",
        pages: [
          "Hold the node before the one you remove. Put a dummy node in front of the head and even the first node has one.",
          "Point prev->next past the victim first, then free it, and never touch that pointer again.",
          "The Matriarch behind this gate keeps a rule she calls Bound links: no containers, no new nodes, no copying values in and out. Rewire the nodes you are given with a few pointers and O(1) extra space.",
        ],
        set: ["caves.tamsin"],
      },
      again: {
        speaker: "Keeper Tamsin", when: "caves.tamsin",
        pages: ["The Compiler Shard sits behind the Matriarch's gate, at the head of the chain. Rewire, don't rebuild."],
      },
    },
  },
};
