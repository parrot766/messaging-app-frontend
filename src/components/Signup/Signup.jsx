import { useState } from "react";
import { useNavigate } from "react-router";
import { postSignup } from "../../services/authService";

function Signup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    setErrors({});
    setFormError("");
    setSubmitting(true);

    try {
      await postSignup(email, name, password);
      navigate("/login");
    } catch (error) {
      if (error.errors) {
        console.error(error);
        const fieldErrors = {};

        for (const err of error.errors) {
          fieldErrors[err.path] = err.msg;
        }

        setErrors(fieldErrors);
      } else {
        setFormError(error.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div>
        {formError && <p>{formError}</p>}
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {errors.email && <p>{errors.email}</p>}
          </div>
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
            {errors.name && <p>{errors.name}</p>}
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
            {errors.password && <p>{errors.password}</p>}
          </div>
          <button disabled={submitting}>
            {submitting ? "Creating account..." : "Sign up"}
          </button>
        </form>
      </div>
    </>
  );
}

export default Signup;
