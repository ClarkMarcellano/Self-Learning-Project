import { useEffect, useState } from "react";
import "./App.css";
import Screen from "./components/Screen";
import ButtonPanel from "./components/ButtonPanel";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => setInput((prev) => prev + value);
  const clearInput = () => setInput("");
  const deleteLast = () => setInput((prev) => prev.slice(0, -1));

  const calculateResult = () => {
    try {
      setInput((prev) => (prev ? eval(prev).toString() : ""));
    } catch {
      setInput("Error");
    }
  };

  // Keyboard support
  useEffect(() => {
    const allowed = new Set(["0","1","2","3","4","5","6","7","8","9",".","+","-","*","/"]);

    const onKeyDown = (e) => {
      const { key } = e;

      // Numbers, operators, and dot
      if (allowed.has(key)) {
        e.preventDefault();
        handleClick(key);
        return;
      }
      // Enter or '=' => calculate
      if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculateResult();
        return;
      }
      // Backspace/Delete => delete last
      if (key === "Backspace" || key === "Delete") {
        e.preventDefault();
        deleteLast();
        return;
      }
      // Escape or 'c'/'C' => clear
      if (key === "Escape" || key.toLowerCase() === "c") {
        e.preventDefault();
        clearInput();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="calculator">
      <h1>Standard</h1>
      <Screen value={input} />
      <ButtonPanel
        onButtonClick={handleClick}
        onClear={clearInput}
        onCalculate={calculateResult}
      />
    </div>
  );
}

export default App;
