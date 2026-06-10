import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BossDashboard() {
    const [users, setUsers] = useState([]);
    const [leaves, setLeaves] = useState([]);
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("engineer");

    const fetchUsers = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            const response = await axios.get(
                "http://localhost:5000/api/auth/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            setUsers(response.data.users);
    
        } catch(err) {
            console.error(err);
        }
    };

    const fetchLeaves = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            const response = await axios.get(
                "http://localhost:5000/api/leaves/all",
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

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const handleCreateUser = async () => {
        try {
    
            const token = localStorage.getItem("token");
    
            await axios.post(
                "http://localhost:5000/api/auth/create-user",
                {
                    name,
                    email,
                    password,
                    role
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
            setRole("engineer");
    
            fetchUsers();
    
            alert("User created successfully");
    
        } catch(err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchLeaves();
    }, []);

    return (
        <div>
            <h1>Boss Dashboard</h1>

            <button onClick={handleLogout}>
                Logout
            </button>

            <h2>Create User</h2>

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

                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="engineer">
                        Engineer
                    </option>

                    <option value="manager">
                        Manager
                    </option>
                </select>

                <br /><br />

                <button onClick={handleCreateUser}>
                    Create User
                </button>

            </div>

            <h2>All Users</h2>

            {
                users.map((user) => (
                    <div key={user.id}
                         className="card">
                        <p>Name: {user.name}</p>
                        <p>Email: {user.email}</p>
                        <p>Role: {user.role}</p>
                        <hr />
                    </div>
                ))
            }

            <h2>All Leave Requests</h2>

            {
                leaves.map((leave) => (
                    <div key={leave.id}
                         className="card">
                        <p>Name: {leave.name}</p>
                        <p>Email: {leave.email}</p>
                        <p>Reason: {leave.reason}</p>
                        <p>Status: {leave.status}</p>
                        <hr />
                    </div>
                ))
            }

        </div>
    );
}

export default BossDashboard;