import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setDescription(data.description);
        setPrice(data.price);
        setImage(data.image);
      });
  }, [id]);

  const updateProduct = async () => {
    await fetch(`http://localhost:3000/products/${id}`, {
      method: "PUT",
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

    alert("Product Updated");
    navigate("/dashboard");
  };

  return (
    <div className="form-box">
      <h1>Edit Product</h1>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      <input value={price} onChange={(e) => setPrice(e.target.value)} />
      <input value={image} onChange={(e) => setImage(e.target.value)} />

      <button onClick={updateProduct}>Update Product</button>
    </div>
  );
}

export default EditProduct;