import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegistrationForm from "./components/RegistrationForm.jsx";
import StudentDetails from "./components/StudentDetails.jsx";

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<RegistrationForm />} />
                <Route path="/details" element={<StudentDetails />} />
            </Routes>
        </Router>
    );
};

export default App;
