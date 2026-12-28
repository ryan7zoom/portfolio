import { ArrowDown, Github } from "lucide-react";
import { LINKS } from "@/lib/constants";

const TOPICS = [
  { number: "01", label: "AI security" },
  { number: "02", label: "Multimodal ML" },
  { number: "03", label: "Local-first software" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="eyebrow">Yeasin Mehadhi / machine learning and security</p>
        <h1>I build small ML systems and test where they break.</h1>
        <p className="hero-lede">
          My recent projects look at secret-keeping in small language models,
          fusion when one input is missing, and software that runs offline. I
          publish the code and the results, including the parts that did not
          work.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            See selected work
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a
            className="btn btn-ghost"
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} aria-hidden="true" />
            GitHub
          </a>
        </div>

        <ul className="hero-topics" aria-label="Topics">
          {TOPICS.map((topic) => (
            <li key={topic.number}>
              <span className="topic-number">{topic.number}</span>
              {topic.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
