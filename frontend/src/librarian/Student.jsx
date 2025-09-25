import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Student = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [searchOption, setSearchOption] = useState('name');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('http://localhost:4000/user', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-auth-token': token
          }
        });

        const data = await response.json();
        console.log("data ", data);

        // Ensure data is an array
        if (Array.isArray(data)) {
          setStudents(data);
        } else {
          console.error('Expected data to be an array:', data);
        }
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };

    fetchStudents();
  }, [navigate]);

  const filteredStudents = Array.isArray(students) ? students.filter(student =>
    student[searchOption].toLowerCase().includes(search.toLowerCase())
  ) : [];

  return (
    <div className="container page-container">
      <h2 className="mb-3">Students</h2>
      <div className="glass-card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-3">
            <select 
              className="form-select" 
              value={searchOption} 
              onChange={(e) => setSearchOption(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="email">Email</option>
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
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map(student => (
                <tr key={student._id}>
                  <td>{student._id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center text-muted">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Student;
