import { Award, BriefcaseBusiness, Code2, Database, GraduationCap, RadioTower } from "lucide-react";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { achievements, capabilities, education, profile } from "@/data/portfolio";

const icons = [RadioTower, Code2, Database, BriefcaseBusiness];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative px-4">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Positioning</p>
          <h2>Engineer first. Product-aware. Recruiter-friendly.</h2>
          <p>
            I present every project as a system: the user problem, architecture, tradeoffs, implementation proof, and business impact.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <article className="premium-card p-8 text-left">
            <p className="text-sm uppercase tracking-[0.28em] text-primary">About</p>
            <h3 className="mt-4 text-3xl font-bold tracking-tight">Full-stack developer focused on credible execution.</h3>
            <p className="mt-5 leading-8 text-muted-foreground">
              I build full-stack and real-time web applications with Next.js 16, React.js, TypeScript, Node.js, Express, PostgreSQL, Redis, MongoDB, Supabase, Yjs CRDTs, Socket.io, and BullMQ. My strongest work combines conflict-free collaboration, Redis caching, granular RBAC, and CI/CD pipelines.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              This portfolio is structured to make technical judgment visible: why each stack was chosen, how the system is organized, where tradeoffs appeared, and what measurable outcomes the work supports.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="cosmic-button text-center">Explore case studies</a>
              <a href={profile.resume} download className="secondary-button text-center">Download CV</a>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((capability, index) => {
              const Icon = icons[index];
              return (
                <article key={capability.title} className="premium-card card-hover p-6 text-left">
                  <div className="mb-4 inline-flex rounded-2xl bg-primary/10 p-3 text-primary"><Icon className="h-6 w-6" /></div>
                  <h3 className="text-xl font-semibold">{capability.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{capability.summary}</p>
                  <p className="mt-4 text-sm font-medium text-foreground">{capability.proof}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {capability.tools.map((tool) => (
                      <span key={tool} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">{tool}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="premium-card p-7 text-left">
            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-primary">Education</p>
                <h3 className="text-xl font-bold">{education.institution}</h3>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-foreground">{education.degree}</span>
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
                GPA: {education.gpa}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {education.period} · {education.location}
            </p>
          </article>

          <article className="premium-card p-7 text-left">
            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-2xl bg-primary/10 p-3 text-primary">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-primary">Achievements</p>
                <h3 className="text-xl font-bold">Competitive programming & hackathons</h3>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm">
              {achievements.map((item) => (
                <li key={item.title} className="rounded-2xl border border-border bg-background/60 p-3.5">
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.detail}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-20">
          <div className="section-heading mb-10">
            <p className="eyebrow">Experience</p>
            <p>Recent work is emphasized first, with each role grouped by context, stack ownership, and the outcomes delivered.</p>
            <h2>Outcome-focused work timeline.</h2>
          </div>
          <ExperienceTimeline />
        </div>
      </div>
    </section>
  );
};
