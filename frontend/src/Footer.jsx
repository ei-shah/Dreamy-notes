import './Footer.css'
import logo  from './assets/logo.png'
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <img src={logo} alt="" />
                    <h3> Notes </h3>
                    <p>Where every note becomes a dream</p>
                    <p>Making your writing experience magical since 2026</p>
                </div>

                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/shop">Shop</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                        <li><a href="/cart">Cart</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <p> dreamynotes@gmail.com</p>
                    <p> +1 234 567 8900</p>
                    <p> Dreamy Street, Magic City</p>
                </div>

                <div className="footer-section">
                    <h4>Follow Us</h4>
                    <div className="social-links">
                        <a href="#"> Instagram</a>
                        <a href="#"> TikTok</a>
                        <a href="#"> Pinterest</a>
                        <a href="#"> Facebook</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2024 Dreamy Notes. All rights reserved. 💕</p>
                <p>Made with by Dreamy Team</p>
            </div>
        </footer>
    )
}

export default Footer