import { deleteItem } from './api';

export default function ItemList({ items = [], onRefresh }) {
  const safeItems = Array.isArray(items) ? items : [];

  const handleDelete = async (id) => {
    await deleteItem(id);
    onRefresh();
  };

  return (
    <section className="item-list">
      {safeItems.length === 0 ? (
        <p className="empty-state">No items found</p>
      ) : (
        safeItems.map((item) => (
          <article className="item-card" key={item._id}>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <p>
              <strong>Price: ${item.price}</strong>
            </p>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </article>
        ))
      )}
    </section>
  );
}
