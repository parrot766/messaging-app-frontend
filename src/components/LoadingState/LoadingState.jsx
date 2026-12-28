import { LoaderCircle } from "lucide-react";
import style from "./LoadingState.module.css";

function LoadingState({ message = "Loading..." }) {
  return (
    <div className={style.loading} role="status">
      <LoaderCircle size={20} className={style.spinner} aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export default LoadingState;
