import { ResumeDownload } from "./Resume";
import { Icon, Tags } from "./Shared";
import { projects } from "../content/projects";

const positions = [
  {
    role: "AI Automation Intern",
    company: "Israin Solutions",
    start: "Oct 2026",
    end: "Present",
    mode: "On-site",
    copy: "I built Career Vixa so publishers can set a topic and publishing time once. The system checks past articles for similar ideas, generates a fresh post and publishes it on schedule each day.",
    tags: ["AI publishing", "Workflow automation", "Antigravity"],
    project: projects.find((p) => p.slug === "career-vixa"),
  },
  {
    role: "Frontend Developer Intern",
    company: "InnovaTech",
    start: "Feb 2025",
    end: "Apr 2025",
    mode: "Remote",
    copy: "I turned client design briefs into responsive business websites. I worked independently, tested layouts across browsers and screen sizes, and delivered pages against project deadlines.",
    tags: ["Responsive UI", "Cross-browser testing"],
  },
];

export function Experience() {
  return (
    <section id="experience">
      <div className="heading row spread">
        <div>
          <div className="label">02 / Experience</div>
          <h2>
            Work experience<em>.</em>
          </h2>
        </div>
        <ResumeDownload />
      </div>
      <div className="timeline">
        {positions.map((job) => (
          <article key={job.company}>
            <div className="period">
              <span className="mono">
                {job.start} — {job.end}
              </span>
              <span>{job.mode}</span>
            </div>
            <div className="position panel">
              <div className="row spread flow">
                <strong>{job.company}</strong>
                {job.end === "Present" && (
                  <span className="current">Current role</span>
                )}
              </div>
              <h3>{job.role}</h3>
              <p>{job.copy}</p>
              <Tags items={job.tags} />
              {job.project && (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={job.project.url}
                >
                  View {job.project.title}
                  <Icon name="arrow" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CareerGoal() {
  return (
    <article className="goal panel">
      <div>
        <div className="label">Career goal</div>
        <h3>Forward Deployed Engineer</h3>
        <p>
          I want to work alongside customers, trace where a process breaks down,
          then build and deploy a fix with their team. I’m developing those
          skills through GIAIC and plan to pursue Anthropic certifications.
        </p>
      </div>
      <svg className="route-map" viewBox="0 0 400 210" aria-hidden="true">
        <defs>
          <linearGradient id="route" x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="var(--a)" />
            <stop offset=".5" stopColor="var(--b)" />
            <stop offset="1" stopColor="var(--c)" />
          </linearGradient>
          <pattern
            id="matrix"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="7"
              cy="7"
              r="1"
              fill="var(--muted)"
              opacity=".24"
              stroke="none"
            />
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="400"
          height="210"
          fill="url(#matrix)"
          stroke="none"
        />
        <path
          d="M54 142H94Q110 142 110 126V108Q110 92 126 92H256Q272 92 272 76V62Q272 46 288 46H348"
          stroke="url(#route)"
          strokeWidth="2"
        />
        <path
          className="signal"
          d="M54 142H94Q110 142 110 126V108Q110 92 126 92H256Q272 92 272 76V62Q272 46 288 46H348"
          stroke="var(--text)"
          strokeWidth="3"
          strokeDasharray="10 90"
          pathLength="100"
        />
        {[
          {
            x: 54,
            y: 142,
            label: "Discover",
            color: "a",
            path: "M-14 -12H14V7H-4L-12 14V7H-14Z M-7 -4H7M-7 1H2",
          },
          {
            x: 193,
            y: 92,
            label: "Build",
            color: "b",
            path: "M-8 -8L-17 0L-8 8M8 -8L17 0L8 8M4 -13L-4 13",
          },
          {
            x: 348,
            y: 46,
            label: "Deploy",
            color: "c",
            path: "M-15 -3L15 -15L3 15L-2 2Z M-2 2L15 -15",
          },
        ].map(({ x, y, label, color, path }) => (
          <g
            key={label}
            transform={`translate(${x} ${y})`}
            stroke={`var(--${color})`}
          >
            <circle r="34" opacity=".25" />
            <circle r="27" fill="var(--card)" />
            <path d={path} strokeWidth="2.5" />
            <text y="53" textAnchor="middle" stroke="none" fill="var(--text)">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </article>
  );
}

export function Education() {
  return (
    <section id="education">
      <div className="label">04 / Education & training</div>
      <h2>
        Education<em>.</em>
      </h2>
      <div className="credentials">
        <article className="cert panel">
          <div className="kicker">Sep 2025 — Present</div>
          <h3>BS in Computer Science</h3>
          <strong>
            Hyderabad Institute for Technology and Management Sciences (HITMS)
          </strong>
          <p>
            I’m in my third semester. My lab projects cover relational database
            design and data structures.
          </p>
          <Tags items={["First-year GPA 3.81"]} />
        </article>
        <article className="cert panel">
          <div className="kicker">Feb 2024 — Present</div>
          <h3>GIAIC program</h3>
          <strong>Current track · Forward Deployed Engineering</strong>
          <p>
            I’m building custom MCP servers and working with OpenClaw through
            the Panaversity curriculum. I’m studying how to design agent loops,
            prompts and context so an agent can decide when to use a tool.
          </p>
          <Tags items={["Custom MCP servers", "OpenClaw"]} />
        </article>
        <article className="cert panel">
          <div className="kicker">Completed · Coursera</div>
          <h3>Google AI Essentials</h3>
          <strong>Google</strong>
          <p>
            This course covered using generative AI for everyday tasks, writing
            effective prompts, evaluating outputs for bias and using AI
            responsibly. I apply those skills when checking claims in my news
            briefing workflow.
          </p>
          <a href="https://coursera.org/share/7fdcc92ea764d047676cd4ffbc2740af">
            View credential <Icon name="arrow" />
          </a>
        </article>
      </div>
    </section>
  );
}
