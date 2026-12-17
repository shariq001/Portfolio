"use client";
import { useRef } from "react";
import { Icon } from "./Shared";

export function ResumeDownload({ short = false }: { short?: boolean }) {
  return (
    <a
      className="btn resume-download"
      download="Muhammad_Shariq.pdf"
      href="/Muhammad_Shariq.pdf"
      aria-label="Download Muhammad Shariq’s résumé (PDF)"
    >
      <Icon name="download" />
      {short ? "Résumé" : "Download résumé"}
    </a>
  );
}

export function ResumePreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className="quick-view"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Icon name="eye" />
        Quick view
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="summary-title"
        className="profile-sheet"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="row spread sheet-bar">
            <span className="mono">Résumé highlights</span>
            <button
              className="circle"
              aria-label="Close résumé highlights"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="sheet-body">
            <h2 id="summary-title">
              Muhammad Shariq<em>.</em>
            </h2>
            <p>Full-stack Next.js developer · AI automation</p>
            <div className="sheet-location">
              <Icon name="pin" />
              Pakistan · Open to remote roles
            </div>
            <h3>Experience</h3>
            <strong>AI Automation Intern · Israin Solutions</strong>
            <small>Oct 2026 — Present · On-site</small>
            <p>
              Built Career Vixa to check past topics, generate articles and
              publish daily on a schedule.
            </p>
            <strong>Frontend Developer Intern · InnovaTech</strong>
            <small>Feb — Apr 2025 · Remote</small>
            <p>
              Delivered responsive business websites from design briefs and
              tested them across browsers.
            </p>
            <h3>Selected work</h3>
            <p>
              <b>AI Daily Briefing</b> runs nightly with Python and GitHub
              Actions. It checks claims across independent sources before
              publishing to Notion.
            </p>
            <p>
              <b>Résumé Builder</b> lets people sign in, format their experience
              and download a résumé using Next.js and Neon PostgreSQL.
            </p>
            <h3>Education & training</h3>
            <p>BS Computer Science at HITMS · First-year GPA 3.81</p>
            <p>
              Forward Deployed Engineering trainee at GIAIC, building custom MCP
              servers and working with OpenClaw.
            </p>
          </div>
          <div className="row flow sheet-actions">
            <ResumeDownload />
            <a
              className="btn primary"
              href="#contact"
              onClick={() => dialog.current?.close()}
            >
              Discuss a role <Icon name="arrow" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
