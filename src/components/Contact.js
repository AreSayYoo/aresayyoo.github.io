import { site } from "../data/site";

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="section__heading">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title">Contact Me</h2>
      </div>
      <div className="contact-card">
        <p>
          Email:{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <p>
          GitHub:{" "}
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            {site.githubHandle}
          </a>
        </p>
        {site.linkedin ? (
          <p>
            LinkedIn:{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        ) : null}
        {/* TODO: If you add a LinkedIn URL in src/data/site.js, it will appear here. */}
      </div>
    </section>
  );
}
