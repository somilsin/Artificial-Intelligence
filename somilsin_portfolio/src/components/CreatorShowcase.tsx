import { useEffect, useState } from "react";

const creatorUrl = "https://somilsin.github.io/Artificial-Intelligence/my-creator-portfolio/";

export default function CreatorShowcase() {
  const [audience, setAudience] = useState<{ followers: number; followerDate: string; reels: { slug: string; displayed_views: string; checked_at: string }[] } | null>(null);
  const date = (value: string) => new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  useEffect(() => {
    let active = true;
    fetch(`${creatorUrl}metrics.json`, { cache: "no-cache" }).then(response => {
      if (!response.ok) throw new Error("Metrics unavailable");
      return response.json();
    }).then(metrics => {
      if (active && Number.isFinite(metrics.instagram?.total_followers) && Array.isArray(metrics.instagram_reels)) {
        setAudience({ followers: metrics.instagram.total_followers, followerDate: metrics.instagram.followers_checked_at || metrics.instagram.checked_at, reels: metrics.instagram_reels.filter((reel: { slug: string }) => ["connection", "solitude"].includes(reel.slug)).sort((a: { rank: number }, b: { rank: number }) => a.rank - b.rank) });
      }
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  const media = `${import.meta.env.BASE_URL}media/`;
  const links = [["Explore my creator portfolio", creatorUrl], ["Instagram", "https://www.instagram.com/yours_trulyhq/"], ["YouTube", "https://www.youtube.com/@YoursTrulyHQ"], ["AI explainer", "https://www.youtube.com/watch?v=Dd-k03EHi2s"], ["Brand collaborations", `${creatorUrl}#contact`]];
  return (
    <section id="creator" aria-labelledby="creator-title" className="relative scroll-mt-36 px-6 pt-24 md:px-12">
      <div className="mx-auto max-w-[1400px] border-t border-[color:var(--color-border)] pt-10">
        <div className="reveal grid items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-[color:var(--color-primary)]">My creator portfolio · Visual stories and explainers</p>
            <h2 id="creator-title" className="serif-display mt-5 text-5xl leading-[1.02] md:text-7xl">Yours<em className="text-[color:var(--color-primary)]">TrulyHQ</em>.</h2>
            <p className="serif-italic-accent mt-5 text-xl md:text-2xl">A world worth feeling.</p>
          </div>
          <p className="prose-editorial max-w-xl md:col-span-5">I make visual stories about the worlds around us and the feelings within us. Explore the graphite worlds, watch an AI explainer or find a story we could make together.</p>
        </div>
        <figure className="reveal mt-10">
          <video controls playsInline preload="none" poster={`${media}creator-trailer-poster.jpg`} aria-label="YoursTrulyHQ creator portfolio trailer, 24 seconds, silent" className="aspect-video w-full rounded-sm border border-[color:var(--color-border)] bg-[#181813]">
            <source src={`${media}creator-trailer.mp4`} type="video/mp4" />
            <track kind="captions" src={`${media}creator-trailer.vtt`} srcLang="en" label="English titles" />
            <a href={`${media}creator-trailer.mp4`}>Watch the creator trailer</a>
          </video>
          <figcaption className="mt-4 flex flex-wrap justify-between gap-3 text-sm text-[color:var(--color-foreground)]/65">
            <span>24 second visual introduction · silent reel montage · digitally created visuals with generative assistance</span>
            <a href={`${media}creator-trailer-transcript.txt`} className="underline underline-offset-4">Read the trailer transcript ↗</a>
          </figcaption>
        </figure>
        <div className="reveal mt-8 flex flex-wrap gap-3" aria-label="Creator portfolio destinations">
          {links.map(([label, href], i) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`rounded-sm border px-5 py-3 eyebrow transition-opacity hover:opacity-75 ${i === 0 ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]" : "border-[color:var(--color-border)] text-[color:var(--color-foreground)]"}`}>{label} ↗</a>)}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[["Emotions", "Small stories about connection, solitude and finding the courage to keep going."], ["Space", "Cosmic scale and familiar feelings, brought together through a graphite aesthetic."], ["Curiosity", "AI and science explainers on Pencil Science by YoursTrulyHQ."]].map(([title, text]) => <div key={title} className="reveal border-t border-[color:var(--color-border)] pt-6"><h3 className="serif-display text-3xl">{title}</h3><p className="prose-editorial mt-4">{text}</p></div>)}
        </div>
        {audience && <p className="mt-8 text-sm leading-relaxed text-[color:var(--color-foreground)]/65" data-creator-audience>My Instagram audience: {audience.followers.toLocaleString("en-GB")} followers, checked {date(audience.followerDate)}. {audience.reels.map(reel => <span key={reel.slug}>{reel.slug[0].toUpperCase() + reel.slug.slice(1)}: {reel.displayed_views} lifetime views, checked {date(reel.checked_at)}. </span>)}<a className="underline underline-offset-4" href={`${creatorUrl}metrics.json`}>View the dated metrics ↗</a></p>}
        <p className="reveal mt-8 text-sm leading-relaxed text-[color:var(--color-foreground)]/65">My creator portfolio includes dated audience figures, selected public videos and contact details for collaborations.</p>
      </div>
    </section>
  );
}
