import AnimatedSection from '../components/AnimatedSection';
import { activities } from '../data/content';
import { getImages } from '../utils/imageLoader';

const OurWork = () => (
  <div className="space-y-14 pb-16">
    <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-lg backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-primary">
        Programs
      </p>
      <h1 className="mt-3 text-4xl font-bold text-slate-900">Social impact in motion</h1>
      <p className="mt-4 text-lg text-slate-600">
        Each initiative blends compassion with premium experiences so communities feel
        inspired, supported, and celebrated.
      </p>
    </AnimatedSection>

    {activities.map((activity, index) => {
      const imageUrls = getImages(activity.images);
      return (
        <AnimatedSection
          key={activity.title}
          delay={index * 0.1}
          className="rounded-3xl border border-white/70 bg-white/85 p-8 shadow-xl backdrop-blur"
        >
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-secondary">
                Signature Program
              </p>
              <h2 className="mt-3 text-3xl font-bold text-brand-dark">{activity.title}</h2>
              <p className="mt-4 text-slate-600">{activity.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                {activity.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 rounded-2xl bg-brand-light/60 px-4 py-3"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-secondary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {imageUrls.map((src, idx) => (
                <div
                  key={src}
                  className={`overflow-hidden rounded-2xl border border-white/70 ${
                    idx === 0 ? 'sm:col-span-2 sm:h-64' : 'h-36'
                  }`}
                >
                  <img
                    src={src}
                    alt={`${activity.title} ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      );
    })}
  </div>
);

export default OurWork;

