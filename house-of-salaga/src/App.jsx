import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import ProductGrid from "./components/ProductGrid";
import Cart from "./Pages/Cart";
import Checkout from './Pages/Checkout';
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import BlogPage from "./Pages/BlogPage";
import UserProfile from "./Pages/UserProfile";
import FAQ from './Pages/FAQ';
import About from './Pages/About';
import Product from './Pages/Product';
import { useState } from "react";

function App() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Floral Summer Dress', price: 59.99, quantity: 1, image: 'https://picsum.photos/seed/dress1/80/100.jpg', color: 'Blue', size: 'M' },
    { id: 2, name: 'Elegant Evening Gown', price: 129.99, quantity: 1, image: 'https://picsum.photos/seed/dress2/80/100.jpg', color: 'Black', size: 'S' }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/ProductGrid" element={<ProductGrid />} />
        <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> 
           <Route path="/BlogPage" element={<BlogPage />} /> 
           <Route path="/FAQ" element={<FAQ/>} /> 
           <Route path="/About" element={<About />} /> 
             <Route path="/profile" element={<UserProfile />} />
            <Route path="/product" element={<Product />} />


        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              updateQuantity={updateQuantity}
              removeItem={removeItem}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <Checkout
              cartItems={cartItems}
              clearCart={clearCart}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
