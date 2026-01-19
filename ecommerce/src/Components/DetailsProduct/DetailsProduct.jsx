import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./DetailsProduct.css";
import { useCart } from "../CartContext/CartContext";

const DetailsProduct = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(null);

  const { agregarAlCarrito } = useCart();
  const handleAgregarAlCarrito = () => {
    if (producto) {
      agregarAlCarrito({
        id: producto.id,
        image: producto.image,
        nombre: producto.nombre,
        precio: producto.precio,
        cantidad: 1,
       
      })
    }
  };
  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const response = await fetch(`https://api-ten-jet.vercel.app/products/${id}`);
        if (!response.ok) {
          throw new Error("Error en la carga del producto");
        }
        const data = await response.json();
        setProducto(data);
      } catch {
        setError("Error al cargar el producto");
      }
    };
    fetchProducto();
  }, [id]);

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="product-details">
      {producto ? (
        <>
          <div className="image-container">
            <img src={producto.image} alt={producto.nombre} className="product-image-large" />
          </div>

          <div className="product-infos">
            <h1>{producto.nombre}</h1>
            <p className="price">${producto.precio}</p>
            <p className="description">{producto.descripcion}</p>

            <div className="size-options">
              <button>S</button>
              <button>M</button>
              <button>L</button>
              <button>XL</button>
            </div>

            <button className="add-to-cart"
            onClick={handleAgregarAlCarrito}
            >AÑADIR AL CARRITO</button>

            <p className="note">
              Producto 100% original. El pago contra reembolso está disponible para este producto. Política de devolución y cambio fácil dentro de los 7 días.
            </p>
          </div>
        </>
      ) : (
        <p>Cargando producto...</p>
      )}
    </div>
  );
};

export default DetailsProduct;
