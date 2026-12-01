import { useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import emailjs from "emailjs-com";
import { emailjsConfig, profile, socials } from "./data/site";
import SectionHeading from "./components/SectionHeading";
import WhatsAppLink from "./components/WhatsAppLink";

function SocialIcon({ url, icon, label }) {
  const Glyph = icon;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full bg-white/5 border border-white/10 grid place-items-center text-slate-300 hover:text-cyan-300 hover:border-cyan-300/40 transition-colors"
      aria-label={label}
    >
      <Glyph size={18} />
    </a>
  );
}

export default function ContactSayHi() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      );
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 pb-28">
      <div className="section-shell">
        <SectionHeading
          title="Have a Project or Opportunity in Mind? Let's Connect."
          description="Email, LinkedIn, GitHub, or WhatsApp - pick whatever is easiest."
        />

        <div className="flex flex-wrap gap-3 mb-10">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-500 text-slate-900 font-semibold"
          >
            <MdEmail aria-hidden="true" /> Email
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 font-semibold hover:border-cyan-300/40"
          >
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 font-semibold hover:border-cyan-300/40"
          >
            <FaGithub aria-hidden="true" /> GitHub
          </a>
          <WhatsAppLink className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25d366] text-slate-950 font-semibold">
            WhatsApp
          </WhatsAppLink>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 font-semibold hover:border-cyan-300/40"
          >
            Resume
          </a>
        </div>

        <div className="card w-full p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-white mb-6">Send a message</h3>
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
            <label className="block">
              <span className="text-sm text-slate-400">Your name</span>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="mt-1 w-full bg-transparent border-b border-slate-600 text-white h-11 focus:outline-none focus:border-cyan-400"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-400">Your email</span>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="mt-1 w-full bg-transparent border-b border-slate-600 text-white h-11 focus:outline-none focus:border-cyan-400"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-400">Your message</span>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="mt-1 w-full bg-transparent border-b border-slate-600 text-white focus:outline-none focus:border-cyan-400 resize-y min-h-[96px]"
              />
            </label>
            <button
              type="submit"
              disabled={sending || submitted}
              className="w-full py-3 rounded-full font-semibold bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 disabled:opacity-60"
            >
              {submitted ? "Message sent" : sending ? "Sending…" : "Send Message"}
            </button>
          </form>
          {submitted ? (
            <p className="text-emerald-400 mt-4" role="status">
              Your message has been sent.
            </p>
          ) : null}
          {error ? (
            <p className="text-red-400 mt-4" role="alert">
              {error}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3 mt-8">
            <SocialIcon url={socials.github} icon={FaGithub} label="GitHub" />
            <SocialIcon url={socials.linkedin} icon={FaLinkedin} label="LinkedIn" />
            <SocialIcon url={socials.twitter} icon={FaTwitter} label="X (Twitter)" />
            <SocialIcon url={socials.instagram} icon={FaInstagram} label="Instagram" />
          </div>
        </div>

        <footer className="text-center text-slate-500 py-10 text-sm">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}.
          </p>
        </footer>
      </div>
    </section>
  );
}
