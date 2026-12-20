import { useEffect, useState } from 'react';
import type { SiteSettings } from '../types/cms';

interface ContactPageProps {
  settings: SiteSettings;
  initialCategory?: string;
}

export function ContactPage({ settings, initialCategory }: ContactPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('Sales & Quotes');
  const [category, setCategory] = useState(initialCategory || 'Enterprise Infrastructure');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/public/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          company,
          email,
          phone,
          department,
          category,
          message,
        }),
      });
      if (!res.ok) throw new Error('fallback');
      setSubmitted(true);
    } catch {
      const subject = encodeURIComponent(
        `[FPG ${department}] ${category} — ${company || name}`,
      );
      const body = encodeURIComponent(
        `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nDepartment: ${department}\nCategory: ${category}\n\nDetails:\n${message}`,
      );
      setSubmitted(true);
      window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-main" style={{ padding: 0, maxWidth: 'none' }}>
      <section className="contact-info" aria-label="Direct contact information">
        <h1 className="contact-info__title">Contact Us</h1>
        <p className="contact-info__lead">
          Connect directly with the {settings.companyName} procurement, pre-sales engineering, and
          partner operations desk for hardware allocations, BOM validation, and global fulfillment.
        </p>

        <dl className="contact-details">
          <div className="contact-details__item">
            <dt>Direct Phone</dt>
            <dd>
              <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                {settings.contactPhone}
              </a>
            </dd>
          </div>
          <div className="contact-details__item">
            <dt>Sales & Distribution Desk</dt>
            <dd>
              <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
            </dd>
          </div>
          <div className="contact-details__item">
            <dt>Operations</dt>
            <dd>{settings.headquarters}</dd>
          </div>
        </dl>
      </section>

      <section className="contact-form-panel" aria-label="Hardware inquiry form">
        {submitted ? (
          <div className="contact-success">
            <h2>Inquiry Received</h2>
            <p>
              Thank you for contacting {settings.companyName}. Our desk will respond promptly. For
              urgent allocations, call{' '}
              <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                {settings.contactPhone}
              </a>{' '}
              or email <strong>{settings.contactEmail}</strong>.
            </p>
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={() => setSubmitted(false)}
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="admin-grid">
              <div className="admin-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  type="text"
                  required
                  placeholder="Organization name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="contact-email">Work Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="+94..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="contact-dept">Department</label>
                <select
                  id="contact-dept"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  <option value="Sales & Quotes">Sales & Quotes</option>
                  <option value="Pre-Sales Engineering">Pre-Sales Engineering</option>
                  <option value="Partner Onboarding">Partner Onboarding</option>
                  <option value="RMA & Support">RMA & Support</option>
                </select>
              </div>
              <div className="admin-field">
                <label htmlFor="contact-category">Solution / Category</label>
                <input
                  id="contact-category"
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="contact-message">Equipment & Project Requirements</label>
              <textarea
                id="contact-message"
                required
                placeholder="Share part numbers, quantities, target delivery location, or staging requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="admin-btn admin-btn--primary"
              disabled={submitting}
            >
              {submitting ? 'Sending...' : 'Send Inquiry'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
