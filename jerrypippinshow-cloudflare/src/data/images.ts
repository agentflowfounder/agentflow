import { siteImages } from "./site-images";

// Maps an image id to a real URL, which replaces its placeholder. Filled in by `npm run images:optimize`;
// add other ids by hand (for example Jerry's portraits) with an entry such as "IMG-HOME-01": "/site/jerry.jpg".
export const images: Record<string, string> = {
  ...siteImages,
  // Jerry's real photos, built by `npm run images:portraits`. About reuses the home portrait.
  "IMG-HOME-01": "/site/IMG-HOME-01.webp",
  "IMG-ABOUT-01": "/site/IMG-HOME-01.webp",
  "IMG-HIGH-00": "/site/IMG-HIGH-00.webp",
};

export interface ImageSpec {
  width: number;
  height: number;
  format: string;
  falSize: string;
  model: string;
  prompt: string;
  alt: string;
}

const STYLE = "vintage photograph, 1970s film stock, warm faded color, soft grain, no text, no logos, no recognizable real people";
const MODEL = "fal-ai/flux-pro";
const card = (prompt: string, alt: string): ImageSpec => ({ width: 720, height: 480, format: "WebP", falSize: "custom 1152x768", model: MODEL, prompt: `${prompt}. Style: ${STYLE}`, alt });

