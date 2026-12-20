import { useState } from 'react';
import type { SiteSettings } from '../types/cms';

interface BecomePartnerPageProps {
  settings: SiteSettings;
}

export function BecomePartnerPage({ settings }: BecomePartnerPageProps) {
  const [companyName, setCompanyName] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [businessType, setBusinessType] = useState('System Integrator (SI)');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [markets, setMarkets] = useState('');
  const [interests, setInterests] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/public/partner-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          regNumber,
          businessType,
          contactName,
          email,
          phone,
          markets,
          interests,
        }),
      });
      if (!res.ok) throw new Error('fallback');
      setSubmitted(true);
    } catch {
      const subject = encodeURIComponent(`[FPG Partner Application] ${companyName}`);
      const body = encodeURIComponent(
        `Company: ${companyName}\nRegistration/Tax ID: ${regNumber}\nBusiness Type: ${businessType}\nContact: ${contactName}\nEmail: ${email}\nPhone: ${phone}\nPrimary Markets: ${markets}\n\nProduct & Volume Interests:\n${interests}`,
      );
      setSubmitted(true);
      window.location.href = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">Become an FPG Channel Partner</h1>
        <p className="page-hero__lead">
          Register your organization for authorized OEM allocations, pre-sales engineering support,
          white-label staging, and structured channel credit terms.
        </p>
      </section>

      <div className="contact-form-panel" style={{ maxWidth: 780 }}>
        {submitted ? (
          <div className="contact-success">
            <h2>Partner Application Received</h2>
            <p>
              Thank you for applying to partner with {settings.companyName}. Our channel onboarding
              desk reviews applications within one business day. For urgent project allocations,
              call{' '}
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
              Submit Another Application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="admin-grid">
              <div className="admin-field">
                <label htmlFor="p-company">Legal Company Name</label>
                <input
                  id="p-company"
                  required
                  placeholder="Organization Pvt Ltd"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="p-reg">Business Registration / Tax ID</label>
                <input
                  id="p-reg"
                  placeholder="Optional registration reference"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="p-type">Partner Type</label>
                <select
                  id="p-type"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                >
                  <option value="System Integrator (SI)">System Integrator (SI)</option>
                  <option value="Value-Added Reseller (VAR)">Value-Added Reseller (VAR)</option>
                  <option value="Managed Service Provider (MSP)">Managed Service Provider (MSP)</option>
                  <option value="Solar / Clean Energy EPC">Solar / Clean Energy EPC</option>
                  <option value="Corporate Retail Channel">Corporate Retail Channel</option>
                </select>
              </div>
              <div className="admin-field">
                <label htmlFor="p-contact">Primary Contact Person</label>
                <input
                  id="p-contact"
                  required
                  placeholder="Full name & role"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="p-email">Work Email</label>
                <input
                  id="p-email"
                  type="email"
                  required
                  placeholder="procurement@partner.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="p-phone">Direct Phone / WhatsApp</label>
                <input
                  id="p-phone"
                  type="tel"
                  required
                  placeholder="+94..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="admin-field">
              <label htmlFor="p-markets">Primary Regions / Markets Served</label>
              <input
                id="p-markets"
                placeholder="e.g. Sri Lanka, South Asia, Middle East"
                value={markets}
                onChange={(e) => setMarkets(e.target.value)}
              />
            </div>

            <div className="admin-field">
              <label htmlFor="p-interests">Target Product Lines & Estimated Project Needs</label>
              <textarea
                id="p-interests"
                required
                placeholder="Share target categories (Servers, Networking, Cloud, Cybersecurity, Endpoints, Solar) and expected project volume..."
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="admin-btn admin-btn--primary"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Partner Application'}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
