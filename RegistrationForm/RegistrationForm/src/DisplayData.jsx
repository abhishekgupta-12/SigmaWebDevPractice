import React from 'react';
import { useLocation } from 'react-router-dom';
import "./DisplayData.css";


const DisplayData = () => {
  const location = useLocation();
  const studentData = location.state?.studentData;

  if (!studentData) {
    return (
      <div className="display-data-container">
        <p>No student data available.</p>
      </div>
    );
  }

  const {
    name,
    email,
    rollNumber,
    college,
    contact,
    hobbies,
    address,
    gender,
  } = studentData;

  return (
    <div className="display-data-container">
      <h2>Student Details</h2>
      <div className="student-details-box">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Roll Number:</strong> {rollNumber}</p>
        <p><strong>College:</strong> {college}</p>
        <p><strong>Contact:</strong> {contact}</p>
        <p><strong>Hobbies:</strong> {hobbies}</p>
        <p><strong>Address:</strong> {address}</p>
        <p><strong>Gender:</strong> {gender}</p>
      </div>
    </div>
  );
};

export default DisplayData;