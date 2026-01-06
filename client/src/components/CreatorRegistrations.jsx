import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatorRegistrations.css';

const registrations = [
  {
    name: 'Jane Cooper',
    year: 'Sophomore',
    phone: '(225) 555-0118',
    email: 'jane@microsoft.com',
    event: 'Protothon 6.0',
    status: 'Confirm',
  },
  {
    name: 'Floyd Miles',
    year: 'Junior',
    phone: '(205) 555-0100',
    email: 'floyd@yahoo.com',
    event: 'Protothon 6.0',
    status: 'Pending',
  },
  {
    name: 'Ronald Richards',
    year: 'Graduate',
    phone: '(302) 555-0107',
    email: 'ronald@adobe.com',
    event: 'Northstar',
    status: 'Pending',
  },
  {
    name: 'Marvin McKinney',
    year: 'Graduate',
    phone: '(252) 555-0126',
    email: 'marvin@tesla.com',
    event: 'Northstar',
    status: 'Confirm',
  },
  {
    name: 'Jerome Bell',
    year: 'Graduate',
    phone: '(629) 555-0129',
    email: 'jerome@google.com',
    event: 'Meteor',
    status: 'Confirm',
  },
  {
    name: 'Kathryn Murphy',
    year: 'Graduate',
    phone: '(406) 555-0120',
    email: 'kathryn@microsoft.com',
    event: 'Northstar',
    status: 'Confirm',
  },
  {
    name: 'Jacob Jones',
    year: 'Graduate',
    phone: '(208) 555-0112',
    email: 'jacob@yahoo.com',
    event: 'Northstar',
    status: 'Confirm',
  },
  {
    name: 'Kristin Watson',
    year: 'Graduate',
    phone: '(704) 555-0127',
    email: 'kristin@facebook.com',
    event: 'Meteor',
    status: 'Pending',
  },
  {
    name: 'Jenny Wilson',
    year: 'Junior',
    phone: '(209) 555-0189',
    email: 'jenny@hmail.com',
    event: 'Northstar',
    status: 'Confirm',
  },
  {
    name: 'Albert Flores',
    year: 'Sophomore',
    phone: '(470) 555-0138',
    email: 'albert@hey.com',
    event: 'Protothon 6.0',
    status: 'Pending',
  },
  {
    name: 'Cody Fisher',
    year: 'Graduate',
    phone: '(612) 555-0187',
    email: 'cody@miro.com',
    event: 'Meteor',
    status: 'Confirm',
  },
  {
    name: 'Brooklyn Simmons',
    year: 'Junior',
    phone: '(305) 555-0121',
    email: 'brooklyn@figma.com',
    event: 'Protothon 6.0',
    status: 'Confirm',
  },
  {
    name: 'Cameron Williamson',
    year: 'Sophomore',
    phone: '(217) 555-0181',
    email: 'cameron@notion.com',
    event: 'Meteor',
    status: 'Pending',
  },
  {
    name: 'Savannah Nguyen',
    year: 'Graduate',
    phone: '(903) 555-0171',
    email: 'savannah@linear.com',
    event: 'Northstar',
    status: 'Confirm',
  },
  {
    name: 'Ralph Edwards',
    year: 'Junior',
    phone: '(917) 555-0156',
    email: 'ralph@stripe.com',
    event: 'Meteor',
    status: 'Confirm',
  },
  {
    name: 'Courtney Henry',
    year: 'Graduate',
    phone: '(646) 555-0164',
    email: 'courtney@adobe.com',
    event: 'Protothon 6.0',
    status: 'Pending',
  },
  {
    name: 'Guy Hawkins',
    year: 'Sophomore',
    phone: '(682) 555-0185',
    email: 'guy@google.com',
    event: 'Northstar',
    status: 'Confirm',
  },
  {
    name: 'Eleanor Pena',
    year: 'Graduate',
    phone: '(414) 555-0184',
    email: 'eleanor@plaid.com',
    event: 'Meteor',
    status: 'Confirm',
  },
  {
    name: 'Darrell Steward',
    year: 'Junior',
    phone: '(281) 555-0177',
    email: 'darrell@aws.com',
    event: 'Northstar',
    status: 'Pending',
  },
  {
    name: 'Leslie Alexander',
    year: 'Graduate',
    phone: '(908) 555-0162',
    email: 'leslie@microsoft.com',
    event: 'Protothon 6.0',
    status: 'Confirm',
  },
  {
    name: 'Theresa Webb',
    year: 'Sophomore',
    phone: '(615) 555-0190',
    email: 'theresa@doordash.com',
    event: 'Meteor',
    status: 'Confirm',
  },
  {
    name: 'Arlene McCoy',
    year: 'Junior',
    phone: '(201) 555-0142',
    email: 'arlene@asana.com',
    event: 'Northstar',
    status: 'Pending',
  },
  {
    name: 'Darlene Robertson',
    year: 'Graduate',
    phone: '(414) 555-0146',
    email: 'darlene@uber.com',
    event: 'Protothon 6.0',
    status: 'Confirm',
  },
  {
    name: 'Jacob Patterson',
    year: 'Senior',
    phone: '(512) 555-0133',
    email: 'jacob@paypal.com',
    event: 'Meteor',
    status: 'Confirm',
  },
  {
    name: 'Esther Howard',
    year: 'Graduate',
    phone: '(831) 555-0122',
    email: 'esther@meta.com',
    event: 'Northstar',
    status: 'Pending',
  },
  {
    name: 'Annette Black',
    year: 'Junior',
    phone: '(347) 555-0197',
    email: 'annette@apple.com',
    event: 'Protothon 6.0',
    status: 'Confirm',
  },
];

function StatusPill({ status }) {
  const tone = status === 'Pending' ? 'pending' : 'confirm';
  return <span className={`status-pill ${tone}`}>{status}</span>;
}

function CreatorRegistrations() {
  const navigate = useNavigate();
  const pageSize = 8;
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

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
            <button type="button" className="sort-btn">
              Short by: <strong>Newest</strong>
              <span aria-hidden="true">▾</span>
            </button>
          </div>
        </div>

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
                  <tr key={row.email}>
                    <td>{row.name}</td>
                    <td>{row.year}</td>
                    <td>{row.phone}</td>
                    <td>{row.email}</td>
                    <td>{row.event}</td>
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
