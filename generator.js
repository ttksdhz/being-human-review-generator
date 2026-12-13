// Being Human: One-Line Product Review Generator
// No dependencies, no network. Seeded RNG (mulberry32).
// Usage:
//   node generator.js        one random review
//   node generator.js 42     reproducible review for seed 42
//   node generator.js 42 5   five reviews for seed 42
//
// Every review is ONE sentence of at most 25 words and closes with a
// star rating like "— one star."

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Each template is a function of rng returning one review string.
// The submission line is template #1, a fixed variant, so the
// generator can genuinely produce it.
const TEMPLATES = [
  // 1. The submission line (back pain / on hold).
  () =>
    'Waited forty minutes on hold with my own body just to find out the back pain is "probably stress" — one star.',
  // 2. Knees.
  (rng) =>
    `My knees started ${pick(rng, [
      "creaking",
      "clicking",
      "complaining",
    ])} at ${pick(rng, ["twenty-five", "thirty", "twenty-eight"])} and nobody warned me — two stars.`,
  // 3. Sleep.
  (rng) =>
    `Slept ${pick(rng, ["eight", "nine", "ten"])} hours and woke up somehow more tired than before — two stars.`,
  // 4. Passwords.
  () =>
    'Requires a password with a capital, a number, a symbol, and my firstborn, then forgets it anyway — one star.',
  // 5. Taxes.
  () =>
    'Apparently I owe money for the privilege of earning money, and the forms are in riddles — one star.',
  // 6. Back pain, general.
  (rng) =>
    `Sneezed ${pick(rng, ["once", "twice"])} and my back filed for early retirement — one star.`,
  // 7. Puberty.
  () =>
    'Puberty arrived unannounced, rearranged everything, and left the instructions blank — two stars.',
  // 8. Mondays.
  () =>
    'Monday shows up every single week like it owns the place, and nobody can cancel it — one star.',
  // 9. Socks.
  () =>
    'Bought socks in pairs, yet the dryer keeps eating one like it pays rent — two stars.',
  // 10. Adulthood.
  () =>
    'Adulthood is just paying bills and pretending the instruction manual was not lost — two stars.',
  // 11. Memory.
  (rng) =>
    `Walked into a room ${pick(rng, ["three", "four", "five"])} times today and forgot why every single time — two stars.`,
  // 12. Hangovers / aging.
  () =>
    'Two drinks now cost me an entire next day, and my body sends the invoice at dawn — one star.',
  // 13. Hair.
  () =>
    'Hair grows everywhere except where I actually want it, and it never asks permission — two stars.',
  // 14. Cooking.
  () =>
    'Followed the recipe exactly and still ended up with something the smoke alarm reviewed first — two stars.',
  // 15. Exercise.
  () =>
    'Climbed one flight of stairs and my legs acted like I had run a marathon — two stars.',
  // 16. Weather / joints.
  () =>
    'My joints now predict rain better than the forecast, and nobody pays them for it — three stars.',
  // 17. Phones / attention.
  () =>
    'Picked up my phone for one thing and lost forty minutes to absolutely nothing — two stars.',
  // 18. Meetings.
  () =>
    'Sat through a meeting that could have been an email, and the email would have been shorter — one star.',
  // 19. Laundry.
  () =>
    'Did the laundry, folded the laundry, and somehow still have a chair full of clothes — two stars.',
  // 20. Getting older.
  () =>
    'Getting older means exciting plans now include staying home and being thrilled about it — three stars.',
];

function generate(rng) {
  const template = pick(rng, TEMPLATES);
  return template(rng);
}

function main() {
  const args = process.argv.slice(2);
  const seedArg = args[0];
  const countArg = args[1];
  const seed = seedArg === undefined ? (Math.random() * 0xffffffff) >>> 0 : Number(seedArg) >>> 0;
  const count = countArg === undefined ? 1 : Math.max(1, Math.floor(Number(countArg)));
  const rng = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    console.log(generate(rng));
  }
}

main();
