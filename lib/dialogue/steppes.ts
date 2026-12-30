import type { DialogueScript } from "./script";

/**
 * Original Sorting Steppes dialogue. Drover Bex reads the canyon as a bottom-up merge sort (eight bridges, three
 * plates), then gives the comparison lower bound and the tie rule that keeps a merge stable. Wagoner Maude carries
 * the region's story beat (the Team Undefined grunt Iterator Invalidator kept an iterator across a push_back that
 * reallocated, GDD §3), says what a sort does to iterators and indices, and sets up the Cogsorter Automaton's
 * "Stopped comparator" rule (GDD §5.5). Every factual claim is checked in tests/steppes-world.test.ts.
 */
export const STEPPES_DIALOGUES: Record<string, DialogueScript> = {
  "steppes-bex": {
    id: "steppes-bex",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Drover Bex",
        pages: [
          "Eight bridges, one animal on each. Cross any of them and you pass three brass plates before the gate. At every plate two sorted lines merge into one: eight lines become four, then two, then one.",
          "That is merge sort, built from the bottom up. Each pass moves every animal once, and n animals need log base two of n passes. Multiply them and you get n log n.",
        ],
        choices: [
          { text: "Could a cleverer sort beat that?", next: "limit" },
          { text: "Thanks, Bex.", set: ["steppes.bex"] },
        ],
      },
      limit: {
        speaker: "Bex",
        pages: [
          "Not if all it does is compare pairs. Eight animals can stand in 40,320 orders, and fifteen yes-or-no answers can only tell 32,768 of them apart. So some line-up always needs a sixteenth question.",
          "One more habit. When two animals tie at a plate, let the one from the left trail go first. Equals then keep the order they arrived in, and that is all a stable sort means.",
        ],
        set: ["steppes.bex"],
      },
      again: {
        speaker: "Drover Bex", when: "steppes.bex",
        pages: ["The tall grass rustles when a Structling is near. Before you write a loop, ask which order would make the problem easy."],
      },
    },
  },
  "steppes-maude": {
    id: "steppes-maude",
    start: "hello",
    nodes: {
      hello: {
        speaker: "Wagoner Maude",
        pages: [
          "Have you seen my lead ox? A Team Undefined grunt called Iterator Invalidator was meant to be watching her.",
          "He pointed an iterator at her, then used push_back to add a stray. The vector was full, so it moved the whole herd to a bigger pen. His iterator still points into the old one, and reading it is undefined behaviour.",
        ],
        set: ["story.iterator"],
        choices: [
          { text: "How do I keep track of her?", next: "safe" },
          { text: "I'll keep an eye out.", set: ["steppes.maude"] },
        ],
      },
      safe: {
        speaker: "Maude",
        pages: [
          "Remember her index and push_back cannot hurt you. A sort still can: the index and the iterator both stay valid, but a different animal may be standing there. So sort pairs of value and brand, and look for the brand.",
          "Take the same care when you erase inside a loop. Write it = herd.erase(it), and only step forward when you did not erase.",
          "The Automaton up the canyon keeps a rule called Stopped comparator: no library sort, no container that orders itself, no function that calls itself. Work out each value's bucket from the value, then walk the buckets once.",
        ],
        set: ["steppes.maude"],
      },
      again: {
        speaker: "Wagoner Maude", when: "steppes.maude",
        pages: ["The Compiler Shard is past the third plate, inside the Cogsorter Works. When comparing is too slow, let the value tell you where it goes."],
      },
    },
  },
};
