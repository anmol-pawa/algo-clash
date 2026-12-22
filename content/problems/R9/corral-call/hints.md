## Nudge
A herd always enters together, so what are you really putting in order: animals or herds? How many herds can there be?

## Approach
Count the animals of each brand with a hash map. The called herds can be written out by walking the list. That leaves the uncalled herds, which need a sort with two rules.

## Key insight
Erase each called brand from the map as you write it out, so the map ends up holding exactly the uncalled herds. Move those into a vector of `(brand, size)` pairs and sort it: larger size first, and for equal sizes, smaller brand first. Then write each herd out `size` times.
