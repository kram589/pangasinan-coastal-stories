import BrandMark from "@/components/atoms/BrandMark";

export default function SiteHeader() {
  return <header className="site-header">
    <BrandMark />
    <nav aria-label="Main navigation">
      <a href="#discover">Discover</a>
      <a href="#about">The Journal</a>
      <a href="#visit">Plan a Visit</a>
    </nav>
    <a className="header-cta" href="#discover">Explore <span>↗</span></a>
  </header>;
}