import { useId } from "react";
import { CircleAlert } from "lucide-react";
import style from "./FormField.module.css";

function FormField({ label, error, id, className = "", ...props }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={`${style.field} ${className}`}>
      <label htmlFor={inputId} className={style.label}>
        {label}
      </label>

      <input
        {...props}
        id={inputId}
        className={`${style.input} ${error ? style.invalid : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />

      {error && (
        <p id={errorId} className={style.error} role="alert">
          <CircleAlert size={14} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
