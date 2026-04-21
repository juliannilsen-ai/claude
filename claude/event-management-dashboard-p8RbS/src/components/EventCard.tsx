import { MapPin, Calendar, Ticket, Mic2, Star, TrendingUp, TrendingDown, CheckCircle } from 'lucide-react';
import type { Event } from '../types';

function pct(val: number, target: number) {
  return Math.min(100, Math.round((val / target) * 100));
}

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const p = Math.min(100, (value / max) * 100);
  return (
    <div className="progress-track">
      <div className={`progress-fill ${color}`} style={{ width: `${p}%` }} />
    </div>
  );
}

function StatusBadge({ status }: { status: Event['status'] }) {
  const map = {
    upcoming: { label: 'Upcoming', cls: 'badge badge--blue' },
    active: { label: 'Active', cls: 'badge badge--green badge--pulse' },
    completed: { label: 'Completed', cls: 'badge badge--gray' },
    cancelled: { label: 'Cancelled', cls: 'badge badge--red' },
  };
  const { label, cls } = map[status];
  return <span className={cls}>{label}</span>;
}

interface EventCardProps {
  event: Event;
  showSatisfaction?: boolean;
}

export function EventCard({ event, showSatisfaction = true }: EventCardProps) {
  const ticketPct = pct(event.tickets.registered, event.tickets.target);
  const speakerPct = pct(event.speakers.confirmed, event.speakers.target);
  const ticketOnTrack = ticketPct >= 85;
  const speakerOnTrack = speakerPct >= 85;

  const dateLabel = event.endDate
    ? `${event.startDate} → ${event.endDate}`
    : event.startDate;

  return (
    <div className="event-card">
      <div className="event-card__header">
        <div className="event-card__title-row">
          <div>
            <h3 className="event-card__title">{event.title}</h3>
            {event.subtitle && <p className="event-card__subtitle">{event.subtitle}</p>}
          </div>
          <StatusBadge status={event.status} />
        </div>
        <div className="event-card__meta">
          <span className="meta-item">
            <Calendar size={13} />
            {dateLabel}
          </span>
          <span className="meta-item">
            <MapPin size={13} />
            {event.location}
          </span>
        </div>
        <div className="event-card__tags">
          {event.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      <div className="event-card__metrics">
        {/* Tickets */}
        <div className="metric-block">
          <div className="metric-block__header">
            <span className="metric-block__icon"><Ticket size={14} /></span>
            <span className="metric-block__label">Ticket Registrations</span>
            {ticketOnTrack
              ? <TrendingUp size={14} className="text-green-500" />
              : <TrendingDown size={14} className="text-red-500" />}
          </div>
          <div className="metric-block__values">
            <span className="metric-block__actual">{event.tickets.registered.toLocaleString()}</span>
            <span className="metric-block__separator">/</span>
            <span className="metric-block__target">{event.tickets.target} target</span>
            <span className={`metric-block__pct ${ticketOnTrack ? 'text-green-600' : 'text-red-500'}`}>
              {ticketPct}%
            </span>
          </div>
          <ProgressBar value={event.tickets.registered} max={event.tickets.capacity} color={ticketOnTrack ? 'bg-green-500' : 'bg-red-400'} />
          <div className="metric-block__footer">
            <span>Capacity: {event.tickets.capacity}</span>
            {event.tickets.waitlist > 0 && <span className="text-amber-600">Waitlist: {event.tickets.waitlist}</span>}
          </div>
        </div>

        {/* Speakers */}
        <div className="metric-block">
          <div className="metric-block__header">
            <span className="metric-block__icon"><Mic2 size={14} /></span>
            <span className="metric-block__label">Confirmed Speakers</span>
            {speakerOnTrack
              ? <CheckCircle size={14} className="text-green-500" />
              : <TrendingDown size={14} className="text-amber-500" />}
          </div>
          <div className="metric-block__values">
            <span className="metric-block__actual">{event.speakers.confirmed}</span>
            <span className="metric-block__separator">/</span>
            <span className="metric-block__target">{event.speakers.target} target</span>
            <span className={`metric-block__pct ${speakerOnTrack ? 'text-green-600' : 'text-amber-600'}`}>
              {speakerPct}%
            </span>
          </div>
          <ProgressBar value={event.speakers.confirmed} max={event.speakers.target} color={speakerOnTrack ? 'bg-blue-500' : 'bg-amber-400'} />
          <div className="metric-block__footer">
            <span>Invited: {event.speakers.invited}</span>
            {event.speakers.pending > 0 && <span className="text-amber-600">Pending: {event.speakers.pending}</span>}
          </div>
        </div>

        {/* Satisfaction */}
        {showSatisfaction && event.satisfaction && (
          <div className="metric-block">
            <div className="metric-block__header">
              <span className="metric-block__icon"><Star size={14} /></span>
              <span className="metric-block__label">Attendee Satisfaction</span>
            </div>
            <div className="metric-block__values">
              <span className="metric-block__actual">{event.satisfaction.score.toFixed(1)}</span>
              <span className="metric-block__separator">/</span>
              <span className="metric-block__target">{event.satisfaction.maxScore}</span>
              <span className="metric-block__pct text-yellow-600">NPS {event.satisfaction.nps}</span>
            </div>
            <ProgressBar value={event.satisfaction.score} max={event.satisfaction.maxScore} color="bg-yellow-400" />
            <div className="metric-block__footer">
              <span>{event.satisfaction.respondents} respondents</span>
              <span className="text-yellow-600">{'★'.repeat(Math.round(event.satisfaction.score))}</span>
            </div>
          </div>
        )}

        {/* Budget */}
        <div className="metric-block">
          <div className="metric-block__header">
            <span className="metric-block__label">Budget</span>
            <span className="text-xs text-gray-500">{event.budget.currency}</span>
          </div>
          <div className="metric-block__values">
            <span className="metric-block__actual">{(event.budget.spent / 1000).toFixed(0)}k</span>
            <span className="metric-block__separator">/</span>
            <span className="metric-block__target">{(event.budget.allocated / 1000).toFixed(0)}k allocated</span>
          </div>
          <ProgressBar value={event.budget.spent} max={event.budget.allocated} color="bg-indigo-400" />
          <div className="metric-block__footer">
            <span>Sponsorship: {(event.budget.sponsorship / 1000).toFixed(0)}k</span>
          </div>
        </div>
      </div>
    </div>
  );
}
