export const site = new URL("https://muhammad---shariq.vercel.app");
export const name = "Muhammad Shariq";
export const title = "Muhammad Shariq | Full-Stack Developer & AI Automation";
export const description =
  "Explore Muhammad Shariq’s Next.js applications, Python agents and custom MCP servers. Based in Pakistan and available for remote engineering roles.";
export const preview = new URL("/portfolio-preview.png", site).href;
export const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.href,
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    name,
    url: site.href,
    jobTitle: "Full-Stack Developer",
    knowsAbout: [
      "Next.js",
      "TypeScript",
      "Python",
      "AI automation",
      "Model Context Protocol",
      "Custom MCP servers",
      "PostgreSQL",
    ],
    sameAs: [
      "https://github.com/shariq001",
      "https://linkedin.com/in/muhammad---shariq",
      "https://www.upwork.com/freelancers/~01d1e47120d0918186?mp_source=share",
      "https://www.fiverr.com/s/Q7ZKKVw",
    ],
  },
};
