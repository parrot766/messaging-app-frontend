import { LoaderCircle } from "lucide-react";
import style from "./Button.module.css";

function Button({
  children,
  variant = "primary",
  type = "button",
  loading = false,
  disabled = false,
  fullWidth = false,
  className = "",
  ...props
}) {
  const classes = [
    style.button,
    style[variant],
    fullWidth && style.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && (
        <LoaderCircle size={16} className={style.spinner} aria-hidden="true" />
      )}

      {children}
    </button>
  );
}

export default Button;
