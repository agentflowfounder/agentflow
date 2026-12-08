import { createFileRoute, Link } from "@tanstack/react-router";
import { SpecImage } from "@/components/site/SpecImage";

const TITLE = "About Jerry Pippin (1939-2015) - The Jerry Pippin Show";
const DESC = "Jerry Pippin, Muskogee broadcaster who took his radio career online in 1999 and built one of the early on-demand internet radio archives.";

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jerry Pippin",
    birthDate: "1939-11-25",
    deathDate: "2015-03-02",
    homeLocation: { "@type": "Place", name: "Muskogee, Oklahoma" },
    jobTitle: "Broadcaster",
    award: "Trail Blazer Award, Bare Bones International Independent Film Festival (2003)",
    url: "https://www.jerrypippin.com",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Jerry Pippin Productions",
    email: "jerry@jerrypippin.com",
    url: "https://www.jerrypippin.com",
    address: { "@type": "PostalAddress", postOfficeBoxNumber: "333", addressLocality: "Muskogee", addressRegion: "OK", postalCode: "74402", addressCountry: "US" },
    founder: { "@type": "Person", name: "Jerry Pippin" },
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: ld.map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  }),
  component: AboutPage,
});

const timeline = [
  { year: "1939", title: "Born in Muskogee", text: "Jerry Pippin was born November 25, 1939, in Muskogee, Oklahoma." },
  { year: "1950s", title: "A groupie turned announcer", text: "As a junior high student he hung around Muskogee's radio stations KBIX and KMUS. After a couple of years they gave him a job, and he became one of the youngest announcers in KBIX history while attending Northeastern State University in Tahlequah." },
  { year: "1961", title: "US Army", text: "He joined the Army and was stationed in the San Francisco Bay area, where he first saw stand-up comedy and found a second love besides radio." },
  { year: "1967", title: "Radio owner, then Hollywood", text: "Back in Muskogee he became part-owner and manager of KMMM-FM. He preferred performing to the business side, sold the station and returned to California to pursue acting and comedy." },
  { year: "1980s", title: "Stand-up comedy", text: "As half of the comedy team Pippin and Sessions he played comedy clubs across the country and went on to own clubs in Tulsa, Little Rock, Lincoln and Arlington. He also syndicated The Comedy Minute and The Comedy Radio Network." },
  { year: "1987", title: "Las Vegas", text: "A KVEG offer brought him back to broadcasting as an interview show host. His syndicated show reached listeners nationwide, and his own network grew to a claimed 189 affiliates." },
  { year: "1998", title: "Home to Oklahoma", text: "He returned to Oklahoma with air shifts at the oldies station KOMA in Oklahoma City and at KOOL-FM in Tulsa." },
  { year: "1999", title: "Begins internet radio", text: "On Halloween 1999 he returned to KBIX in Muskogee, which was streaming over the internet, with a variety format of news and talk, oldies and personality radio. His on-demand, 24/7 internet radio at jerrypippin.com followed." },
  { year: "2000-01", title: "UFOs, the paranormal and Elvis", text: "In 2000 he added UFO, paranormal and Elvis programming. In 2001 the show was voted Best Specialty Radio Program by the Oklahoma Broadcasters Association." },
  { year: "2003", title: "Trail Blazer Award", text: "Jerry received the Trail Blazer Award at the Fourth Annual Bare Bones International Independent Film Festival for promoting Arts and Entertainment." },
  { year: "2008", title: "A renewed pledge", text: "He renewed his promise to offer objective, entertaining radio mixed with multimedia presentations. One of his heroes was Edward R. Murrow." },
  { year: "2015", title: "The archive stays open", text: "Jerry passed away March 2, 2015. Jane Swartley and Roberta Scott keep the archive open so listeners can still hear his shows.", current: true },
];

const team = [
  { name: "Jane Swartley", initials: "JS", role: "Keeps the website open and fixes broken links." },
  { name: "Roberta Scott", initials: "RS", role: "Jerry's producer and photographer." },
  { name: "Bostonred", initials: "B", role: "Broadcast partner for 15 years; replays and tributes." },
];

const btn = "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-semibold";

