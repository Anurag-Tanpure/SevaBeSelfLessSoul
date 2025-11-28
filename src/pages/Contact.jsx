import { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { contactInterests } from '../data/content';

const initialState = {
  fullName: '',
  email: '',
  interest: contactInterests[0],
  message: '',
};

const Contact = () => {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Join Us form submission:', form);
    setStatus('Thank you! We will reach out shortly.');
    setForm(initialState);
  };

  return (
    <div className="space-y-10 pb-16">
      <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-lg backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-secondary">
          Join Us
        </p>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">
          Volunteer. Donate. Collaborate.
        </h1>
        <p className="mt-4 text-slate-600">
          We plan experiences all year long. Tell us how you&apos;d like to serve and we will
          onboard you with warmth and clarity.
        </p>
      </AnimatedSection>

      <AnimatedSection className="rounded-3xl border border-white/70 bg-white/90 p-8 shadow-xl backdrop-blur">
        <form className="grid gap-6" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Full Name
            </label>
            <input
              required
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-base shadow-inner focus:border-brand-secondary focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Email
            </label>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-base shadow-inner focus:border-brand-secondary focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Interest
            </label>
            <select
              name="interest"
              value={form.interest}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-base shadow-inner focus:border-brand-secondary focus:outline-none"
            >
              {contactInterests.map((interest) => (
                <option key={interest}>{interest}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-5 py-3 text-base shadow-inner focus:border-brand-secondary focus:outline-none"
              placeholder="Share any details that help us prepare."
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-lg transition hover:scale-[1.02]"
          >
            Submit
          </button>
          {status && (
            <p className="text-sm font-medium text-brand-secondary" role="status">
              {status}
            </p>
          )}
        </form>
      </AnimatedSection>
    </div>
  );
};

export default Contact;

