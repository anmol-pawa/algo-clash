## Nudge
Two marchers from the same listed clan look identical. Do you need to move individual marchers, or is it enough to know how many each listed clan has?

## Approach
Handle the two groups separately. For the listed clans, a tally of 26 letters is all you need. For everyone else, think about how to leave their order alone instead of trying to restore it later.

## Key insight
Count every letter. For each clan in `order`, append that many copies of its letter. Then walk through `parade` once more and append each marcher whose clan is not listed: a single left-to-right pass keeps their relative order for free.
