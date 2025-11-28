import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import clsx from 'clsx';
import { getImage } from '../utils/imageLoader';

const MotionSpan = motion.span;
const MotionDiv = motion.div;

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Our Work', path: '/our-work' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Team', path: '/team' },
  { label: 'Join Us', path: '/contact' },
];

const Layout = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const logo = getImage('logo.png');

  return (
    <div className="min-h-screen bg-brand-light text-slate-900">
      <div className="bg-gradient-radial pointer-events-none absolute inset-x-0 top-0 mx-auto h-[500px] max-w-6xl opacity-70 blur-3xl" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-3 pb-12 pt-4 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-40 mb-6 rounded-full border border-white/40 bg-white/70 shadow-lg backdrop-blur-md sm:mb-10">
          <nav className="flex flex-wrap items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-700 sm:px-6 sm:py-4 sm:text-sm">
            <NavLink
              to="/"
              className="flex items-center gap-2 font-display text-base font-bold text-brand-dark"
            >
              {logo && (
                <img
                  src={logo}
                  alt="Seva :- Be Selfless Soul logo"
                  className="h-10 w-10 rounded-full border border-white/70 bg-white object-cover shadow-sm"
                />
              )}
              <MotionSpan
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Seva · Be Selfless Soul
              </MotionSpan>
            </NavLink>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-brand-secondary hover:text-brand-secondary md:hidden"
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="space-y-1.5">
                <span className="block h-0.5 w-5 rounded-full bg-current" />
                <span className="block h-0.5 w-5 rounded-full bg-current" />
                <span className="block h-0.5 w-5 rounded-full bg-current" />
              </div>
            </button>

            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    clsx(
                      'rounded-full px-4 py-2 text-xs font-semibold transition-all',
                      isActive
                        ? 'bg-brand-primary/90 text-white shadow-lg shadow-brand-primary/40'
                        : 'text-slate-600 hover:bg-white hover:text-brand-secondary',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </nav>

          {isMenuOpen && (
            <MotionDiv
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-white/50 bg-white/80 px-6 py-4 shadow-lg backdrop-blur-md md:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      clsx(
                        'rounded-full px-4 py-2 text-sm font-semibold',
                        isActive
                          ? 'bg-brand-secondary/90 text-white shadow'
                          : 'text-slate-600 hover:bg-slate-100',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </MotionDiv>
          )}
        </header>

        <MotionDiv
          key={location.pathname}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex-1"
        >
          <Outlet />
        </MotionDiv>

        <footer className="mt-12 rounded-3xl border border-white/70 bg-white/60 p-6 text-center text-sm text-slate-600 shadow-inner backdrop-blur sm:mt-16">
          <p className="font-semibold uppercase tracking-wide text-brand-dark">
            Seva :- Be Selfless Soul
          </p>
          <p className="mt-2">
            Celebrating humanity with children, families, and volunteers since 2014.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;

