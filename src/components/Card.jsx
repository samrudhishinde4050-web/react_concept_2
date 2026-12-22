import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {

  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div>
      <h2>My Shopping Cart 🛒</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty!</h3>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <p>
              Total: ₹{item.price * item.quantity}
            </p>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;