import { useState } from "react";
import { createItem } from "./api";

export default function ItemForm({ onItemAdded }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const item = {
      name,
      description,
      price: Number(price),
    };

    try {
      await createItem(item);
      await onItemAdded();
    } catch (error) {
      console.error("Could not save item to the backend:", error);
      await onItemAdded(item);
    }

    setName("");
    setDescription("");
    setPrice("");
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        placeholder="Price"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <button type="submit">Add</button>
    </form>
  );
}
