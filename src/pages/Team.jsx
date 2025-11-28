import AnimatedSection from '../components/AnimatedSection';
import { teamMembers } from '../data/content';
import { getImage } from '../utils/imageLoader';

const Team = () => (
  <div className="space-y-12 pb-16">
    <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-lg backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-primary">
        Leadership
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900">
        Volunteers who live the Seva pledge
      </h1>
      <p className="mt-4 text-slate-600">
        A multidisciplinary team planning logistics, storytelling, and on-ground execution to
        ensure every drive feels premium and heart-led.
      </p>
    </AnimatedSection>

    <AnimatedSection className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-inner backdrop-blur">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <article
            key={member.name}
            className="flex flex-col rounded-2xl border border-white/60 bg-white p-5 shadow-lg"
          >
            <img
              src={getImage(member.photo)}
              alt={member.name}
              className="h-60 w-full rounded-xl object-cover sm:h-64"
              loading="lazy"
            />
            <div className="mt-4 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-secondary">
                {member.role}
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-brand-dark">{member.name}</h3>
              <p className="mt-3 text-sm text-slate-600">{member.description}</p>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  </div>
);

export default Team;

