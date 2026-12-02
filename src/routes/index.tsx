import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Flower2, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { featuredGiftHash } from "@/data/featured-bouquet";
import blush from "@/assets/blush-romance.png.asset.json";
import sunny from "@/assets/sunny-meadow.png.asset.json";
import lavender from "@/assets/lavender-dream.png.asset.json";
import midnight from "@/assets/midnight-velvet.png.asset.json";
import white from "@/assets/white-elegance.png.asset.json";
import tuscan from "@/assets/tuscan-sunset.png.asset.json";

export const Route = createFileRoute("/")({
 head: () => ({
  meta: [
    { title: "Adey Digital — A Little Beauty, Just for You" },
    {
      name: "description",
      content: "Discover living 3D bouquets. Choose a ready-made arrangement or create your own thoughtful digital flower gift with Adey Digital."
    },
    { property: "og:title", content: "Adey Digital — A Little Beauty, Just for You" },
    {
      property: "og:description",
      content: "Flowers for every feeling. Explore interactive 3D bouquets and make something lovely for someone you love."
    },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://www.adeydigital.com/" },
    { property: "og:image", content: "https://www.adeydigital.com/og-image.jpg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Adey Digital — A Little Beauty, Just for You" },
    {
      name: "twitter:description",
      content: "Send an interactive 3D bouquet gift with a personal note."
    },
    { name: "twitter:image", content: "https://www.adeydigital.com/og-image.jpg" },
  ]
  }),
  component: Landing,
});

export const BOUQUETS = [
  { id: "blush-romance", name: "Blush Romance", note: "Blush roses · soft peonies", image: blush.url, mood: "Soft & romantic", tone: "rose" },
  { id: "sunny-meadow", name: "Sunny Meadow", note: "Sunflowers · daisies · golden tulips", image: sunny.url, mood: "Bright & joyful", tone: "sunny" },
  { id: "lavender-dream", name: "Lavender Dream", note: "Orchids · lilac tulips", image: lavender.url, mood: "Quiet & elegant", tone: "lilac" },
  { id: "midnight-velvet", name: "Midnight Velvet", note: "Burgundy roses · deep red peonies", image: midnight.url, mood: "Soft & romantic", tone: "mint" },
  { id: "white-elegance", name: "White Elegance", note: "White lilies · a clear glass vase", image: white.url, mood: "Quiet & elegant", tone: "neutral" },
  { id: "tuscan-sunset", name: "Tuscan Sunset", note: "Peach roses · coral tulips · orchids", image: tuscan.url, mood: "Bright & joyful", tone: "peach" },
];
const moods = ["All bouquets", "Soft & romantic", "Bright & joyful", "Quiet & elegant"];
function Landing() {
  const [mood, setMood] = useState("All bouquets");
  const collection = BOUQUETS.filter(b => mood === "All bouquets" || b.mood === mood);
  return (
    <main className="bloom-landing bg-background text-foreground">
      <header className="landing-header landing-width">
        <a href="/" className="landing-brand" aria-label="Adey Digital home"><Flower2 aria-hidden="true" /> Adey Digital<span className="brand-dot">®</span></a>
        <nav aria-label="Main navigation" className="landing-nav">
          <Button variant="ghost" asChild><a href="#bouquets">The collection</a></Button>
          <Button variant="ghost" asChild><a href="/studio">The atelier <ArrowUpRight /></a></Button>
        </nav>
        <Button asChild variant="outline" className="header-create"><a href="/studio">Create a bouquet <Flower2 /></a></Button>
      </header>

      <section className="center-hero landing-width" aria-labelledby="hero-title">
        <iframe src={`/bloom.html?embed=1${featuredGiftHash}`} title="Live interactive orchid bouquet" className="center-bouquet" />
        <p className="center-kicker">Digital flower atelier</p>
        <h1 id="hero-title" className="center-title">
          <span className="ct-l">Digital</span><span className="ct-r accent">flowers</span>
          <span className="ct-l">Real</span><span className="ct-r">feelings<em>.</em></span>
        </h1>
        <div className="center-copy">
          <p>Create an interactive 3D bouquet, add your personal message, and send someone a digital flower gift they'll never expect.</p>
          <Button size="lg" asChild className="build-bouquet"><a href="/studio">Create a gift. <ArrowUpRight /></a></Button>
          <span className="center-foot"><Heart size={12} /> Digitally arranged. Personally sent. Always in bloom.</span>
        </div>
      </section>

      <section id="bouquets" className="collection-section landing-width" aria-labelledby="collection-title">
        <div className="collection-heading"><div><p className="small-label">The collection</p><h2 id="collection-title">Pick a little happiness.</h2></div><span className="collection-count">Six bouquets. Endless reasons.</span></div>
        <div className="mood-filters" aria-label="Bouquet moods">{moods.map(item => <Button key={item} variant={mood === item ? "secondary" : "ghost"} onClick={() => setMood(item)} aria-pressed={mood === item}>{item}</Button>)}</div>
        <div className="bouquet-grid">{collection.map((b, i) => <article key={b.id} className="bouquet-item">
          <a href={`/collection/${b.id}`} className={`bouquet-image bouquet-tone-${b.tone}`} aria-label={`Open ${b.name} in 3D`}>
            <span className="bouquet-number">0{BOUQUETS.indexOf(b) + 1}</span>
            <iframe src={`/bloom.html?embed=1#view=${b.id}`} title={`${b.name} live 3D bouquet`} loading={i < 3 ? "eager" : "lazy"} className="bouquet-live" tabIndex={-1} />
            <span className="bouquet-price">100 ETB</span>
            <span className="bouquet-image-icon"><ArrowUpRight size={18} /></span>
          </a>
          <div className="bouquet-details"><div><h3>{b.name}</h3><p>{b.note}</p><p className="bouquet-price-line">100 ETB</p></div><Button variant="ghost" size="icon" asChild><a href={`/collection/${b.id}`} aria-label={`View ${b.name}`} title={`View ${b.name}`}><ArrowUpRight /></a></Button></div>
        </article>)}</div>
      </section>
      <section className="landing-note"><div className="landing-width"><Flower2 aria-hidden="true" /><p>Not just flowers.<br />A feeling, <span>beautifully kept.</span></p><Button asChild variant="outline"><a href="/studio">Make it personal <Sparkles /></a></Button></div></section>
      <footer className="landing-footer landing-width"><a href="/" className="landing-brand"><Flower2 /> Adey Digital</a><span>A little beauty, just for you.</span><Button variant="ghost" asChild><a href="/studio">Enter the atelier <ArrowUpRight /></a></Button></footer>
    </main>
  );
}
