import { useState } from 'react';
import FadeIn from './FadeIn';
import { Mail, Phone, Linkedin, Send } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">07 / Contact</p>
            <h2 className="text-4xl font-light text-gray-900">
              Get In <span className="font-semibold">Touch</span>
            </h2>
            <p className="text-sm text-gray-500 mt-4 max-w-md mx-auto leading-relaxed">
              Open to HR opportunities, collaborations, and professional conversations. Feel free to reach out.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Contact info */}
          <FadeIn className="md:col-span-2">
            <div className="flex flex-col gap-6">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'esthernanayorkor@gmail.com',
                  href: 'mailto:esthernanayorkor@gmail.com',
                },
                {
                  icon: Phone,
                  label: 'Phone',
                  value: '+233 XX XXX XXXX',
                  href: 'tel:+233000000000',
                },
                {
                  icon: Linkedin,
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/esther-adjetey',
                  href: '#',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 border border-gray-200 flex items-center justify-center shrink-0 group-hover:border-gray-500 transition-colors">
                    <item.icon size={14} className="text-gray-500 group-hover:text-gray-800 transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.1em] uppercase text-gray-400 mb-1">{item.label}</p>
                    <p className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn className="md:col-span-3" delay={100}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-[0.1em] uppercase text-gray-400 block mb-2">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-[0.1em] uppercase text-gray-400 block mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-[0.1em] uppercase text-gray-400 block mb-2">Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is this regarding?"
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-500 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs tracking-[0.1em] uppercase text-gray-400 block mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-gray-500 transition-colors resize-none"
                />
              </div>

              {status === 'sent' ? (
                <p className="text-sm text-gray-600 py-3 border border-gray-200 text-center tracking-wide">
                  Message sent — thank you!
                </p>
              ) : (
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex items-center justify-center gap-3 bg-gray-900 text-white px-8 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gray-700 transition-colors duration-300 disabled:opacity-50"
                >
                  <Send size={13} />
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
