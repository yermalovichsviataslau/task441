import { Route, Routes } from "react-router";
import { useState } from "react";
import Login from "./components/Login";
import Registration from "./components/Registration";
import PrivateRoute from "./components/PrivateRoute";
import Main from "./components/Main";
import "./App.css";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  return (
    <Routes>
      <Route index element={<Login onLoginSuccess={setToken} />} />
      <Route path="/login" element={<Login onLoginSuccess={setToken} />} />
      <Route
        path="/registration"
        element={<Registration onLoginSuccess={setToken} />}
      />
      <Route element={<PrivateRoute token={token} />}>
        <Route
          path="/main"
          element={<Main onLogout={() => setToken(null)} />}
        />
      </Route>
    </Routes>
  );
}

export default App;
