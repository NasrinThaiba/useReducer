import { useReducer } from "react";
import { cartReducer, type cartItem, type cartState } from "./reducer";
import styles from "./App.module.css"

const initialState : cartState = {items : []}

export default function App() {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const addItem = (item : Omit<cartItem, "quantity">) => dispatch({type : "ADD-ITEM" , payload: item}); //remove quantity alone
  const removeItem = (id : number) => dispatch({type : "REMOVE-ITEM", payload: {id}});
  const clearCart = () => dispatch({type : "CLEAR-CART"})

  return (
    <div className={styles.container}>

    <h2 className={styles.title}>Shopping Cart using Reducer</h2>

    {state.items.length === 0 && (
        <p className={styles.empty}>Cart is empty</p>
      )}

    <ul className={styles.list}>
      {state.items.map(item => (
       <li className={styles.item} key={item.id}>

          <span className={styles.itemName}>{item.name}</span> 
          <span className={styles.quantity}>x {item.quantity}</span>

          <button  className={`${styles.button} ${styles.removeBtn}`} 
          onClick = {() => removeItem(item.id)}>Remove Item</button>
          
        </li>
      )) }
    </ul>

    <div className={styles.buttons}>
    <button className={styles.button} 
    onClick = {() => addItem({id : 1, name: "Cloth"})}>Add Item 1</button>

    <button className={styles.button} 
    onClick = {() => addItem({id : 2, name: "Electronic"})}>Add Item 2</button>

    <button className={`${styles.button} ${styles.clearBtn}`} 
    onClick = {clearCart}>Clear Cart</button>
    </div>
    </div>
  )
  }
