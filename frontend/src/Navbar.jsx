import { Link } from "react-router-dom"
import "./Navbar.css"

import logo from "./assets/logo.png"

function Nav() {

    return (

        <div className="nav">

         <div className="logo">
  <img src={logo} className="logo-img" />
  <h2>notes</h2>
</div>

            <div className="nav-items">

                <Link className="navlink" to="/">Home</Link>

                <Link className="navlink" to="/shop">Shop</Link>

                <Link className="navlink" to="/about">About</Link>

                <Link className="navlink" to="/contact">Contact</Link>

                <Link className="navlink" to="/cart">Cart</Link>

          <div className="nav-button">
        <Link className="login-button" to="/login">Login</Link>
          </div>
          
            </div>
        </div>
    )
}

export default Nav