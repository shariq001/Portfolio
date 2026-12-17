import styles from "./mcp.module.css";

function ServerLayer({ y, color }: { y: number; color: string }) {
  return (
    <g transform={`translate(260 ${y})`} style={{ color }}>
      <path
        d="M-74 0L0 34L74 0V23L0 58L-74 23Z"
        fill="#091731"
        stroke="currentColor"
      />
      <path d="M0 34V58L74 23V0Z" fill="#030c22" stroke="currentColor" />
      <path
        d="M-74 0L0 -34L74 0L0 34Z"
        fill="url(#mcp-face)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M-63 0L0 -28L63 0L0 28Z" opacity=".45" stroke="currentColor" />
      <path
        d="M-74 2L0 36L74 2"
        stroke="currentColor"
        filter="url(#mcp-glow)"
        strokeWidth="3"
      />
      <path d="M-66 15L-28 33" stroke="currentColor" strokeWidth="3" />
      <path
        d="M-66 15L-28 33"
        stroke="currentColor"
        strokeWidth="4"
        filter="url(#mcp-glow)"
      />
      {[-18, -11].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={45 + x * 0.46}
          r="2"
          fill="currentColor"
          stroke="none"
          className={styles.led}
        />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          d={`M${12 + i * 5} ${35 - i * 2.35}v10`}
          stroke="currentColor"
          opacity=".58"
        />
      ))}
    </g>
  );
}

function ProtocolDiagram() {
  const outbound = "M88 122H144L170 96H350L376 122H432";
  const inbound = "M432 148H376L350 174H170L144 148H88";
  return (
    <div className={styles.diagram}>
      <svg
        viewBox="0 0 520 250"
        role="img"
        aria-label="An AI agent sends a tool call through a custom MCP server. The tool returns its result through the server to the agent."
      >
        <defs>
          <linearGradient id="mcp-face" x2="1" y2="1">
            <stop stopColor="#137c93" />
            <stop offset=".5" stopColor="#0e284b" />
            <stop offset="1" stopColor="#472b94" />
          </linearGradient>
          <filter id="mcp-glow" x="-50%" y="-100%" width="200%" height="300%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <radialGradient id="mcp-halo">
            <stop stopColor="#5089ff" stopOpacity=".34" />
            <stop offset="1" stopColor="#7862ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="260"
          cy="135"
          rx="188"
          ry="114"
          fill="url(#mcp-halo)"
          stroke="none"
        />
        <g stroke="#6c9cec" opacity=".29" strokeWidth="1">
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={side ? "translate(520 0) scale(-1 1)" : undefined}
            >
              {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                  <path d={`M68 ${81 - i * 9}h${49 + i * 10}l30 30h52`} />
                  <circle cx="68" cy={81 - i * 9} r="2.5" />
                  <path d={`M90 ${192 + i * 9}h${44 + i * 11}l22 -22h40`} />
                  <circle cx="90" cy={192 + i * 9} r="2.5" />
                </g>
              ))}
            </g>
          ))}
        </g>
        {[outbound, inbound].map((d, i) => (
          <g key={d} stroke={i ? "#b89aff" : "#60f4df"}>
            <path d={d} opacity=".65" strokeWidth="2" />
            <path
              d={d}
              pathLength="100"
              strokeDasharray="4 96"
              strokeWidth="5"
              className={styles.packet}
              style={{ animationDelay: i ? "2s" : "0s" }}
            />
            <path
              d={
                i
                  ? "M124 142l-7 6 7 6M406 142l-7 6 7 6"
                  : "M117 116l7 6 -7 6M399 116l7 6 -7 6"
              }
              strokeWidth="2.5"
            />
          </g>
        ))}
        <g transform="translate(58 135)" stroke="#60f4df">
          <circle r="43" strokeDasharray="4 8" opacity=".6" />
          <circle r="34" fill="#082433" strokeWidth="2" />
          <path
            d="M-3 -20Q0 -3 16 0Q0 3 -3 20Q-6 3 -22 0Q-6 -3 -3 -20Z"
            fill="#60f4df"
          />
          <path d="M14 -19v10M9 -14h10" strokeWidth="3" />
        </g>
        <g transform="translate(462 135)" stroke="#b89aff">
          <circle r="43" strokeDasharray="4 8" opacity=".6" />
          <circle r="34" fill="#1b153e" strokeWidth="2" />
          <rect x="-19" y="-15" width="38" height="30" rx="5" />
          <path d="M-11 -6l6 6 -6 6M1 6h9" strokeWidth="3" />
        </g>
        <g className={styles.tower}>
          <ServerLayer y={154} color="#ad8aff" />
          <ServerLayer y={119} color="#59adff" />
          <ServerLayer y={84} color="#60f4df" />
          <path
            d="M231 84l29 -14 29 14 -29 14Z M245 84l15 -7 15 7 -15 7Z"
            stroke="#b7fff9"
            strokeWidth="3"
          />
        </g>
      </svg>
      <div className={styles.labels} aria-hidden="true">
        <span>AI agent</span>
        <span>MCP server</span>
        <span>Tool</span>
      </div>
    </div>
  );
}

export default function McpShowcase() {
  return (
    <article id="mcp" className={`panel ${styles.showcase}`}>
      <div className={styles.copy}>
        <div className="label">Currently building</div>
        <h3>
          Custom MCP servers<em>.</em>
        </h3>
        <p>
          At GIAIC, I’m building custom Model Context Protocol (MCP) servers
          that connect AI agents to tools. I define what each tool can do, which
          inputs it needs and how it returns a result the agent can use.
        </p>
        <div className={styles.key}>
          <span>Tool call</span>
          <span>Result</span>
        </div>
      </div>
      <ProtocolDiagram />
    </article>
  );
}
