import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, updateQuantity } from "./CartSlice";

const plants = [
  {
    name: "Snake Plant",
    category: "Air Purifying Plants",
    price: 15,
    image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?w=300"
  },
  {
    name: "Peace Lily",
    category: "Air Purifying Plants",
    price: 20,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=300"
  },
  {
    name: "Lavender",
    category: "Aromatic Plants",
    price: 12,
    image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=300"
  },
  {
    name: "Rosemary",
    category: "Aromatic Plants",
    price: 10,
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=300"
  },
  {
    name: "Aloe Vera",
    category: "Medicinal Plants",
    price: 18,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300"
  },
  {
    name: "Mint",
    category: "Medicinal Plants",
    price: 8,
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300"
  }
];

function ProductList({ onHome }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalCost = items.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const categories = [...new Set(
    plants.map(plant => plant.category)
  )];

  return (
    <div style={{ background: "#f5f9f5", minHeight: "100vh" }}>
      <header style={{
        background: "#388e3c",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>Paradise Nursery</h2>
        <button onClick={onHome}>Home</button>
        <button onClick={() => setShowCart(false)}>
          Plants
        </button>
        <button onClick={() => setShowCart(true)}>
          🛒 {totalItems}
        </button>
      </header>

      {!showCart ? (
        categories.map(category => (
          <section key={category}>
            <h2 style={{ textAlign: "center" }}>
              {category}
            </h2>

            <div style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "20px"
            }}>
              {plants.filter(
                plant => plant.category === category
              ).map(plant => {
                const added = items.some(
                  item => item.name === plant.name
                );

                return (
                  <div key={plant.name} style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "10px",
                    width: "230px",
                    textAlign: "center"
                  }}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                      style={{
                        width: "200px",
                        height: "180px",
                        objectFit: "cover"
                      }}
                    />
                    <h3>{plant.name}</h3>
                    <p>${plant.price}</p>

                    <button
                      disabled={added}
                      onClick={() => dispatch(addItem(plant))}
                      style={{
                        background: added ? "gray" : "#388e3c",
                        color: "white",
                        padding: "10px",
                        border: "none",
                        borderRadius: "5px"
                      }}
                    >
                      {added ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ))
      ) : (
        <section style={{ padding: "25px" }}>
          <h2>Shopping Cart</h2>
          <p>Total Items: {totalItems}</p>
          <h3>Total Cost: ${totalCost.toFixed(2)}</h3>

          {items.map(item => (
            <div key={item.name} style={{ padding: "15px" }}>
              <img src={item.image} alt={item.name} width="100" />
              <h3>{item.name}</h3>
              <p>Unit Price: ${item.price}</p>

              <button onClick={() => {
                if (item.quantity === 1) {
                  dispatch(removeItem(item.name));
                } else {
                  dispatch(updateQuantity({
                    name: item.name,
                    quantity: item.quantity - 1
                  }));
                }
              }}>-</button>

              <span> {item.quantity} </span>

              <button onClick={() =>
                dispatch(updateQuantity({
                  name: item.name,
                  quantity: item.quantity + 1
                }))
              }>+</button>

              <p>Total: ${item.price * item.quantity}</p>

              <button onClick={() =>
                dispatch(removeItem(item.name))
              }>Delete</button>
            </div>
          ))}

          <button onClick={() => setShowCart(false)}>
            Continue Shopping
          </button>

          <button onClick={() => alert("Coming Soon")}>
            Checkout
          </button>
        </section>
      )}
    </div>
  );
}

export default ProductList;
