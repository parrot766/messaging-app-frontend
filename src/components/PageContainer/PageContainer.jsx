import style from "./PageContainer.module.css";

function PageContainer({ title, description, children, narrow = false }) {
  return (
    <main className={style.page}>
      <div className={`${style.container} ${narrow ? style.narrow : ""}`}>
        {title && (
          <header className={style.header}>
            <h1>{title}</h1>

            {description && <p>{description}</p>}
          </header>
        )}

        {children}
      </div>
    </main>
  );
}

export default PageContainer;
