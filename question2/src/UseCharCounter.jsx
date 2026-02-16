import { useEffect, useState } from "react";

export function useCharCounter(limit) {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(limit);
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    const len = text.length;
    setRemaining(limit - len);
    setWarning(limit - len <= 10);
  }, [text, limit]);

  const handleChange = (e) => {
    if (e.target.value.length <= limit) {
      setText(e.target.value);
    }
  };

  return { text, remaining, warning, handleChange };
}
