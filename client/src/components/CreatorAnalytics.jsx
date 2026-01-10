import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatorAnalytics.css';
import { fetchMe, listEvents, listRegistrations } from '../lib/api.js';

function StatCard({ label, value, delta }) {
  const isPositive = delta.startsWith('+');
  return (
    <div className="stat-card">
      <p className="stat-label">{label}</p>
      <div className="stat-main">
        <span className="stat-value">{value}</span>
        <span className={`stat-delta ${isPositive ? 'pos' : 'neg'}`}>
          {delta}
        </span>
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </div>
  );
}

function Polyline({ points, stroke, dashed }) {
  const path = points
    .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');
  return (
    <path
      d={path}
      fill="none"
      stroke={stroke}
      strokeWidth="0.2"
      strokeDasharray={dashed ? '6 6' : undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function CreatorAnalytics() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [activeMetric, setActiveMetric] = useState('users'); // users | events | status

  useEffect(() => {
    async function load() {
      try {
        const me = await fetchMe();
        setUser(me);
        const creatorId = me.id || me._id;
        const evts = await listEvents({ createdBy: creatorId, limit: 200, status: 'published' });
        setEvents(evts);
        const regs = await listRegistrations({ createdBy: creatorId, pageSize: 500 });
        setRegistrations(regs.registrations || regs);
      } catch (err) {
        console.error('Failed to load analytics data', err);
      }
    }
    load();
  }, []);

  const stats = useMemo(() => {
    const upcoming = events.filter((evt) => new Date(evt.startDateTime) > new Date());
    return [
      { label: 'Registrations', value: registrations.length || 0, delta: '+0%' },
      { label: 'Published events', value: events.length || 0, delta: '+0%' },
      { label: 'Upcoming events', value: upcoming.length || 0, delta: '+0%' },
      { label: 'Followers', value: user?.followersCount ?? 0, delta: '+0%' },
    ];
  }, [events, registrations, user]);

  const chartData = useMemo(() => {
    const buildMonthBuckets = () => {
      const result = [];
      const now = new Date();
      for (let i = 5; i >= 0; i -= 1) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        result.push({
          label: d.toLocaleString(undefined, { month: 'short' }),
          year: d.getFullYear(),
          month: d.getMonth(),
        });
      }
      return result;
    };

    const buckets = buildMonthBuckets();
    const counts = buckets.map(({ year, month }) =>
      events.filter((evt) => {
        const start = new Date(evt.startDateTime);
        return start.getFullYear() === year && start.getMonth() === month;
      }).length,
    );
    const regCounts = buckets.map(({ year, month }) =>
      registrations.filter((reg) => {
        if (!reg.createdAt) return false;
        const created = new Date(reg.createdAt);
        return created.getFullYear() === year && created.getMonth() === month;
      }).length,
    );
    const toPoints = (arr) => {
      const max = Math.max(...arr, 1);
      return arr.map((val, idx) => {
        const x = 10 + (idx * 80) / (arr.length - 1 || 1);
        const y = 55 - (val / max) * 40;
        return [x, y];
      });
    };
    return {
      months: buckets.map((b) => b.label),
      eventPoints: toPoints(counts),
      regPoints: toPoints(regCounts),
    };
  }, [events, registrations]);

  const statusBreakdown = useMemo(() => {
    const counts = events.reduce(
      (acc, evt) => {
        acc[evt.status || 'unknown'] = (acc[evt.status || 'unknown'] || 0) + 1;
        return acc;
      },
      {},
    );
    return counts;
  }, [events]);

  return (
    <section className="analytics-page">
      <div className="creator-top-row">
        <div className="creator-tabs">
          <button
            type="button"
            className="tab-pill tab-create"
            onClick={() => navigate('/creator/create')}
          >
            <span className="plus-icon" aria-hidden="true">
              +
            </span>
            Create Event
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/home')}
          >
            Home
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/registrations')}
          >
            Registrations
          </button>
          <button type="button" className="tab-pill tab-active">
            Analytics
          </button>
        </div>
      </div>

      <div className="analytics-content">
        <div className="analytics-header">
          <h3>Dashboard - Analytics</h3>
        </div>

        <div className="stat-grid">
          {stats.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>

        <div className="chart-card">
          <div className="chart-meta">
            <div className="chart-tabs">
              <button
                type="button"
                className={`chart-tab ${activeMetric === 'users' ? 'active' : 'ghost'}`}
                onClick={() => setActiveMetric('users')}
              >
                Total Users
              </button>
              <button
                type="button"
                className={`chart-tab ${activeMetric === 'events' ? 'active' : 'ghost'}`}
                onClick={() => setActiveMetric('events')}
              >
                Total Events
              </button>
              <button
                type="button"
                className={`chart-tab ${activeMetric === 'status' ? 'active' : 'ghost'}`}
                onClick={() => setActiveMetric('status')}
              >
                Operating Status
              </button>
            </div>
              <div className="chart-legend">
                <div className="legend-item">
                  <span className="legend-dot this-year" />
                  Events per month
                </div>
                <div className="legend-item">
                  <span className="legend-dot last-year" />
                  Registrations per month
                </div>
              </div>
            </div>

          {activeMetric === 'status' ? (
            Object.keys(statusBreakdown).length ? (
              <div className="status-grid">
                {Object.entries(statusBreakdown).map(([status, count]) => (
                  <div key={status} className="status-card">
                    <p className="stat-label">{status}</p>
                    <p className="stat-value">{count}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="discover-empty">No status data yet. Create events to see status.</p>
            )
          ) : events.length ? (
            <>
              <svg
                viewBox="0 0 100 60"
                className="area-chart"
                preserveAspectRatio="none"
              >
                {activeMetric === 'users' ? (
                  <>
                    <Polyline points={chartData.eventPoints} stroke="#f70d0d" />
                    <Polyline points={chartData.regPoints} stroke="#1f2937" dashed />
                  </>
                ) : (
                  <>
                    <Polyline points={chartData.eventPoints} stroke="#f70d0d" />
                  </>
                )}
              </svg>

              <div className="chart-xaxis">
                {chartData.months.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </>
          ) : (
            <p className="discover-empty">No analytics yet. Create an event to see insights.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default CreatorAnalytics;
