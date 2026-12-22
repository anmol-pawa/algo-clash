# Parade Order

At the steppes festival every marcher wears a lowercase letter for their clan. The string `parade` lists the marchers in the order they turned up. The festival marshal's list, `order`, names some of the clans, each at most once, in the order they must march.

Rearrange the marchers so that:

1. Marchers from the listed clans come first, clan by clan, in the order given by `order`.
2. Marchers from clans that are **not** listed follow at the back, in the **same relative order** in which they turned up.

Return the rearranged parade. Every marcher takes part, and a listed clan may have no marchers at all.

## Examples

- `order = "hd"`, `parade = "dachshund"` gives `"hhddacsun"` (both `h`, both `d`, then `a c s u n` as they arrived).
- `order = "zyx"`, `parade = "xyzzy"` gives `"zzyyx"`.
- `order = "q"`, `parade = "banner"` gives `"banner"`.

## Constraints

- `1 <= order.size() <= 26`
- `1 <= parade.size() <= 100000`
- `order` and `parade` contain only lowercase English letters
- the letters of `order` are distinct
