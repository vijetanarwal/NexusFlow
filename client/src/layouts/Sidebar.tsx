import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import AuthModal from '@/components/AuthModal';

const navItems = [
  { to: '/', label: 'Dashboard', icon: '◧' },
  { to: '/workflows', label: 'Workflows', icon: '⛓' },
  { to: '/connections', label: 'Connections', icon: '◎' },
  { to: '/executions', label: 'Executions', icon: '▤' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <aside className="w-60 shrink-0 border-r border-[var(--color-border)] bg-white h-screen sticky top-0 flex flex-col">
      <div className="px-5 py-5 border-b border-[var(--color-border)]">
        <span className="font-semibold text-lg tracking-tight">
          Nexus<span className="text-[var(--color-brand)]">Flow</span>
        </span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[var(--color-brand-light)] text-[var(--color-brand)]'
                  : 'text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]'
              }`
            }
          >
            <span className="w-4 text-center">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-[var(--color-border)]">
        {user ? (
          <div className="space-y-2">
            <p className="text-xs text-[var(--color-muted)] truncate px-1">{user.email}</p>
            <button
              onClick={() => logout()}
              className="w-full text-sm font-medium px-3 py-2 rounded-md border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-brand)] transition-colors"
            >
              Log out
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowAuthModal(true)}
            className="w-full text-sm font-medium px-3 py-2 rounded-md border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-brand)] transition-colors"
          >
            Sign in
          </button>
        )}
      </div>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </aside>
  );
}