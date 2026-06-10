import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {
        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password
                }
            );

            const token = response.data.token;

            localStorage.setItem("token", token);

            const userResponse = await axios.get(
                "http://localhost:5000/api/auth/me",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const user = userResponse.data;

            console.log("Login Response:");
            console.log(response.data);

            console.log("Current User:");
            console.log(user);

            if (user.role === "engineer") {
                navigate("/engineer");
            }
            else if (user.role === "manager") {
                navigate("/manager");
            }
            else if (user.role === "boss") {
                navigate("/boss");
            }

        } catch (err) {

            console.error(err);

        }
    };

    return (
        <div className="container">
            <div className="card">
    
               <h1>Login</h1>
    
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
    
                <br />
                <br />
    
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
    
                <br />
                <br />
    
                <button onClick={handleLogin}>
                    Login
                </button>
    
            </div>
        </div>
    );
}

export default Login;