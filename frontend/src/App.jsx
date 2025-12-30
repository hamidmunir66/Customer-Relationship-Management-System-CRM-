import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customer";
import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import Settings from "./pages/Settings";
import Analytics from "./pages/Analytics";
import Team from "./pages/Team";
import AddCustomer from "./pages/AddCustomer";
import AddTeamMember from "./pages/AddTeamMember";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/customers/add" element={<AddCustomer />} />
              <Route path="/team" element={<Team />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/add-customer" element={<AddCustomer />} />
              <Route path="/add-team-member" element={<AddTeamMember />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
