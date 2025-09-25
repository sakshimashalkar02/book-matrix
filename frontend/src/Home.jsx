import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="container page-container">
    <div className="row align-items-center hero">
      <div className="col-lg-6 mb-4 mb-lg-0">
        <span className="badge rounded-pill badge-soft mb-3">Welcome</span>
        <h1 className="display-5 hero-title">Your modern library, beautifully organized.</h1>
        <p className="lead hero-subtitle">Search, issue, and manage books with a sleek interface designed for both students and librarians.</p>
        <div className="d-flex gap-2 mt-3">
          <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
          <Link to="/login" className="btn btn-outline-light btn-lg">Sign In</Link>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="glass-card p-4">
          <div className="row g-3">
            <div className="col-6">
              <div className="elevated-card p-4 text-center">
                <div className="fs-1">📚</div>
                <div className="mt-2">Browse Catalog</div>
              </div>
            </div>
            <div className="col-6">
              <div className="elevated-card p-4 text-center">
                <div className="fs-1">🔍</div>
                <div className="mt-2">Smart Search</div>
              </div>
            </div>
            <div className="col-6">
              <div className="elevated-card p-4 text-center">
                <div className="fs-1">🧑‍🎓</div>
                <div className="mt-2">Student Portal</div>
              </div>
            </div>
            <div className="col-6">
              <div className="elevated-card p-4 text-center">
                <div className="fs-1">🗂️</div>
                <div className="mt-2">Librarian Tools</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Home;
