import React, { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import CategoryFilter from './components/CategoryFilter';

const initialProducts = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 1200 },
  { id: 2, name: 'T-Shirt', category: 'Clothing', price: 25 },
  { id: 3, name: 'The Great Gatsby', category: 'Books', price: 15 },
  { id: 4, name: 'Smartphone', category: 'Electronics', price: 800 },
  { id: 5, name: 'Jeans', category: 'Clothing', price: 50 },
  { id: 6, name: 'Sapiens', category: 'Books', price: 20 },
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);

  // Get unique categories from products
  const categories = ['All', ...new Set(initialProducts.map(product => product.category))];

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'All'
    ? initialProducts
    : initialProducts.filter(product => product.category === selectedCategory);

  // Add product to cart
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      // If product already in cart, increase quantity
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new product to cart with quantity 1
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🛒 Display Filter and Cart</h1>
      </header>

      <div className="container">
        <div className="main-content">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          
          <ProductList
            products={filteredProducts}
            onAddToCart={addToCart}
          />
        </div>

        <ShoppingCart
          cartItems={cart}
          onRemoveFromCart={removeFromCart}
          totalPrice={totalPrice}
        />
      </div>
    </div>
  );
}

export default App;
