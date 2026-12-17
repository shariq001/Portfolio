import type { Project } from "../content/projects";

// Small line illustrations keyed to each project's actual workflow.
const drawings = {
  publish: (
    <>
      <path d="M32 17H9v44h45V40M18 30h12M18 39h9M18 48h24" />
      <path d="M33 39l3-11L57 7l8 8-21 21zM52 12l8 8" />
      <circle cx="66" cy="49" r="14" />
      <path d="M66 41v9l6 3" />
    </>
  ),
  video: (
    <>
      <rect x="8" y="11" width="70" height="49" rx="6" />
      <path d="M8 23h70M20 11l-8 12M37 11l-8 12M54 11l-8 12M71 11l-8 12M37 32l16 9-16 9Z" />
    </>
  ),
  briefing: (
    <>
      <path d="M6 16h48v44H6zM14 25h23M14 34h15M14 43h16M14 52h20" />
      <circle cx="54" cy="32" r="18" />
      <path d="M67 45l13 13M45 32l6 6 12-13" />
    </>
  ),
  contract: (
    <>
      <path d="M34 58H12V13h37l11 11v10M48 13v12h12M21 27h16M21 36h18M21 45h10" />
      <path d="M42 54l-3 9 10-2 25-25-7-7zM62 34l7 7" />
    </>
  ),
  motion: (
    <>
      <path d="M8 36h18M18 24h14M18 48h14M38 10l38 26-38 26zM48 27l14 9-14 9Z" />
    </>
  ),
  transfer: (
    <>
      <ellipse cx="23" cy="23" rx="16" ry="7" />
      <path d="M7 23v24c0 9 32 9 32 0V23M7 35c0 9 32 9 32 0M48 22h31l-9-9m9 9-9 9M79 49H48l9-9m-9 9 9 9" />
    </>
  ),
  vault: (
    <>
      <path d="M7 54V15h28l8 8h30v14M8 54h32" />
      <rect x="45" y="39" width="32" height="23" rx="4" />
      <path d="M52 39v-5a9 9 0 0118 0v5M61 48v6" />
    </>
  ),
  parking: (
    <>
      <path d="M5 46V32l8-18h42l9 18v14H5M5 32h59M14 39h6M49 39h6M12 46v7h7v-7M50 46v7h7v-7" />
      <circle cx="66" cy="46" r="15" />
      <path d="M63 54V38h5a5 5 0 010 10h-5" />
    </>
  ),
  resume: (
    <>
      <path d="M52 57H12V9h46v22M21 40h21M21 48h15M39 21h11M39 28h11" />
      <circle cx="26" cy="21" r="5" />
      <path d="M18 33q8-10 16 0M66 35v20m-8-8 8 8 8-8M53 57v6h26v-6" />
    </>
  ),
};
export type Illustration = keyof typeof drawings;
export default function ProjectArt({ project }: { project: Project }) {
  return (
    <svg className="project-art" viewBox="0 0 140 84" aria-hidden="true">
      <g className="art-traces">
        <path
          d="M0 15h28l14 14h74l14-14h10M0 69h27l10-10h75l10 10h18M0 42h140"
          strokeDasharray="3 5"
        />
        <circle cx="19" cy="15" r="2" />
        <circle cx="125" cy="69" r="2" />
      </g>
      <g transform="translate(27 6)" strokeWidth="2.5" fill="var(--card)">
        {drawings[project.art]}
      </g>
    </svg>
  );
}
