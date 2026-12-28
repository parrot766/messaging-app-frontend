import { Outlet } from "react-router";
import { MessagesSquare } from "lucide-react";
import style from "./AuthLayout.module.css";

function AuthLayout() {
  return (
    <main className={style.authLayout}>
      <div className={style.container}>
        <div className={style.brand}>
          <div className={style.brandIcon}>
            <MessagesSquare size={24} aria-hidden="true" />
          </div>
          <span>Messages</span>
        </div>

        <div className={style.card}>
          <Outlet />
        </div>
      </div>
    </main>
  );
}

export default AuthLayout;
