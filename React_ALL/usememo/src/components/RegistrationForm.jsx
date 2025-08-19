import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegistrationForm = () => {
    const [student, setStudent] = useState({ name: "", age: "", email: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/details", { state: student });
    };

    return (
        <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
            <h2 className="text-2xl font-bold">Student Registration</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
                <input className="w-full p-2 border rounded" type="text" name="name" placeholder="Name" onChange={handleChange} required />
                <input className="w-full p-2 border rounded" type="number" name="age" placeholder="Age" onChange={handleChange} required />
                <input className="w-full p-2 border rounded" type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <button className="w-full bg-blue-500 text-white p-2 rounded" type="submit">Submit</button>
            </form>
        </div>
    );
};

export default RegistrationForm;
