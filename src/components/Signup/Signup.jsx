import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CircleAlert } from "lucide-react";
import { postSignup } from "../../services/authService";
import Button from "../Button/Button";
import FormField from "../FormField/FormField";
import style from "../../styles/AuthForm.module.css";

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

    if (submitting) return;

    setErrors({});
    setFormError("");
    setSubmitting(true);

    try {
      await postSignup(email, name, password);

      navigate("/login", { replace: true });
    } catch (error) {
      if (Array.isArray(error.errors) && error.errors.length) {
        const fieldErrors = {};

        for (const err of error.errors) {
          fieldErrors[err.path] = err.msg;
        }

        setErrors(fieldErrors);

        if (!fieldErrors.email && !fieldErrors.name && !fieldErrors.password) {
          setFormError(error.message || "Unable to create account.");
        }
      } else {
        setFormError(error.message || "Unable to create account.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={style.authForm}>
      <header className={style.header}>
        <h1>Create your account</h1>
        <p>Connect with friends and start chatting.</p>
      </header>

      <form className={style.form} onSubmit={handleSubmit}>
        {formError && (
          <p className={style.formError} role="alert">
            <CircleAlert size={16} aria-hidden="true" />
            {formError}
          </p>
        )}

        <FormField
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          disabled={submitting}
          required
        />

        <FormField
          label="Username"
          name="name"
          type="text"
          placeholder="Choose a username"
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
          placeholder="Create a password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          disabled={submitting}
          required
        />

        <Button type="submit" loading={submitting} fullWidth>
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className={style.footer}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

export default Signup;
