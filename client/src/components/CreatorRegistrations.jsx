import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchMe, getStoredUser, listRegistrations } from '../lib/api.js';
import './CreatorRegistrations.css';

function StatusPill({ status }) {
  const normalized = status ? status.toLowerCase() : '';
  const tone = normalized === 'pending' ? 'pending' : 'confirm';
  const label = normalized ? `${normalized.charAt(0).toUpperCase()}${normalized.slice(1)}` : '';
  return <span className={`status-pill ${tone}`}>{label}</span>;
}

function CreatorRegistrations() {
  const navigate = useNavigate();
  const pageSize = 8;
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [registrations, setRegistrations] = useState([]);
  const [user, setUser] = useState(() => getStoredUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const normalizedQuery = searchTerm.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!normalizedQuery) return registrations;
    return registrations.filter((row) =>
      [row.name, row.email, row.event, row.phone, row.year]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(normalizedQuery)),
    );
  }, [normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const pageSlice = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const visiblePages = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, idx) => idx + 1);
    }
    return [1, 2, 3, 4, 'ellipsis', totalPages];
  }, [totalPages]);

  const goToPage = (next) => {
    if (next < 1 || next > totalPages) return;
    setPage(next);
  };

  useEffect(() => {
    setPage(1);
  }, [normalizedQuery]);

  useEffect(() => {
    async function load() {
      let currentUser = user;
      if (!currentUser) {
        try {
          currentUser = await fetchMe();
          setUser(currentUser);
          localStorage.setItem('user', JSON.stringify(currentUser));
        } catch (err) {
          setError('Please sign in as a creator to view registrations.');
          setLoading(false);
          return;
        }
      }
      setLoading(true);
      setError('');
      try {
        const { registrations: rows } = await listRegistrations({
          page: 1,
          pageSize: 200,
          createdBy: currentUser?.id || currentUser?._id,
        });
        setRegistrations(rows || []);
      } catch (err) {
        console.error('Failed to load registrations', err);
        setError('Failed to load registrations');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  return (
    <section className="registrations-page">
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
          <button type="button" className="tab-pill tab-active">
            Registrations
          </button>
          <button
            type="button"
            className="tab-pill"
            onClick={() => navigate('/creator/analytics')}
          >
            Analytics
          </button>
        </div>
      </div>

      <div className="registrations-card">
        <div className="registrations-header">
          <h3>All Registrations</h3>
          <div className="registrations-actions">
            <div className="search-input">
              <input
                type="text"
                placeholder="Search"
                aria-label="Search registrations"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button type="button" className="sort-btn" onClick={() => setPage(1)}>
              Short by: <strong>Newest</strong>
              <span aria-hidden="true">▾</span>
            </button>
            <button type="button" className="sort-btn" onClick={() => setPage(1)}>
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <p className="no-results">Loading registrations...</p>
        ) : error ? (
          <p className="no-results">{error}</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Year</th>
                  <th>Phone Number</th>
                  <th>Email</th>
                  <th>Event Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {pageSlice.length ? (
                  pageSlice.map((row) => (
                    <tr key={`${row.email}-${row.event}`}>
                      <td>{row.name || '—'}</td>
                      <td>{row.year || '—'}</td>
                      <td>{row.phone || '—'}</td>
                      <td>{row.email || '—'}</td>
                      <td>{row.event || '—'}</td>
                      <td>
                        <StatusPill status={row.status} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="no-results">
                      No registrations match this search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="pagination">
          <button
            type="button"
            className="page-btn ghost"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
          >
            ‹
          </button>
          {visiblePages.map((n) =>
            n === 'ellipsis' ? (
              <span key="ellipsis" className="page-ellipsis">
                ...
              </span>
            ) : (
              <button
                key={n}
                type="button"
                className={`page-btn ${n === page ? 'active' : ''}`}
                onClick={() => goToPage(n)}
              >
                {n}
              </button>
            ),
          )}
          <button
            type="button"
            className="page-btn ghost"
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default CreatorRegistrations;
