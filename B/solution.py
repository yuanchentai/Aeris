"""Task B: CargoCraft — min/max craft count for 4a + 6b = n."""

from typing import Optional, Tuple


def fleet_bounds(n: int) -> Optional[Tuple[int, int]]:
    # Need non-negative integers a, b with 4a + 6b = n, crafts = a + b = k.
    # a = (6k - n) / 2, b = (n - 4k) / 2 require n even and n/6 <= k <= n/4.
    if n % 2 != 0:
        return None
    lo = (n + 5) // 6  # ceil(n / 6)
    hi = n // 4  # floor(n / 4)
    if lo > hi:
        return None
    return (lo, hi)


def main() -> None:
    t = int(input())
    for _ in range(t):
        n = int(input())
        r = fleet_bounds(n)
        if r is None:
            print(-1)
        else:
            print(r[0], r[1])


if __name__ == "__main__":
    main()
