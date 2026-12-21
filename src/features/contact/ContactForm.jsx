import { useState } from "react";
import ArrowIcon from "../../components/ArrowIcon";
import { profile } from "../../content/profile";
import Reveal from "../../motion/Reveal";
import { contactLimits, validateContact } from "../../services/contact-validation";

const emptyForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    setStatus("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard unavailable. */
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validated = validateContact(formData);
    setErrors(validated.errors);
    if (!validated.valid) {
      setStatus("Please check the highlighted fields.");
      window.requestAnimationFrame(() =>
        document.getElementById(`contact-${Object.keys(validated.errors)[0]}`)?.focus()
      );
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${validated.data.name}`);
    const body = encodeURIComponent(
      `${validated.data.message}\n\nFrom: ${validated.data.name} (${validated.data.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app with the message ready to send.");
  };

  return (
    <Reveal
      tabIndex={-1}
      id="contact"
      className="max-w-[1152px] mx-auto px-6 py-[clamp(3.5rem,7vw,6rem)] grid grid-cols-1 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-start gap-[clamp(2rem,5vw,4.5rem)]"
      aria-labelledby="contact-title"
    >
      <div className="md:pt-4">
        <p className="m-0 mb-3 font-mono text-[0.76rem] font-medium uppercase tracking-[0.12em] text-accent">
          Get in touch
        </p>
        <h2
          id="contact-title"
          className="m-0 text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.04em] text-text text-balance"
        >
          Let&rsquo;s talk<span className="text-accent">.</span>
        </h2>
        <p className="mt-4 mb-0 max-w-[36ch] text-copy text-[1rem] leading-[1.7]">
          Have a backend, full-stack, or AI project in mind? Tell me what you&rsquo;re building and how I can help.
        </p>

        <div className="mt-7 p-4 rounded-2xl border border-border-subtle bg-surface/70 max-w-[22rem]">
          <span className="block text-[0.76rem] font-medium text-muted mb-1.5">Direct email</span>
          <div className="flex items-center justify-between gap-2">
            <a
              className="text-text hover:text-accent-strong font-medium text-[0.92rem] truncate transition-colors"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="flex-none px-2.5 py-1 rounded-full border border-border-subtle bg-raised text-[0.74rem] font-mono text-copy cursor-pointer hover:border-accent hover:text-text transition-colors"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-5 min-w-0 p-[clamp(1.5rem,3.2vw,2.25rem)] rounded-card border border-border-subtle bg-surface/90 backdrop-blur-sm shadow-[0_16px_48px_rgba(0,0,0,0.18)]"
        aria-label="Contact form"
        noValidate
      >
        <div className="sm:col-span-2 pb-1">
          <h3 className="m-0 text-text text-[1.05rem] font-semibold tracking-[-0.015em]">
            Send a message
          </h3>
        </div>

        {Object.keys(emptyForm).map((name) => (
          <div key={name} className={`grid gap-1.5 ${name === "message" ? "sm:col-span-2" : ""}`}>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={`contact-${name}`}
                className="text-[0.82rem] font-semibold text-copy tracking-[-0.01em]"
              >
                {name[0].toUpperCase() + name.slice(1)}
              </label>
              {name === "message" && (
                <span className="font-mono text-[0.72rem] text-muted tabular-nums">
                  {formData.message.length}/{contactLimits.message}
                </span>
              )}
            </div>
            {name === "message" ? (
              <textarea
                id="contact-message"
                name="message"
                placeholder="What would you like to work on?"
                className="block w-full min-w-0 px-3.5 py-3 min-h-[8.5rem] rounded-xl border border-border-subtle bg-inset text-text text-[0.94rem] leading-[1.55] placeholder:text-muted/75 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-all aria-[invalid=true]:border-error resize-y"
                value={formData.message}
                onChange={handleChange}
                required
                maxLength={contactLimits.message}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
              />
            ) : (
              <input
                id={`contact-${name}`}
                type={name === "email" ? "email" : "text"}
                name={name}
                autoComplete={name}
                className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-border-subtle bg-inset text-text text-[0.94rem] placeholder:text-muted/75 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-all aria-[invalid=true]:border-error"
                placeholder={name === "email" ? "you@example.com" : "Your name"}
                value={formData[name]}
                onChange={handleChange}
                required
                maxLength={contactLimits[name]}
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
              />
            )}
            {errors[name] && (
              <p id={`contact-${name}-error`} className="m-0 text-error text-[0.8rem] font-medium">
                {errors[name]}
              </p>
            )}
          </div>
        ))}

        <div className="sm:col-span-2 flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[2.85rem] px-6 py-2.5 rounded-full bg-primary text-accent-ink text-[0.9rem] font-semibold cursor-pointer shadow-[0_8px_24px_var(--color-accent-soft)] hover:bg-primary-hover transition-all w-full sm:w-auto"
          >
            <span>Send message</span>
            <ArrowIcon />
          </button>
          <div className="text-muted text-[0.82rem] flex-[1_1_12rem]" role="status" aria-live="polite">
            {status || "Opens your default email app."}
          </div>
          <noscript>
            <p className="m-0 text-error text-[0.82rem] font-medium">
              To get in touch, use the email link.
            </p>
          </noscript>
        </div>
      </form>
    </Reveal>
  );
}
