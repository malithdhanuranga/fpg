import type { ResolvedTheme, ThemePreference } from '../hooks/useTheme';

interface ThemeSwitcherProps {
  preference: ThemePreference;
  systemTheme: ResolvedTheme;
  onChange: (next: ThemePreference) => void;
  variant?: 'segmented' | 'compact';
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
