import { LayoutDashboard, Calendar, Users, Megaphone, Bell, BarChart3, Globe, Briefcase, Award } from 'lucide-react';
import type { StakeholderView } from '../types';

interface SidebarProps {
  activeView: StakeholderView;
  onViewChange: (view: StakeholderView) => void;
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const views: { id: StakeholderView; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'leadership', label: 'Leadership Team', icon: <Award size={16} />, color: 'text-blue-600' },
  { id: 'sponsors', label: 'Financial Partners', icon: <Briefcase size={16} />, color: 'text-emerald-600' },
  { id: 'programme', label: 'Programme Committee', icon: <Calendar size={16} />, color: 'text-purple-600' },
  { id: 'public', label: 'Public Dashboard', icon: <Globe size={16} />, color: 'text-orange-600' },
];

const sections = [
  { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={16} /> },
  { id: 'events', label: 'Events', icon: <Calendar size={16} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={16} /> },
  { id: 'speakers', label: 'Speakers', icon: <Users size={16} /> },
  { id: 'automation', label: 'Automation', icon: <Megaphone size={16} /> },
  { id: 'alerts', label: 'Alerts', icon: <Bell size={16} /> },
];

export function Sidebar({ activeView, onViewChange, activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">ONS</div>
        <div className="brand-text">
          <span className="brand-title">Young Events</span>
          <span className="brand-sub">Dashboard 2023</span>
        </div>
      </div>

      <div className="sidebar-section-label">Stakeholder View</div>
      <nav className="sidebar-nav">
        {views.map((v) => (
          <button
            key={v.id}
            className={`nav-item ${activeView === v.id ? 'nav-item--active' : ''}`}
            onClick={() => onViewChange(v.id)}
          >
            <span className={`nav-icon ${activeView === v.id ? v.color : ''}`}>{v.icon}</span>
            <span>{v.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-divider" />

      <div className="sidebar-section-label">Sections</div>
      <nav className="sidebar-nav">
        {sections.map((s) => (
          <button
            key={s.id}
            className={`nav-item ${activeSection === s.id ? 'nav-item--active' : ''}`}
            onClick={() => onSectionChange(s.id)}
          >
            <span className="nav-icon">{s.icon}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="data-source-badge">
          <span className="dot dot--green" />
          <span>Salesforce CRM</span>
        </div>
        <div className="data-source-badge">
          <span className="dot dot--green" />
          <span>Excel Sync</span>
        </div>
        <div className="data-source-badge">
          <span className="dot dot--blue" />
          <span>Last sync: 2023-10-01</span>
        </div>
      </div>
    </aside>
  );
}
