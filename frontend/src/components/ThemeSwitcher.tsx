import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';

interface ThemeSwitcherProps {
  preference: ThemePreference;
  systemTheme: ResolvedTheme;
  onChange: (next: ThemePreference) => void;
  variant?: 'segmented' | 'compact' | 'mini';
}

/**
 * Tri-state theme selector ('system' | 'light' | 'dark') in the drawer/settings,
 * or a compact 2-state quick toggle that reverts cleanly to system default when
 * toggled back to match the current OS preference (per Modern Web Guidance).
 */
export function ThemeSwitcher({
  preference,
  systemTheme,
  onChange,
  variant = 'segmented',
}: ThemeSwitcherProps) {
  const resolved: ResolvedTheme = preference === 'system' ? systemTheme : preference;

  if (variant === 'compact') {
    const nextTarget: ResolvedTheme = resolved === 'dark' ? 'light' : 'dark';
    const handleQuickToggle = () => {
      // Revert to 'system' if target matches current OS preference; otherwise pin target
      if (nextTarget === systemTheme) {
        onChange('system');
      } else {
        onChange(nextTarget);
      }
    };

    return (
      <button
        type="button"
        className="theme-quick-btn"
        onClick={handleQuickToggle}
        aria-label={`Switch to ${nextTarget} mode`}
        title={`Theme: ${preference === 'system' ? `System (${resolved})` : resolved} — click to switch to ${nextTarget}`}
      >
        {resolved === 'dark' ? (
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <circle cx="10" cy="10" r="4" />
            <line x1="10" y1="2" x2="10" y2="4" />
            <line x1="10" y1="16" x2="10" y2="18" />
            <line x1="2" y1="10" x2="4" y2="10" />
            <line x1="16" y1="10" x2="18" y2="10" />
            <line x1="4.3" y1="4.3" x2="5.7" y2="5.7" />
            <line x1="14.3" y1="14.3" x2="15.7" y2="15.7" />
            <line x1="15.7" y1="4.3" x2="14.3" y2="5.7" />
            <line x1="5.7" y1="14.3" x2="4.3" y2="15.7" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M16.5 11.8A6.8 6.8 0 0 1 8.2 3.5a6.8 6.8 0 1 0 8.3 8.3z" />
          </svg>
        )}
        <span>{resolved === 'dark' ? 'Light' : 'Dark'}</span>
      </button>
    );
  }

  if (variant === 'mini') {
    const miniOpts: { value: ThemePreference; label: string; icon: React.ReactNode }[] = [
      {
        value: 'system',
        label: `Auto (${systemTheme})`,
        icon: (
          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="2" y="2.5" width="12" height="8.5" rx="1.4" />
            <line x1="5.5" y1="13.5" x2="10.5" y2="13.5" />
            <line x1="8" y1="11" x2="8" y2="13.5" />
          </svg>
        ),
      },
      {
        value: 'light',
        label: 'Light mode',
        icon: (
          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="8" cy="8" r="3" />
            <line x1="8" y1="1.5" x2="8" y2="3.2" />
            <line x1="8" y1="12.8" x2="8" y2="14.5" />
            <line x1="1.5" y1="8" x2="3.2" y2="8" />
            <line x1="12.8" y1="8" x2="14.5" y2="8" />
          </svg>
        ),
      },
      {
        value: 'dark',
        label: 'Dark mode',
        icon: (
          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M13 9.8A5.4 5.4 0 0 1 6.2 3a5.4 5.4 0 1 0 6.8 6.8z" />
          </svg>
        ),
      },
    ];

    return (
      <div className="theme-mini" role="radiogroup" aria-label="Color theme">
        {miniOpts.map((opt) => {
          const active = preference === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={opt.label}
              title={opt.label}
              className={`theme-mini__btn ${active ? 'is-active' : ''}`}
              onClick={() => onChange(opt.value)}
            >
              {opt.icon}
            </button>
          );
        })}
      </div>
    );
  }

  const options: { value: ThemePreference; label: string }[] = [
    { value: 'system', label: `System (${systemTheme === 'dark' ? 'Dark' : 'Light'})` },
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
  ];

  return (
    <div className="theme-segmented" role="radiogroup" aria-label="Color theme">
      {options.map((opt) => {
        const active = preference === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            className={`theme-segmented__btn ${active ? 'is-active' : ''}`}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
