import style from "./EmptyState.module.css";

function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className={style.emptyState}>
      {Icon && (
        <div className={style.icon}>
          <Icon size={24} aria-hidden="true" />
        </div>
      )}

      <div className={style.content}>
        <h3>{title}</h3>

        {description && <p>{description}</p>}
      </div>

      {children}
    </div>
  );
}

export default EmptyState;
