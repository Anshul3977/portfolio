import { inProgress, moreWork, selectedWork } from "../../content/projects";
import { cn } from "@/lib/cn";
import { BlurFade } from "@/components/blur-fade";
import { FeaturedCard } from "@/components/featured-card";
import { CommandPalette } from "@/components/command-palette";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Resume } from "@/components/resume";
import { GitHubSection } from "@/components/github-section";
import { Hero } from "@/components/hero";
import { InProgress, MoreWork } from "@/components/more-work";
import { ScrollProgress } from "@/components/scroll-progress";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Experience />
        <section id="work" aria-labelledby="work-heading" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-4 sm:px-8">
          <SectionHeading id="work-heading" kicker="Projects">
            Things I&apos;ve built
          </SectionHeading>
          <div className="mt-12 grid grid-cols-1 gap-5">
            <BlurFade className="min-w-0">
              <FeaturedCard project={selectedWork[0]} index={0} variant="lead" />
            </BlurFade>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
              {selectedWork.slice(1).map((project, i, rest) => {
                const lastAlone = rest.length % 2 === 1 && i === rest.length - 1;
                const flip = Math.floor(i / 2) % 2 === 1;
                const span = lastAlone
                  ? "md:col-span-2 lg:col-span-12"
                  : i % 2 === 0
                    ? flip
                      ? "lg:col-span-5"
                      : "lg:col-span-7"
                    : flip
                      ? "lg:col-span-7"
                      : "lg:col-span-5";
                return (
                  <BlurFade key={project.slug} delay={(i % 2) * 0.06} className={cn("min-w-0", span)}>
                    <FeaturedCard project={project} index={i + 1} variant={lastAlone ? "wide" : "default"} />
                  </BlurFade>
                );
              })}
            </div>
          </div>
          {inProgress.map((project) => (
            <BlurFade key={project.slug} className="mt-5">
              <InProgress project={project} />
            </BlurFade>
          ))}
          <div className="mt-10">
            <MoreWork projects={moreWork} />
          </div>
        </section>
        <Resume />
        <GitHubSection />
        <Contact />
      </main>
      <SiteFooter />
      <CommandPalette />
    </>
  );
}
