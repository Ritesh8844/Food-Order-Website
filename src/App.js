import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Menu from "./Pages/Menu/Menu";
import Shop from "./Pages/Shop/Shop";
import Blog from "./Pages/Blog/Blog";
import Contact from "./Pages/Contact/Contact";
import OrderDetails from "./Pages/Order/OrderDetails";
import { CartProvider } from "./components/Context/CartContext";
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/HeaderStyle.css';
function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>

          <Route path="/" element={< Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<OrderDetails />} />
        </Routes>


      </Router>
    </CartProvider>
  );

}
export default App;