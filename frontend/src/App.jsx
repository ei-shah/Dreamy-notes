import "./App.css";
import Product from "./Shop";
import Cart from "./Cart";
import Nav from "./Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Login from "./Login";

import Dashboard from "./Dashboard";
import AddProduct from "./AddProduct";
import ViewProducts from "./ViewProduct";
import EditProduct from "./EditProduct";
import { Routes, Route, useLocation } from "react-router-dom";

function App() {
  const location = useLocation();

  // hide navbar + footer on all dashboard pages and login
  const hideLayout =
    location.pathname.startsWith("/dashboard") ||
    location.pathname === "/login";

  return (
    <div>

      {!hideLayout && <Nav />}

      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard (Nested Routes) */}
   <Route path="/dashboard" element={<Dashboard />}>
  <Route index element={<ViewProducts />} />
  <Route path="add" element={<AddProduct />} />
  <Route path="edit/:id" element={<EditProduct />} />
  <Route path="*" element={<ViewProducts />} />
</Route>

      </Routes>

      {!hideLayout && <Footer />}

    </div>
  );
}

export default App;