import { aiSection } from "../data/ai";

export default function AiWork() {
  return (
    <section className="ai-section" id="ai" aria-labelledby="ai-title">
      <div className="ai-section__heading">
        <p className="eyebrow eyebrow--light">{aiSection.eyebrow}</p>
        <h2 id="ai-title">{aiSection.title}</h2>
        <p>{aiSection.intro}</p>
      </div>
      <div className="ai-grid">
        {aiSection.cards.map((card) => (
          <article key={card.id} className="ai-card">
            <h3>{card.title}</h3>
            <p className="ai-card__impact">{card.impact}</p>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
      <p className="ai-section__note">{aiSection.publicNote}</p>
    </section>
  );
}
