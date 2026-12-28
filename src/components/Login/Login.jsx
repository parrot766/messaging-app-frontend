import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CircleAlert } from "lucide-react";
import { postLogin } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";
import Button from "../Button/Button";
import FormField from "../FormField/FormField";
import style from "../../styles/AuthForm.module.css";

function Login() {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (submitting) return;

    setErrors({});
    setFormError("");
    setSubmitting(true);

    try {
      const data = await postLogin(name, password);

      login(data.user, data.token);

      navigate("/chats", { replace: true });
    } catch (error) {
      if (Array.isArray(error.errors) && error.errors.length) {
        const fieldErrors = {};

        for (const err of error.errors) {
          fieldErrors[err.path] = err.msg;
        }

        setErrors(fieldErrors);

        if (!fieldErrors.name && !fieldErrors.password) {
          setFormError(error.message || "Unable to log in.");
        }
      } else {
        setFormError(error.message || "Unable to log in.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={style.authForm}>
      <form className={style.form} onSubmit={handleSubmit}>
        {formError && (
          <p className={style.formError} role="alert">
            <CircleAlert size={16} aria-hidden="true" />
            {formError}
          </p>
        )}

        <FormField
          label="Username"
          name="name"
          type="text"
          placeholder="Enter your username"
          autoComplete="username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
          disabled={submitting}
          required
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={submitting}
          required
        />

        <Button type="submit" loading={submitting} fullWidth>
          {submitting ? "Logging in..." : "Log in"}
        </Button>
      </form>

      <p className={style.footer}>
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
}

export default Login;
