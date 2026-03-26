import { Routes, Route } from "react-router-dom";
import Login from "./page/public/login";
import Dashboard from "./pages/admin/Dashboard";
import ProtectedRoute from "./composants/ProtectedRoute";
import ManageEvents from "./pages/admin/ManageEvents";

export default function App(){
  return(
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/manage" element={<ManageEvents/>}/>
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Login/>}/>
    </Routes>
  );
}


