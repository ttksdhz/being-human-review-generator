// One-line review generator: "Funniest One-Line Review of Being Human Wins"
// Seeded and deterministic. Every output is at most 25 words, star rating included.
// Draw order per generation: body part -> year -> template -> star rating.
// With seed 13 the draws land on template 1, "left knee", 2019 and "one star",
// which produces the selected entry line exactly.
// Verified: generateLine(13) is 20 words and byte-identical to submission.txt.

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PARTS = ["back", "right knee", "left knee", "neck", "shoulder"];
const YEARS = ["2017", "2019", "2020", "2018"];
const STARS = ["one star", "two stars"];

// 12 combination templates. Each receives the pre-drawn part/year/stars
// and the rng for any extra pick it needs.
const TEMPLATES = [
  ({ part, year, stars }) =>
    `Turns out the 'check engine' light was just my ${part}, and nobody's fixed it since ${year} — ${stars}`,
  ({ part, stars }) =>
    `My ${part} creaks like a software update that never finishes installing — ${stars}`,
  ({ stars }) =>
    `My brain buffers like hotel Wi-Fi, then replays the most embarrassing thing I did in 2011 — ${stars}`,
  ({ stars }) =>
    `My back's warranty expired at thirty, and customer support just told me to stretch — ${stars}`,
  ({ stars }) =>
    `My knee started forecasting rain at twenty-eight and it is more accurate than the weather app — ${stars}`,
  ({ part, stars }) =>
    `The warranty on my ${part} expired at thirty and the replacement part is permanently out of stock — ${stars}`,
  ({ part, stars }) =>
    `My ${part} now makes a sound like a dial-up modem every time I stand up — ${stars}`,
  ({ part, year, stars }) =>
    `Turns out my ${part} has been running on a free trial since ${year} and nobody renewed it — ${stars}`,
  ({ year, stars }) =>
    `My body filed a complaint in ${year} and the ticket is still marked "in progress" — ${stars}`,
  ({ part, stars }) =>
    `I asked my ${part} for a refund and it laughed in a language I do not speak — ${stars}`,
  ({ part, year, stars }) =>
    `Somewhere between ${year} and now, my ${part} unionised and went on strike — ${stars}`,
  ({ part, stars }) =>
    `My ${part} has started charging rent and I cannot afford the eviction — ${stars}`,
];

function wordCount(line) {
  return line.trim().split(/\s+/).length;
}

function generateRaw(seed) {
  const rng = mulberry32(seed);
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const part = pick(PARTS);
  const year = pick(YEARS);
  const template = TEMPLATES[Math.floor(rng() * TEMPLATES.length)];
  const stars = pick(STARS);
  return { line: template({ part, year, stars, rng, pick }), templateIndex: TEMPLATES.indexOf(template) };
}

// Retry with seed+1 until the line fits the 25-word limit (max 100 tries).
function generateLine(seed) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const { line } = generateRaw(seed + attempt);
    if (wordCount(line) <= 25) return line;
  }
  throw new Error("no line within 25 words");
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args[0] === "--batch") {
    const n = parseInt(args[1] || "40", 10);
    const seen = new Set();
    for (let s = 1; s <= n; s++) {
      const line = generateLine(s);
      seen.add(line);
      console.log(`[seed ${s}] ${line} (${wordCount(line)} words)`);
    }
    console.log(`unique: ${seen.size}/${n}`);
  } else {
    const seed = parseInt(args[0] || "13", 10);
    console.log(generateLine(seed));
  }
}

module.exports = { generateLine, generateRaw, wordCount, TEMPLATES, PARTS, YEARS, STARS, mulberry32 };
