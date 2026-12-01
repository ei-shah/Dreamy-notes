import { useEffect, useState } from 'react'
import './Shop.css'
import home from "./assets/home.jpg"

function Product() {

    const [userdata, setuserdata] = useState([]);

    useEffect(() => {

        async function getdata() {

            const url = "http://localhost:3000/products";

            let response = await fetch(url);

            let data = await response.json();

            console.log(data);

            setuserdata(data)
        }

        getdata();

    }, [])

    return (
        <div>
 <div className="hero-home">
      <img src={home} alt="Dreamy Notes Home" />
      
    
      <div className="welcome-text">
        <h1>Welcome to Dreamy Notes </h1>
        <p>Where every note becomes a dream </p>
      </div>
    </div>
    
        <div className="shop-container">

            <h2 className="heading">Shop Products</h2>

            <div className="product-grid">

                {
                    userdata.map((item) => (

                        <div className="card" >

                            <img src={item.image}/>

                            <h2>{item.name}</h2>
<span>{item.description}</span>
                            <h4> Price :${item.price}</h4>

                            <button>Add To Cart</button>

                        </div>
                    ))
                }

            </div>
</div>
        </div>
    )
}

export default Product