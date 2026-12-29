export type Language = "en" | "tok";

type Strings = {
  languageName: string;
  alphabet: string;
  hashInput: string;
  changeLetter: string;
  play: string;
  back: string;
  next: string;
  trustedRoot: string;
  yourRoot: string;
  restore: string;
  spoilHint: string;
  fileSize: string;
  proofSize: string;
  pageLabel: (page: number) => string;
  treeLabel: string;
  sampleText: string;
  pages: string[];
  heroStatus: (changed: number, scribbledPages: number) => string;
  flipStatus: (flipped: number | null) => string;
  buildSteps: string[];
  rootsMatch: string;
  rootsDiffer: (pages: number[]) => string;
  compareNext: string;
  startOver: string;
  diffIntro: string;
  diffStep: (comparisons: number, matches: boolean) => string;
  diffFound: (page: number, comparisons: number) => string;
  climb: string;
  climbAgain: string;
  useFake: string;
  useReal: string;
  proofIntro: (page: number) => string;
  proofStep: (levelsLeft: number) => string;
  proofValid: (page: number) => string;
  proofInvalid: string;
  proofBytes: (bytes: number) => string;
  number: (value: number) => string;
};

export const strings: Record<Language, Strings> = {
  en: {
    languageName: "English",
    alphabet: "abcdefghijklmnopqrstuvwxyz",
    hashInput: "Type something",
    changeLetter: "Change a letter",
    play: "Play",
    back: "Back",
    next: "Next",
    trustedRoot: "Trusted root",
    yourRoot: "Your root",
    restore: "Restore the chunks",
    spoilHint: "Tap a chunk to tamper with it!",
    fileSize: "Chunks in the file",
    proofSize: "Hashes in a proof",
    pageLabel: (i) => `Chunk ${i}`,
    treeLabel: "Merkle tree diagram",
    sampleText: "the cat sat on the mat",
    pages: [
      "A cat found a box.",
      "The box was warm.",
      "The cat stayed forever.",
      "Nobody got their box back.",
    ],
    heroStatus: (n, p) => (p ? `${n} hashes changed!` : "No hashes changed."),
    flipStatus: (n) =>
      n === null ? "Now change something." : `${n} of 256 bits flipped.`,
    buildSteps: [
      "We have four chunks in total.",
      "Each chunk gets its own hash.",
      "We combine hashes two at a time, then hash those.",
      "At the root, the single hash represents all chunks.",
    ],
    rootsMatch: "The roots match, so every chunk must match as well!",
    rootsDiffer: (p) =>
      `The roots don't match; changed chunks: ${p.join(", ")}.`,
    compareNext: "Compare next",
    startOver: "Start over",
    diffIntro: "Something in this file is wrong; start at the root.",
    diffStep: (n, m) =>
      `${m ? "Matches, so you can skip everything below it." : "Doesn't match, continue."} Comparisons: ${n}.`,
    diffFound: (p, n) => `Found it: chunk ${p}, after ${n} comparisons.`,
    climb: "Climb",
    climbAgain: "Climb again",
    useFake: "Use a fake chunk",
    useReal: "Use the real chunk",
    proofIntro: (i) =>
      `You have chunk ${i} and three neighboring hashes (dashed); you don't know the rest.`,
    proofStep: (n) =>
      `Combine it with its neighbor, then hash it again - ${n === 1 ? "one more level" : "two more levels"} to go.`,
    proofValid: (i) => `Your root matches, so chunk ${i} is in the file!`,
    proofInvalid:
      "Your root doesn't match, meaning either the chunk or the proof was fake.",
    proofBytes: (b) =>
      `You only need ${b} bytes to prove that a chunk belongs.`,
    number: (n) => n.toLocaleString("en-US"),
  },
  tok: {
    languageName: "toki pona",
    alphabet: "aeioujklmnpstw",
    hashInput: "o sitelen e toki",
    changeLetter: "o ante e sitelen wan",
    play: "o tawa",
    back: "o tawa monsi",
    next: "o tawa sinpin",
    trustedRoot: "sitelen lawa pona",
    yourRoot: "sitelen lawa sina",
    restore: "kipisi o kama pona sin",
    spoilHint: "sina luka e kipisi la, sina ante e ona!",
    fileSize: "kipisi lon lipu suli",
    proofSize: "sitelen poka lon nasin sewi",
    pageLabel: (i) => `kipisi nanpa ${i}`,
    treeLabel: "sitelen pi kasi Meko",
    sampleText: "soweli li lon supa len",
    pages: [
      "soweli li lukin e poki.",
      "poki li seli pona.",
      "soweli li awen lon tenpo ale.",
      "jan li kama jo ala e poki ona.",
    ],
    heroStatus: (n, p) =>
      p ? `sitelen lili ${n} li ante!` : "sitelen lili ala li ante.",
    flipStatus: (n) =>
      n === null ? "o ante e toki." : `leko 256 la, ${n} li ante.`,
    buildSteps: [
      "kipisi ale li 4.",
      "kipisi ale li kama jo e sitelen lili ona.",
      "mi poka e sitelen lili tu. mi pali e sitelen lili sin tan ona.",
      "sitelen lawa li wan taso, li sitelen pi kipisi ale.",
    ],
    rootsMatch: "sitelen lawa li sama. tan ni la, kipisi ale li sama kin!",
    rootsDiffer: (p) =>
      `sitelen lawa li sama ala; kipisi ni li ante: ${p.join(", ")}.`,
    compareNext: "o lukin e wan kama",
    startOver: "o open sin",
    diffIntro: "ijo li ike lon lipu suli ni; o open lon sitelen lawa.",
    diffStep: (n, m) =>
      `${m ? "ona li sama; sina wile ala lukin e anpa ale ona." : "ona li sama ala; o awen alasa."} tenpo lukin: ${n}.`,
    diffFound: (p, n) =>
      `mi alasa pona! kipisi nanpa ${p} li ike. tenpo lukin: ${n}.`,
    climb: "o tawa sewi",
    climbAgain: "o tawa sewi sin",
    useFake: "o kepeken kipisi pi lon ala",
    useReal: "o kepeken kipisi lon",
    proofIntro: (i) =>
      `sina jo e kipisi nanpa ${i} e sitelen poka 3 (selo ona li jo e lupa); sina sona ala e ijo ante.`,
    proofStep: (n) =>
      `o wan e ona e sitelen poka ona, o pali e sitelen lili sin - supa ${n} li awen.`,
    proofValid: (i) =>
      `sitelen lawa sina li sama. tan ni la, kipisi nanpa ${i} li lon lipu suli!`,
    proofInvalid:
      "sitelen lawa sina li sama ala. ni li toki e ni: kipisi li ike, anu nasin sewi li ike.",
    proofBytes: (b) =>
      `leko ${b * 8} taso li ken toki e ni: kipisi li lon lipu suli.`,
    number: (n) => String(n),
  },
};

const isLanguage = (value: string | undefined): value is Language =>
  value === "en" || value === "tok";

export const getStrings = (locale: string | undefined) =>
  strings[isLanguage(locale) ? locale : "en"];
