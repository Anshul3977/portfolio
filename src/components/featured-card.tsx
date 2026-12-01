import Image from "next/image";
import { projectLinks, type CaseStudy } from "../../content/projects";
import { DemoVideo } from "@/components/demo-video";
import { ProjectButtons } from "@/components/project-buttons";
import { cn } from "@/lib/cn";

const KIT = ["Company brief", "Role breakdown", "Interview questions", "Flashcards", "Day-by-day plan"];

function Media({ project, large }: { project: CaseStudy; large?: boolean }) {
  const sizes = large ? "(min-width: 768px) 640px, 100vw" : "(min-width: 1024px) 520px, 100vw";
  if (project.video) {
    return (
      <div className="media-frame">
        <span className="detect-tick" aria-hidden="true">
          detected
        </span>
        <DemoVideo src={project.video.src} poster={project.video.poster} alt={project.video.alt} />
      </div>
    );
  }
  if (project.image) {
    return (
      <div className="media-frame relative aspect-video">
        <span className="detect-tick" aria-hidden="true">
          detected
        </span>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className={`media-img object-cover ${project.image.frame === "plain" ? "object-left-top" : "object-top"}`}
        />
      </div>
    );
  }
  return (
    <div className="media-frame kit-panel relative flex aspect-video flex-col justify-center gap-2 px-6 sm:px-10" aria-hidden="true">
      <span className="detect-tick">detected</span>
      <p className="font-mono text-xs tracking-wide text-muted">job description + company URL →</p>
      <ol className="mt-1 space-y-1.5">
        {KIT.map((k, i) => (
          <li key={k} className="flex items-baseline gap-3 font-serif text-xl leading-tight text-foreground/90 sm:text-2xl">
            <span className="font-mono text-xs text-accent-soft">{String(i + 1).padStart(2, "0")}</span>
            {k}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FeaturedCard({
  project,
  index,
  variant = "default",
}: {
  project: CaseStudy;
  index: number;
  variant?: "lead" | "wide" | "default";
}) {
  const split = variant === "lead" || variant === "wide";
  return (
    <article
      id={project.slug}
      className={cn(
        "project feature-card group relative flex h-full flex-col rounded-2xl border border-line p-4 sm:p-5",
        variant === "lead" && "is-lead md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:gap-8 md:p-6",
        variant === "wide" && "is-wide md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:items-center md:gap-8",
      )}
    >
      <Media project={project} large={variant === "lead"} />
      <div className={cn("flex min-w-0 flex-1 flex-col px-1 sm:px-2", split ? "pt-5 md:py-2" : "pt-5")}>
        <p className="font-mono text-xs text-muted">
          <span className="text-accent-soft">{String(index + 1).padStart(2, "0")}</span>  {project.kind}
        </p>
        <h3
          className={cn(
            "mt-2 text-balance font-serif leading-none tracking-tight text-foreground",
            variant === "lead" ? "text-[clamp(2.15rem,4vw,3.35rem)]" : "text-[clamp(1.85rem,8vw,2.4rem)]",
          )}
        >
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-7 text-foreground/80">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h.label} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
              <span className="text-foreground">{h.value}</span> {h.label}
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-xs leading-5 text-muted/80">{project.stack.join("  ·  ")}</p>
        <div className="mt-auto pt-6">
          <ProjectButtons links={projectLinks(project)} size="sm" />
          {project.note && <p className="mt-2.5 text-xs text-muted">{project.note}</p>}
        </div>
      </div>
    </article>
  );
}
