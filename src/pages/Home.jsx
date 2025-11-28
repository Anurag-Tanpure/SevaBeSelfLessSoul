import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { heroContent, missionPillars, activities } from '../data/content';
import { getImage, getImages } from '../utils/imageLoader';

const MotionDiv = motion.div;
const MotionArticle = motion.article;

const Home = () => {
  const heroImage = getImage('mainimage.jpg');
  const featuredActivities = activities.slice(0, 3);

  return (
    <div className="space-y-20 pb-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/85 shadow-xl backdrop-blur">
        <div className="grid gap-10 p-6 sm:p-8 md:grid-cols-2 md:p-12">
          <MotionDiv
            className="relative order-first min-h-[320px] w-full overflow-hidden rounded-2xl bg-slate-900 shadow-2xl sm:min-h-[420px] md:order-last"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={heroImage}
              alt="Seva volunteers celebrating with children"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-brand-dark/70 via-transparent to-brand-primary/40" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 p-4 text-sm font-semibold shadow-lg sm:bottom-6 sm:left-6 sm:right-6">
              Celebrating Diwali with 100+ children every year.
            </div>
          </MotionDiv>

          <div className="space-y-6 md:pr-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-secondary">
              11+ Years Of Compassion
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl">
              {heroContent.title}
            </h1>
            <p className="text-lg text-slate-600">{heroContent.subtitle}</p>
            <div className="hidden flex-wrap gap-2 sm:flex">
              {heroContent.ctas.map((cta) => (
                <Link
                  key={cta.path}
                  to={cta.path}
                  className="flex-1 min-w-[120px] rounded-full border border-transparent bg-gradient-to-r from-brand-primary to-brand-secondary px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-white shadow-lg transition hover:scale-105 sm:flex-initial sm:px-5 sm:py-3 sm:text-sm"
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-4 border-t border-white/70 bg-white/70 px-4 py-6 text-center sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
          {heroContent.highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-3xl font-bold text-brand-secondary">{item.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <AnimatedSection className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-secondary">
              Spotlight
            </p>
            <h2 className="text-3xl font-bold text-slate-900">Signature social work</h2>
            <p className="mt-2 text-slate-600">
              From Diwali celebrations to emergency blood support, we design experiences
              that feel premium, warm, and full of hope.
            </p>
          </div>
          <Link
            to="/our-work"
            className="inline-flex items-center rounded-full bg-brand-dark px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-brand-secondary"
          >
            See all programs
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">
          {featuredActivities.map((activity) => {
            const [primaryImage] = getImages(activity.images);
            const shortDescription = (() => {
              const parts = activity.description.split('. ');
              if (!parts.length) return activity.description;
              const sentence = parts[0].trim();
              return sentence.endsWith('.') ? sentence : `${sentence}.`;
            })();
            return (
              <MotionArticle
                key={activity.title}
                whileHover={{ y: -6 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/70 bg-white shadow-lg"
              >
                <div className="relative h-48 w-full overflow-hidden sm:h-52">
                  <img
                    src={primaryImage}
                    alt={activity.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark">
                    Impact in action
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-brand-dark sm:text-xl">
                    {activity.title}
                  </h3>
                  <p className="mt-3 flex-1 text-xs text-slate-600 sm:hidden">{shortDescription}</p>
                  <p className="mt-3 hidden flex-1 text-sm text-slate-600 sm:block">
                    {activity.description}
                  </p>
                  <ul className="mt-4 space-y-1 text-xs text-slate-500 sm:text-sm">
                    {activity.bullets.slice(0, 2).map((bullet, idx) => (
                      <li
                        key={bullet}
                        className={idx === 0 ? '' : 'hidden sm:list-item'}
                      >
                        • {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionArticle>
            );
          })}
        </div>
      </AnimatedSection>

      <AnimatedSection className="rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg backdrop-blur sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-primary">
              Why We Serve
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Purposeful celebrations, powerful social impact.
            </h2>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center rounded-full border border-brand-primary px-5 py-2 text-sm font-semibold uppercase tracking-wide text-brand-primary transition hover:bg-brand-primary hover:text-white"
          >
            Explore our story →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {missionPillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-white/70 bg-gradient-to-br from-white to-brand-light/30 p-6 shadow-inner"
            >
              <h3 className="text-xl font-semibold text-brand-dark">{pillar.title}</h3>
              <p className="mt-3 text-slate-600">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Home;

