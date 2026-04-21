import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { LeadershipView } from './views/LeadershipView';
import { SponsorsView } from './views/SponsorsView';
import { ProgrammeView } from './views/ProgrammeView';
import { PublicView } from './views/PublicView';
import type { StakeholderView } from './types';
import './App.css';

export default function App() {
  const [activeView, setActiveView] = useState<StakeholderView>('leadership');
  const [activeSection, setActiveSection] = useState('overview');

  return (
    <div className="app">
      <Sidebar
        activeView={activeView}
        onViewChange={(v) => { setActiveView(v); setActiveSection('overview'); }}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <main className="main-content">
        {activeView === 'leadership' && <LeadershipView />}
        {activeView === 'sponsors' && <SponsorsView />}
        {activeView === 'programme' && <ProgrammeView />}
        {activeView === 'public' && <PublicView />}
      </main>
    </div>
  );
}
