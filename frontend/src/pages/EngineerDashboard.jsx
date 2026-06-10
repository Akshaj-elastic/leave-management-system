import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EngineerDashboard() {

    const [reason, setReason] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [leaves, setLeaves] = useState([]);
    const navigate = useNavigate();

    const fetchLeaves = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            const response = await axios.get(
                "http://localhost:5000/api/leaves/my-leaves",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            setLeaves(response.data.leaves);
    
        } catch(err) {
            console.error(err);
        }
    };

    const handleSubmitLeave = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            await axios.post(
                "http://localhost:5000/api/leaves",
                {
                    reason,
                    start_date: startDate,
                    end_date: endDate
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            setReason("");
            setStartDate("");
            setEndDate("");
    
            fetchLeaves();
    
        } catch(err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    return (
        <div className="container">
            <h1>Engineer Dashboard</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

            <h2>Apply Leave</h2>

            <div className="card">

               <input
                type="text"
                placeholder="Reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />

                <br />
                <br />

            </div>

            <button onClick={handleSubmitLeave}>
                Submit Leave Request
            </button>

            <h2>My Leave Requests</h2>
            {
                leaves.map((leave) => (
                    <div key={leave.id}
                        className="card">
                        <p>Reason: {leave.reason}</p>
                        <p>Start Date: {leave.start_date}</p>
                        <p>End Date: {leave.end_date}</p>
                        <p>Status: {leave.status}</p>
                        <hr />
                    </div>
                ))
            }
        </div>
    );
}

export default EngineerDashboard;