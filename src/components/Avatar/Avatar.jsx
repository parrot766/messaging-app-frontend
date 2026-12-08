import style from "./Avatar.module.css";

function Avatar({ src, name, size = 44 }) {
  const initial = name?.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className={style.avatar} style={{ width: size, height: size }}>
      {src ? <img src={src} alt="" /> : <span>{initial}</span>}
    </div>
  );
}

export default Avatar;
