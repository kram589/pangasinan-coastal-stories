 "use client";

import { useMemo, useState } from "react";
import { destinations } from "@/data/destinations";
import SiteHeader from "@/components/organisms/SiteHeader";
import SectionEyebrow from "@/components/atoms/SectionEyebrow";
import DestinationCard from "@/components/molecules/DestinationCard";
import FilterBar from "@/components/molecules/FilterBar";
import DestinationDetail from "@/components/organisms/DestinationDetail";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => destinations.filter(item => {
    const matchesQuery = `${item.name} ${item.location} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === "All" || item.category === category);
  }), [query, category]);

  return <main>
    <SiteHeader />
    <section className="hero">
      <div className="hero-copy">
        <SectionEyebrow>A field guide to the province</SectionEyebrow>
        <h1>Find your<br/><em>own</em> kind of<br/>Pangasinan.</h1>
        <p className="hero-description">Salt-air mornings, stories shaped by time, and quiet places worth taking the long way for.</p>
        <a className="round-link" href="#discover">Explore the guide <span>↘</span></a>
        <div className="hero-index"><strong>01 — 03</strong><span>CURATED PLACES / 2026</span></div>
      </div>
      <div className="hero-art">
        <img src="/images/hero-coast.svg" alt="Illustration of a tropical Pangasinan coastline" />
        <div className="hero-stamp"><span>THE</span><strong>WEST<br/>COAST</strong><small>PHILIPPINES</small></div>
        <p className="art-caption">A little farther<br/>is a lot more.</p>
      </div>
    </section>

    <section className="intro-strip" id="about">
      <span className="strip-label">A PLACE TO BEGIN</span>
      <p>Not just a destination list. A collection of places, landscapes, and local stories that make every journey feel personal.</p>
      <span className="strip-mark">✳</span>
    </section>

    <section className="discover-section" id="discover">
      <div className="section-heading">
        <div><SectionEyebrow>Choose your next stop</SectionEyebrow><h2>Stories from<br/><em>the province.</em></h2></div>
        <p>Three different ways to experience Pangasinan — from island horizons to inland escapes.</p>
      </div>
      <FilterBar query={query} setQuery={setQuery} category={category} setCategory={setCategory}/>
      {filtered.length ? <div className="destination-grid">
        {filtered.map(item => <DestinationCard key={item.id} item={item} onSelect={setSelected}/>)}
      </div> : <p className="empty-state">No destinations match that search. Try another name or category.</p>}
    </section>

    <section className="visit-banner" id="visit">
      <div><SectionEyebrow>Before you go</SectionEyebrow><h2>Go curious.<br/><em>Travel kindly.</em></h2></div>
      <p>Respect local communities, follow site rules, keep natural spaces clean, and check local travel information before setting out.</p>
      <a href="#discover" className="banner-arrow" aria-label="Back to destinations">↗</a>
    </section>

    <footer className="site-footer"><span>© 2026 PANGASINAN COASTAL STORIES</span><span>MADE FOR THE CURIOUS · REGION I</span><a href="#">BACK TO TOP ↑</a></footer>
    <DestinationDetail item={selected} onClose={() => setSelected(null)}/>
  </main>;
}