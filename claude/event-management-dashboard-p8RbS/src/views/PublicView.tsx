import { events } from '../data/events';
import { Calendar, MapPin, Star, ChevronRight } from 'lucide-react';
import type { Event } from '../types';

function PublicEventCard({ event }: { event: Event }) {
  const ticketPct = Math.min(100, Math.round((event.tickets.registered / event.tickets.capacity) * 100));
  const isFull = ticketPct >= 100;
  const isAlmostFull = ticketPct >= 80;

  return (
    <div className="public-card">
      <div className="public-card__status-bar" style={{
        background: event.status === 'completed' ? '#e2e8f0' : event.status === 'active' ? '#10b981' : '#3b82f6',
      }} />
      <div className="public-card__body">
        <div className="public-card__date">
          <Calendar size={13} />
          {event.startDate}{event.endDate ? ` — ${event.endDate}` : ''}
        </div>
        <h3 className="public-card__title">{event.title}</h3>
        {event.subtitle && <p className="public-card__subtitle">{event.subtitle}</p>}
        <div className="public-card__location">
          <MapPin size={13} />
          {event.location}
        </div>
        <p className="public-card__desc">{event.description}</p>

        <div className="public-card__tags">
          {event.tags.map((t) => <span key={t} className="public-tag">{t}</span>)}
        </div>

        <div className="public-card__availability">
          <div className="avail-bar-track">
            <div
              className={`avail-bar-fill ${isFull ? 'bg-red-400' : isAlmostFull ? 'bg-amber-400' : 'bg-green-400'}`}
              style={{ width: `${ticketPct}%` }}
            />
          </div>
          <div className="avail-label">
            <span className={isFull ? 'text-red-600' : isAlmostFull ? 'text-amber-600' : 'text-green-600'}>
              {isFull ? 'Sold Out' : isAlmostFull ? 'Almost Full' : `${event.tickets.registered} / ${event.tickets.capacity} spots`}
            </span>
            {event.tickets.waitlist > 0 && (
              <span className="text-amber-600">{event.tickets.waitlist} on waitlist</span>
            )}
          </div>
        </div>

        {event.satisfaction && event.status === 'completed' && (
          <div className="public-card__satisfaction">
            <Star size={13} className="text-yellow-500" />
            <span className="text-sm font-medium">{event.satisfaction.score}/5</span>
            <span className="text-xs text-gray-500">({event.satisfaction.respondents} reviews)</span>
          </div>
        )}

        <button className={`public-card__btn ${event.status === 'completed' ? 'public-card__btn--disabled' : ''}`} disabled={event.status === 'completed'}>
          {event.status === 'completed' ? 'Event Completed' : 'Register Now'}
          {event.status !== 'completed' && <ChevronRight size={14} />}
        </button>
      </div>
    </div>
  );
}

export function PublicView() {
  const upcoming = events.filter((e) => e.status === 'upcoming' || e.status === 'active');
  const past = events.filter((e) => e.status === 'completed');
  const totalReg = events.reduce((s, e) => s + e.tickets.registered, 0);
  const avgSat = (events.filter((e) => e.satisfaction).reduce((s, e, _, arr) => s + e.satisfaction!.score / arr.length, 0)).toFixed(1);

  return (
    <div className="view-content public-view">
      {/* Hero */}
      <div className="public-hero">
        <div className="public-hero__badge">ONS Young · 2023 Events</div>
        <h1 className="public-hero__title">Energy for the Next Generation</h1>
        <p className="public-hero__subtitle">
          Join Norway's most vibrant community of young energy professionals. Connect, learn, and shape the future of sustainable energy.
        </p>
        <div className="public-hero__stats">
          <div className="hero-stat">
            <span className="hero-stat__value">{events.length}</span>
            <span className="hero-stat__label">Events</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__value">{totalReg.toLocaleString()}+</span>
            <span className="hero-stat__label">Registrations</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat__value">{avgSat}/5</span>
            <span className="hero-stat__label">Avg. Rating</span>
          </div>
        </div>
      </div>

      {upcoming.length > 0 && (
        <>
          <h2 className="public-section-title">Upcoming Events</h2>
          <div className="public-grid">
            {upcoming.map((e) => <PublicEventCard key={e.id} event={e} />)}
          </div>
        </>
      )}

      <h2 className="public-section-title">Past Events</h2>
      <div className="public-grid">
        {past.map((e) => <PublicEventCard key={e.id} event={e} />)}
      </div>
    </div>
  );
}
