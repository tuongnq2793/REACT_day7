import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Users from "./components/Users";
import UserDetail from "./components/UserDetail";
import Products from "./components/Products";

function App() {
  const [isLogin, setIsLogin] = useState(
    !!localStorage.getItem("admin")
  );

  return (
    <Routes>
      <Route path="/" element={<Login setIsLogin={setIsLogin} />} />

      <Route
        path="/dashboard"
        element={isLogin ? <Dashboard /> : <Navigate to="/" />}
      />

      <Route
        path="/users"
        element={isLogin ? <Users /> : <Navigate to="/" />}
      />

      <Route
        path="/users/:id"
        element={isLogin ? <UserDetail /> : <Navigate to="/" />}
      />

      <Route
        path="/products"
        element={isLogin ? <Products /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;
