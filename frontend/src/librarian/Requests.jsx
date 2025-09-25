import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [search, setSearch] = useState('');
  const [showProcessed, setShowProcessed] = useState(false);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      const res = await fetch('http://localhost:4000/requests', {
        headers: { 'x-auth-token': token }
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'Failed to load requests');
        return;
      }
      setRequests(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { load(); }, []);

  const doAction = async (id, action) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      setLoadingId(id);
      const res = await fetch(`http://localhost:4000/requests/${id}/${action}`, {
        method: 'PUT',
        headers: { 'x-auth-token': token }
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'Operation failed');
      }
      await load();
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingId(null);
    }
  };

  const filtered = requests.filter(r =>
    (r.bookName || '').toLowerCase().includes(search.toLowerCase()) ||
    (r.studentName || '').toLowerCase().includes(search.toLowerCase()) ||
    (r.status || '').toLowerCase().includes(search.toLowerCase())
  );
  const visible = filtered.filter(r => showProcessed || r.status === 'Requested');

  return (
    <div className="container page-container">
      <div className="d-flex justify-content-between align-items-end mb-3">
        <div>
          <h2 className="mb-1">Book Requests</h2>
          <div className="text-muted">Approve or reject student requests</div>
        </div>
        <div className="d-flex align-items-center" style={{gap: 12}}>
          <div style={{width: 280}}>
            <input className="form-control" placeholder="Search by book, student or status" value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <div className="form-check form-switch">
            <input className="form-check-input" type="checkbox" id="showProcessed" checked={showProcessed} onChange={e=>setShowProcessed(e.target.checked)} />
            <label className="form-check-label" htmlFor="showProcessed">Show processed</label>
          </div>
        </div>
      </div>

      <div className="table-responsive elevated-card">
        <table className="table table-dark table-striped table-hover mb-0">
          <thead>
            <tr>
              <th>Book</th>
              <th>Student</th>
              <th>Requested on</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(r => (
              <tr key={r._id}>
                <td>{r.bookName}</td>
                <td>{r.studentName}</td>
                <td>{r.requestedDate}</td>
                <td>
                  <span className="badge rounded-pill badge-soft">{r.status === 'Issued' ? 'Approved' : r.status}</span>
                </td>
                <td className="d-flex gap-2">
                  <button
                    className="btn btn-primary btn-sm"
                    disabled={loadingId === r._id || r.status !== 'Requested'}
                    onClick={() => doAction(r._id, 'approve')}
                  >
                    {loadingId === r._id ? 'Working...' : 'Approve'}
                  </button>
                  <button
                    className="btn btn-outline-light btn-sm"
                    disabled={loadingId === r._id || r.status !== 'Requested'}
                    onClick={() => doAction(r._id, 'reject')}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-muted">No requests</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Requests;


