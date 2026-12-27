import Reveal from "./Reveal";
import { ToolChips } from "./caseStudy/CaseHeader";
import { ArrowUpRight, GitHubMark } from "./icons";
import { buttonPrimary, buttonSecondary } from "./ui";
import { useLanguage } from "../i18n/context";
import projectData from "../jsons/projects.json";
import neneCakesShot from "../assets/Images/nenecakes.webp";

const NENE_SITE_URL = "https://cake-landing-page-jbalda02s-projects.vercel.app";
const NENE_REPO_URL = "https://github.com/Jbalda02/cake-landing-page";
const NENE_STACK = ["React", "TypeScript", "Tailwind CSS", "Firebase", "Firestore", "Cloud Functions"];

/** Earlier web work: Nene Cakes highlighted, the rest as small links. */
function OtherProjects() {
  const { lang, t } = useLanguage();
  const copy = t.projects;
  const nene = copy.nene;

  return (
    <section id="other-projects" className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand">{copy.eyebrow}</p>
          <h2 className="max-w-2xl font-display text-2xl font-bold tracking-tight text-chalk sm:text-3xl">{copy.title}</h2>
          <p className="mb-10 mt-4 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">{copy.intro}</p>
        </Reveal>

        <Reveal delay={80}>
          <article className="grid overflow-hidden rounded-3xl border border-edge bg-ink-600/60 lg:grid-cols-[1.15fr_1fr]">
            <a
              href={NENE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="group relative block overflow-hidden border-b border-edge lg:border-b-0 lg:border-r"
            >
              <img
                src={neneCakesShot}
                alt={nene.imgAlt}
                loading="lazy"
                className="h-full w-full object-cover object-left transition-transform duration-1000 group-hover:scale-[1.03] lg:absolute lg:inset-0"
              />
            </a>

            <div className="p-6 sm:p-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-mist">{copy.featuredTag}</p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-chalk sm:text-3xl">{nene.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">{nene.summary}</p>

              <ul className="mt-5 space-y-2.5">
                {nene.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-relaxed text-mist">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <ToolChips tools={NENE_STACK} />
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={NENE_SITE_URL} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                  {nene.ctaSite}
                  <ArrowUpRight />
                </a>
                <a href={NENE_REPO_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                  <GitHubMark />
                  GitHub
                </a>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-dusk">{nene.demoNote}</p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="mb-3 mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-mist">{copy.alsoTitle}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {projectData.projects.map((project) => (
              <li key={project.id}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-edge bg-ink-600/40 p-5 transition-colors duration-500 hover:border-brand/50"
                >
                  <span>
                    <span className="block font-display font-semibold text-chalk transition-colors duration-500 group-hover:text-brand-soft">
                      {project.name}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-mist">
                      {lang === "es" ? project.description_es ?? project.description : project.description}
                    </span>
                    <span className="mt-2 block text-xs text-dusk">{project.stack}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-dusk transition-colors duration-500 group-hover:text-brand" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export default OtherProjects;
