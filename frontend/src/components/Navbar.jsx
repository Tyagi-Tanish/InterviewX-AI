
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Mic, Building2, Code2, FileText,
  Brain, Activity, Map, Target, LogOut, ChevronRight,
  Zap, Sparkles
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/ai-interview', icon: Mic, label: 'AI Interview' },
  { to: '/company-prep', icon: Building2, label: 'Company Prep' },
  { to: '/coding', icon: Code2, label: 'Coding Lab' },
  { to: '/resume', icon: FileText, label: 'Resume AI' },
  { to: '/skill-gap', icon: Sparkles, label: 'Skill Gap' },
  { to: '/emotion', icon: Brain, label: 'Emotion AI' },
  { to: '/confidence', icon: Activity, label: 'Speech Analysis' },
  { to: '/roadmap', icon: Map, label: 'Career Roadmap' },
  { to: '/job-matching', icon: Target, label: 'Job Matching' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) =>
    path === '/dashboard'
      ? location.pathname === path
      : location.pathname.startsWith(path);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const initials = user
    ? (user.name || user.email || 'U').charAt(0).toUpperCase()
    : 'U';

  return (
    <nav className="ix-navbar">
      <Link to="/dashboard" className="ix-brand">
        <div className="ix-brand-icon">
          <Zap size={21} fill="white" color="white" />
        </div>
        <div>
          <div className="ix-brand-name">
            InterviewX <span>AI</span>
          </div>
          <div className="ix-brand-caption">CAREER INTELLIGENCE</div>
        </div>
      </Link>

      <div className="ix-nav-links">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
          const active = isActive(to);

          return (
            <Link
              key={to}
              to={to}
              className={`ix-nav-link ${active ? 'active' : ''}`}
            >
              <Icon size={15} />
              <span>{label}</span>
              {active && <ChevronRight size={12} />}
            </Link>
          );
        })}
      </div>

      {user && (
        <div className="ix-user-area">
          <div className="ix-avatar" title={user.name || user.email}>
            {initials}
          </div>

          <button
            className="ix-logout"
            onClick={handleLogout}
            title="Sign out"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      )}

      <style>{`
        .ix-navbar {
          min-height: 68px;
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 10px 22px;
          background: rgba(8, 8, 18, .96);
          border-bottom: 1px solid rgba(139,124,255,.17);
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(20px);
        }

        .ix-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          text-decoration: none;
        }

        .ix-brand-icon {
          width: 39px;
          height: 39px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg,#8b7cff,#5145cd);
          box-shadow: 0 0 20px rgba(139,124,255,.28);
        }

        .ix-brand-name {
          font-size: 16px;
          font-weight: 850;
          color: #fff;
          letter-spacing: -.5px;
        }

        .ix-brand-name span {
          color: #a78bfa;
        }

        .ix-brand-caption {
          font-size: 8px;
          letter-spacing: 1.4px;
          color: #85859c;
          margin-top: 3px;
        }

        .ix-nav-links {
          display: flex;
          flex: 1;
          align-items: center;
          gap: 4px;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 5px 0;
        }

        .ix-nav-links::-webkit-scrollbar {
          display: none;
        }

        .ix-nav-link {
          display: flex;
          align-items: center;
          gap: 7px;
          white-space: nowrap;
          padding: 9px 11px;
          border-radius: 9px;
          color: #9292a9;
          text-decoration: none;
          font-size: 11px;
          font-weight: 550;
          transition: .2s ease;
        }

        .ix-nav-link:hover {
          color: #fff;
          background: rgba(255,255,255,.06);
        }

        .ix-nav-link.active {
          color: #fff;
          background: rgba(139,124,255,.16);
          border: 1px solid rgba(139,124,255,.28);
        }

        .ix-user-area {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .ix-avatar {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: linear-gradient(135deg,#8b7cff,#ec4899);
          color: #fff;
          font-weight: 800;
          font-size: 13px;
        }

        .ix-logout {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 10px;
          border: 1px solid rgba(239,68,68,.2);
          background: rgba(239,68,68,.08);
          border-radius: 8px;
          color: #fca5a5;
          font-size: 11px;
          cursor: pointer;
        }

        .ix-logout:hover {
          background: rgba(239,68,68,.17);
        }

        @media(max-width:900px) {
          .ix-navbar {
            flex-wrap: wrap;
          }
          .ix-nav-links {
            order: 3;
            flex-basis: 100%;
          }
          .ix-user-area {
            margin-left: auto;
          }
        }

        @media(max-width:480px) {
          .ix-brand-caption {
            display: none;
          }
          .ix-logout span {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