export const imageSpecs: Record<string, ImageSpec> = {
  "IMG-CONT-01": { width: 1920, height: 600, format: "WebP", falSize: "aspect_ratio 21:9", model: MODEL, prompt: `Row of old brass mailboxes and a small-town post office window in warm afternoon light, shallow depth of field, 1970s film photograph, grain, no people, no readable text. Style: ${STYLE}`, alt: "Old brass mailboxes at a small-town post office" },
  "IMG-CONT-02": card("Stack of handwritten envelopes and a vintage telephone on a wooden desk, warm lamp light, 1970s film photograph, grain, no people, no readable text", "Handwritten envelopes and a vintage telephone on a wooden desk"),
  "IMG-PIP-01": { width: 1920, height: 600, format: "WebP", falSize: "aspect_ratio 21:9", model: MODEL, prompt: `Wide view of an old wooden writing desk by a window with a manual typewriter, a stack of typed pages, a coffee cup and reading glasses, soft morning light, 1970s film photograph, grain, no people, no readable text. Style: ${STYLE}`, alt: "An old wooden writing desk by a window" },
  "IMG-PIP-02": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Close view of typed paper rolled into a typewriter with soft shallow focus, warm window light, 1970s film photograph, grain, no readable text, no people. Style: ${STYLE}`, alt: "Typed paper rolled into a typewriter" },
  "IMG-HOME-01": { width: 800, height: 1000, format: "JPG", falSize: "custom 1024x1280", model: MODEL, prompt: `NOTE: use Jerry's real portrait from the old site here. Do NOT generate a face. Fallback prompt: Vintage radio studio, empty broadcast desk with a chrome ribbon microphone and headphones, warm lamp light, wood paneling, 1970s film photograph, soft grain, shallow depth of field. Style: ${STYLE}`, alt: "Jerry Pippin" },
  "IMG-HOME-02": { width: 600, height: 600, format: "WebP", falSize: "square_hd", model: MODEL, prompt: `Night field under a vast starry sky, one soft glowing light hovering above distant treeline, 1970s film photograph, faded color, grain, quiet and mysterious, no people. Style: ${STYLE}`, alt: "A soft light hovering over a treeline under a starry sky" },
  "IMG-HOME-03": card("Weathered stone ruins at dawn, carved pillars half covered in sand, vintage 1970s travel photograph, faded warm color, grain, no people", "Stone ruins at dawn"),
  "IMG-HOME-04": card("Dim office desk with scattered papers, a corkboard with red string and old photographs, desk lamp glow, 1970s film photograph, grain, no readable text, no people", "A corkboard with red string over a desk"),
  "IMG-HOME-05": card("Stack of vintage 45 rpm vinyl records beside a jukebox glowing in a 1950s diner, warm neon light, faded film photograph, grain, no people, no text", "Vinyl records beside a glowing jukebox"),
  "IMG-HOME-06": card("1970s television newsroom desk with a typewriter, old CRT monitors and stacked newspapers, warm light, film photograph, grain, no people, no readable text", "A 1970s newsroom desk"),
  "IMG-HOME-07": card("Vintage reel-to-reel tape recorder and chrome microphone on a studio table, warm lamp light, 1970s film photograph, grain, no people", "A reel-to-reel tape recorder and microphone"),
  "IMG-HOME-08": card("Tall red-and-white AM radio tower against a pale evening sky over flat Oklahoma farmland, 1970s film photograph, faded color, grain, no people", "A radio tower over Oklahoma farmland"),
  "IMG-HOME-09": card("Open family photo album and faded Polaroids on a wooden table beside a window with soft afternoon light, vintage film photograph, grain, no recognizable faces", "An open photo album with faded Polaroids"),
  "IMG-HOME-10": card("Foggy old forest path at dusk with a faint pale glow between the trees, vintage 1970s film photograph, grain, eerie but calm, no people", "A foggy forest path at dusk"),
  "IMG-HOME-11": card("Cluttered shelf of vintage radios, a record player, a camera and a globe, warm light, 1970s film photograph, grain, no people, no text", "A shelf of vintage radios and keepsakes"),
  "IMG-HOME-12": card("Wide desert plain at night with a long exposure star trail and a single hovering glow near the horizon, vintage film photograph, grain, no people", "A desert at night with star trails"),
  "IMG-SHOW-01": { width: 1920, height: 600, format: "WebP", falSize: "aspect_ratio 21:9", model: MODEL, prompt: `Wide empty vintage radio studio, rows of reel-to-reel tape machines, chrome microphone and soft amber lamp glow, shallow depth of field, 1970s film photograph, grain, quiet mood, no people. Style: ${STYLE}`, alt: "An empty vintage radio studio" },
  "IMG-SHOW-02": { width: 600, height: 600, format: "WebP", falSize: "square_hd", model: MODEL, prompt: `Close view of a chrome ribbon microphone in front of a glowing vintage radio dial, warm tones, 1970s film photograph, soft grain, centered composition, no text, no people. Style: ${STYLE}`, alt: "A chrome microphone in front of a glowing radio dial" },
  "IMG-ABOUT-01": { width: 800, height: 1000, format: "JPG", falSize: "custom 1024x1280", model: MODEL, prompt: "NOTE: use Jerry's real portrait from the old site (same file as IMG-HOME-01). Do NOT generate a face.", alt: "Portrait of Jerry Pippin" },
  "IMG-ABOUT-02": { width: 1200, height: 675, format: "WebP", falSize: "aspect_ratio 16:9", model: MODEL, prompt: `Hillside botanical garden in autumn overlooking a small Oklahoma town, azalea bushes and maple trees in red and gold, soft late sun, 1970s film photograph, faded color, grain, peaceful, no people. Style: ${STYLE}`, alt: "An autumn hillside garden overlooking a small town" },
  "IMG-ABOUT-03": card("Small bronze trophy on a wooden shelf beside a framed certificate with blurred unreadable text, warm lamp light, shallow depth of field, 1970s film photograph, grain, no people", "A small bronze trophy beside a framed certificate"),
  "IMG-ABOUT-04": card("Old manual typewriter with a blank sheet of paper, a coffee cup and reading glasses on a wooden desk by a window, warm morning light, 1970s film photograph, grain, no people", "A manual typewriter on a wooden desk"),
  "IMG-HIGH-00": { width: 800, height: 600, format: "JPG", falSize: "landscape_4_3", model: MODEL, prompt: `NOTE: use Jerry's real photo from the old site. Do NOT generate a face. Fallback prompt: Vintage broadcast desk with a chrome microphone and headphones in warm light, small framed photograph out of focus in the background, 1970s film photograph, grain, no people. Style: ${STYLE}`, alt: "Jerry Pippin" },
  "IMG-HIGH-01": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Small wooden-paneled Sunday School classroom with two empty child chairs by a sunny window, 1950s Oklahoma church, faded color film photograph, soft grain, nostalgic, no people. Style: ${STYLE}`, alt: "An empty Sunday School classroom" },
  "IMG-HIGH-02": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Glowing 1960s black-and-white television set on a wooden stand in a dim living room, empty armchair, warm lamp, film photograph, grain, no people on the screen, no text. Style: ${STYLE}`, alt: "A glowing 1960s television in a living room" },
  "IMG-HIGH-03": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Small-town Fourth of July evening, strings of flags and bunting across a main street, fireworks bursting over rooftops, vintage 1970s film photograph, grain, no recognizable faces. Style: ${STYLE}`, alt: "Fourth of July fireworks over a small town" },
  "IMG-HIGH-04": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Autumn park path covered in red and gold leaves beside a garden of azalea bushes, soft low sun, 1970s film photograph, faded color, grain, peaceful, no people. Style: ${STYLE}`, alt: "An autumn park path covered in leaves" },
  "IMG-HIGH-05": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Amateur telescope on a tripod in an open field under a dense Milky Way, faint glow on the horizon, 1970s film photograph, grain, quiet, no people. Style: ${STYLE}`, alt: "A telescope under the Milky Way" },
  "IMG-HIGH-06": { width: 800, height: 450, format: "WebP", falSize: "landscape_16_9", model: MODEL, prompt: `Vintage tabletop radio glowing beside a softly lit Christmas tree and wrapped gifts, warm interior, 1970s film photograph, faded color, grain, no people. Style: ${STYLE}`, alt: "A vintage radio beside a Christmas tree" },
};
