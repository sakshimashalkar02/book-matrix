import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    userType: 'Student'
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:4000/user/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log(data);

      if (data.message === "Username already exists") {
        alert(data.message);
        return;
      } else if (data.message === "Email already exists") {
        alert(data.message);
        return;
      } else if (data.message === "User registered successfully") {
        navigate('/login');
      }
    } catch (error) {
      console.error("Registration error: ", error);
      alert("An error occurred during registration. Please try again.");
    }
  };

  return (
    <div className="container page-container">
      <div className="form-card glass-card">
        <h2 className="mb-3">Create your account</h2>
        <p className="text-muted mb-4">Join BookMatrix and start exploring.</p>
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Full name</label>
            <input
              type="text"
              name="name"
              placeholder="Jane Doe"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              placeholder="janedoe"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              placeholder="name@email.com"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Role</label>
            <select
              name="userType"
              className="form-select"
              value={formData.userType}
              onChange={handleChange}
            >
              <option value="Student">Student</option>
            </select>
          </div>
          <div className="col-12 d-grid">
            <button type="submit" className="btn btn-primary btn-lg">Create account</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
