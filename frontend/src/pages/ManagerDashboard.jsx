import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ManagerDashboard() {

    const [leaves, setLeaves] = useState([]);
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const fetchPendingLeaves = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            const response = await axios.get(
                "http://localhost:5000/api/leaves/pending",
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

    const handleApprove = async (id) => {
        try {
    
            const token = localStorage.getItem("token");
    
            await axios.patch(
                `http://localhost:5000/api/leaves/${id}/approve`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            fetchPendingLeaves();
    
        } catch(err) {
    
            console.error(err);
    
        }
    };

    const handleReject = async (id) => {
        try {
    
            const token = localStorage.getItem("token");
    
            await axios.patch(
                `http://localhost:5000/api/leaves/${id}/reject`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            fetchPendingLeaves();
    
        } catch(err) {
    
            console.error(err);
    
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const handleCreateEngineer = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            await axios.post(
                "http://localhost:5000/api/auth/create-user",
                {
                    name,
                    email,
                    password,
                    role: "engineer"
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            setName("");
            setEmail("");
            setPassword("");
    
            alert("Engineer created successfully");
    
        } catch(err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchPendingLeaves();
    }, []);

    return (
        <div>
    
            <h1>Manager Dashboard</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

            <h2>Create Engineer</h2>

            <div className="card">

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <button onClick={handleCreateEngineer}>
                    Create Engineer
                </button>

            </div>
    
            <h2>Pending Leave Requests</h2>
    
            {
                leaves.map((leave) => (
                    <div key={leave.id}
                         className="card">
    
                        <p>Name: {leave.name}</p>
    
                        <p>Email: {leave.email}</p>
    
                        <p>Reason: {leave.reason}</p>
    
                        <p>Status: {leave.status}</p>

                        <button
                            onClick={() => handleApprove(leave.id)}
                        >
                            Approve
                        </button>

                        <button
                            onClick={() => handleReject(leave.id)}
                        >
                            Reject
                        </button>

                        <hr />
    
                    </div>
                ))
            }
    
        </div>
    );
}

export default ManagerDashboard;