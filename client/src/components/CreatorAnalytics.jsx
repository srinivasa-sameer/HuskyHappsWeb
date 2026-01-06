import { useNavigate } from 'react-router-dom';
import './CreatorAnalytics.css';

const statCards = [
  { label: 'Recent Registrations', value: '2,318', delta: '+6.08%' },
  { label: 'Post Views', value: '7,265', delta: '+11.01%' },
  { label: 'Account Visits', value: '3,671', delta: '-0.03%' },
  { label: 'New Followers', value: '156', delta: '+15.03%' },
];

const chartPoints = [
  [5, 12],
  [15, 10],
  [25, 18],
  [35, 22],
  [45, 16],
  [55, 26],
  [65, 20],
  [75, 24],
  [85, 22],
];

const chartPointsLast = [
  [5, 6],
  [15, 14],
  [25, 20],
  [35, 12],
  [45, 8],
  [55, 14],
  [65, 11],
  [75, 17],
  [85, 28],
];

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
          {statCards.map((card) => (
            <StatCard key={card.label} {...card} />
          ))}
        </div>

        <div className="chart-card">
          <div className="chart-meta">
            <div className="chart-tabs">
              <button type="button" className="chart-tab active">
                Total Users
              </button>
              <button type="button" className="chart-tab ghost">
                Total Events
              </button>
              <button type="button" className="chart-tab ghost">
                Operating Status
              </button>
            </div>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-dot this-year" />
                This year
              </div>
              <div className="legend-item">
                <span className="legend-dot last-year" />
                Last year
              </div>
            </div>
          </div>

          <svg
            viewBox="0 0 100 60"
            className="area-chart"
            preserveAspectRatio="none"
          >
            <Polyline points={chartPoints} stroke="#f70d0d" />
            <Polyline points={chartPointsLast} stroke="#1f2937" dashed />
          </svg>

          <div className="chart-xaxis">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreatorAnalytics;
