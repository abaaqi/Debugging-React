import { useState, useEffect } from "react";
import Counter from "./components/Counter";
import UserProfile from "./components/UserProfile";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "Adebisi", age: 25 });
  // Removed TypeScript union type <'light' | 'dark'>
  const [theme, setTheme] = useState("light");

  // Bug 1 Fix: In JS, we still need to add 'count' to the dependency array
  // so the title updates when the state changes.
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className={`app ${theme}`}>
      <h1>React Debugging Demo</h1>

      <Counter count={count} setCount={setCount} />
      <UserProfile user={user} onUpdate={setUser} />
      <ThemeToggle theme={theme} setTheme={setTheme} />

      {/* Bug 2 Fix: Added the 'key' prop to the list item */}
      <ul>
        {[1, 2, 3].map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
