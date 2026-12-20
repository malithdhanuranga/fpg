import { useState } from 'react';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { SiteSettings } from '../types/cms';
import { FpgLogo } from '../components/FpgLogo';
import { ThemeSwitcher } from '../components/ThemeSwitcher';

interface ContactPageProps {
  settings: SiteSettings;
  themePreference: ThemePreference;
  systemTheme: ResolvedTheme;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (next: ThemePreference) => void;
  onNavigateHome: () => void;
}

export function ContactPage({
  settings,
  themePreference,
  systemTheme,
  resolvedTheme,
  onThemeChange,
  onNavigateHome,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('Enterprise Infrastructure');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[FPG Inquiry] ${category} — ${company || name}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nCategory: ${category}\n\nDetails:\n${message}`,
    );
    setSubmitted(true);
    window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
  };

  const effectiveBackdropUrl =
    resolvedTheme === 'light' && settings.backdropUrl === '/assets/fpg-backdrop.jpg'
      ? '/assets/fpg-backdrop-light.jpg'
      : settings.backdropUrl;

  return (
    <div className="contact-shell">
      <div
        className="fpg-stage__backdrop"
        style={{ backgroundImage: `url("${effectiveBackdropUrl}")` }}
        aria-hidden="true"
      />
      <div className="contact-shell__scrim" aria-hidden="true" />

      <header className="contact-topbar">
        <button
          type="button"
          className="contact-brand-btn"
          onClick={onNavigateHome}
          aria-label={`Return to ${settings.companyName} home`}
        >
          <FpgLogo
            variant={resolvedTheme === 'light' ? 'light' : 'dark'}
            title={settings.hubTitle}
            className="contact-topbar__logo"
          />
        </button>

        <div className="contact-topbar__actions">
          <ThemeSwitcher
            preference={themePreference}
            systemTheme={systemTheme}
            onChange={onThemeChange}
            variant="compact"
          />
          <button type="button" className="admin-btn" onClick={onNavigateHome}>
            Back to Overview
          </button>
        </div>
      </header>

      <main className="contact-main">
        <section className="contact-info" aria-label="Direct contact information">
          <h1 className="contact-info__title">Contact Us</h1>
          <p className="contact-info__lead">
            Connect directly with the {settings.companyName} procurement and engineering desk for
            enterprise hardware allocations, BOM validation, and global fulfillment.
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
              <h2>Inquiry Ready</h2>
              <p>
                Your email client has been opened with your inquiry details addressed to{' '}
                <strong>{settings.contactEmail}</strong>. You can also reach us directly on{' '}
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}>
                  {settings.contactPhone}
                </a>
                .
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
              </div>

              <div className="admin-field">
                <label htmlFor="contact-category">Distribution Category</label>
                <select
                  id="contact-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Enterprise Infrastructure">Enterprise Infrastructure</option>
                  <option value="Cloud & AI">Cloud & AI</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Endpoint & Mobility">Endpoint & Mobility</option>
                  <option value="Energy & Renewables">Energy & Renewables</option>
                  <option value="Supply Chain & Logistics">Supply Chain & Logistics</option>
                  <option value="Partner Ecosystem">Partner Ecosystem</option>
                </select>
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

              <button type="submit" className="admin-btn admin-btn--primary">
                Send Inquiry
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
