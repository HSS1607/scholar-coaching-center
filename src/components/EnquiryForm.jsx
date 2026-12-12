import { useState } from 'react';
import { ArrowRight, CheckCircle2, Send } from 'lucide-react';
import { courses } from '../data/content.js';
import { hasWhatsApp, siteConfig } from '../config.js';

const initialForm = {
  name: '',
  phone: '',
  course: '',
  message: '',
};

function buildWhatsAppMessage(form) {
  return [
    'Hello Scholar Coaching Center, I would like to make an enquiry.',
    '',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Area of interest: ${form.course}`,
    `Message: ${form.message.trim() || 'Not provided'}`,
  ].join('\n');
}

export default function EnquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSending, setIsSending] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'idle', message: '' });

    if (!siteConfig.formspreeEndpoint && !hasWhatsApp) {
      setStatus({
        type: 'error',
        message: 'The enquiry destination is not connected yet. Please add the centre WhatsApp number or Formspree endpoint in the .env file. See README.md.',
      });
      return;
    }

    if (siteConfig.formspreeEndpoint) {
      setIsSending(true);
      try {
        const response = await fetch(siteConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            phone: form.phone.trim(),
            course: form.course,
            message: form.message.trim(),
            _subject: `New Scholar Coaching Center enquiry from ${form.name.trim()}`,
          }),
        });

        if (!response.ok) throw new Error('The form service did not accept the submission.');
        setForm(initialForm);
        setStatus({ type: 'success', message: 'Thank you! Your enquiry has been sent. The coaching centre will get in touch with you.' });
      } catch (error) {
        setStatus({
          type: 'error',
          message: 'We could not send your enquiry right now. Please try again or contact the coaching centre on WhatsApp.',
        });
      } finally {
        setIsSending(false);
      }
      return;
    }

    // WhatsApp fallback: no backend is needed, and the visitor can review
    // the pre-filled message before sending it from their WhatsApp account.
    const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(buildWhatsAppMessage(form))}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setStatus({ type: 'success', message: 'Your enquiry has been prepared in WhatsApp. Review the message there and tap Send to complete it.' });
  };

  return (
    <div className="enquiry-card">
      <div className="enquiry-card__heading">
        <span className="enquiry-card__icon"><Send size={18} /></span>
        <div>
          <h3>Send an enquiry</h3>
          <p>We would love to hear what you are looking for.</p>
        </div>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="student-name">Student / Parent Name <span aria-hidden="true">*</span></label>
          <input
            id="student-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={updateField}
            minLength={2}
            maxLength={80}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="student-phone">Phone Number <span aria-hidden="true">*</span></label>
          <input
            id="student-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Enter a contact number"
            value={form.phone}
            onChange={updateField}
            pattern="[0-9+() .-]{7,20}"
            title="Enter a valid phone number."
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="course-interest">Area of Interest <span aria-hidden="true">*</span></label>
          <select id="course-interest" name="course" value={form.course} onChange={updateField} required>
            <option value="" disabled>Select a course</option>
            {courses.map((course) => <option key={course.id} value={course.title}>{course.title}</option>)}
            <option value="Multiple Subjects / Other">Multiple Subjects / Other</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="student-message">Message <span className="optional">(optional)</span></label>
          <textarea
            id="student-message"
            name="message"
            placeholder="Class, subject or learning goals"
            value={form.message}
            onChange={updateField}
            rows={4}
            maxLength={1000}
          />
        </div>

        <button className="button button--primary enquiry-form__submit" type="submit" disabled={isSending}>
          {isSending ? 'Sending…' : siteConfig.formspreeEndpoint ? 'Send enquiry' : 'Continue to WhatsApp'}
          {isSending ? <span className="spinner" aria-hidden="true" /> : <ArrowRight size={17} />}
        </button>

        <p className="form-hint">Your details are used only to respond to this enquiry.</p>
        {status.message && (
          <div className={`form-status form-status--${status.type}`} role="status" aria-live="polite">
            {status.type === 'success' && <CheckCircle2 size={18} />}
            <span>{status.message}</span>
          </div>
        )}
      </form>
    </div>
  );
}
