import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Send, CheckCircle2, User, FileText, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface ContactProps {
  isDarkMode: boolean;
}

export default function Contact({ isDarkMode }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    // Simulate sending email
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section
      id="contact"
      className={`py-20 border-t ${
        isDarkMode
          ? 'bg-[#050b1a] text-slate-300 border-slate-900'
          : 'bg-white text-slate-700 border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-500">
            Let's Collaborate
          </span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Get in Touch With Me Today
          </h2>
          <p className={`text-sm max-w-xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Open for permanent employment roles, agile consultancies, react-centered freelance contracts, and software Speedup services.
          </p>
          <div className="w-12 h-1 bg-emerald-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Form and info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Info Side (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            <div className={`p-6 sm:p-8 rounded-2xl border flex-1 flex flex-col justify-between ${
              isDarkMode
                ? 'bg-slate-950 border-slate-900 shadow-xl'
                : 'bg-slate-50 border-slate-100 shadow-2xs'
            }`}>
              <div className="space-y-6">
                <h3 className={`text-xl font-bold tracking-tight ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  Contact Options
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Feel free to use the interactive contact form to drop a message, 
                  or reach out immediately using the links below. Let's make something amazing.
                </p>

                {/* Vertical lists representing clickable integration hooks */}
                <div className="space-y-4">
                  {/* Clickable Mail */}
                  <a
                    id="contact-link-mail"
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isDarkMode
                        ? 'bg-slate-900/40 border-slate-900 hover:bg-slate-900 hover:border-emerald-500/20 text-slate-300'
                        : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-emerald-200 text-slate-700 shadow-xs'
                    }`}
                  >
                    <div className="p-2 border border-dashed rounded-lg border-emerald-500/30 text-emerald-500 bg-emerald-500/5 flex-shrink-0">
                      <Mail size={16} />
                    </div>
                    <div className="text-left font-sans text-xs">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Email Address</div>
                      <div className="font-semibold break-all">{PERSONAL_INFO.email}</div>
                    </div>
                  </a>

                  {/* Clickable phone */}
                  <a
                    id="contact-link-phone"
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isDarkMode
                        ? 'bg-slate-900/40 border-slate-900 hover:bg-slate-900 hover:border-emerald-500/20 text-slate-300'
                        : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-emerald-200 text-slate-700 shadow-xs'
                    }`}
                  >
                    <div className="p-2 border border-dashed rounded-lg border-teal-500/30 text-teal-400 bg-teal-500/5 flex-shrink-0">
                      <Phone size={16} />
                    </div>
                    <div className="text-left font-sans text-xs">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Phone Contact</div>
                      <div className="font-semibold">{PERSONAL_INFO.phone}</div>
                    </div>
                  </a>

                  {/* Location card */}
                  <div
                    id="contact-card-location"
                    className={`flex items-center gap-4 p-3.5 rounded-xl border ${
                      isDarkMode
                        ? 'bg-slate-900/40 border-slate-900 text-slate-300'
                        : 'bg-white border-slate-100 text-slate-700 shadow-xs'
                    }`}
                  >
                    <div className="p-2 border border-dashed rounded-lg border-indigo-500/30 text-indigo-400 bg-indigo-500/5 flex-shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div className="text-xs">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Noida Location</div>
                      <div className="font-semibold">{PERSONAL_INFO.location}</div>
                    </div>
                  </div>

                  {/* Current Portfolio */}
                  <a
                    id="contact-link-portfolio"
                    href={`https://${PERSONAL_INFO.portfolioUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isDarkMode
                        ? 'bg-slate-900/40 border-slate-900 hover:bg-slate-900 hover:border-emerald-500/20 text-slate-300'
                        : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-emerald-200 text-slate-700 shadow-xs'
                    }`}
                  >
                    <div className="p-2 border border-dashed rounded-lg border-emerald-500/30 text-emerald-500 bg-emerald-500/5 flex-shrink-0">
                      <Globe size={16} />
                    </div>
                    <div className="text-left font-sans text-xs">
                      <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Live Portfolio Page</div>
                      <div className="font-semibold">{PERSONAL_INFO.portfolioUrl}</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Status bar copy indicator */}
              <div className={`mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-800/10 text-[10px] font-mono leading-relaxed text-slate-500 text-left`}>
                ⚡ Responds within 12 Hours or less!
              </div>
            </div>
          </div>

          {/* Form Side (7 columns) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border text-left ${
              isDarkMode
                ? 'bg-slate-950 border-slate-900 shadow-xl'
                : 'bg-slate-50 border-slate-100 shadow-2xs'
            }`}>
              <h3 className={`text-lg font-bold tracking-tight mb-6 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Send Me a Direct Message
              </h3>

              <form id="contact-form" onSubmit={handleSubmit} className="space-y-4 font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label id="lbl-form-name" htmlFor="name" className="text-[10px] uppercase font-bold tracking-wide text-slate-400">
                      FullName
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full text-xs pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-1 transition-all ${
                          isDarkMode
                            ? 'bg-slate-900 border-slate-800 text-white focus:border-emerald-500 focus:ring-emerald-500'
                            : 'bg-white border-slate-200 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500'
                        }`}
                        required
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label id="lbl-form-email" htmlFor="email" className="text-[10px] uppercase font-bold tracking-wide text-slate-400">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full text-xs pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-1 transition-all ${
                          isDarkMode
                            ? 'bg-slate-900 border-slate-800 text-white focus:border-emerald-500 focus:ring-emerald-500'
                            : 'bg-white border-slate-200 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500'
                        }`}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label id="lbl-form-subject" htmlFor="subject" className="text-[10px] uppercase font-bold tracking-wide text-slate-400">
                    Subject Heading
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      placeholder="Agile Project / speedup request"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full text-xs pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-1 transition-all ${
                        isDarkMode
                          ? 'bg-slate-900 border-slate-800 text-white focus:border-emerald-500 focus:ring-emerald-500'
                          : 'bg-white border-slate-200 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Message text area */}
                <div className="space-y-1.5">
                  <label id="lbl-form-message" htmlFor="message" className="text-[10px] uppercase font-bold tracking-wide text-slate-400">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    placeholder="Describe you mandate or role requirements here..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full text-xs p-4 rounded-xl border focus:outline-none focus:ring-1 transition-all resize-none ${
                      isDarkMode
                        ? 'bg-slate-900 border-slate-800 text-white focus:border-emerald-500 focus:ring-emerald-500'
                        : 'bg-white border-slate-200 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500'
                    }`}
                    required
                  />
                </div>

                {/* Feedback flags */}
                {status === 'success' && (
                  <div
                    id="contact-submit-success"
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-2 text-xs font-semibold leading-relaxed"
                  >
                    <CheckCircle2 size={16} />
                    <span>Your message was simulated sent! Thank you for connecting, Suraj Gautam will read and respond shortly.</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    id="contact-submit-error"
                    className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center gap-2 text-xs font-semibold leading-relaxed"
                  >
                    <AlertCircle size={16} />
                    <span>Failed to send. Please make sure that standard details (Name, Email, Message) are fully populated.</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  id="btn-contact-submit"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950 bg-emerald-400 hover:bg-emerald-300 active:scale-95 cursor-pointer transition-all shadow-md"
                >
                  <Send size={14} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
