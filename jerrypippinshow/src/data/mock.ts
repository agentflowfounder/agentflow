// Typed mock content. Shapes mirror the future SQLite tables; read it only through src/lib/api.ts.
export interface Show {
  id: string;
  slug: string;
  title: string;
  collection: string; // Collection.slug, or "highlights"
  airDate: string | null; // ISO date; null = [TBD]
  host: string | null;
  guest: string | null;
  network: string | null;
  format: string | null; // e.g. "Live broadcast", "Replay", "Slideshow video"
  durationSec: number | null;
  audioUrl: string;
  description: string;
  transcript?: string;
  imageId: string;
}

export interface Collection {
  slug: string;
  name: string;
  blurb: string;
  imageId: string;
}

export interface Highlight {
  id: string;
  slug: string;
  tag: string;
  title: string;
  body: string;
  meta: string;
  cta: string;
  imageId: string;
  showSlug: string; // Show.slug this highlight opens
}

export const collections: Collection[] = [
  { slug: "ancient-mysteries", name: "Ancient Mysteries", blurb: "Lost civilizations, ruins and riddles of the past.", imageId: "IMG-HOME-03" },
  { slug: "conspiracies", name: "Conspiracies (CON-Files)", blurb: "The stories behind the official stories.", imageId: "IMG-HOME-04" },
  { slug: "elvis", name: "Elvis", blurb: "Conversations about the King and his legacy.", imageId: "IMG-HOME-05" },
  { slug: "headline-news", name: "Headline News", blurb: "Jerry's take on the news of the day.", imageId: "IMG-HOME-06" },
  { slug: "irn-downloads", name: "IRN Downloads", blurb: "Shows from the Inception Radio Network.", imageId: "IMG-HOME-07" },
  { slug: "kbix", name: "KBIX", blurb: "Broadcasts from Muskogee's hometown station.", imageId: "IMG-HOME-08" },
  { slug: "memories", name: "Memories", blurb: "Tributes, remembrances and stories of years gone by.", imageId: "IMG-HOME-09" },
  { slug: "para-zone", name: "Para-Zone", blurb: "Ghosts, hauntings and the unexplained.", imageId: "IMG-HOME-10" },
  { slug: "potpourri", name: "Potpourri", blurb: "A little bit of everything Jerry loved to talk about.", imageId: "IMG-HOME-11" },
  { slug: "ufo-files", name: "UFO Files", blurb: "Sightings, researchers and late-night UFO talk.", imageId: "IMG-HOME-12" },
];

const AUDIO = "/audio/sample.mp3"; // placeholder until real MP3 links are supplied
const TBD = "[TBD]";

export const shows: Show[] = [
  { id: "show-1", slug: "larry-dicken-ufo-researcher-illnesses", title: "Jerry talks with Larry Dicken about the illnesses striking UFO researchers", collection: "ufo-files", airDate: "2014-10-06", host: "Jerry Pippin", guest: "Larry Dicken", network: "Inception Radio Network", format: "Live broadcast", durationSec: 1200, audioUrl: AUDIO, description: "An unusual number of UFO researchers and people in related fields have passed away in the past couple of years plus others are seriously ill with unexplained symptoms. What is going on?", imageId: "IMG-HOME-12" },
  { id: "show-2", slug: "why-jerry-does-ufo-shows", title: "Why Jerry does UFO shows", collection: "ufo-files", airDate: "2013-11-04", host: "Jerry Pippin", guest: null, network: null, format: "Live broadcast", durationSec: null, audioUrl: AUDIO, description: "Jerry explains the scientific odds that other worlds exist, with over 1,000 exoplanets already discovered by astronomers.", imageId: "IMG-HOME-12" },
  { id: "show-3", slug: "a-jerry-pippin-fourth-of-july", title: "A Jerry Pippin Fourth of July", collection: "highlights", airDate: "2015-07-04", host: "Bostonred", guest: null, network: null, format: null, durationSec: 2640, audioUrl: AUDIO, description: "A special show dedicated to Jerry, our broadcast partner for 15 years. Jerry talks about the state of comedy in America and its effect on the national political conversation.", imageId: "IMG-SHOW-02" },
  { id: "show-4", slug: "jerry-remembers-jerry-wilhite", title: "Jerry remembers his friend Jerry Wilhite", collection: "memories", airDate: null, host: "Jerry Pippin", guest: null, network: null, format: "Replay", durationSec: null, audioUrl: AUDIO, description: "A tribute to his friend of 60-plus years. They met as children in Sunday School and stayed involved in business ventures and friendship activities.", imageId: "IMG-HOME-09" },
  { id: "show-5", slug: "jerry-remembers-walter-cronkite", title: "Jerry remembers Walter Cronkite", collection: "memories", airDate: "2015-11-26", host: "Jerry Pippin", guest: null, network: null, format: "Replay", durationSec: null, audioUrl: AUDIO, description: "Jerry looks back on Walter Cronkite, the CBS Evening News anchor often called the most trusted man in America.", imageId: "IMG-HOME-09" },
  { id: "show-6", slug: "christmas-2015", title: "Christmas 2015", collection: "highlights", airDate: null, host: "Bostonred", guest: null, network: null, format: "Replay", durationSec: null, audioUrl: AUDIO, description: TBD, imageId: "IMG-SHOW-02" },
  { id: "show-7", slug: "same-sex-marriage-in-oklahoma", title: "Same-sex marriage in Oklahoma", collection: "headline-news", airDate: "2014-10-06", host: "Jerry Pippin", guest: null, network: null, format: null, durationSec: null, audioUrl: AUDIO, description: TBD, imageId: "IMG-HOME-06" },
  { id: "show-8", slug: "autumn-in-muskogee", title: "Autumn in Muskogee", collection: "potpourri", airDate: null, host: null, guest: null, network: null, format: "Slideshow video", durationSec: null, audioUrl: AUDIO, description: "November at Honor Heights Park. Roberta Scott's photos set to Autumn Leaves, in memory of Jerry's mother.", imageId: "IMG-HOME-11" },
];

