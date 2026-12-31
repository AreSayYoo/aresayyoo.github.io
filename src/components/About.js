import { about, site } from "../data/site";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section__heading">
        <p className="eyebrow">Who I am</p>
        <h2 id="about-title">{about.heading}</h2>
      </div>
      <div className="about-card">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="about-card__meta">
          {site.shortName}
          {site.location ? ` · ${site.location}` : ""}
        </p>
      </div>
    </section>
  );
}
