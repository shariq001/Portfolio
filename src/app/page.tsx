import { ResumeDownload, ResumePreview } from "../components/Resume";
import McpShowcase from "../components/McpShowcase";
import { Experience, CareerGoal, Education } from "../components/Career";
import { Socials, Tags, Icon } from "../components/Shared";
import { groups, band } from "../content/tools";
import Header from "../components/Header";
import Architecture from "../components/Architecture";
import Work from "../components/Work";
import ContactForm from "../components/ContactForm";
function Hero() {
  return (
    <div id="home" className="intro">
      <div className="wrap hero">
        <div className="copy">
          <div className="row hero-status">
            <span className="online">Open to remote roles</span>
            <span className="location">
              <Icon name="pin" />
              Pakistan
            </span>
          </div>
          <h1>
            Muhammad
            <br />
            <span className="shine">Shariq.</span>
          </h1>
          <div className="role">
            Full-Stack Developer <em>&amp;</em> AI Automation
          </div>
          <p>
            At Israin Solutions, I built an AI workflow that checks past topics
            and publishes a new article every day. I also build Next.js apps,
            Python agents and{" "}
            <a className="mcp-link" href="#mcp">
              custom MCP servers
            </a>
            .
          </p>
          <div className="row flow">
            <a className="btn primary" href="#work">
              View projects <Icon name="down" />
            </a>
            <ResumeDownload short />
            <ResumePreview />
          </div>
          <Socials />
        </div>
        <Architecture />
      </div>
    </div>
  );
}
function Marquee() {
  const tools = band.map(([name, mark]) => (
    <span key={name} data-mark={mark}>
      {name}
    </span>
  ));
  return (
    <div className="strip">
      <div className="track">
        <div>{tools}</div>
        <div aria-hidden="true">{tools}</div>
      </div>
    </div>
  );
}
function About() {
  return (
    <section id="about" className="layout">
      <div className="lead">
        <div className="label">03 / About me</div>
        <h2>
          How I work<em>.</em>
        </h2>
        <p>
          Based in Pakistan. Open to remote engineering teams and freelance
          clients.
        </p>
      </div>
      <div className="story">
        <h3>I start with the person doing the work.</h3>
        <p>
          For an editor, the hardest part of publishing every day might be
          finding a fresh angle. For a homeowner, it might be figuring out which
          invoice still needs approval. Those details tell me what the software
          needs to do.
        </p>
        <p>
          I like working on both sides of that problem. I build the interface
          people use and the automation behind it. In my nightly AI briefing
          project, that meant connecting research, source checks and publishing
          so the finished report appears in Notion.
        </p>
      </div>
      <CareerGoal />
    </section>
  );
}
function Stack() {
  return (
    <section id="stack">
      <div className="label">05 / Engineering toolkit</div>
      <h2>
        Tech stack<em>.</em>
      </h2>

      <McpShowcase />
      <div className="stack">
        {groups.map(({ title, copy, tags }, i) => (
          <article key={title} className="panel">
            <h3>
              <em>0{i + 1}</em>
              {title}
            </h3>
            <p>{copy}</p>
            <Tags items={tags} />
          </article>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  return (
    <section id="contact" className="layout">
      <div className="lead">
        <div className="label">06 / Contact</div>
        <h2>
          Let’s talk
          <br />
          <span className="shine">about a role.</span>
        </h2>
        <p>
          Hiring for a remote full-stack or AI automation role? Tell me what
          your team is building and where you need help. I’m also open to
          freelance projects.
        </p>
        <div className="availability">
          <span className="lamp" />
          Available for remote work
        </div>
        <Socials />
        <ResumeDownload />
      </div>
      <ContactForm />
    </section>
  );
}
export default function Page() {
  return (
    <>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <div className="wrap">
          <Experience />
          <About />
          <Education />
          <Stack />
        </div>
        <Marquee />
        <div className="wrap">
          <Contact />
        </div>
      </main>
      <div className="wrap">
        <footer className="row spread flow">
          <span>© 2026 Muhammad Shariq</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </>
  );
}
