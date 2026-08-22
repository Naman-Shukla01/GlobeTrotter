import React from 'react';
import { ArrowUpRight, CalendarDays, Compass, MapPin, Plane, Plus, WalletCards } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuthContext } from '@/context/AuthContext';
import { Badge, Button, Card, DashboardSkeleton, EmptyState, ErrorState } from '@/components/ui';

const formatDate = (value) => {
  if (!value) return 'Dates to be decided';
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
};

const currency = (value) => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(value || 0));

function SectionHeading({ eyebrow, title, action }) {
  return <div className="dashboard-section-heading"><div><span className="gt-eyebrow">{eyebrow}</span><h2>{title}</h2></div>{action}</div>;
}

function TripRow({ trip }) {
  return <Link className="dashboard-trip-row" to={`/trips/${trip.id}`}><div className="dashboard-trip-thumb" style={trip.coverPhoto ? { backgroundImage: `url(${trip.coverPhoto})` } : undefined}><MapPin size={18} aria-hidden="true" /></div><div className="dashboard-trip-copy"><strong>{trip.name}</strong><span>{formatDate(trip.startDate)}{trip.endDate ? ` — ${formatDate(trip.endDate)}` : ''}</span></div><ArrowUpRight size={17} aria-hidden="true" /></Link>;
}

export default function DashboardPage() {
  const { user } = useAuthContext();
  const { data: response, isLoading, isError, error, refetch, isFetching } = useDashboard();
  if (isLoading) return <div className="dashboard-page"><DashboardSkeleton /></div>;
  if (isError) return <div className="dashboard-page"><ErrorState title="We couldn't load your dashboard" description={error?.message || 'Your travel overview is temporarily unavailable.'} onRetry={refetch} /></div>;

  const dashboard = response?.data ?? response ?? {};
  const upcoming = dashboard.upcomingTrips || [];
  const recent = dashboard.recentTrips || [];
  const destinations = dashboard.popularCities || [];
  const budget = dashboard.budgetHighlights;
  const firstName = user?.name?.split(' ')[0] || 'traveller';
  const hasTrips = upcoming.length > 0 || recent.length > 0;

  return <div className="dashboard-page">
    <header className="dashboard-hero"><div><span className="gt-eyebrow">Your travel overview</span><h1>Good morning, {firstName}.</h1><p>Keep your next adventure moving, one thoughtful detail at a time.</p></div><Button onClick={() => { window.location.href = '/trips/new'; }} iconLeft={<Plus size={17} aria-hidden="true" />}>Plan a new trip</Button></header>
    <div className="dashboard-quick-actions" aria-label="Quick actions"><Link to="/trips/new"><Plus size={17} />Plan a trip</Link><Link to="/discover"><Compass size={17} />Discover places</Link><Link to="/calendar"><CalendarDays size={17} />View calendar</Link><Link to="/budget"><WalletCards size={17} />Review budget</Link></div>

    {!hasTrips ? <Card><EmptyState icon={<Plane size={30} />} title="Your next adventure starts here" description="Create your first trip and turn a place on your list into a plan." actionText="Plan a new trip" onActionClick={() => { window.location.href = '/trips/new'; }} /></Card> : <>
      <section className="dashboard-section"><SectionHeading eyebrow="Coming up" title="Upcoming trips" action={<Link className="dashboard-text-link" to="/trips">View all <ArrowUpRight size={15} /></Link>} />{upcoming.length ? <div className="dashboard-trip-list">{upcoming.map((trip) => <TripRow key={trip.id} trip={trip} />)}</div> : <Card><EmptyState icon={<CalendarDays size={27} />} title="No upcoming trips" description="Give yourself somewhere beautiful to go next." actionText="Plan a trip" onActionClick={() => { window.location.href = '/trips/new'; }} /></Card>}</section>
      <div className="dashboard-content-grid"><section className="dashboard-section"><SectionHeading eyebrow="Your library" title="Recent trips" action={<Link className="dashboard-text-link" to="/trips">All trips <ArrowUpRight size={15} /></Link>} />{recent.length ? <Card className="dashboard-trip-list">{recent.map((trip) => <TripRow key={trip.id} trip={trip} />)}</Card> : <Card><EmptyState title="No recent trips" description="Your completed and saved journeys will appear here." /></Card>}</section><section className="dashboard-section"><SectionHeading eyebrow="At a glance" title="Budget highlight" />{budget ? <Card className="dashboard-budget-card"><div className="dashboard-budget-icon"><WalletCards size={22} /></div><span className="dashboard-budget-label">{budget.tripName}</span><strong>{currency(budget.totalEstimatedCost)}</strong><span className="dashboard-budget-meta">Estimated total{budget.plannedBudget ? ` · ${currency(budget.plannedBudget)} planned` : ''}</span><Badge variant={budget.isOverBudget ? 'danger' : 'success'} showDot>{budget.isOverBudget ? 'Over planned budget' : 'Within planned budget'}</Badge><Link className="dashboard-text-link" to={`/trips/${budget.tripId}`}>Review trip budget <ArrowUpRight size={15} /></Link></Card> : <Card><EmptyState icon={<WalletCards size={27} />} title="No budget highlights yet" description="Add a trip to see a clear view of estimated costs." /></Card>}</section></div>
    </>}

    <section className="dashboard-section"><SectionHeading eyebrow="Worth exploring" title="Popular destinations" action={<Link className="dashboard-text-link" to="/discover">Discover more <ArrowUpRight size={15} /></Link>} />{destinations.length ? <div className="dashboard-destination-grid">{destinations.map((city) => <Link className="dashboard-destination-card" to={`/cities/${city.id}`} key={city.id}>{city.image ? <img src={city.image} alt="" /> : <div className="dashboard-destination-placeholder"><Compass size={23} /></div>}<div><strong>{city.name}</strong><span>{city.country}</span></div></Link>)}</div> : <Card><EmptyState icon={<Compass size={27} />} title="Destinations are taking a moment" description="Explore the discovery area when recommendations are available." actionText="Explore destinations" onActionClick={() => { window.location.href = '/discover'; }} /></Card>}</section>
    {isFetching && <span className="dashboard-refreshing" role="status">Refreshing your overview…</span>}
  </div>;
}
