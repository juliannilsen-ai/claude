import { events, alerts } from '../data/events';
import { EventCard } from '../components/EventCard';
import { SpeakerProgressChart, RegistrationTrendLine } from '../components/Charts';
import { AutomationPanel } from '../components/AutomationPanel';
import { AlertTriangle, CheckCircle, Mic2, Calendar } from 'lucide-react';

export function ProgrammeView() {
  const openAlerts = alerts.filter((a) => !a.resolved);
  const resolvedAlerts = alerts.filter((a) => a.resolved);
  const totalSpeakersConfirmed = events.reduce((s, e) => s + e.speakers.confirmed, 0);
  const totalSpeakersTarget = events.reduce((s, e) => s + e.speakers.target, 0);
  const eventsOnTrack = events.filter((e) => {
    const tPct = e.tickets.registered / e.tickets.target;
    const sPct = e.speakers.confirmed / e.speakers.target;
    return tPct >= 0.85 && sPct >= 0.85;
  }).length;

  return (
    <div className="view-content">
      <div className="view-header">
        <h2>Programme Committee Dashboard</h2>
        <p>Speaker management, event progress, and operational alerts</p>
      </div>

      <div className="kpi-strip">
        <div className="kpi-strip-item">
          <Mic2 size={18} className="text-blue-500" />
          <div>
            <div className="kpi-strip-item__value">{totalSpeakersConfirmed}/{totalSpeakersTarget}</div>
            <div className="kpi-strip-item__label">Speakers Confirmed</div>
            <div className="kpi-strip-item__sub">{Math.round((totalSpeakersConfirmed / totalSpeakersTarget) * 100)}% of season target</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <Calendar size={18} className="text-emerald-500" />
          <div>
            <div className="kpi-strip-item__value">{eventsOnTrack}/{events.length}</div>
            <div className="kpi-strip-item__label">Events On Track</div>
            <div className="kpi-strip-item__sub">tickets + speakers ≥85%</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <AlertTriangle size={18} className={openAlerts.length > 0 ? 'text-red-500' : 'text-gray-400'} />
          <div>
            <div className={`kpi-strip-item__value ${openAlerts.length > 0 ? 'text-red-600' : ''}`}>{openAlerts.length}</div>
            <div className="kpi-strip-item__label">Open Alerts</div>
            <div className="kpi-strip-item__sub">{resolvedAlerts.length} resolved this season</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <CheckCircle size={18} className="text-green-500" />
          <div>
            <div className="kpi-strip-item__value">{events.filter((e) => e.status === 'completed').length}</div>
            <div className="kpi-strip-item__label">Events Completed</div>
            <div className="kpi-strip-item__sub">of {events.length} total</div>
          </div>
        </div>
      </div>

      {openAlerts.length > 0 && (
        <div className="alert-banner">
          <AlertTriangle size={16} className="text-red-500" />
          <strong>{openAlerts.length} open alert{openAlerts.length > 1 ? 's' : ''} requiring attention</strong>
        </div>
      )}

      <div className="chart-row">
        <SpeakerProgressChart />
        <RegistrationTrendLine />
      </div>

      <h3 className="section-subtitle">Event Detail — Programme View</h3>
      <div className="events-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} showSatisfaction={false} />
        ))}
      </div>

      <h3 className="section-subtitle">Automation & Communications</h3>
      <AutomationPanel />
    </div>
  );
}