export const featuredShowSlug = "larry-dicken-ufo-researcher-illnesses";

export const highlights: Highlight[] = [
  { id: "h1", slug: "jerry-remembers-jerry-wilhite", tag: "Tribute", title: "Jerry remembers Jerry Wilhite", body: "Bostonred replays Jerry's tribute to his friend of 60-plus years, from Sunday School in Muskogee to a lifetime of business ventures.", meta: "Replay", cta: "Listen", imageId: "IMG-HIGH-01", showSlug: "jerry-remembers-jerry-wilhite" },
  { id: "h2", slug: "jerry-remembers-walter-cronkite", tag: "Tribute", title: "Jerry remembers Walter Cronkite", body: "Jerry looks back on the CBS Evening News anchor often called the most trusted man in America.", meta: "Replay, Nov 2015", cta: "Listen", imageId: "IMG-HIGH-02", showSlug: "jerry-remembers-walter-cronkite" },
  { id: "h3", slug: "a-jerry-pippin-fourth-of-july", tag: "Special", title: "A Jerry Pippin Fourth of July", body: "Bostonred's dedication to his broadcast partner of 15 years. Jerry on comedy and the national political conversation.", meta: "July 4, 2015, 44 min", cta: "Listen", imageId: "IMG-HIGH-03", showSlug: "a-jerry-pippin-fourth-of-july" },
  { id: "h4", slug: "autumn-in-muskogee", tag: "Slideshow", title: "Autumn in Muskogee", body: "Roberta Scott's photos of Honor Heights Park in November, set to Autumn Leaves. One of Jerry's mother's favorite places.", meta: "Video", cta: "Watch", imageId: "IMG-HIGH-04", showSlug: "autumn-in-muskogee" },
  { id: "h5", slug: "why-jerry-does-ufo-shows", tag: "UFO Files", title: "Why Jerry does UFO shows", body: "The scientific odds that other worlds exist, with over 1,000 exoplanets already discovered.", meta: "Live, Nov 4, 2013", cta: "Listen", imageId: "IMG-HIGH-05", showSlug: "why-jerry-does-ufo-shows" },
  { id: "h6", slug: "christmas-2015", tag: "Memories", title: "Christmas 2015", body: "A holiday replay from Jerry's longtime broadcast partner Bostonred.", meta: "Replay", cta: "Listen", imageId: "IMG-HIGH-06", showSlug: "christmas-2015" },
];

export interface Column {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  excerpt: string;
  body: string[];
  readMinutes: number;
  imageId: string;
}

// [TBD] These six dates (1999–2014) and reading times are sample values,
// not verified publication facts. Replace them when the original texts arrive.
export const columns: Column[] = [
  "1999-11-01", "2002-04-15", "2005-08-20", "2008-03-10", "2011-09-05", "2014-10-06",
].map((publishedAt, index) => ({
  id: `column-${index + 1}`,
  slug: `column-${index + 1}`,
  title: `[Column title ${index + 1}]`,
  publishedAt,
  excerpt: "[Excerpt from the original column]",
  body: ["[Paste the column text here]", "[Paste the column text here]"],
  readMinutes: 1,
  imageId: "IMG-PIP-02",
}));
