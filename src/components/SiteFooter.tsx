import Link from "next/link";
import { PERSON, RESUME_URL, SOCIALS } from "@/lib/site";
import PreferredSource from "@/components/PreferredSource";

const COLUMNS: { heading: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    heading: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/about/", label: "About" },
      { href: "/projects/", label: "Projects" },
      { href: "/products/", label: "Products" },
      { href: "/sandbox/", label: "Sandbox / Lab" },
      { href: "/uses/", label: "Stack" },
    ],
  },
  {
    heading: "Writing",
    links: [
      { href: "/blog/", label: "Field Notes (blog)" },
      { href: "/roadmap/", label: "AI Systems Roadmap" },
      { href: "/anthropic-roadmap/", label: "Anthropic Roadmap" },
    ],
  },
  {
    heading: "For recruiters",
    links: [
      { href: "/interview/", label: "Interview brief" },
      { href: RESUME_URL, label: "Résumé (PDF)", external: true },
      { href: "/#rag-concierge", label: "Ask the concierge" },
      { href: "/contact/", label: "Contact" },
      { href: SOCIALS.linkedin, label: "LinkedIn", external: true },
      { href: SOCIALS.github, label: "GitHub", external: true },
    ],
  },
  {
    heading: "For businesses",
    links: [
      { href: "/solutions/", label: "Solutions overview" },
      { href: "/solutions/business/", label: "For businesses" },
      { href: "/solutions/small-business/", label: "For small businesses" },
      { href: "/solutions/use-cases/", label: "App and website use cases" },
    ],
  },
  // Every live product and site, so a reader (and a crawler) can reach each one from any page.
  {
    heading: "Live products",
    links: [
      { href: "https://streamerosai.com", label: "streamerOS", external: true },
      { href: "https://spotai.streamerosai.com/", label: "SpotAI", external: true },
      { href: "https://fitrank.streamerosai.com/", label: "FitRank", external: true },
      { href: "https://sable.streamerosai.com/", label: "Sable", external: true },
      { href: "https://esport.streamerosai.com/", label: "Esports Hub", external: true },
      { href: "https://campus.streamerosai.com/", label: "DefendIt", external: true },
      { href: "https://analytics.streamerosai.com/", label: "Analytics dashboard", external: true },
    ],
  },
  {
    heading: "Free tools and guides",
    links: [
      { href: "https://indiansolar.streamerosai.com/", label: "Solar subsidy guide", external: true },
      { href: "https://exams.streamerosai.com/", label: "Exam dates India", external: true },
      { href: "https://tools.streamerosai.com/", label: "Developer tools", external: true },
      { href: "https://calc.streamerosai.com/", label: "Money calculators", external: true },
      { href: "https://images.streamerosai.com/", label: "Image tools", external: true },
      { href: "https://math.streamerosai.com/", label: "Math calculators", external: true },
    ],
  },
  {
    heading: "Machines",
    links: [
      { href: "/rss.xml", label: "RSS feed", external: true },
      { href: "/llms.txt", label: "llms.txt", external: true },
      { href: "/ai-briefing.json", label: "ai-briefing.json", external: true },
      {
        href: "https://yaseen-concierge.yaseenyk.workers.dev/mcp",
        label: "MCP endpoint",
        external: true,
      },
      {
        href: "https://github.com/Yaseenyk/portfolio",
        label: "Site source",
        external: true,
      },
    ],
  },
];

/** Global site map — rendered on every page from the root layout, so no
 *  page is ever more than one scroll from anywhere else. */
export default function SiteFooter() {
  return (
    <footer className="relative z-10 mt-24 border-t border-zinc-800/60 bg-ink/60 backdrop-blur-md">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-12 md:px-12 lg:px-24">
        {/* Google Preferred Sources opt-in — surfaces new posts to readers
            who choose me. */}
        <div className="mb-10 flex flex-col items-start gap-2 border-b border-zinc-800/60 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-400">
            Want my latest posts first in Google Search?
          </p>
          <PreferredSource />
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                {col.heading}
              </h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) =>
                  // Plain <a> for external links, static files, and same-page
                  // hash links — Next <Link> often fails to scroll to an anchor.
                  l.external || l.href.includes("#") ? (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-sm text-zinc-400 transition-colors hover:text-cyan"
                      >
                        {l.label}
                      </a>
                    </li>
                  ) : (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-sm text-zinc-400 transition-colors hover:text-cyan"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/60 pt-6 text-xs text-zinc-600">
          <p>
            © {new Date().getFullYear()} {PERSON.name} — everything linked
            above is real and running.
          </p>
          <p className="flex gap-4">
            <Link href="/about/" className="transition-colors hover:text-cyan">
              About
            </Link>
            <Link href="/contact/" className="transition-colors hover:text-cyan">
              Contact
            </Link>
            <Link href="/privacy/" className="transition-colors hover:text-cyan">
              Privacy
            </Link>
            <Link href="/terms/" className="transition-colors hover:text-cyan">
              Terms
            </Link>
          </p>
          <p className="font-mono">
            built at AI-speed · Hyderabad (IST) · remote / hybrid / on-site
          </p>
        </div>
      </div>
    </footer>
  );
}
