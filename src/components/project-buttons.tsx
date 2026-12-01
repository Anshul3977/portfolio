import type { ProjectLink } from "../../content/projects";
import { Magnet } from "@/components/magnet";

const LABEL: Record<ProjectLink["label"], string> = { Live: "Live demo", GitHub: "GitHub", API: "API" };

function textFor(link: ProjectLink, primaryLive: boolean) {
  if (link.label === "Live" && !primaryLive) {
    try {
      const host = new URL(link.href).hostname;
      if (host.includes("huggingface.co")) return "Hugging Face";
    } catch {
      /* keep the default label */
    }
  }
  return LABEL[link.label];
}

/** Primary live link is filled; other links take the outline treatment. */
export function ProjectButtons({ links, size = "md" }: { links: ProjectLink[]; size?: "sm" | "md" }) {
  const ordered = [...links].sort((a, b) => Number(b.label === "Live") - Number(a.label === "Live"));
  const primaryHref = ordered.find((link) => link.label === "Live")?.href;
  const pad = size === "sm" ? "min-h-12 px-3.5 text-sm" : "min-h-12 px-4 text-sm";
  return (
    <div className="flex flex-wrap gap-2">
      {ordered.map((link) => {
        const primaryLive = link.label === "Live" && link.href === primaryHref;
        return (
          <Magnet key={link.href} strength={primaryLive ? 0.22 : 0.16}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-link group ${primaryLive ? "is-live" : ""} ${pad}`}
            >
              {textFor(link, primaryLive)}
              <span aria-hidden="true" className="btn-link-arrow">
                ↗
              </span>
            </a>
          </Magnet>
        );
      })}
    </div>
  );
}
