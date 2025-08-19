import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles.css"; // Import CSS

const StudentDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const student = location.state || {}; // ✅ Prevents errors if state is undefined

    return (
        <div className="container details-container">
            <h2 className="title">Student Details</h2>
            <div className="details-card">
                <p><strong>Name:</strong> {student.name || "N/A"}</p>
                <p><strong>Email:</strong> {student.email || "N/A"}</p>
                <p><strong>Roll Number:</strong> {student.rollNumber || "N/A"}</p>
                <p><strong>College:</strong> {student.college || "N/A"}</p>
                <p><strong>Contact Number:</strong> {student.contactNumber || "N/A"}</p>
                <p><strong>Hobbies:</strong> {student.hobbies || "N/A"}</p>
                <p><strong>Address:</strong> {student.address || "N/A"}</p>
                <p><strong>Gender:</strong> {student.gender || "N/A"}</p>
            </div>
            <button className="button" onClick={() => navigate("/")}>Register Another Student</button>
        </div>
    );
};

export default StudentDetails;
