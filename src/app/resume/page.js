import { site } from "../../data/site";

export const metadata = {
  title: "Resume | Matthew Arceo",
};

export default function ResumePage() {
  return (
    <main className="section resume-page">
      <div className="section__heading">
        <p className="eyebrow">Background</p>
        <h1>Resume</h1>
        <p>Open the PDF to view my resume.</p>
      </div>
      <p>
        <a
          className="btn btn--primary"
          href={site.resumePath}
          target="_blank"
          rel="noopener noreferrer"
        >
          View my Resume
        </a>
      </p>
    </main>
  );
}
