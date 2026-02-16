function TempInputs({ celsius, fahrenheit, handleCelsiusChange, handleFahrenheitChange }) {
  return (
    <div>
      <div>
        Celsius:{" "}
        <input
          value={celsius}
          onChange={(e) => handleCelsiusChange(e.target.value)}
        />
      </div>
      <div>
        Fahrenheit:{" "}
        <input
          value={fahrenheit}
          onChange={(e) => handleFahrenheitChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export default TempInputs;
