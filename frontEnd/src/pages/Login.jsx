import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

import styles from "./Login.module.css"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post("http://localhost:8000/login", { email, password })
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
      navigate("/dashboard")
    } catch (error) {
      setError(error.response?.data?.error || "Erro no login.");

      setTimeout(() => {
        setError("")
      }, 3000)
    }
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleLogin} className={styles.form}>
        <input
          placeholder="E-mail..."
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password..."
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p>{error}</p> : ""}

        <button type="submit">Log In</button>
      </form>
    </div>
  )
}
