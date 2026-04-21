import { events } from '../data/events';
import { EventCard } from '../components/EventCard';
import { RegistrationBarChart, SatisfactionRadarChart, KPIGauges } from '../components/Charts';
import { KPIPanel } from '../components/KPIPanel';
import { TrendingUp, Users, Star, DollarSign } from 'lucide-react';

export function LeadershipView() {
  const totalReg = events.reduce((s, e) => s + e.tickets.registered, 0);
  const totalTarget = events.reduce((s, e) => s + e.tickets.target, 0);
  const avgSat = (events.filter((e) => e.satisfaction).reduce((s, e, _, arr) => s + e.satisfaction!.score / arr.length, 0)).toFixed(1);
  const totalSpend = events.reduce((s, e) => s + e.budget.spent, 0);
  const totalSponsor = events.reduce((s, e) => s + e.budget.sponsorship, 0);

  return (
    <div className="view-content">
      <div className="view-header">
        <h2>ONS Young Leadership Overview</h2>
        <p>Consolidated performance across all 2023 events</p>
      </div>

      {/* Top KPI strip */}
      <div className="kpi-strip">
        <div className="kpi-strip-item">
          <TrendingUp size={18} className="text-blue-500" />
          <div>
            <div className="kpi-strip-item__value">{totalReg.toLocaleString()}</div>
            <div className="kpi-strip-item__label">Total Registrations</div>
            <div className="kpi-strip-item__sub">{Math.round((totalReg / totalTarget) * 100)}% of target</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <Users size={18} className="text-emerald-500" />
          <div>
            <div className="kpi-strip-item__value">{events.reduce((s, e) => s + e.speakers.confirmed, 0)}</div>
            <div className="kpi-strip-item__label">Speakers Confirmed</div>
            <div className="kpi-strip-item__sub">across {events.length} events</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <Star size={18} className="text-yellow-500" />
          <div>
            <div className="kpi-strip-item__value">{avgSat}/5</div>
            <div className="kpi-strip-item__label">Avg. Satisfaction</div>
            <div className="kpi-strip-item__sub">across all completed events</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <DollarSign size={18} className="text-indigo-500" />
          <div>
            <div className="kpi-strip-item__value">{(totalSpend / 1000).toFixed(0)}k NOK</div>
            <div className="kpi-strip-item__label">Total Spend</div>
            <div className="kpi-strip-item__sub">{(totalSponsor / 1000).toFixed(0)}k from sponsors</div>
          </div>
        </div>
      </div>

      <div className="chart-row">
        <RegistrationBarChart />
        <SatisfactionRadarChart />
      </div>

      <KPIGauges />

      <h3 className="section-subtitle">All Events — Detailed Progress</h3>
      <div className="events-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} showSatisfaction={true} />
        ))}
      </div>

      <KPIPanel />
    </div>
  );
}
