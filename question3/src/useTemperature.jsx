import { useEffect, useState } from "react";

export function useTemperature() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastChanged, setLastChanged] = useState(null); // "C" or "F"

  useEffect(() => {
    if (lastChanged === "C" && celsius !== "") {
      const f = (parseFloat(celsius) * 9) / 5 + 32;
      setFahrenheit(f.toFixed(2));
    }
    if (lastChanged === "F" && fahrenheit !== "") {
      const c = ((parseFloat(fahrenheit) - 32) * 5) / 9;
      setCelsius(c.toFixed(2));
    }
  }, [celsius, fahrenheit, lastChanged]);

  const handleCelsiusChange = (value) => {
    setCelsius(value);
    setLastChanged("C");
  };

  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);
    setLastChanged("F");
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange,
  };
}
