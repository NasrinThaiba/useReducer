import { useState } from "react";
import styles from "./App.module.css";

type CartItem = {
  id: number;
  name: string;
  quantity: number;
};

export default function ShoppingCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: { id: number; name: string }) => {
    setItems(prevItems => {
      const exists = prevItems.some(i => i.id === item.id);

      if (exists) {
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i )
      }

      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: number) => {
    setItems(prevItems => prevItems.filter(i => i.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Shopping Cart using useState</h2>

      {items.length === 0 && (
        <p className={styles.empty}>Cart is empty</p>
      )}

      <ul className={styles.list}>
        {items.map(item => (
          <li key={item.id} className={styles.item}>
            <span className={styles.itemName}>
              {item.name} <span className={styles.quantity}>x {item.quantity}</span>
            </span>

            <button
              className={`${styles.button} ${styles.removeBtn}`}
              onClick={() => removeItem(item.id)} >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.buttons}>
        <button
          className={styles.button}
          onClick={() => addItem({ id: 1, name: "Apple" })} >
          Add Apple
        </button>

        <button
          className={styles.button}
          onClick={() => addItem({ id: 2, name: "Banana" })} >
          Add Banana
        </button>

        <button
          className={`${styles.button} ${styles.clearBtn}`}
          onClick={clearCart} >
          Clear Cart
        </button>
      </div>
    </div>
  );
}
