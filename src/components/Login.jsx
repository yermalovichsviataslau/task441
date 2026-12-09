import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submitLogin = (e) => {
    e.preventDefault();
    fetchLogin();
  };

  const fetchLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://todo-redev.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Ошибка входа");
      }

      if (!data.access_token) {
        throw new Error("Сервер не вернул access_token");
      }

      localStorage.setItem("token", data.access_token);
      onLoginSuccess(data.access_token);

      setEmail("");
      setPassword("");
      navigate("/main", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={submitLogin}>
        <label htmlFor="email">
          Email:
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label htmlFor="password">
          Password:
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "login"}
        </button>
      </form>

      <NavLink to="/registration">Registration</NavLink>
    </div>
  );
}

export default Login;