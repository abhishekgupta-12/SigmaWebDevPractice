import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegistrationForm = () => {
  
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    college: '',
    contact: '',
    hobbies: '',
    address: '',
    gender: '',
  });

  const handleChange = (e) => {
    setStudentData({ ...studentData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/display', { state: { studentData } });
  };
  return (
    <div>
      <h2>Student details</h2>
      <form onSubmit={handleSubmit}>
        <table>
          <tbody>
            <tr>
              <td>
                <label htmlFor="name">Name:</label>
              </td>
              <td>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={studentData.name}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="email">Email:</label>
              </td>
              <td>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={studentData.email}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="rollNumber">Roll Number:</label>
              </td>
              <td>
                <input
                  type="text" // or type="number" if you want numeric input.
                  name="rollNumber"
                  id="rollNumber"
                  value={studentData.rollNumber}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="college">College:</label>
              </td>
              <td>
                <input
                  type="text"
                  name="college"
                  id="college"
                  value={studentData.college}
                  onChange={handleChange}
                  required
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="contact">Contact Number:</label>
              </td>
              <td>
                <input
                  type="tel" // Use type="tel" for phone numbers
                  name="contact"
                  id="contact"
                  value={studentData.contact}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,12}$/.test(value)) {
                      setStudentData({ ...studentData, contact: value });
                    }
                  }}
                  required
                  pattern="[0-9]{10,12}" // Optional: Add pattern for better validation
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="hobbies">Hobbies:</label>
              </td>
              <td>
                <input
                  type="text"
                  name="hobbies"
                  id="hobbies"
                  value={studentData.hobbies}
                  onChange={handleChange}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label htmlFor="address">Address:</label>
              </td>
              <td>
                <textarea
                  name="address"
                  id="address"
                  value={studentData.address}
                  onChange={handleChange}
                />
              </td>
            </tr>
            <tr>
              <td>
                <label>Gender:</label>
              </td>
              <td>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={studentData.gender === 'male'}
                    onChange={handleChange}
                    required
                  />
                  Male
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={studentData.gender === 'female'}
                    onChange={handleChange}
                    required
                  />
                  Female
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="other"
                    checked={studentData.gender === 'other'}
                    onChange={handleChange}
                    required
                  />
                  Other
                </label>
              </td>
            </tr>
            <tr>
              <td colSpan="2">
                <button type="submit">Register</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
};

export default RegistrationForm;