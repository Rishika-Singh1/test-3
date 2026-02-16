function CounterInfo({ count, remaining, warning }) {
  return (
    <div>
      <p>Characters: {count}</p>
      <p>Remaining: {remaining}</p>
      {warning && <p style={{ color: "red" }}>⚠ Only {remaining} characters left!</p>}
    </div>
  );
}

export default CounterInfo;
