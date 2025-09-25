import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const userType = localStorage.getItem('userType');
  const username = localStorage.getItem('username');
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('userType');
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{background:"rgba(255,255,255,0.03)", borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">BookMatrix</Link>
        <button className="navbar-toggler text-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            {userType === 'Student' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/student-panel">Book List</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/student-panel/contact-us">Contact Us</Link>
                </li>
                <li className="nav-item">
                  <span className="badge rounded-pill badge-soft me-2">{username}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
                </li>
              </>
            )}
            {userType === 'Librarian' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel">Book List</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel/book-create">Create Book</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel/student">Student List</Link>
                </li>
                {/* <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel/student-create">Create Student</Link>
                </li> */}
                <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel/issued-book">Issued Books</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel/requests">Requests</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/librarian-panel/issued-book-create">Issue Book</Link>
                </li>
                <li className="nav-item">
                  <span className="badge rounded-pill badge-soft me-2">{username}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
                </li>
              </>
            )}
            {!token && (
              <>
                <li className="nav-item">
                  <Link className="btn btn-primary me-2" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-outline-light" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
