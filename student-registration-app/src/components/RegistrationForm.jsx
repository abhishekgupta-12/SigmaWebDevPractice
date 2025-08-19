import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles.css"; // Import CSS

const RegistrationForm = () => {
    const [student, setStudent] = useState({
        name: "",
        email: "",
        rollNumber: "",
        college: "",
        contactNumber: "",
        hobbies: "",
        address: "",
        gender: "Male", // Default gender
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/details", { state: student }); // ✅ Pass data to the next page
    };

    return (
        <div className="container">
            <h2 className="title">Student Registration</h2>
            <form onSubmit={handleSubmit} className="form">
                <input className="input" type="text" name="name" placeholder="Enter your Name" onChange={handleChange} required />
                <input className="input" type="email" name="email" placeholder="Enter your Email" onChange={handleChange} required />
                <input className="input" type="text" name="rollNumber" placeholder="Enter your Roll Number" onChange={handleChange} required />
                <input className="input" type="text" name="college" placeholder="Enter your College" onChange={handleChange} required />
                <input className="input" type="text" name="contactNumber" placeholder="Enter your Contact Number" onChange={handleChange} required />
                <input className="input" type="text" name="hobbies" placeholder="Enter your Hobbies" onChange={handleChange} required />
                <input className="input" type="text" name="address" placeholder="Enter your Address" onChange={handleChange} required />
                
                <label>Gender:</label>
                <label>
                    <input type="radio" name="gender" value="Male" checked={student.gender === "Male"} onChange={handleChange} />
                    Male
                </label>
                <label>
                    <input type="radio" name="gender" value="Female" checked={student.gender === "Female"} onChange={handleChange} />
                    Female
                </label>

                <button className="button" type="submit">Register</button>
            </form>
        </div>
    );
};

export default RegistrationForm;
