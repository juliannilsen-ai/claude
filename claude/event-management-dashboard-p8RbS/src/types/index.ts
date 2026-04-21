export type EventStatus = 'upcoming' | 'active' | 'completed' | 'cancelled';
export type StakeholderView = 'leadership' | 'sponsors' | 'programme' | 'public';
export type AutomationStatus = 'scheduled' | 'sent' | 'pending' | 'failed';

export interface TicketMetric {
  registered: number;
  target: number;
  capacity: number;
  waitlist: number;
}

export interface SpeakerMetric {
  confirmed: number;
  target: number;
  invited: number;
  pending: number;
}

export interface SatisfactionData {
  score: number;
  maxScore: number;
  respondents: number;
  nps: number;
}

export interface BudgetData {
  allocated: number;
  spent: number;
  sponsorship: number;
  currency: string;
}

export interface Event {
  id: string;
  title: string;
  subtitle?: string;
  startDate: string;
  endDate?: string;
  location: string;
  status: EventStatus;
  tickets: TicketMetric;
  speakers: SpeakerMetric;
  satisfaction?: SatisfactionData;
  budget: BudgetData;
  tags: string[];
  linkedinPostsScheduled: number;
  linkedinPostsSent: number;
  registrationUrl?: string;
  description: string;
}

export interface LinkedInPost {
  id: string;
  eventId: string;
  scheduledDate: string;
  content: string;
  status: AutomationStatus;
  daysBeforeEvent: number;
}

export interface EmailReminder {
  id: string;
  eventId: string;
  type: '7day' | '2day';
  scheduledDate: string;
  recipientCount: number;
  status: AutomationStatus;
  subject: string;
}

export interface Alert {
  id: string;
  eventId: string;
  type: 'ticket_lag' | 'speaker_lag' | 'budget_overrun' | 'capacity_risk';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  createdAt: string;
  resolved: boolean;
}

export interface DashboardKPI {
  adoptionRate: number;
  adoptionTarget: number;
  manualTimeReduction: number;
  manualTimeTarget: number;
  registrationIncrease: number;
  registrationTarget: number;
}

export interface RegistrationTrend {
  date: string;
  registered: number;
  target: number;
}
