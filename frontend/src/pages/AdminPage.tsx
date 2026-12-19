import { useEffect, useState } from 'react';
import {
  createNavLink,
  createSlice,
  createSliceItem,
  deleteNavLink,
  deleteSlice,
  deleteSliceItem,
  loginAdmin,
  setAuthToken,
  updateNavLink,
  updateSettings,
  updateSlice,
  updateSliceItem,
  verifyAdminSession,
} from '../api/cmsClient';
import { FpgLogo } from '../components/FpgLogo';
import { SLICE_ICON_OPTIONS } from '../components/SliceIcons';
import { ThemeSwitcher } from '../components/ThemeSwitcher';
import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';
import type { CmsContent, NavLink, SiteSettings, SliceIconKey, SliceItem } from '../types/cms';

interface AdminPageProps {
  content: CmsContent;
  themePreference: ThemePreference;
  systemTheme: ResolvedTheme;
  resolvedTheme: ResolvedTheme;
  onThemeChange: (next: ThemePreference) => void;
  onRefreshContent: () => Promise<void>;
  onNavigateHome: () => void;
}

type AdminTab = 'settings' | 'slices' | 'navigation';

export function AdminPage({
  content,
  themePreference,
  systemTheme,
  resolvedTheme,
  onThemeChange,
  onRefreshContent,
  onNavigateHome,
}: AdminPageProps) {
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [emailInput, setEmailInput] = useState('admin@flowpointglobal.com');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('slices');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const [settingsDraft, setSettingsDraft] = useState<SiteSettings>(content.settings);
  const [selectedSliceId, setSelectedSliceId] = useState<number>(content.slices[0]?.id ?? 0);
  const [newSliceTitle, setNewSliceTitle] = useState('');
  const [newSliceIcon, setNewSliceIcon] = useState<SliceIconKey>('server');

  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemDesc, setNewItemDesc] = useState('');

  const [newNavLabel, setNewNavLabel] = useState('');
  const [newNavHref, setNewNavHref] = useState('');
  const [newNavDesc, setNewNavDesc] = useState('');

  useEffect(() => {
    setSettingsDraft(content.settings);
    if (!content.slices.some((s) => s.id === selectedSliceId) && content.slices[0]) {
      setSelectedSliceId(content.slices[0].id);
    }
  }, [content, selectedSliceId]);

  useEffect(() => {
    verifyAdminSession()
      .then((user) => setAdminEmail(user?.email ?? null))
      .finally(() => setCheckingSession(false));
  }, []);

  const flash = (type: 'ok' | 'error', text: string) => {
    setStatusMsg({ type, text });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setBusy(true);
    try {
      const res = await loginAdmin(emailInput, passwordInput);
      setAdminEmail(res.email);
      setPasswordInput('');
      await onRefreshContent();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setAdminEmail(null);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateSettings(settingsDraft);
      await onRefreshContent();
      flash('ok', 'Site settings saved to MySQL.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setBusy(false);
    }
  };

  const handleAddSlice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSliceTitle.trim()) return;
    setBusy(true);
    try {
      const created = await createSlice({ title: newSliceTitle.trim(), icon: newSliceIcon });
      setNewSliceTitle('');
      await onRefreshContent();
      setSelectedSliceId(created.id);
      flash('ok', `Added slice "${created.title}".`);
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to add slice');
    } finally {
      setBusy(false);
    }
  };

  const selectedSlice = content.slices.find((s) => s.id === selectedSliceId) ?? content.slices[0];

  const handleUpdateSliceMeta = async (id: number, title: string, icon: SliceIconKey, sortOrder: number) => {
    setBusy(true);
    try {
      await updateSlice(id, { title, icon, sortOrder });
      await onRefreshContent();
      flash('ok', 'Slice updated.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to update slice');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteSlice = async (id: number) => {
    setBusy(true);
    try {
      await deleteSlice(id);
      await onRefreshContent();
      flash('ok', 'Slice removed.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to delete slice');
    } finally {
      setBusy(false);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlice || !newItemTitle.trim()) return;
    setBusy(true);
    try {
      await createSliceItem(selectedSlice.id, {
        title: newItemTitle.trim(),
        description: newItemDesc.trim(),
      });
      setNewItemTitle('');
      setNewItemDesc('');
      await onRefreshContent();
      flash('ok', 'Point added to slice.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to add point');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveItem = async (item: SliceItem) => {
    setBusy(true);
    try {
      await updateSliceItem(item.id, {
        title: item.title,
        description: item.description,
        sortOrder: item.sortOrder,
      });
      await onRefreshContent();
      flash('ok', 'Point updated.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to update point');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteItem = async (itemId: number) => {
    setBusy(true);
    try {
      await deleteSliceItem(itemId);
      await onRefreshContent();
      flash('ok', 'Point deleted.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to delete point');
    } finally {
      setBusy(false);
    }
  };

  const handleAddNavLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNavLabel.trim() || !newNavHref.trim()) return;
    setBusy(true);
    try {
      await createNavLink({
        label: newNavLabel.trim(),
        href: newNavHref.trim(),
        description: newNavDesc.trim(),
      });
      setNewNavLabel('');
      setNewNavHref('');
      setNewNavDesc('');
      await onRefreshContent();
      flash('ok', 'Navigation link added.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to add navigation link');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveNavLink = async (link: NavLink) => {
    setBusy(true);
    try {
      await updateNavLink(link.id, {
        label: link.label,
        href: link.href,
        description: link.description,
        sortOrder: link.sortOrder,
      });
      await onRefreshContent();
      flash('ok', 'Navigation link updated.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to update navigation link');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteNavLink = async (id: number) => {
    setBusy(true);
    try {
      await deleteNavLink(id);
      await onRefreshContent();
      flash('ok', 'Navigation link deleted.');
    } catch (err) {
      flash('error', err instanceof Error ? err.message : 'Failed to delete link');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar__brand">
          <FpgLogo
            variant={resolvedTheme === 'light' ? 'light' : 'dark'}
            title={content.settings.hubTitle}
            className="admin-topbar__logo"
          />
          <h1 className="admin-topbar__title">CMS Admin Portal</h1>
        </div>
        <div className="admin-topbar__actions">
          <ThemeSwitcher
            preference={themePreference}
            systemTheme={systemTheme}
            onChange={onThemeChange}
            variant="compact"
          />
          <button type="button" className="admin-btn" onClick={onNavigateHome}>
            View Live Site
          </button>
          {adminEmail && (
            <button type="button" className="admin-btn" onClick={handleLogout}>
              Sign Out ({adminEmail})
            </button>
          )}
        </div>
      </header>

      {checkingSession ? (
        <div className="admin-login-wrap">
          <p>Checking CMS session...</p>
        </div>
      ) : !adminEmail ? (
        <div className="admin-login-wrap">
          <form className="admin-login-card" onSubmit={handleLogin}>
            <h1>Sign in to FPG CMS</h1>
            <p>
              Manage wheel chapters, orbital bullet points, brand settings, and drawer navigation
              backed by MySQL.
            </p>
            {content.source === 'fallback' && (
              <div className="admin-status admin-status--error">
                Backend API is not reachable right now. Start the Node.js server with MySQL
                configured in <code>backend/.env</code> to save changes.
              </div>
            )}
            {authError && <div className="admin-status admin-status--error">{authError}</div>}
            <div className="admin-field">
              <label htmlFor="admin-email">Admin Email</label>
              <input
                id="admin-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
              />
            </div>
            <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
              {busy ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      ) : (
        <main className="admin-main">
          {statusMsg && (
            <div className={`admin-status ${statusMsg.type === 'error' ? 'admin-status--error' : ''}`}>
              {statusMsg.text}
            </div>
          )}

          <div className="admin-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'slices'}
              className={`admin-tab ${tab === 'slices' ? 'is-active' : ''}`}
              onClick={() => setTab('slices')}
            >
              Wheel Slices & Points
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'settings'}
              className={`admin-tab ${tab === 'settings' ? 'is-active' : ''}`}
              onClick={() => setTab('settings')}
            >
              Brand & Backdrop Settings
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'navigation'}
              className={`admin-tab ${tab === 'navigation' ? 'is-active' : ''}`}
              onClick={() => setTab('navigation')}
            >
              Drawer Links
            </button>
          </div>

          {tab === 'settings' && (
            <form className="admin-panel" onSubmit={handleSaveSettings}>
              <div className="admin-grid">
                <div className="admin-field">
                  <label htmlFor="hubTitle">Center Hub Wordmark</label>
                  <input
                    id="hubTitle"
                    value={settingsDraft.hubTitle}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, hubTitle: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="companyName">Legal Company Name</label>
                  <input
                    id="companyName"
                    value={settingsDraft.companyName}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, companyName: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="railLabel">Left Rail Vertical Label</label>
                  <input
                    id="railLabel"
                    value={settingsDraft.railLabel}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, railLabel: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="backdropUrl">Backdrop Image URL</label>
                  <input
                    id="backdropUrl"
                    value={settingsDraft.backdropUrl}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, backdropUrl: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="contactEmail">Contact Email</label>
                  <input
                    id="contactEmail"
                    value={settingsDraft.contactEmail}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, contactEmail: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="contactPhone">Contact Phone</label>
                  <input
                    id="contactPhone"
                    value={settingsDraft.contactPhone}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, contactPhone: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="headquarters">Headquarters / Hubs</label>
                  <input
                    id="headquarters"
                    value={settingsDraft.headquarters}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, headquarters: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="ctaLabel">Drawer CTA Label</label>
                  <input
                    id="ctaLabel"
                    value={settingsDraft.ctaLabel}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, ctaLabel: e.target.value })}
                  />
                </div>
              </div>
              <div className="admin-field">
                <label htmlFor="ctaHref">Drawer CTA Link</label>
                <input
                  id="ctaHref"
                  value={settingsDraft.ctaHref}
                  onChange={(e) => setSettingsDraft({ ...settingsDraft, ctaHref: e.target.value })}
                />
              </div>
              <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
                Save Brand Settings
              </button>
            </form>
          )}

          {tab === 'slices' && (
            <div className="admin-slices-layout">
              <div className="admin-slice-sidebar">
                {content.slices.map((slice, idx) => (
                  <button
                    key={slice.id}
                    type="button"
                    className={`admin-slice-item-btn ${selectedSlice?.id === slice.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedSliceId(slice.id)}
                  >
                    <span>
                      {String(idx + 1).padStart(2, '0')} {slice.title}
                    </span>
                    <span>{slice.items.length}</span>
                  </button>
                ))}

                <form className="admin-panel" onSubmit={handleAddSlice}>
                  <div className="admin-field">
                    <label htmlFor="newSliceTitle">New Wheel Slice</label>
                    <input
                      id="newSliceTitle"
                      placeholder="e.g. Cloud Infrastructure"
                      value={newSliceTitle}
                      onChange={(e) => setNewSliceTitle(e.target.value)}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="newSliceIcon">Icon</label>
                    <select
                      id="newSliceIcon"
                      value={newSliceIcon}
                      onChange={(e) => setNewSliceIcon(e.target.value as SliceIconKey)}
                    >
                      {SLICE_ICON_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
                    Add Slice
                  </button>
                </form>
              </div>

              {selectedSlice && (
                <SliceEditor
                  key={selectedSlice.id}
                  slice={selectedSlice}
                  busy={busy}
                  newItemTitle={newItemTitle}
                  newItemDesc={newItemDesc}
                  onNewItemTitle={setNewItemTitle}
                  onNewItemDesc={setNewItemDesc}
                  onSaveSlice={handleUpdateSliceMeta}
                  onDeleteSlice={handleDeleteSlice}
                  onAddItem={handleAddItem}
                  onSaveItem={handleSaveItem}
                  onDeleteItem={handleDeleteItem}
                />
              )}
            </div>
          )}

          {tab === 'navigation' && (
            <div className="admin-panel">
              {content.navLinks.map((link) => (
                <NavLinkEditor
                  key={link.id}
                  link={link}
                  busy={busy}
                  onSave={handleSaveNavLink}
                  onDelete={handleDeleteNavLink}
                />
              ))}

              <form className="admin-item-card" onSubmit={handleAddNavLink}>
                <div className="admin-grid">
                  <div className="admin-field">
                    <label htmlFor="newNavLabel">New Link Label</label>
                    <input
                      id="newNavLabel"
                      placeholder="Partner Portal"
                      value={newNavLabel}
                      onChange={(e) => setNewNavLabel(e.target.value)}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="newNavHref">URL or #slice-0</label>
                    <input
                      id="newNavHref"
                      placeholder="#slice-2 or https://..."
                      value={newNavHref}
                      onChange={(e) => setNewNavHref(e.target.value)}
                    />
                  </div>
                </div>
                <div className="admin-field">
                  <label htmlFor="newNavDesc">Short Description</label>
                  <input
                    id="newNavDesc"
                    placeholder="Direct link description"
                    value={newNavDesc}
                    onChange={(e) => setNewNavDesc(e.target.value)}
                  />
                </div>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
                  Add Navigation Link
                </button>
              </form>
            </div>
          )}
        </main>
      )}
    </div>
  );
}

function SliceEditor({
  slice,
  busy,
  newItemTitle,
  newItemDesc,
  onNewItemTitle,
  onNewItemDesc,
  onSaveSlice,
  onDeleteSlice,
  onAddItem,
  onSaveItem,
  onDeleteItem,
}: {
  slice: CmsContent['slices'][number];
  busy: boolean;
  newItemTitle: string;
  newItemDesc: string;
  onNewItemTitle: (v: string) => void;
  onNewItemDesc: (v: string) => void;
  onSaveSlice: (id: number, title: string, icon: SliceIconKey, sortOrder: number) => Promise<void>;
  onDeleteSlice: (id: number) => Promise<void>;
  onAddItem: (e: React.FormEvent) => Promise<void>;
  onSaveItem: (item: SliceItem) => Promise<void>;
  onDeleteItem: (itemId: number) => Promise<void>;
}) {
  const [title, setTitle] = useState(slice.title);
  const [icon, setIcon] = useState<SliceIconKey>(slice.icon);
  const [sortOrder, setSortOrder] = useState(slice.sortOrder);

  return (
    <div className="admin-panel">
      <div className="admin-grid">
        <div className="admin-field">
          <label>Slice Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="admin-field">
          <label>Icon</label>
          <select value={icon} onChange={(e) => setIcon(e.target.value as SliceIconKey)}>
            {SLICE_ICON_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="admin-field">
          <label>Sort Order</label>
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="admin-row-actions">
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          disabled={busy}
          onClick={() => onSaveSlice(slice.id, title, icon, sortOrder)}
        >
          Save Slice
        </button>
        <button
          type="button"
          className="admin-btn admin-btn--danger"
          disabled={busy}
          onClick={() => onDeleteSlice(slice.id)}
        >
          Delete Slice
        </button>
      </div>

      <h2 style={{ marginTop: 24, marginBottom: 12, fontSize: '1rem' }}>
        Orbital Points ({slice.items.length})
      </h2>

      {slice.items.map((item) => (
        <ItemEditor
          key={item.id}
          item={item}
          busy={busy}
          onSave={onSaveItem}
          onDelete={onDeleteItem}
        />
      ))}

      <form className="admin-item-card" onSubmit={onAddItem}>
        <div className="admin-field">
          <label>New Point Title</label>
          <input
            placeholder="e.g. Certified Firmware Validation"
            value={newItemTitle}
            onChange={(e) => onNewItemTitle(e.target.value)}
          />
        </div>
        <div className="admin-field">
          <label>Description</label>
          <textarea
            placeholder="Concise technical explanation..."
            value={newItemDesc}
            onChange={(e) => onNewItemDesc(e.target.value)}
          />
        </div>
        <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
          Add Point
        </button>
      </form>
    </div>
  );
}

function ItemEditor({
  item,
  busy,
  onSave,
  onDelete,
}: {
  item: SliceItem;
  busy: boolean;
  onSave: (item: SliceItem) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}) {
  const [draft, setDraft] = useState(item);

  return (
    <div className="admin-item-card">
      <div className="admin-grid">
        <div className="admin-field">
          <label>Title</label>
          <input
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label>Order</label>
          <input
            type="number"
            value={draft.sortOrder}
            onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
          />
        </div>
      </div>
      <div className="admin-field">
        <label>Description</label>
        <textarea
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
      </div>
      <div className="admin-row-actions">
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          disabled={busy}
          onClick={() => onSave(draft)}
        >
          Save Point
        </button>
        <button
          type="button"
          className="admin-btn admin-btn--danger"
          disabled={busy}
          onClick={() => onDelete(item.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function NavLinkEditor({
  link,
  busy,
  onSave,
  onDelete,
}: {
  link: NavLink;
  busy: boolean;
  onSave: (link: NavLink) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}) {
  const [draft, setDraft] = useState(link);

  return (
    <div className="admin-item-card">
      <div className="admin-grid">
        <div className="admin-field">
          <label>Label</label>
          <input
            value={draft.label}
            onChange={(e) => setDraft({ ...draft, label: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label>Href</label>
          <input
            value={draft.href}
            onChange={(e) => setDraft({ ...draft, href: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label>Order</label>
          <input
            type="number"
            value={draft.sortOrder}
            onChange={(e) => setDraft({ ...draft, sortOrder: Number(e.target.value) })}
          />
        </div>
      </div>
      <div className="admin-field">
        <label>Description</label>
        <input
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
      </div>
      <div className="admin-row-actions">
        <button
          type="button"
          className="admin-btn admin-btn--primary"
          disabled={busy}
          onClick={() => onSave(draft)}
        >
          Save Link
        </button>
        <button
          type="button"
          className="admin-btn admin-btn--danger"
          disabled={busy}
          onClick={() => onDelete(link.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
