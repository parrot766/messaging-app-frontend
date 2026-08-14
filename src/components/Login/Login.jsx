import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { postLogin } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);

    try {
      const data = await postLogin(name, password);

      login(data.user, data.token);

      navigate("/chats");
    } catch (error) {
      const fieldErrors = {};

      for (const err of error) {
        fieldErrors[err.path] = err.msg;
      }

      setErrors(fieldErrors);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button disabled={submitting}>
            {submitting ? "Loggin in..." : "Login"}
          </button>
          {errors._form && <p>{errors._form}</p>}
        </form>
        <div>
          Not registered? <Link to="/signup">Sign up!</Link>
        </div>
      </div>
    </>
  );
}

export default Login;
