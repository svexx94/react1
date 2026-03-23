import React from "react";

// ========== ЗАДАНИЕ 1 ==========
function HeaderV1() {
  return (
    <header>
      <h1>Мой первый React-проект</h1>
    </header>
  );
}

// Компонент Footer для задания 1
function FooterV1() {
  return (
    <footer>
      <p>© 2024 Все права защищены</p>
    </footer>
  );
}

// ========== ЗАДАНИЕ 2 ==========
function Header({ title }) {
  return (
    <header>
      <h1>{title}</h1>
    </header>
  );
}

function Footer({ copyrightText }) {
  return (
    <footer>
      <p>{copyrightText}</p>
    </footer>
  );
}

function App() {
  return (
    <div className="App">
      <h2>📘 Задание 1: Простые компоненты</h2>
      <HeaderV1 />
      <main>
        <p>
          Это основной контент страницы. Здесь может быть любой текст или другие
          компоненты.
        </p>
        <p>
          React позволяет создавать переиспользуемые компоненты для удобной
          разработки.
        </p>
      </main>
      <FooterV1 />

      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />

      <h2>📘 Задание 2: Компоненты с пропсами</h2>
      <Header title="Привет, мир React!" />
      <main>
        <p>Теперь заголовок и текст футера передаются через пропсы.</p>
        <p>Это делает компоненты более гибкими и переиспользуемыми.</p>
      </main>
      <Footer copyrightText="© 2024 Моя компания" />
    </div>
  );
}

export default App;
