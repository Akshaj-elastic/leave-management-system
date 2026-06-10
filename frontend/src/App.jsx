import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import EngineerDashboard from "./pages/EngineerDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import BossDashboard from "./pages/BossDashboard";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route
                  path="/engineer"
                  element={
                    <ProtectedRoute role="engineer">
                      <EngineerDashboard />
                    </ProtectedRoute>
                  }
                />

                <Route
                    path="/manager"
                    element={
                      <ProtectedRoute role="manager">
                        <ManagerDashboard />
                      </ProtectedRoute>
                    }
                />

                <Route
                    path="/boss"
                    element={
                      <ProtectedRoute role="boss">
                        <BossDashboard />
                      </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;