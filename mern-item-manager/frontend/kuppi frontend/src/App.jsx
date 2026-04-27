import { useEffect, useState } from 'react';
import { getItems } from './api';
import ItemForm from "./ItemForm";
import ItemList from "./ItemList";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await getItems();
      setItems(res.data.items || res.data);
    } catch (error) {
      console.error("Could not fetch items:", error);
    }
  };

  const refreshOrAddItem = async (item) => {
    try {
      await fetchItems();
    } catch (error) {
      console.error("Could not refresh items:", error);
    }

    if (item) {
      setItems((currentItems) => [
        ...currentItems,
        {
          _id: `local-${Date.now()}`,
          ...item,
        },
      ]);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <main className="app-shell">
      <h1>Item Manager</h1>
      <ItemForm onItemAdded={refreshOrAddItem} />
      <ItemList items={items} onRefresh={fetchItems} />
    </main>
  );
}

export default App;
