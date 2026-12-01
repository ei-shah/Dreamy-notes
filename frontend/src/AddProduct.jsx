import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const addProduct = async () => {
    await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        description,
        price,
        image,
      }),
    });

    alert("Product Added");
    navigate("/dashboard");
  };

  return (
    <div className="form-box">
      <h1>Add Product</h1>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <textarea placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <input placeholder="Image URL" onChange={(e) => setImage(e.target.value)} />

      <button onClick={addProduct}>Save Product</button>
    </div>
  );
}

export default AddProduct;