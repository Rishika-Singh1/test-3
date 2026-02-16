import { useEffect, useState } from "react";

export function useSearch(data) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(data);

  useEffect(() => {
    const result = data.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(result);
  }, [query, data]);

  return { query, setQuery, filtered };
}
