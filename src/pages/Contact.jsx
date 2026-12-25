import React, { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { sendContact } from "../lib/api.js";

const INQUIRY_TYPES = [
  "Frontend Internship",
  "Junior Frontend Role",
  "Freelance Project",
  "Collaboration",
];

function formatPhnomPenhTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Phnom_Penh",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

const Contact = ({
  inquiryType,
  setInquiryType,
  subject,
  setSubject,
  message,
  setMessage,
  onCopyEmail,
  emailCopied,
}) => {
  const [sectionRef, isVisible] = useReveal();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [localTime, setLocalTime] = useState(formatPhnomPenhTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(formatPhnomPenhTime());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const validateForm = () => {
    if (name.trim().length < 2 || name.trim().length > 80) {
      return "Please enter a name between 2 and 80 characters.";
    }
    if (
      email.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return "Please enter a valid email address.";
    }
    if (subject.trim().length < 3 || subject.trim().length > 120) {
      return "Please enter a subject between 3 and 120 characters.";
    }
    if (message.trim().length < 20 || message.trim().length > 1000) {
      return "Please write a message between 20 and 1000 characters.";
    }
    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("");
    setError("");
    setHasSubmitted(false);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }
    if (honeypot.trim()) {
      setError("The form could not be submitted.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await sendContact({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        website: honeypot,
      });
      setStatus(result.message);
      setHasSubmitted(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`min-h-screen bg-black text-white px-6 py-24 scroll-mt-24 md:scroll-mt-28 ${isVisible ? "animate-fade-in-slow" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-20 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
          <p className={`text-sm uppercase tracking-[0.4em] text-cyan-400/80 ${isVisible ? "animate-bounce-subtle" : ""}`}>
            Contact
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-cyan-400 mt-4">
            Let&apos;s Work Together
          </h2>

          <p className="mx-auto mt-6 text-zinc-400 max-w-2xl leading-8 text-base sm:text-lg">
            I&apos;m always open to discussing frontend internships, junior roles,
            and creative web projects. Reach out directly or select an inquiry
            topic below.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <div className={`contact-card bg-zinc-900/60 border border-cyan-400/10 rounded-3xl p-8 backdrop-blur-lg shadow-[0_0_30px_rgba(34,211,238,0.08)] hover:-translate-y-1 transition duration-300 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
            <h3 className="text-3xl font-bold text-white mb-8">
              Contact Information
            </h3>
            <div className="space-y-6">
              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-widest">
                  Email
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="mailto:kheangladet702@gmail.com"
                    className="text-zinc-200 hover:text-cyan-300 transition duration-200"
                  >
                    kheangladet702@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="px-3 py-1 rounded-lg border border-cyan-400/30 text-xs font-semibold text-cyan-300 hover:bg-cyan-400/10 transition duration-200 cursor-pointer"
                  >
                    {emailCopied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </div>
              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-widest">
                  Location &amp; Timezone
                </p>
                <p className="text-zinc-300 mt-2">
                  Phnom Penh, Cambodia · Local time {localTime} (UTC+7)
                </p>
              </div>
              <div>
                <p className="text-cyan-400 text-sm uppercase tracking-widest">
                  Status
                </p>
                <p className="text-zinc-300 mt-2">
                  Open to internships, junior roles &amp; freelance collaboration
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="https://github.com/Kheangladet"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cyan-400/30 px-5 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition duration-300 hover:-translate-y-1"
              >
                GitHub
              </a>
              <a
                href="https://www.facebook.com/soladet.kheang/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cyan-400/30 px-5 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition duration-300 hover:-translate-y-1"
              >
                Facebook
              </a>
              <a
                href="https://www.linkedin.com/in/kheang-ladet"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-cyan-400/30 px-5 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition duration-300 hover:-translate-y-1"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className={`contact-card bg-zinc-900/60 border border-cyan-400/10 rounded-3xl p-8 backdrop-blur-lg shadow-[0_0_30px_rgba(34,211,238,0.08)] hover:-translate-y-1 transition duration-300 ${isVisible ? "animate-slide-in-up" : "reveal-pending"}`}>
            <h3 className="text-3xl font-bold text-white mb-6">Send Message</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div>
                <span className="block text-sm text-cyan-400 mb-2">
                  Inquiry Topic
                </span>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Inquiry topic">
                  {INQUIRY_TYPES.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      role="radio"
                      aria-checked={inquiryType === topic}
                      onClick={() => {
                        setInquiryType(topic);
                        setSubject(topic);
                      }}
                      className={`inquiry-chip cursor-pointer ${inquiryType === topic ? "inquiry-chip-active" : ""}`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
              {status && <p className="form-feedback form-feedback-success" role="status">{status}</p>}
              {error && <p className="form-feedback form-feedback-error" role="alert">{error}</p>}
              <div>
                <label htmlFor="contact-name" className="block text-sm text-cyan-400 mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(error && (name.trim().length < 2 || name.trim().length > 80))}
                  minLength={2}
                  maxLength={80}
                  required
                  autoComplete="name"
                  className="w-full bg-black/40 border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm text-cyan-400 mb-2">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(error && (email.trim().length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())))}
                  maxLength={254}
                  required
                  autoComplete="email"
                  className="w-full bg-black/40 border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm text-cyan-400 mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(error && (subject.trim().length < 3 || subject.trim().length > 120))}
                  minLength={3}
                  maxLength={120}
                  required
                  className="w-full bg-black/40 border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm text-cyan-400 mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  placeholder={`Write your message regarding ${inquiryType}...`}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  minLength={20}
                  maxLength={1000}
                  aria-invalid={Boolean(error && (message.trim().length < 20 || message.trim().length > 1000))}
                  required
                  className="w-full bg-black/40 border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400 transition duration-300 resize-none"
                ></textarea>
                <div className="message-counter">{message.length}/1000 characters</div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-shine bg-cyan-400 text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : hasSubmitted ? "Message Sent ✓" : "Send Message"}
                </button>
                <a
                  href={`mailto:kheangladet702@gmail.com?subject=${encodeURIComponent(subject || `[${inquiryType}] Portfolio Inquiry`)}&body=${encodeURIComponent(message || "")}`}
                  className="text-sm text-cyan-300/80 hover:text-cyan-200 underline underline-offset-4 transition duration-200"
                >
                  Or open email app ↗
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
