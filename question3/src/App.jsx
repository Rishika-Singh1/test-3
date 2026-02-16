import { useTemperature } from "./useTemperature";
import TempInputs from "./TempInputs";

function App() {
  const temp = useTemperature();

  return (
    <div style={{ padding: 20 }}>
      <h2>Temperature Converter</h2>
      <TempInputs {...temp} />
    </div>
  );
}

export default App;
