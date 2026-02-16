import UserList from "./UserList";
import { useSearch } from "./UserSearch";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Tablet", price: 15000 },
  { id: 4, name: "Keyboard", price: 1000 },
  { id: 5, name: "Mouse", price: 500 },
];

function App() {
  const { query, setQuery, filtered } = useSearch(products);

  return (
    <div style={{ padding: 20 }}>
      <h2>Product Search</h2>
      <input
        placeholder="Search product..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p>Showing {filtered.length} of {products.length} products</p>
      <UserList users={filtered} />
    </div>
  );
}

export default App;
