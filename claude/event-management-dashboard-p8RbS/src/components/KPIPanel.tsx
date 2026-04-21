import { Target, Clock, TrendingUp, Users, CheckCircle, Award } from 'lucide-react';
import { dashboardKPI, events } from '../data/events';

function KPICard({
  icon, title, actual, target, unit, description, met,
}: {
  icon: React.ReactNode;
  title: string;
  actual: number;
  target: number;
  unit: string;
  description: string;
  met: boolean;
}) {
  const pct = Math.min(100, Math.round((actual / target) * 100));
  return (
    <div className={`kpi-card ${met ? 'kpi-card--met' : 'kpi-card--not-met'}`}>
      <div className="kpi-card__icon">{icon}</div>
      <div className="kpi-card__body">
        <div className="kpi-card__title">{title}</div>
        <div className="kpi-card__values">
          <span className={`kpi-card__actual ${met ? 'text-green-600' : 'text-amber-600'}`}>
            {actual}{unit}
          </span>
          <span className="kpi-card__sep"> / </span>
          <span className="kpi-card__target">{target}{unit} target</span>
          {met && <CheckCircle size={14} className="text-green-500 ml-1" />}
        </div>
        <div className="kpi-card__progress-track">
          <div
            className={`kpi-card__progress-fill ${met ? 'bg-green-500' : 'bg-amber-400'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="kpi-card__description">{description}</p>
      </div>
    </div>
  );
}

export function KPIPanel() {
  const kpi = dashboardKPI;

  const totalEvents = events.length;
  const completedEvents = events.filter((e) => e.status === 'completed').length;
  const totalRegistrations = events.reduce((s, e) => s + e.tickets.registered, 0);
  const totalSpeakers = events.reduce((s, e) => s + e.speakers.confirmed, 0);
  const avgSatisfaction = events
    .filter((e) => e.satisfaction)
    .reduce((s, e, _, arr) => s + e.satisfaction!.score / arr.length, 0)
    .toFixed(2);

  return (
    <div className="kpi-panel">
      <div className="kpi-panel__header">
        <Award size={20} className="text-indigo-600" />
        <h3>Dashboard Success Metrics</h3>
        <span className="text-sm text-gray-500">2023 Season Results</span>
      </div>

      <div className="kpi-grid">
        <KPICard
          icon={<Users size={20} className="text-blue-500" />}
          title="Team Adoption Rate"
          actual={kpi.adoptionRate}
          target={kpi.adoptionTarget}
          unit="%"
          description="ONS Young team members actively using the dashboard within 1 month of rollout."
          met={kpi.adoptionRate >= kpi.adoptionTarget}
        />
        <KPICard
          icon={<Clock size={20} className="text-emerald-500" />}
          title="Manual Time Reduction"
          actual={kpi.manualTimeReduction}
          target={kpi.manualTimeTarget}
          unit="%"
          description="Reduction in time spent manually updating event data and generating stakeholder reports."
          met={kpi.manualTimeReduction >= kpi.manualTimeTarget}
        />
        <KPICard
          icon={<TrendingUp size={20} className="text-purple-500" />}
          title="Registration & Attendance Growth"
          actual={kpi.registrationIncrease}
          target={kpi.registrationTarget}
          unit="%"
          description="Increase in event registrations and attendance attributed to improved tracking and follow-up."
          met={kpi.registrationIncrease >= kpi.registrationTarget}
        />
      </div>

      <div className="season-summary">
        <h4 className="season-summary__title">2023 Season at a Glance</h4>
        <div className="season-stats">
          <div className="season-stat">
            <span className="season-stat__value">{totalEvents}</span>
            <span className="season-stat__label">Events Delivered</span>
          </div>
          <div className="season-stat">
            <span className="season-stat__value">{completedEvents}</span>
            <span className="season-stat__label">Completed</span>
          </div>
          <div className="season-stat">
            <span className="season-stat__value">{totalRegistrations.toLocaleString()}</span>
            <span className="season-stat__label">Total Registrations</span>
          </div>
          <div className="season-stat">
            <span className="season-stat__value">{totalSpeakers}</span>
            <span className="season-stat__label">Speakers Confirmed</span>
          </div>
          <div className="season-stat">
            <span className="season-stat__value">{avgSatisfaction}/5</span>
            <span className="season-stat__label">Avg. Satisfaction</span>
          </div>
          <div className="season-stat">
            <span className="season-stat__value">
              {(events.reduce((s, e) => s + e.budget.spent, 0) / 1000).toFixed(0)}k
            </span>
            <span className="season-stat__label">NOK Total Spend</span>
          </div>
        </div>
      </div>

      <div className="kpi-targets">
        <Target size={14} className="text-gray-400" />
        <span className="text-xs text-gray-500">
          All 3 success targets exceeded. Dashboard adoption 4pp above target; manual work reduced by 58% vs. 50% goal; registration growth at 31% vs. 25% goal.
        </span>
      </div>
    </div>
  );
}
