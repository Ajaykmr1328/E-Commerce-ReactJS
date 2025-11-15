import React from 'react';
import './ShoppingCart.css';

function ShoppingCart({ cartItems, onRemoveFromCart, totalPrice }) {
  return (
    <div className="shopping-cart">
      <h2>🛒 Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-details">
                    ₹{item.price.toFixed(2)} × {item.quantity}
                  </p>
                  <p className="cart-item-total">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => onRemoveFromCart(item.id)}
                  title="Remove from cart"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          
          <div className="cart-total">
            <h3>Total</h3>
            <h3 className="total-price">₹{totalPrice.toFixed(2)}</h3>
          </div>
          
          <button className="checkout-btn">
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default ShoppingCart;
