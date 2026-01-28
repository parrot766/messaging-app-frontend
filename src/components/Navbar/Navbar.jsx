import style from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={style.nav}>
      <div>Home</div>
      <div>profile</div>
    </nav>
  );
}

export default Navbar;
