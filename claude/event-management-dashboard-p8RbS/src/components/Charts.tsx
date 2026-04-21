import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line,
  RadialBarChart, RadialBar,
} from 'recharts';
import { events, registrationTrends } from '../data/events';

export function RegistrationBarChart() {
  const data = registrationTrends;
  return (
    <div className="chart-card">
      <h3 className="chart-title">Ticket Registrations vs. Target — All Events</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8 }}
            formatter={(v, name) => [v, name === 'registered' ? 'Registered' : 'Target']}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => v === 'registered' ? 'Registered' : 'Target'} />
          <Bar dataKey="registered" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SatisfactionRadarChart() {
  const data = events
    .filter((e) => e.satisfaction)
    .map((e) => ({
      event: e.title.replace('ONS Young ', '').replace('ONS ', ''),
      score: e.satisfaction!.score * 20,
      nps: Math.max(0, e.satisfaction!.nps),
      respondents: Math.min(100, (e.satisfaction!.respondents / 2.2)),
    }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Satisfaction Radar — All Events</h3>
      <ResponsiveContainer width="100%" height={280}>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="event" tick={{ fontSize: 10 }} />
          <Radar name="Satisfaction (%)" dataKey="score" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.25} />
          <Radar name="NPS" dataKey="nps" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.15} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} formatter={(v, name) => [
            name === 'Satisfaction (%)' ? `${(Number(v) / 20).toFixed(1)}/5` : `${v}`, name
          ]} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RegistrationTrendLine() {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Registration Trend — Actual vs. Target</h3>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={registrationTrends} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="registered" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 5 }} name="Registered" />
          <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 3 }} name="Target" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpeakerProgressChart() {
  const data = events.map((e) => ({
    name: e.title.replace('ONS Young ', '').replace('ONS Energi-Quiz ', 'Quiz '),
    confirmed: e.speakers.confirmed,
    target: e.speakers.target,
    pending: e.speakers.pending,
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Speaker Confirmations — All Events</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11 }} />
          <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 10 }} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="confirmed" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Confirmed" stackId="a" />
          <Bar dataKey="pending" fill="#fbbf24" radius={[0, 4, 4, 0]} name="Pending" stackId="a" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function KPIGauges() {
  const gauges = [
    { name: 'Team Adoption', value: 94, target: 90, color: '#3b82f6', unit: '%' },
    { name: 'Time Saved', value: 58, target: 50, color: '#10b981', unit: '%' },
    { name: 'Reg. Growth', value: 31, target: 25, color: '#8b5cf6', unit: '%' },
  ];

  return (
    <div className="chart-card">
      <h3 className="chart-title">Dashboard Success KPIs</h3>
      <div className="kpi-gauges">
        {gauges.map((g) => (
          <div key={g.name} className="kpi-gauge">
            <ResponsiveContainer width={120} height={120}>
              <RadialBarChart
                cx="50%" cy="50%"
                innerRadius="60%" outerRadius="90%"
                startAngle={210} endAngle={-30}
                data={[{ value: g.value, fill: g.color }]}
              >
                <RadialBar dataKey="value" cornerRadius={6} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="kpi-gauge__center">
              <span className="kpi-gauge__value" style={{ color: g.color }}>{g.value}{g.unit}</span>
              <span className="kpi-gauge__label">{g.name}</span>
              <span className="kpi-gauge__target">Target: {g.target}{g.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BudgetSummaryChart() {
  const data = events.map((e) => ({
    name: e.title.replace('ONS Young ', '').replace('ONS Energi-Quiz Pub Night', 'Quiz Night'),
    allocated: e.budget.allocated / 1000,
    spent: e.budget.spent / 1000,
    sponsorship: e.budget.sponsorship / 1000,
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Budget Overview (NOK 000s)</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{ fontSize: 9 }} interval={0} angle={-20} textAnchor="end" height={50} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v) => [`${Number(v).toFixed(0)}k NOK`]} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="allocated" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Allocated" />
          <Bar dataKey="spent" fill="#6366f1" radius={[4, 4, 0, 0]} name="Spent" />
          <Bar dataKey="sponsorship" fill="#10b981" radius={[4, 4, 0, 0]} name="Sponsorship" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
