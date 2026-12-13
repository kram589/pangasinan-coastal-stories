import SectionEyebrow from "@/components/atoms/SectionEyebrow";

export default function DestinationCard({ item, onSelect }) {
  return <article className={`destination-card ${item.accent}`}>
    <button className="image-button" onClick={() => onSelect(item)} aria-label={`View ${item.name}`}>
      <img src={item.image} alt={`Illustration representing ${item.name}`} />
      <span className="card-number">{item.number}</span>
    </button>
    <div className="destination-card-body">
      <SectionEyebrow>{item.category} · {item.location}</SectionEyebrow>
      <button className="card-title" onClick={() => onSelect(item)}>{item.name}<span>↗</span></button>
      <p>{item.summary}</p>
      <button className="text-link" onClick={() => onSelect(item)}>Read the story <span>→</span></button>
    </div>
  </article>;
}