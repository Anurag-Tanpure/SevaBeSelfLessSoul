import AnimatedSection from '../components/AnimatedSection';
import { aboutContent, missionPillars, teamMembers } from '../data/content';
import { getImage } from '../utils/imageLoader';

const About = () => (
  <div className="space-y-16 pb-16">
    <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-xl backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-primary">
        Our Story
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900">Purpose born in 2015</h1>
      <p className="mt-5 text-lg text-slate-600">{aboutContent.story}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-brand-primary/20 bg-brand-light/60 p-6 shadow-inner">
          <h2 className="text-2xl font-semibold text-brand-dark">Vision</h2>
          <p className="mt-3 text-slate-600">{aboutContent.vision}</p>
        </div>
        <div className="rounded-2xl border border-brand-secondary/20 bg-white p-6 shadow-inner">
          <h2 className="text-2xl font-semibold text-brand-dark">Mission</h2>
          <p className="mt-3 text-slate-600">{aboutContent.mission}</p>
        </div>
      </div>
    </AnimatedSection>

    <AnimatedSection className="rounded-3xl border border-white/60 bg-white/80 p-10 shadow-lg backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-secondary">
            Impact Milestones
          </p>
          <h2 className="text-3xl font-bold text-slate-900">11 years of Seva moments</h2>
        </div>
      </div>
      <ul className="mt-8 space-y-4 text-slate-600">
        {aboutContent.achievements.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-white/70 bg-gradient-to-r from-white to-brand-light/30 p-5 text-base font-medium shadow-inner"
          >
            {item}
          </li>
        ))}
      </ul>
    </AnimatedSection>

    <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-lg backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-primary">
            Values
          </p>
          <h2 className="text-3xl font-bold text-slate-900">How we show up</h2>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {missionPillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-white/70 bg-brand-light/50 p-6 shadow-inner"
          >
            <h3 className="text-xl font-semibold text-brand-dark">{pillar.title}</h3>
            <p className="mt-3 text-slate-600">{pillar.description}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>

    <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-lg backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-secondary">
        Team
      </p>
      <h2 className="mt-3 text-3xl font-bold text-slate-900">Faces behind the movement</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <article
            key={member.name}
            className="rounded-2xl border border-white/60 bg-white p-6 shadow-md"
          >
            <img
              src={getImage(member.photo)}
              alt={member.name}
              className="h-48 w-full rounded-xl object-cover"
              loading="lazy"
            />
            <div className="mt-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-secondary">
                {member.role}
              </p>
              <h3 className="text-xl font-semibold text-brand-dark">{member.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{member.description}</p>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  </div>
);

export default About;

