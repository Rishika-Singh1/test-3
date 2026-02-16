import { useCharCounter } from "./UseCharCounter";
import CounterInfo from "./CounterInfo";

function App() {
  const { text, remaining, warning, handleChange } = useCharCounter(50);

  return (
    <div style={{ padding: 20 }}>
      <h2>Live Character Counter</h2>
      <textarea value={text} onChange={handleChange} />
      <CounterInfo
        count={text.length}
        remaining={remaining}
        warning={warning}
      />
    </div>
  );
}

export default App;
