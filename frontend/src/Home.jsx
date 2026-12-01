import home from "./assets/home.jpg"
import "./Home.css" 

function Home() {
  return(
    <div className="hero-home">
      <img src={home} alt="Dreamy Notes Home" />
      
    
      <div className="welcome-text">
        <h1>Welcome to Dreamy Notes </h1>
        <p>Where every note becomes a dream </p>
      </div>
      <div className="features-section">
  <h2>✨ Features</h2>

  <div className="features-grid">

    <div className="feature-card">
      📝 <h3>Add Notes</h3>
      <p>Create and store your notes easily.</p>
    </div>

    <div className="feature-card">
      📦 <h3>Manage Products</h3>
      <p>Add, edit, and delete products in dashboard.</p>
    </div>

    <div className="feature-card">
      ⚡ <h3>Fast Performance</h3>
      <p>Quick loading and smooth experience.</p>
    </div>

    <div className="feature-card">
      🎨 <h3>Beautiful UI</h3>
      <p>Clean and aesthetic dreamy design.</p>
    </div>

  </div>
</div>
    </div>
    
  )
}

export default Home              