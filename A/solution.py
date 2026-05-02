"""Task A: Mystic Waves — alternating sum x, -x, x, ..."""


def total_energy(x: int, n: int) -> int:
    # Odd n leaves one unpaired x; even n pairs cancel to 0.
    return x if n % 2 == 1 else 0


def main() -> None:
    t = int(input())
    for _ in range(t):
        x, n = map(int, input().split())
        print(total_energy(x, n))


if __name__ == "__main__":
    main()
