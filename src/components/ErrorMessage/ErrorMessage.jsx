import { CircleAlert } from "lucide-react";
import style from "./ErrorMessage.module.css";

function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className={style.error} role="alert">
      <CircleAlert size={16} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export default ErrorMessage;
