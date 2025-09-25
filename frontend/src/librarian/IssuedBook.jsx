import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const IssuedBook = () => {
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [searchOption, setSearchOption] = useState('bookName');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchIssuedBooks = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('http://localhost:4000/issuedBook', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-auth-token': token
          }
        });

        const data = await response.json();
        setIssuedBooks(data);
      } catch (error) {
        console.error('Error fetching issued books:', error);
      }
    };

    fetchIssuedBooks();
  }, [navigate]);

  const filteredIssuedBooks = issuedBooks.filter(issuedBook =>
    issuedBook[searchOption].toLowerCase().includes(search.toLowerCase())
  );

  const handleReturn = (issuedBookId) => {
    navigate(`/librarian-panel/issued-book-update/${issuedBookId}`);
  };

  return (
    <div className="container page-container">
      <h2 className="mb-3">Issued Books</h2>
      <div className="glass-card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-3">
            <select 
              className="form-select" 
              value={searchOption} 
              onChange={(e) => setSearchOption(e.target.value)}
            >
              <option value="bookName">Book Name</option>
              <option value="studentName">Student Name</option>
              <option value="status">Status</option>
            </select>
          </div>
          <div className="col-md-9">
            <input
              type="text"
              className="form-control"
              placeholder={`Search by ${searchOption}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="table-responsive elevated-card">
        <table className="table table-dark table-striped table-hover mb-0">
          <thead>
            <tr>
              <th>Book Name</th>
              <th>Student Name</th>
              <th>Issue Date</th>
              <th>Return Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredIssuedBooks.map(issuedBook => (
              <tr key={issuedBook._id}>
                <td>{issuedBook.bookName}</td>
                <td>{issuedBook.studentName}</td>
                <td>{issuedBook.issuedDate}</td>
                <td>{issuedBook.returnDate}</td>
                <td>
                  <span className="badge rounded-pill badge-soft">{issuedBook.status}</span>
                </td>
                <td>
                  <button
                    className="btn btn-outline-light btn-sm"
                    onClick={() => handleReturn(issuedBook._id)}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssuedBook;
