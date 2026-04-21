import { events } from '../data/events';
import { BudgetSummaryChart, RegistrationBarChart } from '../components/Charts';
import { DollarSign, TrendingUp, Users, Percent } from 'lucide-react';

export function SponsorsView() {
  const totalSpend = events.reduce((s, e) => s + e.budget.spent, 0);
  const totalAllocated = events.reduce((s, e) => s + e.budget.allocated, 0);
  const totalSponsor = events.reduce((s, e) => s + e.budget.sponsorship, 0);
  const coverageRate = Math.round((totalSponsor / totalSpend) * 100);
  const totalReg = events.reduce((s, e) => s + e.tickets.registered, 0);
  const avgNPS = Math.round(
    events.filter((e) => e.satisfaction).reduce((s, e, _, arr) => s + e.satisfaction!.nps / arr.length, 0)
  );

  return (
    <div className="view-content">
      <div className="view-header">
        <h2>Financial Partners & Sponsors</h2>
        <p>ROI metrics, budget performance, and audience reach — 2023 ONS Young season</p>
      </div>

      <div className="kpi-strip">
        <div className="kpi-strip-item">
          <DollarSign size={18} className="text-emerald-500" />
          <div>
            <div className="kpi-strip-item__value">{(totalSponsor / 1000).toFixed(0)}k NOK</div>
            <div className="kpi-strip-item__label">Total Sponsorship</div>
            <div className="kpi-strip-item__sub">across {events.length} events</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <Percent size={18} className="text-blue-500" />
          <div>
            <div className="kpi-strip-item__value">{coverageRate}%</div>
            <div className="kpi-strip-item__label">Sponsorship Coverage</div>
            <div className="kpi-strip-item__sub">of total spend</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <Users size={18} className="text-purple-500" />
          <div>
            <div className="kpi-strip-item__value">{totalReg.toLocaleString()}</div>
            <div className="kpi-strip-item__label">Audience Reached</div>
            <div className="kpi-strip-item__sub">verified registrations</div>
          </div>
        </div>
        <div className="kpi-strip-item">
          <TrendingUp size={18} className="text-amber-500" />
          <div>
            <div className="kpi-strip-item__value">{avgNPS}</div>
            <div className="kpi-strip-item__label">Average NPS</div>
            <div className="kpi-strip-item__sub">audience loyalty score</div>
          </div>
        </div>
      </div>

      <div className="chart-row">
        <BudgetSummaryChart />
        <RegistrationBarChart />
      </div>

      <div className="table-card">
        <h3 className="chart-title">Event-by-Event Financial Summary</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Date</th>
              <th>Allocated (NOK)</th>
              <th>Spent (NOK)</th>
              <th>Sponsorship (NOK)</th>
              <th>Coverage</th>
              <th>Registrations</th>
              <th>Cost/Attendee</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => {
              const cov = Math.round((e.budget.sponsorship / e.budget.spent) * 100);
              const cpa = Math.round(e.budget.spent / e.tickets.registered);
              return (
                <tr key={e.id}>
                  <td className="font-medium">{e.title.replace('ONS Young ', '').replace('ONS Energi-Quiz Pub Night', 'Energi-Quiz Night')}</td>
                  <td className="text-gray-500">{e.startDate}{e.endDate ? ` → ${e.endDate}` : ''}</td>
                  <td>{e.budget.allocated.toLocaleString()}</td>
                  <td>{e.budget.spent.toLocaleString()}</td>
                  <td className="text-emerald-600 font-medium">{e.budget.sponsorship.toLocaleString()}</td>
                  <td>
                    <span className={`badge ${cov >= 50 ? 'badge--green' : 'badge--gray'}`}>{cov}%</span>
                  </td>
                  <td>{e.tickets.registered}</td>
                  <td className="text-gray-600">{cpa} NOK</td>
                </tr>
              );
            })}
            <tr className="table-total-row">
              <td colSpan={2} className="font-bold">Totals</td>
              <td className="font-bold">{totalAllocated.toLocaleString()}</td>
              <td className="font-bold">{totalSpend.toLocaleString()}</td>
              <td className="font-bold text-emerald-600">{totalSponsor.toLocaleString()}</td>
              <td><span className="badge badge--green">{coverageRate}%</span></td>
              <td className="font-bold">{totalReg}</td>
              <td className="font-bold">{Math.round(totalSpend / totalReg)} NOK</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="sponsor-note">
        <h4>Data Sources</h4>
        <p>Financial data imported from Salesforce CRM and Excel budget tracking sheets. Registration numbers represent confirmed registrations (not capacity).</p>
      </div>
    </div>
  );
}
