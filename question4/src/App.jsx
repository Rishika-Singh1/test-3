import { useEffect, useRef, useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const historyRef = useRef([]);

  useEffect(() => {
    // side effect example (can be used for logging)
  }, [messages]);

  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  const handleSubmit = () => {
    if (input.trim() === "") return;
    setMessages([...messages, input]);
    historyRef.current.push(input); // no re-render
    setInput("");
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Focus Tracker & Message History</h2>
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onFocus={handleFocus}
        placeholder="Type message..."
      />
      <button onClick={handleSubmit}>Submit</button>
      <button onClick={focusInput}>Focus Input</button>

      <p>Focus count: {focusCount}</p>

      <h4>Messages:</h4>
      {messages.map((m, i) => (
        <div key={i}>- {m}</div>
      ))}

      <p>
        History in Ref (no re-render): {historyRef.current.join(", ")}
      </p>
    </div>
  );
}

export default App;
