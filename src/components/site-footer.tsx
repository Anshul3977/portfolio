import { site } from "../../content/site";

const links = [
  { label: "Resume", href: site.resumes.ai, external: true },
  { label: "GitHub", href: site.links.github, external: true },
  { label: "LinkedIn", href: site.links.linkedin, external: true },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="font-serif text-[2rem] leading-none tracking-tight text-foreground">{site.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">Open to AI engineering and full-stack roles.</p>
            <a href={site.links.email} className="footer-link group mt-3">
              <span className="footer-value text-sm">{site.email}</span>
              <span aria-hidden="true" className="btn-arrow is-ne text-accent">
                ↗
              </span>
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {links.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="footer-link group">
                  <span className="footer-value text-sm">{item.label}</span>
                  <span aria-hidden="true" className="btn-arrow is-ne text-accent">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[11px] tracking-wide text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{site.location}</p>
          <p>Next.js on Vercel · press ⌘K anywhere</p>
        </div>
      </div>
    </footer>
  );
}
