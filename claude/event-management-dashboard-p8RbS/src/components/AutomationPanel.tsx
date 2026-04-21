import { Link2, Mail, Bell, CheckCircle, Clock, AlertTriangle, XCircle } from 'lucide-react';
import { linkedInPosts, emailReminders, alerts } from '../data/events';
import type { AutomationStatus } from '../types';

function StatusIcon({ status }: { status: AutomationStatus | 'resolved' | 'open' }) {
  if (status === 'sent' || status === 'resolved') return <CheckCircle size={14} className="text-green-500" />;
  if (status === 'scheduled') return <Clock size={14} className="text-blue-500" />;
  if (status === 'pending' || status === 'open') return <Clock size={14} className="text-amber-500" />;
  return <XCircle size={14} className="text-red-500" />;
}

export function AutomationPanel() {
  const totalPosts = linkedInPosts.length;
  const sentPosts = linkedInPosts.filter((p) => p.status === 'sent').length;
  const totalEmails = emailReminders.length;
  const sentEmails = emailReminders.filter((e) => e.status === 'sent').length;
  const totalRecipients = emailReminders.reduce((sum, e) => sum + e.recipientCount, 0);
  const openAlerts = alerts.filter((a) => !a.resolved).length;

  return (
    <div className="automation-panel">
      {/* Summary row */}
      <div className="automation-summary">
        <div className="auto-stat">
          <Link2 size={20} className="text-blue-600" />
          <div>
            <div className="auto-stat__value">{sentPosts}/{totalPosts}</div>
            <div className="auto-stat__label">LinkedIn Posts Sent</div>
          </div>
        </div>
        <div className="auto-stat">
          <Mail size={20} className="text-indigo-600" />
          <div>
            <div className="auto-stat__value">{sentEmails}/{totalEmails}</div>
            <div className="auto-stat__label">Email Reminders Sent</div>
          </div>
        </div>
        <div className="auto-stat">
          <Mail size={20} className="text-emerald-600" />
          <div>
            <div className="auto-stat__value">{totalRecipients.toLocaleString()}</div>
            <div className="auto-stat__label">Total Recipients</div>
          </div>
        </div>
        <div className="auto-stat">
          <Bell size={20} className={openAlerts > 0 ? 'text-red-500' : 'text-gray-400'} />
          <div>
            <div className={`auto-stat__value ${openAlerts > 0 ? 'text-red-600' : 'text-gray-500'}`}>{openAlerts}</div>
            <div className="auto-stat__label">Open Alerts</div>
          </div>
        </div>
      </div>

      <div className="automation-grid">
        {/* LinkedIn Posts */}
        <div className="auto-section">
          <div className="auto-section__header">
            <Link2 size={16} className="text-blue-600" />
            <h4>LinkedIn Post Schedule</h4>
            <span className="auto-section__note">40-day campaign per event</span>
          </div>
          <div className="auto-list">
            {linkedInPosts.map((post) => (
              <div key={post.id} className="auto-item">
                <StatusIcon status={post.status} />
                <div className="auto-item__body">
                  <div className="auto-item__date">{post.scheduledDate} · {post.daysBeforeEvent} days before</div>
                  <div className="auto-item__text">{post.content.slice(0, 110)}…</div>
                </div>
                <span className={`badge ${post.status === 'sent' ? 'badge--green' : 'badge--blue'}`}>
                  {post.status}
                </span>
              </div>
            ))}
            <div className="auto-item auto-item--muted">
              <Clock size={14} className="text-gray-300" />
              <div className="auto-item__body">
                <div className="auto-item__text text-gray-400">+ 115 more posts scheduled across all event campaigns (40 posts × 3 major events)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Email Reminders */}
        <div className="auto-section">
          <div className="auto-section__header">
            <Mail size={16} className="text-indigo-600" />
            <h4>Email Reminders</h4>
            <span className="auto-section__note">7-day & 2-day before event</span>
          </div>
          <div className="auto-list">
            {emailReminders.map((email) => (
              <div key={email.id} className="auto-item">
                <StatusIcon status={email.status} />
                <div className="auto-item__body">
                  <div className="auto-item__date">{email.scheduledDate} · {email.type === '7day' ? '7 days' : '2 days'} before</div>
                  <div className="auto-item__subject">{email.subject}</div>
                  <div className="auto-item__date">{email.recipientCount} recipients</div>
                </div>
                <span className={`badge ${email.status === 'sent' ? 'badge--green' : 'badge--blue'}`}>
                  {email.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="auto-section">
          <div className="auto-section__header">
            <Bell size={16} className="text-amber-500" />
            <h4>Programme Manager Alerts</h4>
            <span className="auto-section__note">Auto-triggered on lag</span>
          </div>
          <div className="auto-list">
            {alerts.map((alert) => (
              <div key={alert.id} className={`auto-item auto-item--alert auto-item--alert-${alert.severity}`}>
                {alert.severity === 'critical'
                  ? <XCircle size={14} className="text-red-500" />
                  : alert.severity === 'warning'
                  ? <AlertTriangle size={14} className="text-amber-500" />
                  : <Bell size={14} className="text-blue-500" />}
                <div className="auto-item__body">
                  <div className="auto-item__date">{alert.createdAt} · {alert.type.replace('_', ' ')}</div>
                  <div className="auto-item__text">{alert.message}</div>
                </div>
                <span className={`badge ${alert.resolved ? 'badge--green' : 'badge--red'}`}>
                  {alert.resolved ? 'resolved' : 'open'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
