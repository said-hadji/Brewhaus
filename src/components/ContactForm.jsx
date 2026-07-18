import { useState } from 'react';
import { Send } from 'lucide-react';

const initialForm = { name: '', email: '', message: '' };

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl2 shadow-card p-6 sm:p-8 space-y-5">
      <div>
        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wide text-ink/50 mb-2">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Jane Doe"
          className="w-full rounded-xl border border-primary/15 bg-background px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-ink/50 mb-2">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="jane@email.com"
          className="w-full rounded-xl border border-primary/15 bg-background px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-primary"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wide text-ink/50 mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us what's on your mind..."
          className="w-full rounded-xl border border-primary/15 bg-background px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-primary resize-none"
        />
      </div>
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:bg-primary-dark hover:-translate-y-0.5"
      >
        {submitted ? 'Message Sent!' : 'Send Message'} <Send size={16} />
      </button>
    </form>
  );
};

export default ContactForm;
