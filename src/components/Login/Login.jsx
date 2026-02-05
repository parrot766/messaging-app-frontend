import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { postLogin } from "../../services/authService";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErrors({});

    try {
      const data = await postLogin(name, password);

      localStorage.setItem("token", data.token);
      navigate("/chats");
    } catch (error) {
      const fieldErrors = {};

      for (const err of error) {
        fieldErrors[err.path] = err.msg;
      }

      setErrors(fieldErrors);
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
          <button>Login</button>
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
