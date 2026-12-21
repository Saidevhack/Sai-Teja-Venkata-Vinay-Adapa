import ArrowIcon from "../../components/ArrowIcon";
import "../../styles/contact.css";
import { useState } from "react";
import { contactLimits, validateContact } from "../../services/contact-validation";
import { profile } from "../../content/profile";
import Reveal from "../../motion/Reveal";

const emptyForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    setStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validated = validateContact(formData);
    setErrors(validated.errors);
    if (!validated.valid) {
      setStatus("Please check the highlighted fields.");
      window.requestAnimationFrame(() => document.getElementById(`contact-${Object.keys(validated.errors)[0]}`)?.focus());
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${validated.data.name}`);
    const body = encodeURIComponent(`${validated.data.message}\n\nFrom: ${validated.data.name} (${validated.data.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app with the message ready to send.");
  };

  return (
    <Reveal tabIndex={-1} id="contact" className="content-section contact-section" aria-labelledby="contact-title">
      <div className="contact-details">
        <h2 id="contact-title" className="section-title">Let&rsquo;s talk.</h2>
        <p className="section-copy">Have an AI or backend project in mind? Tell me what you&rsquo;re building and how I can help.</p>
        <address className="contact-email">
          <span>Prefer email?</span>
          <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
        </address>
      </div>
      <form onSubmit={handleSubmit} className="contact-form contact-card" aria-label="Contact form" noValidate>
        {Object.keys(emptyForm).map((name) => (
          <div key={name} className={`form-field contact-field-${name}`}>
            <label htmlFor={`contact-${name}`}>{name[0].toUpperCase() + name.slice(1)}</label>
            {name === "message" ? (
              <textarea id="contact-message" name="message" placeholder="What would you like to work on?"
                value={formData.message} onChange={handleChange} required maxLength={contactLimits.message}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} />
            ) : (
              <input id={`contact-${name}`} type={name === "email" ? "email" : "text"} name={name} autoComplete={name}
                placeholder={name === "email" ? "you@example.com" : "Your name"} value={formData[name]}
                onChange={handleChange} required maxLength={contactLimits[name]}
                aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `contact-${name}-error` : undefined} />
            )}
            {errors[name] && <p id={`contact-${name}-error`} className="field-error">{errors[name]}</p>}
          </div>
        ))}
        <div className="contact-submit">
          <button type="submit" className="primary-action">
            Send message
            <span aria-hidden="true"><ArrowIcon /></span>
          </button>
          <div className="contact-status" role="status" aria-live="polite">{status}</div>
          <noscript><p className="field-error">To get in touch, use the email link.</p></noscript>
        </div>
      </form>
    </Reveal>
  );
}
