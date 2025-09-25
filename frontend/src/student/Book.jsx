import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

const Book = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const [requestingId, setRequestingId] = useState(null);
  const [myRequests, setMyRequests] = useState({});
  const [issuedMap, setIssuedMap] = useState({});

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
        }

        const response = await fetch('http://localhost:4000/book', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-auth-token': token
          }
        });

        const data = await response.json();

        if (data.message === 'No token, authorization denied') {
          alert(data.message);
          return;
        } else if (data.message === 'Token is not valid') {
          alert(data.message);
          return;
        }

        setBooks(data);
      } catch (error) {
        console.error('Error fetching books:', error);
      }
    };

    fetchBooks();
  }, []);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('http://localhost:4000/requests', {
          headers: { 'x-auth-token': token }
        });
        const data = await res.json();
        if (!res.ok) return;
        const map = {};
        data.forEach(r => { map[r.bookId] = r; });
        setMyRequests(map);
      } catch {}
    };
    fetchRequests();
  }, []);

  useEffect(() => {
    const fetchIssued = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const decoded = jwtDecode(token);
        const res = await fetch(`http://localhost:4000/issuedBook/student-id/${decoded.userId}`);
        const data = await res.json();
        if (!res.ok) return;
        const map = {};
        data.filter(b => b.status !== 'Returned').forEach(b => { map[b.bookId] = b; });
        setIssuedMap(map);
      } catch {}
    };
    fetchIssued();
  }, []);

  const filteredBooks = books.filter(book =>
    book.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleRequestIssue = async (book) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      setRequestingId(book._id);
      const res = await fetch('http://localhost:4000/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token
        },
        body: JSON.stringify({ bookId: book._id })
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'Failed to create request');
      } else {
        alert('Request submitted');
        setMyRequests(prev => ({ ...prev, [book._id]: data }));
      }
    } catch (e) {
      console.error(e);
      alert('Something went wrong');
    } finally {
      setRequestingId(null);
    }
  };

  return (
    <div className="container page-container">
      <div className="d-flex justify-content-between align-items-end mb-3">
        <div>
          <h2 className="mb-1">Explore Books</h2>
          <div className="text-muted">Find your next great read</div>
        </div>
      </div>
      <div className="glass-card p-3 mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by book name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="row g-3">
        {filteredBooks.map(book => (
          <div className="col-sm-6 col-lg-4" key={book._id}>
            <div className="elevated-card h-100">
              <div style={{aspectRatio:'3/2', overflow:'hidden', borderTopLeftRadius:'14px', borderTopRightRadius:'14px'}}>
                <img src={book.image} alt={book.name} style={{width:'100%', height:'100%', objectFit:'cover'}} />
              </div>
              <div className="p-3">
                <div className="d-flex align-items-start justify-content-between">
                  <div>
                    <div className="fw-semibold">{book.name}</div>
                    <div className="text-muted">by {book.author}</div>
                  </div>
                  <span className="badge rounded-pill badge-soft">{book.category}</span>
                </div>
                <div className="mt-3 small text-muted">Publisher: {book.publisher}</div>
                <div className="mt-3 d-flex justify-content-between align-items-center">
                  <div className="small text-muted">Publisher: {book.publisher}</div>
                  {issuedMap[book._id] ? (
                    <span className="badge rounded-pill badge-soft">Issued</span>
                  ) : myRequests[book._id]?.status === 'Requested' ? (
                    <span className="badge rounded-pill badge-soft">Requested</span>
                  ) : myRequests[book._id]?.status === 'Rejected' ? (
                    <span className="badge rounded-pill badge-soft">Rejected</span>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={requestingId === book._id}
                      onClick={() => handleRequestIssue(book)}
                    >
                      {requestingId === book._id ? 'Requesting...' : 'Request issue'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Book;
