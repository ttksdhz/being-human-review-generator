# Being Human: One-Line Product Review Generator

A tiny Node.js program that prints one-line product reviews of being human. No dependencies, no network.

## Run

```sh
node generator.js        # one random review
node generator.js 42     # reproducible review for seed 42
node generator.js 42 5   # five reviews for seed 42
```

## Rules enforced

- Each review is **one sentence** of at most **25 words**.
- Each review closes with a star rating, e.g. `— one star.`
- **20 templates** across everyday-human angles: knees, sleep, passwords, taxes, back pain, puberty, Mondays, socks, adulthood, memory, hangovers, hair, cooking, exercise, weather, phones, meetings, laundry, and getting older.
- Seeded random generator (**mulberry32**): the same seed always produces the same reviews.

## Submission

The entry for the make.fun bounty **"Funniest One-Line Review of Being Human Wins"** is in `submission.txt`:

> Waited forty minutes on hold with my own body just to find out the back pain is "probably stress" — one star.

The generator can produce this exact line (it is one of the 20 templates).
