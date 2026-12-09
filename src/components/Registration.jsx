import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

function Registration({ onLoginSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submitRegister = (e) => {
    e.preventDefault();
    fetchRegister();
  };

  const fetchRegister = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://todo-redev.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Ошибка регистрации");
      }

      if (!data.access_token) {
        throw new Error("Сервер не вернул access_token");
      }

      localStorage.setItem("token", data.access_token);
      onLoginSuccess(data.access_token);

      setName("");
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
      <h1>Registration</h1>
      <form onSubmit={submitRegister}>
        <label htmlFor="name">
          Name:
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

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
          {loading ? "Registering..." : "registration"}
        </button>
      </form>

      <NavLink to="/login">login</NavLink>
    </div>
  );
}

export default Registration;