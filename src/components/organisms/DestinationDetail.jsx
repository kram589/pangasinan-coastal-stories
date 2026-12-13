export default function DestinationDetail({ item, onClose }) {
  if (!item) return null;
  return <div className="detail-backdrop" role="presentation" onClick={onClose}>
    <section className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={e => e.stopPropagation()}>
      <button className="close-button" onClick={onClose} aria-label="Close details">×</button>
      <img src={item.image} alt="" />
      <p className="eyebrow"><span />{item.category} · {item.location}</p>
      <h2 id="detail-title">{item.name}</h2>
      <p>{item.description}</p>
      <div className="detail-meta"><span>Suggested visit</span><strong>{item.duration}</strong></div>
      <p className="detail-note">Travel note: Confirm current schedules, fees, transport, and local guidelines before your trip.</p>
    </section>
  </div>;
}