"use client";
import { useState, useRef, type CSSProperties } from "react";
import {
  projects,
  filters,
  type Project,
  type Filter,
} from "../content/projects";
import ProjectArt from "./ProjectArt";
import { Icon, Tags } from "./Shared";
const accent = (p: Project) => ({ "--t": p.accent }) as CSSProperties;
function Workflow({ p }: { p: Project }) {
  return (
    <div className="stage" style={accent(p)}>
      <div className="window">
        <div className="row spread">
          <strong>{p.title}</strong>
          <span className="mono">Workflow / 0{p.number}</span>
        </div>
        <div className="bar" />
        <div className="workflow-title">{p.heading}</div>
        {p.steps.map((step, i) => (
          <div
            className="step"
            key={step}
            style={{ animationDelay: i * 1.5 + "s" }}
          >
            <b>0{i + 1}</b>
            {step}
            <i aria-hidden="true">✓</i>
          </div>
        ))}
      </div>
    </div>
  );
}
function Featured({ p }: { p: Project }) {
  return (
    <>
      <Workflow p={p} />
      <div className="details enter">
        <div className="kicker">{p.role}</div>
        <h3>{p.title}</h3>
        <p>{p.detail}</p>
        <Tags items={p.tags} />
        <details className="build-note">
          <summary>
            {p.question}
            <Icon name="plus" />
          </summary>
          <div>{p.answer}</div>
        </details>
        <div className="row flow">
          <a
            className="btn primary"
            target="_blank"
            rel="noopener noreferrer"
            href={p.url}
          >
            View project <Icon name="arrow" />
          </a>
          {p.secondary && (
            <a
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
              href={p.secondary}
            >
              English site ↗
            </a>
          )}
        </div>
      </div>
    </>
  );
}
const matching = (filter: Filter) =>
  projects.filter((p) => filter === "All" || p.category === filter);
export default function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, select] = useState(projects[0]);
  const panel = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="overview">
        <div className="wrap">
          <a href="#experience">
            <Icon name="briefcase" />
            <span>
              <small>Current role</small>
              <strong>AI Automation Intern</strong>
              <span>Israin Solutions</span>
            </span>
            <Icon name="arrow" />
          </a>
          <a
            href="#feature"
            onClick={() => {
              setFilter("All");
              select(projects.find((p) => p.slug === "ai-daily-briefing")!);
            }}
          >
            <Icon name="layers" />
            <span>
              <small>Featured project</small>
              <strong>AI Daily Briefing</strong>
              <span>Python · Gemini · Notion</span>
            </span>
            <Icon name="arrow" />
          </a>
          <a href="#education">
            <Icon name="cap" />
            <span>
              <small>Current training</small>
              <strong>Forward Deployed Engineering</strong>
              <span>GIAIC · Panaversity</span>
            </span>
            <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="wrap">
        <section id="work">
          <div className="row spread heading">
            <div>
              <div className="label">01 / Case studies</div>
              <h2>
                Selected work<em>.</em>
              </h2>
            </div>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f}
                  aria-pressed={f === filter}
                  onClick={() => {
                    setFilter(f);
                    select(matching(f)[0]);
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div ref={panel} id="feature" className="panel">
            <Featured key={selected.slug} p={selected} />
          </div>
          <span className="sr" role="status">
            {selected.title} selected
          </span>
          <div id="list" key={filter}>
            {matching(filter).map((p) => (
              <button
                className="pick panel enter"
                key={p.slug}
                style={accent(p)}
                aria-pressed={p === selected}
                aria-controls="feature"
                onClick={() => {
                  select(p);
                  panel.current?.scrollIntoView({ block: "start" });
                }}
              >
                <span className="symbol" aria-hidden="true">
                  {p.mark}
                </span>
                <ProjectArt project={p} />
                <span className="project-copy">
                  <span className="project-type">{p.category}</span>
                  <strong>{p.title}</strong>
                  <small>{p.summary}</small>
                </span>
                <Icon name="down" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
