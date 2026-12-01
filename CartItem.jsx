import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalItems = items.reduce(
    (total, item) => total + item.quantity, 0
  );

  const totalCost = items.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const increaseQuantity = (item) => {
    dispatch(updateQuantity({
      name: item.name,
      quantity: item.quantity + 1
    }));
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({
        name: item.name,
        quantity: item.quantity - 1
      }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  return (
    <div style={{ padding: "25px", textAlign: "center" }}>
      <h1>Shopping Cart</h1>
      <h3>Total Items: {totalItems}</h3>
      <h2>Total Cart Amount: ${totalCost.toFixed(2)}</h2>

      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map(item => (
        <div key={item.name} style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          margin: "15px",
          padding: "20px",
          backgroundColor: "white"
        }}>
          <img
            src={item.image}
            alt={item.name}
            width="150"
          />

          <h3>{item.name}</h3>
          <p>Unit Price: ${item.price}</p>

          <button onClick={() => decreaseQuantity(item)}>
            -
          </button>

          <span> {item.quantity} </span>

          <button onClick={() => increaseQuantity(item)}>
            +
          </button>

          <p>
            Total: ${(item.price * item.quantity).toFixed(2)}
          </p>

          <button onClick={() =>
            dispatch(removeItem(item.name))
          }>
            Delete
          </button>
        </div>
      ))}

      <button onClick={onContinueShopping}>
        Continue Shopping
      </button>

      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>
    </div>
  );
}

export default CartItem;
