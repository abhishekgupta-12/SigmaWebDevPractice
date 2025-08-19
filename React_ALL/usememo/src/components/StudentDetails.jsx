import { useLocation } from "react-router-dom";

const StudentDetails = () => {
    const location = useLocation();
    const student = location.state;

    return (
        <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
            <h2 className="text-2xl font-bold">Student Details</h2>
            <p><strong>Name:</strong> {student?.name}</p>
            <p><strong>Age:</strong> {student?.age}</p>
            <p><strong>Email:</strong> {student?.email}</p>
        </div>
    );
};

export default StudentDetails;
