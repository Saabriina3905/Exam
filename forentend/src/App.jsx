import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Welcome to my Exam page</h1>
      </header>

      <main className="main">
        <p>This is your start page. You can now build your app here!</p>
        <button onClick={() => alert("Hello from Vite + React!")}>
          Click Me
        </button>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} My App. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