function AboutPage() {
  return (
    <>
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <p className="font-semibold uppercase tracking-wide text-gold">About Jerry</p>
            <h1 className="mt-3">Jerry Pippin, 1939-2015</h1>
            <p className="mt-5 text-xl">
              A Muskogee broadcaster who took his radio career online in November 1999 and built one of the early on-demand internet radio archives.
            </p>
          </div>
          <SpecImage id="IMG-ABOUT-01" priority className="rounded-xl" />
        </div>
      </section>

      <section aria-labelledby="story" className="mx-auto max-w-4xl px-4 py-16">
        <h2 id="story">His story</h2>
        <figure className="mt-8 max-w-xl">
          <img src="/site/jerry-studio.webp" width={470} height={272} loading="lazy" alt="Jerry Pippin at the mixing board in his radio studio" className="w-full rounded-xl border border-border" />
          <figcaption className="mt-2 text-base text-muted-foreground">Jerry in the studio.</figcaption>
        </figure>
        <ol className="mt-8 border-l-2 border-navy/40 pl-8">
          {timeline.map((t) => (
            <li key={t.year} className="relative pb-10 last:pb-0">
              <span aria-hidden className={`absolute -left-[41px] top-2 size-4 rounded-full border-2 ${t.current ? "border-gold bg-gold" : "border-navy bg-background"}`} />
              <span className={`inline-block rounded-full px-3 py-0.5 font-heading font-bold ${t.current ? "bg-gold text-gold-foreground" : "bg-navy text-navy-foreground"}`}>{t.year}</span>
              <h3 className="mt-2 text-2xl">{t.title}</h3>
              <p className="mt-1 text-lg">{t.text}</p>
            </li>
          ))}
        </ol>
        <blockquote className="mt-12 border-l-4 border-gold pl-6 text-xl italic">
          "Why do I continue when most people have retired? It's this situation that I have, I have developed a voice of independence from big media restrictions yet our audience has reached big media proportions."
          <footer className="mt-2 text-base not-italic text-muted-foreground">Jerry Pippin</footer>
        </blockquote>
      </section>

      <section aria-labelledby="recognition" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 id="recognition">Recognition</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <article className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-2xl">Oklahoma Broadcasters Association</h3>
            <p className="mt-2 text-lg">Special recognition for Jerry's "Memories of the 20th Century" programs.</p>
          </article>
          <article className="rounded-xl border border-border bg-card p-6">
            <h3 className="text-2xl">Trail Blazer Award, 2003</h3>
            <p className="mt-2 text-lg">Fourth Annual Bare Bones International Independent Film Festival, for promoting Arts and Entertainment.</p>
          </article>
          <figure>
            <img src="/site/jerry-festival.webp" width={1600} height={1313} loading="lazy" alt="Jerry Pippin smiling with two friends at a film festival event" className="w-full rounded-xl border border-border" />
            <figcaption className="mt-2 text-base text-muted-foreground">Jerry with friends at a film festival event.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="hometown" className="border-y border-border bg-tint">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <SpecImage id="IMG-ABOUT-02" className="rounded-xl" />
          <div>
            <h2 id="hometown">Home town</h2>
            <p className="mt-4 text-lg">
              Jerry's mother loved Honor Heights Park in Muskogee, Oklahoma. Jerry featured it in the slideshow "Autumn in Muskogee", with Roberta Scott's photos of the park in November.
            </p>
            <Link to="/shows/$slug" params={{ slug: "autumn-in-muskogee" }} className={`${btn} mt-6 bg-navy text-navy-foreground hover:brightness-110`}>
              Watch Autumn in Muskogee
            </Link>
          </div>
        </div>
      </section>

      <section id="1999" aria-labelledby="article-1999" className="mx-auto max-w-4xl scroll-mt-4 px-4 py-16">
        <h2 id="article-1999">The 1999 article</h2>
        <p className="mt-4 text-lg">
          November 25, 1939 is Jerry's birthdate. In November of 1999 he had just begun his internet adventures and, on the eve of that birthday, wrote about his plans for the future. Some information is dated, but it is kept as he wrote it. - Jane Swartley
        </p>
        <div className="mt-6 rounded-xl border-2 border-border bg-card p-8 text-muted-foreground">[Paste the 1999 article text here]</div>
      </section>

      <section aria-labelledby="pippin-place" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-2">
          <SpecImage id="IMG-ABOUT-04" className="rounded-none border-0" />
          <div className="flex flex-col justify-center p-6 md:p-10">
            <h2 id="pippin-place" className="text-3xl">Pippin Place</h2>
            <p className="mt-3 text-xl">Opinions are a dime a dozen - but with Jerry's opinion column, they are free.</p>
            <Link to="/pippin-place" className={`${btn} mt-6 self-start bg-gold text-gold-foreground hover:brightness-95`}>Visit Pippin Place</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="team" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 id="team">Keeping the archive alive</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {team.map((p) => (
            <li key={p.name} className="rounded-xl border border-border bg-card p-6">
              <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-navy font-heading text-2xl font-extrabold text-navy-foreground">{p.initials}</span>
              <h3 className="mt-4 text-2xl">{p.name}</h3>
              <p className="mt-1 text-lg">{p.role}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg">
          Contact: <a href="mailto:jerry@jerrypippin.com" className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">jerry@jerrypippin.com</a>
        </p>
      </section>

      <section className="border-y border-border bg-tint">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-12">
          <h2 className="text-3xl">Hear Jerry again</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/shows" className={`${btn} bg-navy text-navy-foreground hover:brightness-110`}>Start listening</Link>
            <Link to="/highlights" hash="memories" className={`${btn} border border-foreground/30 bg-card hover:bg-background`}>Share a memory</Link>
          </div>
        </div>
      </section>
    </>
  );
}
